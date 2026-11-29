const I = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
);
export const Plus = () => <I d="M12 5v14M5 12h14" />;
export const Book = () => <I d="M4 5a2 2 0 0 1 2-2h13v15H6a2 2 0 0 0-2 2zM4 20a1 1 0 0 0 1 1h14" />;
export const Redo = () => <I d="M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7" />;
export const Gear = () => <I d="M4 7h10M18 7h2M4 17h2M10 17h10M16 5v4M8 15v4" />;
export const Menu = () => <I d="M4 7h16M4 12h16M4 17h16" />;
export const Up = () => <I d="M12 19V5M6 11l6-6 6 6" />;
export const Left = () => <I d="M15 5l-7 7 7 7" />;
export const Right = () => <I d="M9 5l7 7-7 7" />;
export const Sound = () => <I d="M4 9h4l5-4v14l-5-4H4zM17 9a4 4 0 0 1 0 6M19.500 6.500a8 8 0 0 1 0 11" />;
export const Turtle = () => <I d="M3 15c0-4 3-7 7-7s7 3 7 7zM17 13h2a2 2 0 0 0 0-4h-1l-1 3M6 15v3M14 15v3M3 15l-1 1" />;
