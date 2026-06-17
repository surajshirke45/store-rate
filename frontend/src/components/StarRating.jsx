import { useState } from 'react';

export function StarInput({ value, onChange }) {
  const [hovered, setHovered] = useState(0);

  return (
    <div className="star-rating">
      {[1, 2, 3, 4, 5].map((n) => (
        <span
          key={n}
          className={`star${(hovered || value) >= n ? ' filled' : ''}`}
          onMouseEnter={() => setHovered(n)}
          onMouseLeave={() => setHovered(0)}
          onClick={() => onChange(n)}
        >★</span>
      ))}
      {value > 0 && <span style={{ fontSize: 13, color: '#6b7280', marginLeft: 4 }}>{value}/5</span>}
    </div>
  );
}

export function StarDisplay({ value, size = 'normal' }) {
  const v = parseFloat(value) || 0;
  return (
    <div className={`star-rating star-display${size === 'lg' ? ' star-lg' : ''}`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <span key={n} className={`star readonly${v >= n ? ' filled' : v >= n - 0.5 ? ' filled' : ''}`}
          style={{ fontSize: size === 'lg' ? 22 : 14 }}>★</span>
      ))}
      <span style={{ fontSize: 13, color: '#6b7280', marginLeft: 4, fontWeight: 600 }}>
        {v > 0 ? v.toFixed(1) : 'No ratings'}
      </span>
    </div>
  );
}
