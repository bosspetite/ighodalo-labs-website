/*
  Line icons and line illustrations.

  Everything here is drawn in the same hairline language as the brand
  pattern in section 05 of the guideline: 1.25px strokes, round joins,
  no fills. They inherit colour through currentColor, so one component
  works on warm white and on deep forest.
*/

const ico = {
  width: 22,
  height: 22,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.25,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': 'true',
  focusable: 'false'
};

/* ------------------------------------------------------------ icons */

export function IconLead() {
  return (
    <svg {...ico}>
      <path d="M12 3.5 14.4 9l5.6.5-4.3 3.8 1.3 5.7L12 16l-5 3 1.3-5.7L4 9.5 9.6 9z" />
    </svg>
  );
}

export function IconBuild() {
  return (
    <svg {...ico}>
      <path d="M3 20h18" />
      <path d="M6 20V9.5L12 5l6 4.5V20" />
      <path d="M9.5 20v-5h5v5" />
    </svg>
  );
}

export function IconGuide() {
  return (
    <svg {...ico}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="m15.2 8.8-2 4.4-4.4 2 2-4.4z" />
    </svg>
  );
}

export function IconShape() {
  return (
    <svg {...ico}>
      <path d="M4 17.5 9 10l3.6 4.2L16 8l4 9.5z" />
      <path d="M3 20.5h18" />
    </svg>
  );
}

export function IconLeverage() {
  return (
    <svg {...ico}>
      <path d="M12 3v18M4 9l8-6 8 6" />
      <path d="M4 15h16" />
    </svg>
  );
}

export function IconHold() {
  return (
    <svg {...ico}>
      <path d="M12 3.5 19.5 7v5.2c0 4-3.1 7-7.5 8.3C7.6 19.2 4.5 16.2 4.5 12.2V7z" />
      <path d="m9 12 2.2 2.2L15.4 10" />
    </svg>
  );
}

export function IconReach() {
  return (
    <svg {...ico}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.5 12h17M12 3.5c2.3 2.4 3.5 5.3 3.5 8.5S14.3 18.1 12 20.5c-2.3-2.4-3.5-5.3-3.5-8.5S9.7 5.9 12 3.5z" />
    </svg>
  );
}

export function IconEvidence() {
  return (
    <svg {...ico}>
      <path d="M4 19.5h16" />
      <path d="M6.5 19.5v-6M11 19.5V8M15.5 19.5v-9M20 19.5V5" />
    </svg>
  );
}

export function IconDecision() {
  return (
    <svg {...ico}>
      <path d="M12 4v6" />
      <path d="M12 10 6 20M12 10l6 10" />
      <circle cx="12" cy="4" r="1.6" />
    </svg>
  );
}

export function IconPartner() {
  return (
    <svg {...ico}>
      <path d="M3 20.5h18M5.5 20.5V9l6.5-4.5L18.5 9v11.5" />
      <path d="M9.5 20.5v-4.5h5v4.5" />
      <path d="M9.5 12h5" />
    </svg>
  );
}

/* ----------------------------------------------------- illustrations */

/*
  The studio, drawn once. The founder sits at the centre of a Venture Pod;
  the Pod sits inside the studio operating system. Shared infrastructure
  arrives from outside the ring.
*/
export function IllusPod({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 320 320"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      aria-hidden="true"
      focusable="false"
    >
      <g className="il-slow" style={{ transformOrigin: '160px 160px' }}>
        <circle cx="160" cy="160" r="148" strokeDasharray="2 7" opacity=".55" />
      </g>
      <circle className="il-draw" cx="160" cy="160" r="118" opacity=".8" />
      <circle className="il-draw" cx="160" cy="160" r="74" />
      <circle cx="160" cy="160" r="30" className="il-core" />

      {/* four capability nodes on the pod ring */}
      {[0, 90, 180, 270].map((deg) => (
        <g key={deg} transform={`rotate(${deg} 160 160)`}>
          <line x1="160" y1="130" x2="160" y2="90" opacity=".65" />
          <circle className="il-node" cx="160" cy="86" r="5.5" />
        </g>
      ))}

      {/* infrastructure ticks on the outer ring */}
      {[30, 75, 120, 165, 210, 255, 300, 345].map((deg) => (
        <g key={deg} transform={`rotate(${deg} 160 160)`}>
          <line x1="160" y1="42" x2="160" y2="30" opacity=".45" />
        </g>
      ))}

      <circle className="il-orbit" cx="160" cy="42" r="4" />
    </svg>
  );
}

/*
  The progression. Four stations on one line, with the review loop
  doubling back between Build and Explore.
*/
export function IllusLoop({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 560 150"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      aria-hidden="true"
      focusable="false"
    >
      <line className="il-track" x1="40" y1="70" x2="520" y2="70" opacity=".45" />
      {[40, 200, 360, 520].map((x, i) => (
        <g key={x}>
          <circle className="il-node" cx={x} cy="70" r={i === 3 ? 9 : 6} />
          {i === 3 && <circle cx={x} cy="70" r="15" opacity=".4" />}
        </g>
      ))}
      <path
        className="il-loop"
        d="M360 70c0 42-40 56-80 56s-80-14-80-56"
        strokeDasharray="3 6"
        opacity=".7"
      />
      <path d="M204 82l-4-12 8 4z" fill="currentColor" stroke="none" opacity=".7" />
      <path className="il-head" d="M512 62l12 8-12 8" />
    </svg>
  );
}

/*
  The Builders Network. A lean core, and capability that arrives
  only when a venture needs it.
*/
export function IllusNetwork({ className = '' }) {
  const pts = [
    [40, 34], [116, 20], [196, 44], [264, 24],
    [28, 104], [104, 128], [192, 112], [272, 132],
    [64, 68], [150, 76], [236, 80]
  ];
  return (
    <svg
      className={className}
      viewBox="0 0 300 160"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      aria-hidden="true"
      focusable="false"
    >
      {pts.map(([x, y], i) => (
        <line key={`l${i}`} x1="150" y1="76" x2={x} y2={y} opacity={i % 3 === 0 ? '.5' : '.22'} />
      ))}
      {pts.map(([x, y], i) => (
        <circle key={`c${i}`} className="il-node" cx={x} cy={y} r={i % 3 === 0 ? 4.5 : 3} />
      ))}
      <circle cx="150" cy="76" r="13" className="il-core" />
      <circle cx="150" cy="76" r="24" opacity=".35" strokeDasharray="2 6" />
    </svg>
  );
}

/*
  Graduation. The venture leaves the studio and keeps going under
  its own team.
*/
export function IllusGraduate({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 300 160"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M18 138h264" opacity=".4" />
      <path className="il-arc" d="M34 138C64 48 150 22 268 34" />
      <path d="M258 26l12 8-10 10" />
      <circle className="il-node" cx="34" cy="138" r="5" />
      <circle className="il-node" cx="104" cy="88" r="4" opacity=".7" />
      <circle className="il-node" cx="176" cy="54" r="4" opacity=".7" />
      <g opacity=".3">
        <path d="M60 138V116M92 138v-32M124 138V94M156 138V78M188 138V62M220 138V50M252 138V40" />
      </g>
    </svg>
  );
}
