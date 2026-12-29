import './studio.css';

/** Drafted pieces in the red line of the pattern table. Drawn for the page, not a real pattern. */
function PatternSheet({ view = '0 0 600 440', id = 'a', label = 'Drawing of trouser, bodice and sleeve pattern pieces' }) {
  const line = { fill: 'none', stroke: '#b3261e', strokeWidth: 2, strokeLinejoin: 'round' as const };
  const cut = { fill: '#fffdf8', stroke: '#241d18', strokeWidth: 1.4, strokeLinejoin: 'round' as const };
  return (
    <svg viewBox={view} preserveAspectRatio="xMidYMid slice" role="img" aria-label={label}>
      <defs>
        <pattern id={`grid-${id}`} width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" fill="none" stroke="#e2d7c5" />
        </pattern>
        <marker id={`tip-${id}`} viewBox="0 0 8 8" refX="6" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0L8 4L0 8Z" fill="#b3261e" />
        </marker>
      </defs>
      <rect width="600" height="440" fill={`url(#grid-${id})`} />
      {/* trouser front */}
      <path {...cut} d="M52 30L158 24C160 70 166 104 190 132L176 414H62C56 300 40 160 52 30Z" />
      <path {...line} d="M62 40L149 35C151 76 158 108 179 136L166 404H71C65 296 51 160 62 40Z" />
      <path {...line} d="M92 38L98 92L106 37" />
      <path {...line} markerStart={`url(#tip-${id})`} markerEnd={`url(#tip-${id})`} d="M118 150V368" />
      {/* bodice front */}
      <path {...cut} d="M252 62L306 32C312 70 336 88 372 90V262L244 270C250 226 246 190 232 164C256 142 262 104 252 62Z" />
      <path {...line} d="M262 68L299 47C308 80 332 98 362 100V252L255 259C260 222 256 190 244 167C266 144 271 106 262 68Z" />
      <path {...line} d="M292 257L306 188L318 255M247 178L300 176L250 190" />
      <path {...line} markerStart={`url(#tip-${id})`} markerEnd={`url(#tip-${id})`} d="M340 122V232" />
      {/* sleeve */}
      <path {...cut} d="M414 132C440 128 450 60 494 60C538 60 546 128 574 132L548 404H440Z" />
      <path {...line} d="M426 140C452 132 460 71 494 71C528 71 536 132 562 140L538 394H450Z" />
      <path {...line} markerStart={`url(#tip-${id})`} markerEnd={`url(#tip-${id})`} d="M494 160V360" />
      <path {...line} d="M456 112l-10 -7M532 112l10 -7M537 120l10 -6" />
      {/* waistband */}
      <path {...cut} d="M232 330H398V384H232Z" />
      <path {...line} d="M242 340H388V374H242ZM315 340V374" />
    </svg>
  );
}

/** Three plain cloths: calico, mercerised cotton, unbleached linen. */
function Cloths() {
  const cloths = [
    ['calico', '#efe5d0', '#d9caac', 5],
    ['cotton', '#fbf9f3', '#ece6d9', 3],
    ['linen', '#d6c5a5', '#b9a57f', 7],
  ] as const;
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Three plain cloths in cream, white and flax">
      <defs>
        {cloths.map(([id, , thread, gap]) => (
          <pattern key={id} id={id} width={gap} height={gap} patternUnits="userSpaceOnUse">
            <path d={`M0 0H${gap}M0 0V${gap}`} stroke={thread} strokeWidth="1.3" />
          </pattern>
        ))}
      </defs>
      {cloths.map(([id, base], i) => (
        <g key={id} transform={`translate(${i * 134} 0)`}>
          <path d="M0 0H134V300H0Z" fill={base} />
          <path d="M0 0H134V300H0Z" fill={`url(#${id})`} />
          <path d="M0 0V300" stroke="#a8997f" strokeWidth="1.5" />
        </g>
      ))}
    </svg>
  );
}

export default function Studio() {
  return (
    <div className="st">
      <header>
        <div className="mark">
          FeLAÁ<span>ATELIER</span>
        </div>
        <p>Design · Making · Publishing</p>
      </header>

      <main>
        <div className="table">
          <img src="/felaa-atelier-studio.png" width="1448" height="1086" alt="A cutting table spread with tissue pattern pieces marked in red pen" />
        </div>

        <section className="wrap welcome" aria-labelledby="welcome">
          <h1 id="welcome">
            Come in. The studio is <em>open.</em>
          </h1>
          <p>
            FeLAÁ Atelier is being repositioned around pattern engineering. This is where you can follow the work as it
            is drafted, toiled, fitted and published.
          </p>
        </section>

        <section className="sheet" id="studio" aria-labelledby="table">
          <div className="wrap">
            <PatternSheet />
            <div className="txt">
              <h2 id="table">On the table now</h2>
              <p>
                Earlier FeLAÁ designs are going back to the beginning. Each one is being redrawn in plain cloth, so you
                can see the line, the cut and the construction before any colour or print.
              </p>
            </div>
          </div>
        </section>

        <section className="wrap rooms" id="library" aria-labelledby="rooms">
          <h2 id="rooms">The rooms we are building</h2>
          <ul>
            <li>
              <div className="art"><PatternSheet id="b" view="225 25 160 120" label="Close view of a bodice pattern piece" /></div>
              <h3>Pattern Library</h3>
              <p>Digital patterns to download and sew, released once they have been toiled and fitted.</p>
            </li>
            <li>
              <div className="art"><Cloths /></div>
              <h3>Fabric Library</h3>
              <p>The plain cloths we test in, starting with mercerised cotton. Unbleached linen is next.</p>
            </li>
          </ul>
        </section>

        <section className="shop" id="boutique" aria-labelledby="shop">
          <div className="wrap">
            <h2 id="shop">The shop is closed while we work</h2>
            <p>Nothing is for sale at the moment. When the boutique reopens, digital patterns will come first.</p>
          </div>
        </section>
      </main>

      <nav aria-label="Studio">
        <a href="#studio">Studio</a>
        <a href="#library">Library</a>
        <a href="#boutique">Boutique</a>
      </nav>
    </div>
  );
}
