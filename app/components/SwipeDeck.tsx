"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import type { Profile } from "../../server/seed";
import { Icon } from "./Icons";

export type Direction = "like" | "pass";

export function Interests({ items }: { items: string[] }) {
  return <ul className="interests" aria-label="Interests">{items.map((item, i) => {
    const icon = /photo|film|cinema/i.test(item) ? "camera" : /music|vinyl|guitar|jazz/i.test(item) ? "music" : /coffee|chai|tea\b/i.test(item) ? "coffee" : "spark";
    return <li className={`interest tint-${i % 3}`} key={item}><Icon name={icon} size={14}/>{item}</li>;
  })}</ul>;
}

type DeckProps = {
  profile: Profile;
  remaining: number;
  onSubmit: (profile: Profile, direction: Direction) => Promise<void>;
  paused: boolean;
};

export default function SwipeDeck({ profile, remaining, onSubmit, paused }: DeckProps) {
  const [offset, setOffset] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [exit, setExit] = useState<Direction | null>(null);
  const [error, setError] = useState("");
  const start = useRef<{ x: number; y: number; id: number } | null>(null);
  const busy = useRef(false);

  const decide = useCallback(async (direction: Direction) => {
    if (busy.current || paused) return;
    busy.current = true;
    start.current = null;
    setDragging(false);
    setExit(direction);
    setError("");
    try {
      await onSubmit(profile, direction);
    } catch {
      setError("Your swipe couldn’t be confirmed. Please try again.");
      setOffset(0);
      setExit(null);
    } finally {
      busy.current = false;
    }
  }, [onSubmit, paused, profile]);

  useEffect(() => {
    const keydown = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.repeat || paused || document.querySelector("dialog[open]")) return;
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        void decide(event.key === "ArrowLeft" ? "pass" : "like");
      }
    };
    window.addEventListener("keydown", keydown);
    return () => window.removeEventListener("keydown", keydown);
  }, [decide, paused]);

  function begin(event: PointerEvent<HTMLElement>) {
    if (busy.current || paused || !event.isPrimary || event.button !== 0) return;
    start.current = { x: event.clientX, y: event.clientY, id: event.pointerId };
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(true);
  }

  function end(event: PointerEvent<HTMLElement>) {
    if (start.current?.id !== event.pointerId) return;
    const dx = event.clientX - start.current.x;
    const dy = event.clientY - start.current.y;
    start.current = null;
    setDragging(false);
    if (Math.abs(dx) > Math.min(84, event.currentTarget.clientWidth * .19) && Math.abs(dx) > Math.abs(dy) * 1.15) void decide(dx > 0 ? "like" : "pass");
    else setOffset(0);
  }

  const reaction = exit ?? (Math.abs(offset) > 23 ? offset > 0 ? "like" : "pass" : null);
  return <section className="deck" aria-label="Profile deck">
    <div className="card-pile">
      <article className={`profile-card${dragging ? " dragging" : ""}${exit ? " exit-" + exit : ""}`} style={{ "--drag-distance": `${Math.abs(offset) * .8}px`, transform: exit ? undefined : `translateX(${offset * .8}px) rotate(${offset * .027}deg)` } as CSSProperties}
        onPointerDown={begin} onPointerMove={event => { if (start.current?.id === event.pointerId) setOffset(event.clientX - start.current.x); }}
        onPointerUp={end} onPointerCancel={() => { start.current = null; setDragging(false); setOffset(0); }}>
        <div className="portrait">
          <img src={profile.photo} alt={profile.name} draggable="false" fetchPriority="high"/>
          <span className="deck-count"><Icon name="stack" size={16}/>{remaining} in deck</span>
          {reaction && <span className={`swipe-feedback feedback-${reaction}`}><Icon name={reaction === "like" ? "heart" : "close"}/>{reaction === "like" ? "Like" : "Pass"}</span>}
          <div className="identity"><h2>{profile.name}<span>, {profile.age}</span></h2><p><Icon name="pin" size={17}/>{profile.city}</p></div>
        </div>
        <div className="profile-copy"><p>{profile.bio}</p><Interests items={profile.interests}/></div>
      </article>
    </div>
    <div className="decisions">
      <button className="decision pass" disabled={!!exit || paused} onClick={() => void decide("pass")}><Icon name="close" size={24}/>Pass</button>
      <button className="decision like" disabled={!!exit || paused} onClick={() => void decide("like")}><Icon name="heart" size={23}/>Like</button>
    </div>
    {error && <p role="alert" className="inline-error">{error}</p>}
    <p className="keyboard-tip"><Icon name="keyboard" size={17}/> You can also use <kbd>←</kbd><kbd>→</kbd> arrow keys</p>
    <p className="gesture-tip"><Icon name="back" size={14}/>Swipe left to pass or right to like<Icon name="arrow" size={14}/></p>
  </section>;
}
