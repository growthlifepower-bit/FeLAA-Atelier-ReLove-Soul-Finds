import { Bookmark, BookOpen, Library as LibraryIcon, Menu, ShoppingBag, User, X } from 'lucide-react';
import { useEffect, useState, type MouseEvent, type ReactNode } from 'react';
import './studio.css';

// In the shareable preview, pages live after a # so the whole thing works from one file.
const PREVIEW = import.meta.env.VITE_PREVIEW === '1';
const img = (name: string) => `${import.meta.env.BASE_URL}studio/${name}.webp`;
const hrefFor = (page: string) => (PREVIEW ? `#${page || 'home'}` : `/${page}`);
const readPage = () =>
  (PREVIEW ? window.location.hash.slice(1) : window.location.pathname.replace(/^\/|\/$/g, '')).replace(/^home$/, '');

function usePage() {
  const [page, setPage] = useState(readPage);
  useEffect(() => {
    const update = () => setPage(readPage());
    window.addEventListener('popstate', update);
    window.addEventListener('hashchange', update);
    return () => {
      window.removeEventListener('popstate', update);
      window.removeEventListener('hashchange', update);
    };
  }, []);
  return page;
}

function Go({ to, children, className, current }: { to: string; children: ReactNode; className?: string; current?: boolean }) {
  const go = (event: MouseEvent) => {
    if (PREVIEW || event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    window.history.pushState(null, '', hrefFor(to));
    window.dispatchEvent(new PopStateEvent('popstate'));
  };
  return (
    <a href={hrefFor(to)} onClick={go} className={className} aria-current={current ? 'page' : undefined}>
      {children}
    </a>
  );
}

const readSaved = (): string[] => {
  try {
    const value = JSON.parse(localStorage.getItem('felaa-saved') ?? '[]');
    return Array.isArray(value) ? value.filter((v) => typeof v === 'string') : [];
  } catch {
    return [];
  }
};

/** Drafted pieces, drawn for the page. Not a real pattern. */
function PatternSheet() {
  const line = { fill: 'none', stroke: '#b3261e', strokeWidth: 2, strokeLinejoin: 'round' as const };
  const cut = { fill: '#fffdf8', stroke: '#241d18', strokeWidth: 1.4, strokeLinejoin: 'round' as const };
  const grain = { ...line, markerStart: 'url(#tip)', markerEnd: 'url(#tip)' };
  return (
    <svg viewBox="0 0 600 440" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Drawing of trouser, bodice and sleeve pattern pieces">
      <defs>
        <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" fill="none" stroke="#ded1bb" />
        </pattern>
        <marker id="tip" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0L8 4L0 8Z" fill="#b3261e" />
        </marker>
      </defs>
      <rect width="600" height="440" fill="#efe4d1" />
      <rect width="600" height="440" fill="url(#grid)" />
      <path {...cut} d="M52 30L158 24C160 70 166 104 190 132L176 414H62C56 300 40 160 52 30Z" />
      <path {...line} d="M62 40L149 35C151 76 158 108 179 136L166 404H71C65 296 51 160 62 40Z" />
      <path {...line} d="M92 38L98 92L106 37" />
      <path {...grain} d="M118 150V368" />
      <path {...cut} d="M252 62L306 32C312 70 336 88 372 90V262L244 270C250 226 246 190 232 164C256 142 262 104 252 62Z" />
      <path {...line} d="M262 68L299 47C308 80 332 98 362 100V252L255 259C260 222 256 190 244 167C266 144 271 106 262 68Z" />
      <path {...line} d="M292 257L306 188L318 255M247 178L300 176L250 190" />
      <path {...grain} d="M340 122V232" />
      <path {...cut} d="M414 132C440 128 450 60 494 60C538 60 546 128 574 132L548 404H440Z" />
      <path {...line} d="M426 140C452 132 460 71 494 71C528 71 536 132 562 140L538 394H450Z" />
      <path {...grain} d="M494 160V360" />
      <path {...cut} d="M232 330H398V384H232Z" />
      <path {...line} d="M242 340H388V374H242ZM315 340V374" />
    </svg>
  );
}

const editions: [string, string, string][] = [
  ['reverie', 'Reverie', 'Cowl slip midi'],
  ['blossom', 'Blossom', 'Cold-shoulder midi'],
  ['crimson-garden', 'Crimson Garden', 'Off-shoulder midi'],
  ['verdure', 'Verdure', 'Twist-front maxi'],
  ['soleil', 'Soleil', 'Crop top and wide-leg trousers'],
  ['butterfly', 'Butterfly Effect', 'Fit-and-flare mini'],
  ['earth-code', 'Earth Code', 'Wide-leg trousers'],
  ['terrain', 'Terrain', 'Crop jacket and trousers'],
  ['cosmos', 'Cosmos', 'Duster coat and trousers'],
  ['solstice', 'Solstice', 'Wrap blouse'],
  ['marigold', 'Marigold', 'Crop top and bubble skirt'],
  ['ember', 'Ember', 'Crop top and wide-leg trousers'],
  ['highland', 'Highland', 'Crop jacket'],
  ['garden-party', 'Garden Party', 'Blouse and pencil skirt'],
];

const rooms: { page: string; title: string; art: ReactNode }[] = [
  { page: 'pattern-library', title: 'Pattern Library', art: <PatternSheet /> },
  { page: 'fabric-library', title: 'Fabric Library', art: <img src={img('fabrics')} alt="Rolls of natural linen and dark wool beside a rust-coloured cloth" /> },
  { page: 'makers-kits', title: "Maker's Kits", art: <img src={img('kits')} alt="A tape measure, pins and tracing paper on the cutting table" /> },
  { page: 'atelier-editions', title: 'Atelier Editions', art: <img src={img('editions')} alt="A model in an ivory duster coat with bold batik marks" /> },
];

const titles: Record<string, string> = {
  journal: 'The architecture of a garment',
  library: 'Library',
  'pattern-library': 'Pattern Library',
  'fabric-library': 'Fabric Library',
  'makers-kits': "Maker's Kits",
  'atelier-editions': 'Atelier Editions',
  boutique: 'Boutique',
  'my-atelier': 'My Atelier',
  saved: 'Saved',
};

const Rooms = ({ only }: { only?: string[] }) => (
  <ul className="rooms">
    {rooms
      .filter((room) => !only || only.includes(room.page))
      .map((room) => (
        <li key={room.page}>
          <Go to={room.page}>
            <span className="art">{room.art}</span>
            <span className="name">{room.title}</span>
          </Go>
        </li>
      ))}
  </ul>
);

const Hero = () => (
  <img className="hero" src={img('hero')} width="1300" height="840" alt="The FeLAÁ cutting table, spread with tissue pattern pieces marked in red pen" />
);

function Home() {
  return (
    <>
      <Go to="journal" className="lead">
        <Hero />
        <span className="story">
          <span className="kicker">FROM THE STUDIO / VOL. 01</span>
          <strong>The architecture of a garment</strong>
          <span>An exploration of shape, cloth and the possibilities between them.</span>
        </span>
      </Go>
      <Rooms />
    </>
  );
}

function Page({ page }: { page: string }) {
  switch (page) {
    case 'journal':
      return (
        <article>
          <Hero />
          <p className="kicker">FROM THE STUDIO / VOL. 01</p>
          <h1>The architecture of a garment</h1>
          <p className="intro">An exploration of shape, cloth and the possibilities between them.</p>
          <p>
            FeLAÁ Atelier is being repositioned around pattern engineering. The studio is open, and this journal is where
            you can follow the work.
          </p>
          <h2>Why begin with the pattern</h2>
          <p>
            Before a garment has a colour or a print, it has a shape. That shape is decided on paper: where the shoulder
            sits, how the hip is given room, which way the cloth is asked to fall.
          </p>
          <h2>Why plain cloth</h2>
          <p>
            Earlier FeLAÁ designs are going back to the table to be redrawn in white and unbleached cloth. Without colour
            to look at, the line, the cut and the construction have to speak for themselves.
          </p>
          <h2>What comes next</h2>
          <p>
            Each pattern will be drafted, toiled and fitted. When one is ready to share, it will be published in the
            Pattern Library as a digital download.
          </p>
        </article>
      );
    case 'library':
      return (
        <article>
          <h1>Library</h1>
          <p className="intro">The patterns and the cloth behind the work.</p>
          <Rooms only={['pattern-library', 'fabric-library']} />
        </article>
      );
    case 'pattern-library':
      return (
        <article>
          <div className="wide"><PatternSheet /></div>
          <h1>Pattern Library</h1>
          <p className="intro">Digital patterns to download and sew.</p>
          <p>The first patterns are being worked on now. Each one will be released once it has been drafted, toiled and fitted.</p>
        </article>
      );
    case 'fabric-library':
      return (
        <article>
          <img className="hero" src={img('fabrics')} alt="Rolls of natural linen and dark wool beside a rust-coloured cloth" />
          <h1>Fabric Library</h1>
          <p className="intro">Linen, cotton, wool, and how each one behaves.</p>
          <p>
            Testing begins in plain cloth. Mercerised cotton is on the table first, and unbleached linen is next. Notes on
            weight, drape and handling will be added here as each cloth is tried.
          </p>
        </article>
      );
    case 'makers-kits':
      return (
        <article>
          <img className="hero" src={img('kits')} alt="A tape measure, pins and tracing paper on the cutting table" />
          <h1>Maker's Kits</h1>
          <p className="intro">In the making.</p>
          <p>
            A maker's kit will bring together a FeLAÁ pattern, cloth chosen for it, the notions you need and guidance for
            putting it together.
          </p>
          <h2>The journey so far</h2>
          <p>
            The pattern comes first. Once a pattern has been toiled, fitted and published, the kit can be built around
            it. This page will follow that work as it happens.
          </p>
          <p>There is nothing to buy yet.</p>
        </article>
      );
    case 'atelier-editions':
      return (
        <article className="full">
          <h1>Atelier Editions</h1>
          <p className="intro">FeLAÁ designs to date. Shown to look at, not for sale.</p>
          <ul className="gallery">
            {editions.map(([file, name, what]) => (
              <li key={file}>
                <img src={img(`e-${file}`)} loading="lazy" width="620" height="930" alt={`${name}, ${what.toLowerCase()}`} />
                <strong>{name}</strong>
                <span>{what}</span>
              </li>
            ))}
          </ul>
        </article>
      );
    case 'boutique':
      return (
        <article>
          <h1>Boutique</h1>
          <p className="intro">The shop is closed while we work.</p>
          <p>Nothing is for sale at the moment. When the boutique reopens, digital patterns will come first.</p>
          <p>The studio is open in the meantime.</p>
          <Rooms />
        </article>
      );
    case 'my-atelier':
      return (
        <article>
          <h1>My Atelier</h1>
          <p className="intro">This room is still being built.</p>
          <p>
            You can already keep pages to come back to. Open one, then choose the bookmark at the top.{' '}
            <Go to="saved">See your saved pages</Go>.
          </p>
        </article>
      );
    default:
      return null;
  }
}

function Saved({ saved }: { saved: string[] }) {
  const pages = saved.filter((page) => titles[page]);
  return (
    <article>
      <h1>Saved</h1>
      {pages.length ? (
        <ul className="list">
          {pages.map((page) => (
            <li key={page}><Go to={page}>{titles[page]}</Go></li>
          ))}
        </ul>
      ) : (
        <p className="intro">Nothing saved yet. Open a page and choose the bookmark at the top to keep it here.</p>
      )}
    </article>
  );
}

const tabs = [
  { page: 'journal', label: 'Journal', Icon: BookOpen },
  { page: 'library', label: 'Library', Icon: LibraryIcon },
  { page: 'boutique', label: 'Boutique', Icon: ShoppingBag },
  { page: 'my-atelier', label: 'My Atelier', Icon: User },
];

export default function Studio() {
  const raw = usePage();
  const page = titles[raw] ? raw : '';
  const [menu, setMenu] = useState(false);
  const [saved, setSaved] = useState(readSaved);
  const canSave = page !== '' && page !== 'saved' && page !== 'my-atelier';
  const isSaved = saved.includes(page);

  useEffect(() => {
    setMenu(false);
    window.scrollTo(0, 0);
    document.title = page ? `${titles[page]} | FeLAÁ Atelier` : 'FeLAÁ Atelier';
  }, [page]);

  const toggleSaved = () => {
    const next = isSaved ? saved.filter((p) => p !== page) : [...saved, page];
    setSaved(next);
    try {
      localStorage.setItem('felaa-saved', JSON.stringify(next));
    } catch {
      /* private browsing: keep it for this visit only */
    }
  };

  const libraryPages = ['library', 'pattern-library', 'fabric-library'];

  return (
    <div className="st">
      <header>
        <div className="bar">
          <button type="button" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-label={menu ? 'Close menu' : 'Open menu'}>
            {menu ? <X /> : <Menu />}
          </button>
          <Go to="">THE LIVING STUDIO</Go>
          {canSave ? (
            <button type="button" onClick={toggleSaved} aria-pressed={isSaved} aria-label={isSaved ? 'Remove from saved' : 'Save this page'}>
              <Bookmark fill={isSaved ? 'currentColor' : 'none'} />
            </button>
          ) : (
            <Go to="saved" className="icon"><Bookmark aria-label="Saved pages" /></Go>
          )}
        </div>
        {menu ? (
          <nav className="menu" aria-label="All rooms">
            <Go to="">Home</Go>
            {Object.keys(titles).filter((p) => p !== 'saved').map((p) => (
              <Go key={p} to={p} current={p === page}>{p === 'journal' ? 'Journal' : titles[p]}</Go>
            ))}
          </nav>
        ) : null}
        <Go to="" className={page ? 'mark small' : 'mark'}>
          <span className="logo">FeLAÁ</span>
          <span className="sub">ATELIER</span>
          {page ? null : <span className="tag">Design · Making · Publishing</span>}
        </Go>
      </header>

      <main>{page === '' ? <Home /> : page === 'saved' ? <Saved saved={saved} /> : <Page page={page} />}</main>

      <nav className="tabs" aria-label="Main">
        {tabs.map(({ page: to, label, Icon }) => (
          <Go key={to} to={to} current={page === to || (to === 'library' && libraryPages.includes(page))}>
            <Icon aria-hidden="true" />
            {label}
          </Go>
        ))}
      </nav>
    </div>
  );
}
