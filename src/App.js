import './App.css';
import { BrowserRouter, NavLink, Route, Routes } from 'react-router-dom';
import { siteContent } from './siteContent';

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Music', to: '/music' },
  { label: 'Videos', to: '/videos' },
  { label: 'Tour', to: '/tour' },
  { label: 'Merch', to: '/merch' },
  { label: 'Mailing List', to: '/mailing-list' },
];

function getYouTubeId(value) {
  if (!value) {
    return null;
  }

  if (/^[a-zA-Z0-9_-]{11}$/.test(value)) {
    return value;
  }

  try {
    const url = new URL(value);
    if (url.hostname.includes('youtu.be')) {
      return url.pathname.replace('/', '') || null;
    }
    return url.searchParams.get('v');
  } catch {
    return null;
  }
}

function App() {
  const videos = siteContent.videos
    .map((video) => {
      const videoId = getYouTubeId(video.url || video.id);
      if (!videoId) {
        return null;
      }

      return {
        ...video,
        id: videoId,
        watchUrl: `https://www.youtube.com/watch?v=${videoId}`,
        thumbnailUrl: `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`,
        fallbackThumbnailUrl: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
      };
    })
    .filter(Boolean);

  return (
    <BrowserRouter>
      <div className="site">
        <header className="top-nav">
          <img className="brand-logo" src={siteContent.brandLogoUrl} alt={`${siteContent.artistName} logo`} />
          <nav aria-label="Primary">
            <ul className="nav-list">
              {navItems.map((item) => (
                <li key={item.to}>
                  <NavLink to={item.to} className={({ isActive }) => (isActive ? 'active' : undefined)} end={item.to === '/'}>
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </header>

        <main className="page-wrap">
          <Routes>
            <Route
              path="/"
              element={
                <section className="hero-page">
                  <h2 className="page-title">Home</h2>
                  <img className="hero-image" src={siteContent.homeHeroImageUrl} alt={siteContent.homeHeroAlt} />
                </section>
              }
            />
            <Route
              path="/music"
              element={
                <section className="content-page">
                  <h2 className="page-title">Music</h2>
                  <ul className="music-list">
                    {siteContent.tracks.map((track) => (
                      <li key={track.title} className="music-item">
                        <img
                          className="music-item-image"
                          src={track.imageUrl || siteContent.musicCoverImageUrl}
                          alt={track.imageAlt || siteContent.musicCoverAlt}
                          loading="lazy"
                        />
                        <div className="music-item-content">
                          <h3>{track.title}</h3>
                          <a className="action-button" href={track.href} target="_blank" rel="noreferrer">
                            {track.linkLabel || 'LISTEN'}
                          </a>
                        </div>
                      </li>
                    ))}
                  </ul>
                </section>
              }
            />
            <Route
              path="/videos"
              element={
                <section className="content-page">
                  <h2 className="page-title">Videos</h2>
                  <ul className="video-grid">
                    {videos.map((video) => (
                      <li key={video.id} className="video-card">
                        <a className="video-thumb-link" href={video.watchUrl} target="_blank" rel="noreferrer">
                          <img
                            className="video-thumb"
                            src={video.thumbnailUrl}
                            alt={`${video.title} thumbnail`}
                            loading="lazy"
                            onError={(event) => {
                              event.currentTarget.onerror = null;
                              event.currentTarget.src = video.fallbackThumbnailUrl;
                            }}
                          />
                          <span className="video-play-pill">Watch</span>
                        </a>
                        <h3>{video.title}</h3>
                        <a className="action-button" href={video.watchUrl} target="_blank" rel="noreferrer">
                          Watch on YouTube
                        </a>
                      </li>
                    ))}
                  </ul>
                </section>
              }
            />
            <Route
              path="/tour"
              element={
                <section className="content-page">
                  <h2 className="page-title">Tour</h2>
                  {siteContent.tourEvents && siteContent.tourEvents.length > 0 ? (
                    <ul className="tour-list">
                      {siteContent.tourEvents.map((event) => (
                        <li key={`${event.date}-${event.city}-${event.venue}`} className="tour-item">
                          {event.imageUrl ? (
                            <img className="tour-item-image" src={event.imageUrl} alt={event.imageAlt || `${event.venue} poster`} />
                          ) : null}
                          <div className="tour-item-bottom">
                            <div className="tour-item-details">
                              <h3>{`${event.date} - ${event.city} - ${event.venue}`}</h3>
                            </div>
                            <a className="action-button" href={event.href} target="_blank" rel="noreferrer">
                              {event.linkLabel || 'Tickets'}
                            </a>
                          </div>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <h3>{siteContent.tourStatusText}</h3>
                  )}
                </section>
              }
            />
            <Route
              path="/merch"
              element={
                <section className="content-page">
                  <h2 className="page-title">Merch</h2>
                  <p>No merch available currently.</p>
                </section>
              }
            />
            <Route
              path="/mailing-list"
              element={
                <section className="content-page">
                  <h2 className="page-title">Mailing List</h2>
                  <a className="action-button cta-link" href={siteContent.mailingListUrl} target="_blank" rel="noreferrer">
                    Join the Mailing List
                  </a>
                  <form className="contact-form" action="/#" method="post">
                    <label htmlFor="newsletter-email">Email*</label>
                    <input id="newsletter-email" name="newsletterEmail" type="email" required />
                    <button type="submit">Subscribe</button>
                  </form>
                </section>
              }
            />
          </Routes>
        </main>

        <ul className="social-list">
          {siteContent.socials.map((social) => (
            <li key={social.label}>
              <a href={social.href} target="_blank" rel="noreferrer">
                {social.label}
              </a>
            </li>
          ))}
        </ul>

        <footer className="site-footer">
          Copyright © {siteContent.copyrightYear} {siteContent.artistName}
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
