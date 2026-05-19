// Minimal inline SVG icon set — kept small and consistent.

type IconProps = { size?: number; className?: string; strokeWidth?: number };

const wrap = (path: React.ReactNode, vb = '0 0 24 24') => {
  return function I({ size = 18, className = '', strokeWidth = 2 }: IconProps) {
    return (
      <svg
        width={size}
        height={size}
        viewBox={vb}
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
      >
        {path}
      </svg>
    );
  };
};

export const IconSearch = wrap(<>
  <circle cx="11" cy="11" r="7" />
  <path d="m20 20-3-3" />
</>);
export const IconArrowRight = wrap(<>
  <path d="M5 12h14" />
  <path d="m13 5 7 7-7 7" />
</>);
export const IconArrowLeft = wrap(<>
  <path d="M19 12H5" />
  <path d="m11 19-7-7 7-7" />
</>);
export const IconSparkles = wrap(<>
  <path d="M12 3l1.8 4.6L18 9.4 13.8 11.2 12 16l-1.8-4.8L6 9.4l4.2-1.8L12 3z" />
  <path d="M19 16l.7 1.8L21.5 18.5l-1.8.7L19 21l-.7-1.8-1.8-.7 1.8-.7L19 16z" />
</>);
export const IconCheck = wrap(<><path d="M20 6 9 17l-5-5" /></>);
export const IconClock = wrap(<>
  <circle cx="12" cy="12" r="9" />
  <path d="M12 7v5l3 2" />
</>);
export const IconMapPin = wrap(<>
  <path d="M12 22s-7-7.5-7-12a7 7 0 1 1 14 0c0 4.5-7 12-7 12z" />
  <circle cx="12" cy="10" r="3" />
</>);
export const IconWallet = wrap(<>
  <path d="M3 7h15a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V7z" />
  <path d="M3 7V5a2 2 0 0 1 2-2h12" />
  <circle cx="17" cy="14" r="1.2" />
</>);
export const IconUsers = wrap(<>
  <circle cx="9" cy="8" r="3.5" />
  <path d="M2 21c0-3.5 3-6 7-6s7 2.5 7 6" />
  <circle cx="18" cy="9" r="2.5" />
  <path d="M22 20c0-2.5-2-4.2-4.5-4.5" />
</>);
export const IconChat = wrap(<>
  <path d="M21 12a8 8 0 1 1-3.6-6.7L21 4l-1.3 3.6A7.95 7.95 0 0 1 21 12z" />
</>);
export const IconPlay = wrap(<><path d="M6 4l14 8-14 8z" fill="currentColor" stroke="none" /></>);
export const IconPause = wrap(<>
  <rect x="6" y="4" width="4" height="16" fill="currentColor" stroke="none" />
  <rect x="14" y="4" width="4" height="16" fill="currentColor" stroke="none" />
</>);
export const IconTrash = wrap(<>
  <path d="M4 7h16" />
  <path d="M10 11v6" />
  <path d="M14 11v6" />
  <path d="M5 7l1 13a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2l1-13" />
  <path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" />
</>);
export const IconSend = wrap(<><path d="M22 2 11 13" /><path d="M22 2l-7 20-4-9-9-4 20-7z" /></>);
export const IconClose = wrap(<><path d="M18 6 6 18" /><path d="m6 6 12 12" /></>);
export const IconPlus = wrap(<><path d="M12 5v14" /><path d="M5 12h14" /></>);
export const IconStar = wrap(<>
  <path d="M12 2.5 14.9 8.5 21.5 9.5 16.7 14.2 17.9 20.7 12 17.6 6.1 20.7 7.3 14.2 2.5 9.5 9.1 8.5 12 2.5z" fill="currentColor" stroke="none" />
</>);
export const IconExternal = wrap(<>
  <path d="M14 4h6v6" />
  <path d="M10 14 20 4" />
  <path d="M20 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h5" />
</>);
export const IconFilter = wrap(<>
  <path d="M3 5h18" />
  <path d="M6 12h12" />
  <path d="M10 19h4" />
</>);
export const IconHeart = wrap(<>
  <path d="M20.8 11.6 12 20l-8.8-8.4a5 5 0 1 1 7.1-7.1L12 5.4l1.7-1.7a5 5 0 0 1 7.1 7z" />
</>);
export const IconCalendar = wrap(<>
  <rect x="3" y="5" width="18" height="16" rx="2" />
  <path d="M3 10h18" />
  <path d="M8 3v4" />
  <path d="M16 3v4" />
</>);
export const IconSlack = wrap(<>
  <rect x="2" y="9" width="8" height="3" rx="1.5" fill="currentColor" stroke="none" />
  <rect x="14" y="12" width="8" height="3" rx="1.5" fill="currentColor" stroke="none" />
  <rect x="9" y="2" width="3" height="8" rx="1.5" fill="currentColor" stroke="none" />
  <rect x="12" y="14" width="3" height="8" rx="1.5" fill="currentColor" stroke="none" />
</>);
