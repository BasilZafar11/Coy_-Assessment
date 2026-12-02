import { randomInt } from "node:crypto";
import { mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { profiles, type Profile } from "./seed.ts";

type Direction = "like" | "pass";

export class SwipeError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

function transaction<T>(database: DatabaseSync, write: () => T): T {
  database.exec("BEGIN IMMEDIATE");
  try {
    const result = write();
    database.exec("COMMIT");
    return result;
  } catch (error) {
    database.exec("ROLLBACK");
    throw error;
  }
}

export function openDiscoveryStore(filename: string) {
  if (filename !== ":memory:") mkdirSync(dirname(filename), { recursive: true });
  const database = new DatabaseSync(filename);
  database.exec("PRAGMA busy_timeout = 5000; PRAGMA foreign_keys = ON; PRAGMA journal_mode = WAL");

  try {    //these query are generated with AI
    transaction(database, () => {
      database.exec(`
        CREATE TABLE IF NOT EXISTS profiles (
          id TEXT PRIMARY KEY,
          position INTEGER NOT NULL,
          public_data TEXT NOT NULL
        );
        CREATE TABLE IF NOT EXISTS incoming_likes (
          profile_id TEXT PRIMARY KEY REFERENCES profiles(id)
        );
        CREATE TABLE IF NOT EXISTS swipes (
          profile_id TEXT PRIMARY KEY REFERENCES profiles(id),
          direction TEXT NOT NULL CHECK (direction IN ('like', 'pass'))
        );
      `);
      const seedProfile = database.prepare(`
        INSERT INTO profiles (id, position, public_data) VALUES (?, ?, ?)
        ON CONFLICT(id) DO UPDATE SET position = excluded.position, public_data = excluded.public_data
        WHERE profiles.position <> excluded.position OR profiles.public_data <> excluded.public_data
      `);
      for (const [position, profile] of profiles.entries()) {
        seedProfile.run(profile.id, position, JSON.stringify(profile));
      }
      if (!database.prepare("SELECT 1 FROM incoming_likes LIMIT 1").get()) {
        const remaining = profiles.map((profile) => profile.id);
        const seedLike = database.prepare("INSERT INTO incoming_likes (profile_id) VALUES (?)");
        for (let i = 0; i < 9; i++) {
          const poolSize = i === 0 ? 3 : remaining.length;
          const [id] = remaining.splice(randomInt(poolSize), 1);
          seedLike.run(id);
        }
      }
    });
  } catch (error) {
    database.close();
    throw error;
  }

  const feed = database.prepare(`
    SELECT p.public_data FROM profiles p
    WHERE NOT EXISTS (SELECT 1 FROM swipes s WHERE s.profile_id = p.id)
    ORDER BY p.position
  `);
  const matches = database.prepare(`
    SELECT p.public_data FROM swipes s
    JOIN incoming_likes i ON i.profile_id = s.profile_id
    JOIN profiles p ON p.id = s.profile_id
    WHERE s.direction = 'like'
    ORDER BY s.rowid DESC
  `);
  const findProfile = database.prepare("SELECT 1 FROM profiles WHERE id = ?");
  const findSwipe = database.prepare("SELECT direction FROM swipes WHERE profile_id = ?");
  const findLike = database.prepare("SELECT 1 FROM incoming_likes WHERE profile_id = ?");
  const recordSwipe = database.prepare("INSERT INTO swipes (profile_id, direction) VALUES (?, ?)");

  const readProfiles = (query: typeof feed): Profile[] =>
    query.all().map((row) => JSON.parse(String(row.public_data)) as Profile);

  return {
    getFeed: () => readProfiles(feed),
    getMatches: () => readProfiles(matches),
    swipe(profileId: string, direction: Direction) {
      return transaction(database, () => {
        if (!findProfile.get(profileId)) throw new SwipeError(404, "This profile does not exist.");
        const previous = findSwipe.get(profileId);
        if (previous) {
          if (previous.direction !== direction) {
            throw new SwipeError(409, "You already swiped on this profile.");
          }
          return { matched: false };
        }
        recordSwipe.run(profileId, direction);
        return { matched: direction === "like" && Boolean(findLike.get(profileId)) };
      });
    },
    close: () => database.close(),
  };
}

let store: ReturnType<typeof openDiscoveryStore> | undefined;

export function getDiscoveryStore() {
  store ??= openDiscoveryStore(process.env.COY_DB_PATH || resolve(".data", "coy.sqlite"));
  return store;
}
