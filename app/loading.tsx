export default function Loading() {
  return (
    <main className="site-loader" aria-label="Loading">
      <div className="site-loader-shell">
        <div className="site-loader-mark" aria-hidden="true">
          <span>NL</span>
        </div>
        <div className="site-loader-copy">
          <p className="site-loader-label">Nayi Lahar</p>
          <h1>Preparing the next page</h1>
          <div className="site-loader-bar" aria-hidden="true">
            <span className="site-loader-bar-fill" />
          </div>
        </div>
      </div>
    </main>
  );
}
