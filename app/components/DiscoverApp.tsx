"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Profile } from "../../server/seed";
import { Icon, Sparkles } from "./Icons";
import SwipeDeck, { Interests, type Direction } from "./SwipeDeck";

type View = "discover" | "home" | "matches";
const nav = [{ id: "home", text: "Home" }, { id: "discover", text: "Discover" }, { id: "matches", text: "Matches" }] as const;

function readView(): View {
  const hash = window.location.hash.slice(1);
  return hash === "home" || hash === "matches" ? hash : "discover";
}

function Header({ view }: { view: View }) {
  return <header className="site-header"><div className="header-inner">
    <a className="wordmark" href="#discover" aria-label="Coy Discover">coy<span>.</span></a>
    <nav className="top-nav" aria-label="Main navigation">{nav.map(({ id, text }) =>
      <a key={id} href={`#${id}`} aria-current={id === view ? "page" : undefined} className={id === view ? "selected" : ""}><Icon name={id} size={19}/>{text}</a>
    )}</nav>
    <div className="account"><span className="avatar"><Icon name="smile" size={26}/></span><span>You</span></div>
  </div></header>;
}

function Letter() {
  return <img className="love-letter" src="/art/love-letter.webp" alt="" draggable="false"/>;
}

function MatchPreview({ matches }: { matches: Profile[] }) {
  return <aside className="sidebar" aria-label="Your matches and privacy">
    <section className="preview-panel">
      <div className="panel-heading"><div className="panel-title"><Icon name="matches" size={25}/><h2>Your matches</h2></div><span aria-label={`${matches.length} mutual matches`} className="number-badge">{matches.length}</span></div>
      {matches.length === 0 ? <div className="match-placeholder">
        <Letter/><h3>No matches yet</h3><p>When you both like each other,<br/>your match will appear here.</p>
      </div> : <div className="recent-matches">
        {matches.slice(0, 3).map(profile => <div className="recent-match" key={profile.id}><img src={profile.photo} alt=""/><div><strong>{profile.name}, {profile.age}</strong><span>{profile.city}</span></div><Icon name="heart" size={18}/></div>)}
        <a href="#matches" className="text-link">View all matches <Icon name="arrow" size={17}/></a>
      </div>}
    </section>
    <section className="promise">
      <div className="promise-icon"><Icon name="lock" size={23}/></div>
      <div><h2>The Coy promise</h2><p>Your likes stay private. We only reveal a connection when it’s mutual.</p></div>
    </section>
  </aside>;
}

function MatchesView({ matches }: { matches: Profile[] }) {
  if (!matches.length) return <section className="large-empty"><Letter/><h2>No matches yet</h2><p>Like a profile in Discover. If they like you back, you’ll see them here.</p><a className="primary-link" href="#discover">Back to Discover <Icon name="arrow" size={18}/></a></section>;
  return <ul className="matches-grid">{matches.map(profile =>
    <li key={profile.id} className="matched-card">
      <div className="matched-photo"><img alt={profile.name} src={profile.photo}/><span className="mutual-mark" title="Mutual match"><Icon name="heart" size={20}/></span></div>
      <div className="matched-copy"><h2>{profile.name}, {profile.age}</h2><p className="match-location"><Icon name="pin" size={15}/>{profile.city}</p><p>{profile.bio}</p><Interests items={profile.interests}/></div>
    </li>)}</ul>;
}

function MatchDialog({ profile, close }: { profile: Profile; close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);
  return <dialog ref={ref} className="match-dialog" aria-labelledby="match-title" onCancel={close}>
    <button aria-label="Close match celebration" className="close-dialog" onClick={close}><Icon name="close"/></button>
    <div className="celebration-art"><img alt={profile.name} src={profile.photo}/><span className="heart-sticker"><Icon name="heart" size={33}/></span><span className="dialog-star star-one">✦</span><span className="dialog-star star-two">✦</span></div>
    <div className="celebration-copy"><h2 id="match-title">It’s a match!</h2><p>You and {profile.name} liked each other.</p>
      <button autoFocus className="primary-link" onClick={close}>Keep discovering <Icon name="arrow" size={18}/></button>
      <a className="text-link" href="#matches" onClick={close}>View matches</a>
    </div>
  </dialog>;
}

