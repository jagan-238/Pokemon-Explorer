import './Loader.css';

export function Loader({ size = 'md', text = '' }) {
  return (
    <div className={`loader-wrap loader-${size}`}>
      <div className="loader-pokeball">
        <div className="pokeball-top" />
        <div className="pokeball-middle">
          <div className="pokeball-btn" />
        </div>
        <div className="pokeball-bottom" />
      </div>
      {text && <p className="loader-text">{text}</p>}
    </div>
  );
}

export function SkeletonCard() {
  return (
    <div className="skeleton-card">
      <div className="skeleton-header">
        <div className="skeleton-line short" />
      </div>
      <div className="skeleton-circle" />
      <div className="skeleton-body">
        <div className="skeleton-line medium" />
        <div className="skeleton-line short" />
      </div>
    </div>
  );
}

export function PageLoader({ text = 'Loading…' }) {
  return (
    <div className="page-loader">
      <Loader size="lg" text={text} />
    </div>
  );
}
