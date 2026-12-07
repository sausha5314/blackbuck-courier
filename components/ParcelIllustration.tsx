export function ParcelIllustration() {
  return (
    <div
      data-animate="parcel-divider"
      className="mt-12 overflow-hidden"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1120 120"
        fill="none"
        className="h-auto w-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Horizontal red baseline */}
        <line
          x1="0"
          y1="96"
          x2="1120"
          y2="96"
          stroke="var(--red)"
          strokeWidth="2"
        />

        {/* Left parcels: red large + dark small */}
        <g transform="translate(24, 34)">
          <path d="M24 4 44 15v22L24 48 4 37V15z" fill="var(--red)" />
          <path d="M24 4 44 15 24 26 4 15z" fill="#fff" opacity=".28" />
          <path d="M24 26v22" stroke="#000" strokeOpacity=".28" strokeWidth="2" />
          <path d="m14 9.5 20 11" stroke="#000" strokeOpacity=".22" strokeWidth="2" />
        </g>

        <g transform="translate(82, 48)">
          <path d="M18 3 33 11v17L18 36 3 28V11z" fill="var(--dark)" />
          <path d="M18 3 33 11 18 19 3 11z" fill="#fff" opacity=".2" />
          <path d="M18 19v17" stroke="#000" strokeOpacity=".35" strokeWidth="1.8" />
        </g>

        <g transform="translate(124, 56)">
          <path d="M14 2 26 9v14L14 30 2 23V9z" fill="var(--red)" />
          <path d="M14 2 26 9 14 16 2 9z" fill="#fff" opacity=".28" />
        </g>

        {/* Courier van / truck animated on scroll */}
        <g transform="translate(470, 20)">
          <g data-truck>
            {/* Speed lines trailing behind */}
            <g data-speed-lines opacity="0.75">
              <line
                x1="-34"
                y1="34"
                x2="-8"
                y2="34"
                stroke="var(--red)"
                strokeWidth="2.5"
                strokeLinecap="square"
              />
              <line
                x1="-46"
                y1="44"
                x2="-10"
                y2="44"
                stroke="var(--ink)"
                strokeOpacity="0.35"
                strokeWidth="2"
                strokeLinecap="square"
              />
              <line
                x1="-26"
                y1="54"
                x2="-8"
                y2="54"
                stroke="var(--red)"
                strokeWidth="2"
                strokeLinecap="square"
              />
            </g>

            <g data-truck-body>
              {/* Cargo box */}
              <rect x="0" y="14" width="108" height="54" fill="var(--dark)" />
              <rect x="0" y="14" width="108" height="4" fill="var(--red)" />
              {/* Isometric mark on van side */}
              <path d="M26 28 38 35v13L26 55 14 48V35z" fill="var(--red)" />
              <path d="M26 28 38 35 26 42 14 35z" fill="#fff" opacity=".28" />

              {/* Cab */}
              <path d="M110 28h28l18 18v22h-46V28z" fill="var(--dark2)" />
              {/* Cab window */}
              <path d="M116 33h19l12 12h-31V33z" fill="#d6d8d6" />
              {/* Headlight & bumper accent */}
              <rect x="150" y="54" width="6" height="6" fill="var(--red)" />
              <rect x="0" y="66" width="156" height="4" fill="var(--dark)" />
            </g>

            {/* Rear wheel */}
            <g transform="translate(32, 74)">
              <g data-wheel-spoke>
                <circle cx="0" cy="0" r="11" fill="var(--dark)" />
                <circle cx="0" cy="0" r="5" fill="#d6d8d6" />
                <line x1="-8" y1="0" x2="8" y2="0" stroke="var(--dark2)" strokeWidth="1.5" />
                <line x1="0" y1="-8" x2="0" y2="8" stroke="var(--dark2)" strokeWidth="1.5" />
              </g>
            </g>

            {/* Front wheel */}
            <g transform="translate(128, 74)">
              <g data-wheel-spoke>
                <circle cx="0" cy="0" r="11" fill="var(--dark)" />
                <circle cx="0" cy="0" r="5" fill="#d6d8d6" />
                <line x1="-8" y1="0" x2="8" y2="0" stroke="var(--dark2)" strokeWidth="1.5" />
                <line x1="0" y1="-8" x2="0" y2="8" stroke="var(--dark2)" strokeWidth="1.5" />
              </g>
            </g>
          </g>
        </g>

        {/* Right parcels: dark + red */}
        <g transform="translate(972, 46)">
          <path d="M18 3 33 11v17L18 36 3 28V11z" fill="var(--red)" />
          <path d="M18 3 33 11 18 19 3 11z" fill="#fff" opacity=".28" />
          <path d="M18 19v17" stroke="#000" strokeOpacity=".25" strokeWidth="1.8" />
        </g>

        <g transform="translate(1018, 34)">
          <path d="M24 4 44 15v22L24 48 4 37V15z" fill="var(--dark)" />
          <path d="M24 4 44 15 24 26 4 15z" fill="#fff" opacity=".22" />
          <path d="M24 26v22" stroke="#000" strokeOpacity=".35" strokeWidth="2" />
        </g>

        <g transform="translate(1070, 56)">
          <path d="M14 2 26 9v14L14 30 2 23V9z" fill="var(--red)" />
          <path d="M14 2 26 9 14 16 2 9z" fill="#fff" opacity=".28" />
        </g>
      </svg>
    </div>
  );
}