export function DiscoverApp({ initialProfiles, initialMatches }: { initialProfiles: Profile[]; initialMatches: Profile[] }) {
  const [view, setView] = useState<View>("discover");
  const [profiles, setProfiles] = useState(initialProfiles);
  const [matches, setMatches] = useState(initialMatches);
  const [celebration, setCelebration] = useState<Profile | null>(null);
  const [saving, setSaving] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const sequence = useRef(0);
  const inFlight = useRef(false);
  const channel = useRef<BroadcastChannel | null>(null);
  const refresh = useCallback(async () => {
    const version = ++sequence.current;
    try {
      const [feed, mutual] = await Promise.all(["/feed", "/matches"].map(async path => {
        const response = await fetch(path, { cache: "no-store" });
        if (!response.ok) throw new Error("Refresh failed");
        return response.json();
      }));
      if (version === sequence.current && !inFlight.current) {
        setProfiles(feed.profiles);
        setMatches(mutual.matches);
      }
    } catch {
      // Keep the last confirmed deck while the server is unreachable.
    }
  }, []);

  useEffect(() => {
    const navigate = () => {
      setView(readView());
      window.scrollTo(0, 0);
    };
    const onVisible = () => { if (document.visibilityState === "visible") void refresh(); };
    navigate();
    window.addEventListener("hashchange", navigate);
    window.addEventListener("pageshow", onVisible);
    document.addEventListener("visibilitychange", onVisible);
    if (typeof BroadcastChannel !== "undefined") {
      channel.current = new BroadcastChannel("coy-swipes");
      channel.current.onmessage = () => void refresh();
    }
    return () => {
      window.removeEventListener("hashchange", navigate);
      window.removeEventListener("pageshow", onVisible);
      document.removeEventListener("visibilitychange", onVisible);
      channel.current?.close();
    };
  }, [refresh]);

  useEffect(() => {
    document.title = `${nav.find(item => item.id === view)?.text} | Coy`;
  }, [view]);

  const submit = useCallback(async (profile: Profile, direction: Direction) => {
    if (inFlight.current) return;
    inFlight.current = true;
    setSaving(true);
    sequence.current++;
    try {
      const [response] = await Promise.all([
        fetch("/swipe", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ profileId: profile.id, direction }) }),
        new Promise(resolve => setTimeout(resolve, window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 265)),
      ]);
      if (!response.ok && response.status !== 409) throw new Error("Could not save swipe");
      const { matched } = await response.json();
      setProfiles(previous => previous.filter(item => item.id !== profile.id));
      if (matched) {
        setMatches(previous => [profile, ...previous.filter(item => item.id !== profile.id)]);
        setCelebration(profile);
      }
      setAnnouncement(response.status === 409 ? "This profile was already swiped." : `${direction === "like" ? "Liked" : "Passed on"} ${profile.name}.`);
      channel.current?.postMessage("swiped");
    } finally {
      inFlight.current = false;
      setSaving(false);
      void refresh();
    }
  }, [refresh]);

  const closeDialog = useCallback(() => {
    setCelebration(null);
    requestAnimationFrame(() => (document.querySelector<HTMLButtonElement>(".decision.like") ?? document.querySelector<HTMLAnchorElement>('[aria-current="page"]'))?.focus({ preventScroll: true }));
  }, []);

  return <><Header view={view}/>
    <main className={view === "home" ? "blank-home" : "main-shell"} aria-label={view === "home" ? "Home" : undefined}>
      {view !== "home" && <div className="page-intro"><div className="heading-row"><h1>{view === "discover" ? "Discover" : "Matches"}</h1><Sparkles/></div>
        <p>{view === "discover" ? "Meet new people, one profile at a time." : "The people who liked you back."}</p></div>}
      {view === "discover" && <div className="discovery-layout">
        {profiles.length ? <SwipeDeck key={profiles[0].id} profile={profiles[0]} remaining={profiles.length} paused={saving || !!celebration} onSubmit={submit}/> :
          <section className="large-empty empty-deck"><span className="finished-icon"><Icon name="check" size={45}/></span><h2>You’re all caught up!</h2><p>You’ve seen every profile in this deck.</p><a className="primary-link" href="#matches">See your matches <Icon name="arrow" size={18}/></a></section>}
        <MatchPreview matches={matches}/>
      </div>}
      {view === "matches" && <MatchesView matches={matches}/>}
    </main>
    <div className="sr-only" role="status">{announcement}</div>
    {celebration && view === "discover" && <MatchDialog profile={celebration} close={closeDialog}/>}
  </>;
}
