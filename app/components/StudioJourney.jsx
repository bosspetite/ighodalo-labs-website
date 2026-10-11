/*
  The journey diagram.

  Seven starting points converge on the Studio, and one path runs out the
  other side through Prospect, Explore, Build and Scale, with the review
  loop doubling back between Build and Explore.

  Two drawings, one meaning: the wide one runs left to right, the narrow one
  runs top to bottom. CSS shows whichever fits. Both are plain SVG, so they
  scale without reflowing and the text stays selectable.
*/

const ENTRIES = [
  'Idea',
  'Opportunity',
  'Prototype',
  'Product',
  'Early venture',
  'Existing business',
  'Operating company'
];

const STATIONS = [
  ['Prospect', 'Meet the company'],
  ['Explore', 'Find the uncertainty'],
  ['Build', 'Run the experiments'],
  ['Scale', 'Grow what works']
];

/* ------------------------------------------------------------ wide */
function Wide() {
  const cy = 250;
  const entryX = 250;
  const entryYs = [70, 130, 190, 250, 310, 370, 430];
  const junction = 470;
  const stationXs = [580, 720, 860, 1000];

  return (
    <svg
      className="jr-wide"
      viewBox="0 0 1120 462"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      role="img"
      aria-label="Seven starting points converge on the Studio, then run through Prospect, Explore, Build and Scale. A review loop runs back from Build to Explore."
    >
      <text className="jr-cap" x="234" y="30" textAnchor="end">Where you start</text>

      {ENTRIES.map((label, i) => {
        const y = entryYs[i];
        return (
          <g key={label}>
            <text className="jr-entry" x={entryX - 22} y={y + 4} textAnchor="end">{label}</text>
            <circle className="il-node" cx={entryX} cy={y} r="4" />
            <path
              className="il-draw"
              d={`M ${entryX + 8} ${y} C ${entryX + 90} ${y}, ${junction - 110} ${cy}, ${junction - 26} ${cy}`}
              opacity={y === cy ? '.55' : '.34'}
            />
          </g>
        );
      })}

      <circle className="jr-ring" cx={junction} cy={cy} r="23" strokeDasharray="2 5" />
      <circle className="il-core" cx={junction} cy={cy} r="7" />
      <text className="jr-cap jr-cap-gold" x={junction} y={cy - 36} textAnchor="middle">The Studio</text>

      <line className="il-track" x1={junction + 26} y1={cy} x2="1062" y2={cy} opacity=".5" />
      <path className="jr-head" d={`M 1054 ${cy - 7} L 1066 ${cy} L 1054 ${cy + 7}`} opacity=".75" />

      {STATIONS.map(([name, caption], i) => {
        const x = stationXs[i];
        const last = i === STATIONS.length - 1;
        return (
          <g key={name}>
            <line x1={x} y1={cy - 16} x2={x} y2={cy - 4} opacity=".4" />
            <circle className={last ? 'il-core' : 'il-node'} cx={x} cy={cy} r={last ? 9 : 7} />
            {last && <circle cx={x} cy={cy} r="17" opacity=".45" />}
            <text className="jr-name" x={x} y={cy - 26} textAnchor="middle">{name}</text>
            <text className="jr-sub" x={x} y={cy + 36} textAnchor="middle">{caption}</text>
          </g>
        );
      })}

      {/* the review, doubling back */}
      <path
        className="il-loop"
        d={`M ${stationXs[2]} ${cy + 54} C ${stationXs[2]} ${cy + 120}, ${stationXs[1]} ${cy + 120}, ${stationXs[1]} ${cy + 54}`}
        strokeDasharray="3 6"
        opacity=".7"
      />
      <path className="jr-head" d={`M ${stationXs[1] - 6} ${cy + 64} L ${stationXs[1]} ${cy + 52} L ${stationXs[1] + 6} ${cy + 64}`} opacity=".7" />
      <text className="jr-note" x={(stationXs[1] + stationXs[2]) / 2} y={cy + 132} textAnchor="middle">
        Reviewed at least every 90 days
      </text>
    </svg>
  );
}

/* ---------------------------------------------------------- narrow */
function Tall() {
  const cx = 206;
  const entryYs = [62, 106, 150, 194, 238, 282, 326];
  const junction = 430;
  const stationYs = [522, 642, 762, 882];

  return (
    <svg
      className="jr-tall"
      viewBox="0 0 360 980"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      role="img"
      aria-label="Seven starting points converge on the Studio, then run through Prospect, Explore, Build and Scale. A review loop runs back from Build to Explore."
    >
      <text className="jr-cap" x="186" y="26" textAnchor="end">Where you start</text>

      {ENTRIES.map((label, i) => {
        const y = entryYs[i];
        return (
          <g key={label}>
            <text className="jr-entry" x={cx - 20} y={y + 4} textAnchor="end">{label}</text>
            <circle className="il-node" cx={cx} cy={y} r="3.5" />
            <path
              className="il-draw"
              d={`M ${cx + 7} ${y} C ${cx + 56} ${y}, ${cx + 56} ${junction}, ${cx + 4} ${junction - 22}`}
              opacity=".3"
            />
          </g>
        );
      })}

      <circle className="jr-ring" cx={cx} cy={junction} r="20" strokeDasharray="2 5" />
      <circle className="il-core" cx={cx} cy={junction} r="6.5" />
      <text className="jr-cap jr-cap-gold" x={cx + 32} y={junction + 4}>The Studio</text>

      <line className="il-track" x1={cx} y1={junction + 22} x2={cx} y2="946" opacity=".5" />
      <path className="jr-head" d={`M ${cx - 7} 938 L ${cx} 950 L ${cx + 7} 938`} opacity=".75" />

      {STATIONS.map(([name, caption], i) => {
        const y = stationYs[i];
        const last = i === STATIONS.length - 1;
        return (
          <g key={name}>
            <circle className={last ? 'il-core' : 'il-node'} cx={cx} cy={y} r={last ? 8 : 6.5} />
            {last && <circle cx={cx} cy={y} r="15" opacity=".45" />}
            <text className="jr-name" x={cx + 28} y={y - 2}>{name}</text>
            <text className="jr-sub" x={cx + 28} y={y + 18}>{caption}</text>
          </g>
        );
      })}

      <path
        className="il-loop"
        d={`M ${cx - 22} ${stationYs[2]} C ${cx - 74} ${stationYs[2]}, ${cx - 74} ${stationYs[1]}, ${cx - 22} ${stationYs[1]}`}
        strokeDasharray="3 6"
        opacity=".7"
      />
      <path className="jr-head" d={`M ${cx - 32} ${stationYs[1] + 6} L ${cx - 20} ${stationYs[1]} L ${cx - 32} ${stationYs[1] - 6}`} opacity=".7" />
      <text className="jr-note jr-note-v" x="24" y={(stationYs[1] + stationYs[2]) / 2}>
        Reviewed every 90 days
      </text>
    </svg>
  );
}

export default function Journey() {
  return (
    <figure className="jr" data-anim="draw">
      <Wide />
      <Tall />
    </figure>
  );
}
