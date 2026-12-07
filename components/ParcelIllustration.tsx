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
        <g transform="translate(445, 10)">
          <g data-truck>
            {/* Speed lines trailing behind */}
            <g data-speed-lines opacity="0.8">
              <line
                x1="-44"
                y1="32"
                x2="-12"
                y2="32"
                stroke="var(--red)"
                strokeWidth="2.5"
                strokeLinecap="square"
              />
              <line
                x1="-58"
                y1="44"
                x2="-14"
                y2="44"
                stroke="var(--muted)"
                strokeOpacity="0.45"
                strokeWidth="2"
                strokeLinecap="square"
              />
              <line
                x1="-34"
                y1="56"
                x2="-10"
                y2="56"
                stroke="var(--red)"
                strokeWidth="2"
                strokeLinecap="square"
              />
            </g>

            <g data-truck-body>
              {/* Cargo box */}
              <rect
                x="0"
                y="12"
                width="130"
                height="62"
                rx="2"
                fill="var(--dark)"
                stroke="rgba(255,255,255,0.22)"
                strokeWidth="1.5"
              />
              {/* Red roof & lower livery stripe */}
              <rect x="0" y="12" width="130" height="5" fill="var(--red)" />
              <rect x="0" y="64" width="130" height="3" fill="var(--red)" />
              {/* Subtle panel seams */}
              <line
                x1="44"
                y1="17"
                x2="44"
                y2="64"
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="1"
              />
              <line
                x1="88"
                y1="17"
                x2="88"
                y2="64"
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="1"
              />
              {/* Isometric mark on van side */}
              <path d="M30 28 44 36v15L30 59 16 51V36z" fill="var(--red)" />
              <path d="M30 28 44 36 30 44 16 36z" fill="#fff" opacity=".28" />
              <path d="M30 44v15" stroke="#000" strokeOpacity=".25" strokeWidth="1.5" />

              {/* Aerodynamic Cab */}
              <path
                d="M132 24h28c6 0 11 3 14 8l12 18c2 3 3 6 3 10v14h-57V24z"
                fill="var(--dark2)"
                stroke="rgba(255,255,255,0.22)"
                strokeWidth="1.5"
              />
              {/* Cab windshield */}
              <path
                d="M140 30h20l13 18h-33V30z"
                fill="#d6d8d6"
              />
              {/* Door handle & side mirror */}
              <rect x="142" y="54" width="7" height="2.5" fill="#9ca3af" />
              <rect x="168" y="34" width="4" height="10" rx="1" fill="var(--dark)" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
              {/* Headlight & bumper */}
              <rect x="182" y="57" width="7" height="6" rx="1" fill="var(--red)" />
              <rect x="-2" y="72" width="192" height="5" rx="1" fill="#2c3034" />

              {/* Wheel arches */}
              <path d="M22 77a16 16 0 0 1 32 0" fill="#141414" />
              <path d="M144 77a16 16 0 0 1 32 0" fill="#141414" />
            </g>

            {/* Rear wheel */}
            <g transform="translate(38, 78)">
              <g data-wheel-spoke>
                <circle cx="0" cy="0" r="13" fill="#141414" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" />
                <circle cx="0" cy="0" r="6.5" fill="#d6d8d6" />
                <circle cx="0" cy="0" r="2.2" fill="var(--red)" />
                <line x1="-10" y1="0" x2="10" y2="0" stroke="var(--dark2)" strokeWidth="1.8" />
                <line x1="0" y1="-10" x2="0" y2="10" stroke="var(--dark2)" strokeWidth="1.8" />
              </g>
            </g>

            {/* Front wheel */}
            <g transform="translate(160, 78)">
              <g data-wheel-spoke>
                <circle cx="0" cy="0" r="13" fill="#141414" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" />
                <circle cx="0" cy="0" r="6.5" fill="#d6d8d6" />
                <circle cx="0" cy="0" r="2.2" fill="var(--red)" />
                <line x1="-10" y1="0" x2="10" y2="0" stroke="var(--dark2)" strokeWidth="1.8" />
                <line x1="0" y1="-10" x2="0" y2="10" stroke="var(--dark2)" strokeWidth="1.8" />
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
