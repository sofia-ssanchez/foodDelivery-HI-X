export default function BrandMark() {
  return (
    <span className="brand-lockup">
      <svg className="brand-symbol" viewBox="0 0 40 40" fill="none" aria-hidden="true">
        {[0, 72, 144, 216, 288].map((angle) => (
          <ellipse key={angle} cx="20" cy="11" rx="5" ry="9" transform={`rotate(${angle} 20 20)`} fill="currentColor" />
        ))}
        <circle cx="20" cy="20" r="3" fill="var(--color-forest-dark)" />
      </svg>
      <span>Five Leaf Clover<span className="brand-period">.</span></span>
    </span>
  );
}
