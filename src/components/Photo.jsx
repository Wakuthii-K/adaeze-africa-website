// Image slot. With `src` it renders the photo at the given aspect ratio;
// `position` sets the crop focus (CSS object-position, e.g. '65% 50%').
// Without `src`, the striped placeholder from the design labelled with the intended subject.
export default function Photo({ src, alt = '', label, ratio, position, dark = false, style }) {
  const box = { aspectRatio: ratio, borderRadius: 2, ...style };
  if (src) {
    return <img src={src} alt={alt} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: position, display: 'block', ...box }} />;
  }
  return <div className={dark ? 'ph dark' : 'ph'} role="img" aria-label={label} style={box}>{label}</div>;
}
