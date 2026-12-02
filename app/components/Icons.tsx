import type { CSSProperties } from "react";

type IconName = "home" | "discover" | "matches" | "heart" | "close" | "pin" | "stack" | "arrow" | "lock" | "camera" | "music" | "coffee" | "spark" | "keyboard" | "back" | "smile" | "check";

const paths: Record<IconName, React.ReactNode> = {
  home: <><path d="m3 10 9-7.5 9 7.5"/><path d="M5.5 9v11h13V9M10 20v-6h4v6"/></>,
  discover: <><circle cx="12" cy="12" r="9"/><path d="m16.5 7.5-2.8 6.2-6.2 2.8 2.8-6.2z"/></>,
  matches: <><path d="M14.3 4.9c2.2-2.9 6.8-1.8 7.1 1.8.2 2.2-1.3 4.3-4.2 6.8"/><path d="M9.4 9.1c-2.5-3.9-8-1.9-7.2 2.5.6 3.5 4.8 6.2 8 8.5 3.1-2.6 6.7-5.9 6.7-8.8 0-4.5-5.2-5.7-7.5-2.2Z"/></>,
  heart: <path d="M12 20.3 4.1 13C-2 6.8 6.4-.4 12 6.4 17.6-.4 26 6.8 19.9 13Z"/>,
  close: <path d="m6.2 6.2 11.6 11.6m0-11.6L6.2 17.8"/>,
  pin: <><path d="M19.3 10c0 5.5-7.3 11-7.3 11s-7.3-5.5-7.3-11a7.3 7.3 0 1 1 14.6 0Z"/><circle cx="12" cy="9.7" r="2.3"/></>,
  stack: <><rect x="4" y="6.8" width="12.5" height="14" rx="2.1" transform="rotate(-9 10 13.8)"/><path d="m10 3 8.4.5A2.2 2.2 0 0 1 20.5 6l-.9 11.3"/></>,
  arrow: <path d="M4 12h15m-6-6 6 6-6 6"/>,
  back: <path d="M20 12H5m6 6-6-6 6-6"/>,
  lock: <><rect x="4.6" y="10.1" width="14.8" height="11" rx="2.4"/><path d="M8.1 10V7.1a3.9 3.9 0 1 1 7.8 0V10m-3.9 4.3v2.5"/></>,
  camera: <><path d="M3 7h4l1.6-2.7h6.6L17 7h4v13H3z"/><circle cx="12" cy="13" r="3.3"/></>,
  music: <><path d="M9 17V5l11-2v12M9 9l11-2"/><ellipse cx="6" cy="18" rx="3" ry="2.3"/><ellipse cx="17" cy="16" rx="3" ry="2.3"/></>,
  coffee: <><path d="M3 7h14v6c0 4-2.7 6-7 6s-7-2-7-6Zm14 1h1.4c4.3 0 4.2 6-.8 6H17M2 22h17M8 2v2m4-2v2"/></>,
  spark: <path d="m12 2 2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6z"/>,
  keyboard: <><rect x="2" y="5.5" width="20" height="13" rx="2.5"/><path d="M6 10h.1m3.7 0h.1m3.8 0h.1m3.8 0h.1M7.7 14.5h8.6"/></>,
  smile: <><path d="M5.2 13.8c2.1 6.1 11.4 6.9 14.1-.3"/><path d="M8.4 7.2v2.4m6.3-2.4v2.4"/></>,
  check: <path d="m4.5 12 4.8 4.8L20 6"/>,
};

export function Icon({ name, size = 20, className, style }: { name: IconName; size?: number; className?: string; style?: CSSProperties }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" className={className} style={style}>{paths[name]}</svg>;
}

export function Sparkles() {
  return <svg aria-hidden="true" className="heading-sparkles" width="43" height="40" viewBox="0 0 43 40" fill="none">
    <path d="m16 3 3.2 10.2L29 17l-9.8 3.3L15.5 32l-3.2-11.7L2 16.5l10.2-3.4L16 3Z" fill="#FF6794" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"/>
    <path d="m33.7 23 1.8 4.8 4.7 1.6-4.7 1.7-1.8 5-1.5-5-4.8-1.7 4.8-1.6 1.5-4.8Z" fill="#FFDB77" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/>
  </svg>;
}
