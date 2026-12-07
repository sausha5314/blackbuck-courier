interface CubeIconProps {
  className?: string;
}

export function CubeIcon({ className }: CubeIconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path d="M24 4 43 14v20L24 44 5 34V14z" fill="currentColor" />
      <path d="M24 4 43 14 24 24 5 14z" fill="#fff" opacity=".28" />
      <path
        d="M24 24v20"
        stroke="#000"
        strokeOpacity=".3"
        strokeWidth="2"
      />
      <path
        d="m14 9 19 10"
        stroke="#000"
        strokeOpacity=".25"
        strokeWidth="2"
      />
    </svg>
  );
}
