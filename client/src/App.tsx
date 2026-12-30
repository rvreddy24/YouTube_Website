import { useCallback, useEffect, useState } from 'react';
import { getEpisodeByKeywordPath, getEpisodeBySlug } from './data/site';
import { normalizePathname, resolveRouteMeta } from './seo/meta';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { EpisodesPage } from './pages/EpisodesPage';
import { EpisodeDetailPage } from './pages/EpisodeDetailPage';
import { ResourcesPage } from './pages/ResourcesPage';
import { LegalPage } from './pages/LegalPages';
import { NotFoundPage } from './pages/NotFoundPage';

interface AppProps {
  initialPath?: string;
}

function updateClientHead(path: string) {
  if (typeof document === 'undefined') return;
  const meta = resolveRouteMeta(path);
  document.title = meta.title;

  const setMeta = (selector: string, attr: 'content' | 'href', value: string) => {
    const el = document.querySelector(selector);
    if (el) el.setAttribute(attr, value);
  };

  setMeta('meta[name="description"]', 'content', meta.description);
  setMeta('meta[name="robots"]', 'content', meta.robots);
  setMeta('meta[property="og:title"]', 'content', meta.title);
  setMeta('meta[property="og:description"]', 'content', meta.description);
  setMeta('meta[property="og:type"]', 'content', meta.ogType);
  setMeta('meta[property="og:image"]', 'content', meta.ogImage);
  setMeta('meta[name="twitter:title"]', 'content', meta.title);
  setMeta('meta[name="twitter:description"]', 'content', meta.description);
  setMeta('meta[name="twitter:image"]', 'content', meta.ogImage);

  const canonicalUrl = `https://rajvarshith.com${meta.canonicalPath}`;
  if (meta.status === 200) {
    setMeta('link[rel="canonical"]', 'href', canonicalUrl);
    setMeta('meta[property="og:url"]', 'content', canonicalUrl);
  }
}

export function App({ initialPath }: AppProps) {
  const [rawPath, setRawPath] = useState<string>(() => {
    if (initialPath) return initialPath;
    if (typeof window !== 'undefined') {
      return window.location.pathname + window.location.hash;
    }
    return '/';
  });

  const [searchQuery, setSearchQuery] = useState('');

  const navigate = useCallback((href: string) => {
    if (typeof window === 'undefined') return;
    const [pathPart, hashPart] = href.split('#');
    const nextPath = pathPart || '/';
    const nextFull = hashPart ? `${nextPath}#${hashPart}` : nextPath;

    if (window.location.pathname + window.location.hash !== nextFull) {
      window.history.pushState({}, '', nextFull);
    }
    setRawPath(nextFull);

    if (hashPart) {
      window.setTimeout(() => {
        const el = document.getElementById(hashPart);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const handleSearchSubmit = useCallback(
    (q: string) => {
      setSearchQuery(q);
      const currentClean = normalizePathname(rawPath);
      if (currentClean !== '/' && currentClean !== '/episodes') {
        navigate('/episodes');
      }
    },
    [rawPath, navigate]
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handlePop = () => {
      setRawPath(window.location.pathname + window.location.hash);
    };
    window.addEventListener('popstate', handlePop);
    return () => window.removeEventListener('popstate', handlePop);
  }, []);

  const pathname = normalizePathname(rawPath);

  useEffect(() => {
    updateClientHead(pathname);
  }, [pathname]);

  const renderPage = () => {
    if (pathname === '/') {
      return (
        <HomePage
          onNavigate={navigate}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />
      );
    }
    if (pathname === '/episodes') {
      return (
        <EpisodesPage
          onNavigate={navigate}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />
      );
    }
    if (pathname === '/resources') {
      return <ResourcesPage onNavigate={navigate} />;
    }
    if (pathname.startsWith('/episodes/')) {
      const slug = pathname.slice('/episodes/'.length);
      const episode = getEpisodeBySlug(slug);
      if (episode) {
        return <EpisodeDetailPage key={episode.slug} episode={episode} onNavigate={navigate} />;
      }
      return <NotFoundPage onNavigate={navigate} />;
    }
    const keywordMatch = getEpisodeByKeywordPath(pathname);
    if (keywordMatch) {
      return (
        <EpisodeDetailPage
          key={`${keywordMatch.keyword}-${keywordMatch.episode.slug}`}
          episode={keywordMatch.episode}
          fromKeyword={keywordMatch.keyword}
          onNavigate={navigate}
        />
      );
    }
    if (
      pathname === '/about' ||
      pathname === '/contact' ||
      pathname === '/privacy' ||
      pathname === '/terms' ||
      pathname === '/disclaimer'
    ) {
      const legalKey = pathname.slice(1) as
        | 'about'
        | 'contact'
        | 'privacy'
        | 'terms'
        | 'disclaimer';
      return <LegalPage page={legalKey} onNavigate={navigate} />;
    }
    return <NotFoundPage onNavigate={navigate} />;
  };

  return (
    <div className="flex min-h-screen flex-col bg-canvas text-ink transition-colors">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-canvas"
      >
        Skip to main content
      </a>
      <Navbar
        currentPath={pathname}
        onNavigate={navigate}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSearchSubmit={handleSearchSubmit}
      />
      <main id="main-content" className="min-w-0 flex-1">
        {renderPage()}
      </main>
      <Footer onNavigate={navigate} />
    </div>
  );
}

export default App;
