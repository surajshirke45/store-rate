export default function RatingBreakdownChart({ breakdown = [], totalRatings = 0 }) {
  const rows = [...breakdown].sort((a, b) => b.stars - a.stars);
  const maxCount = Math.max(...rows.map((r) => r.count), 1);

  if (!totalRatings) {
    return (
      <p className="rating-breakdown-empty">
        No ratings yet — the breakdown will appear once customers rate your store.
      </p>
    );
  }

  return (
    <div className="rating-breakdown">
      {rows.map(({ stars, count }) => {
        const pct = Math.round((count / totalRatings) * 100);
        const width = (count / maxCount) * 100;

        return (
          <div key={stars} className="rating-breakdown-row">
            <span className="rating-breakdown-label">{stars} ★</span>
            <div className="rating-breakdown-bar-track" aria-hidden="true">
              <div
                className="rating-breakdown-bar-fill"
                style={{ width: `${width}%` }}
              />
            </div>
            <span className="rating-breakdown-count">{count}</span>
            <span className="rating-breakdown-pct">{pct}%</span>
          </div>
        );
      })}
    </div>
  );
}
