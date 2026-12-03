import './globals.css';
import Parser from 'rss-parser';

const parser = new Parser();

const sources = {
  Top: 'https://feeds.bbci.co.uk/news/rss.xml',
  World: 'https://feeds.bbci.co.uk/news/world/rss.xml',
  Business: 'https://feeds.bbci.co.uk/news/business/rss.xml',
  Technology: 'https://feeds.bbci.co.uk/news/technology/rss.xml',
  Science: 'https://feeds.bbci.co.uk/news/science_and_environment/rss.xml',
  Health: 'https://feeds.bbci.co.uk/news/health/rss.xml',
  Sports: 'https://feeds.bbci.co.uk/sport/rss.xml'
};

async function getNews(category: keyof typeof sources) {
  try {
    const feed = await parser.parseURL(sources[category]);
    return (feed.items || []).slice(0, 18).map((item, index) => ({
      id: `${category}-${index}-${item.link || item.title}`,
      title: item.title || 'Untitled story',
      summary: item.contentSnippet?.replace(/<[^>]*>/g, '').slice(0, 180) || 'Read the latest reporting from BBC News.',
      link: item.link || '#',
      published: item.pubDate || '',
      category
    }));
  } catch {
    return [];
  }
}

export const revalidate = 900;

export default async function Home({ searchParams }: { searchParams: { category?: string } }) {
  const category = (searchParams.category && searchParams.category in sources)
    ? searchParams.category as keyof typeof sources
    : 'Top';
  const articles = await getNews(category);

  return (
    <main>
      <header className="header">
        <a className="brand" href="/">KEYNEWS<span>360</span></a>
        <nav aria-label="News categories">
          {Object.keys(sources).map((name) => (
            <a className={name === category ? 'active' : ''} href={`/?category=${name}`} key={name}>{name}</a>
          ))}
        </nav>
      </header>

      <section className="ticker"><strong>LIVE</strong><span>Updated every 15 minutes</span></section>

      <section className="hero">
        <p className="eyebrow">{category} / Latest</p>
        <h1>The world’s stories.<br /><em>One clear view.</em></h1>
      </section>

      {articles.length ? (
        <section className="grid">
          {articles.map((article, index) => (
            <article className={index === 0 ? 'card lead' : 'card'} key={article.id}>
              <div className="card-meta"><span>{article.category}</span><time>{article.published ? new Date(article.published).toLocaleString() : 'Just now'}</time></div>
              <h2><a href={article.link} target="_blank" rel="noopener noreferrer">{article.title}</a></h2>
              <p>{article.summary}</p>
              <a className="read" href={article.link} target="_blank" rel="noopener noreferrer">Read story ↗</a>
            </article>
          ))}
        </section>
      ) : (
        <section className="empty"><h2>Stories will appear shortly</h2><p>We’re refreshing global news feeds. Please try again in a moment.</p></section>
      )}

      <footer><span>© {new Date().getFullYear()} Keynews360</span><span>BBC News RSS • Updated every 15 minutes</span></footer>
    </main>
  );
}
