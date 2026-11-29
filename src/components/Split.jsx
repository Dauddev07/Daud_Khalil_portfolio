/* Text splitting helpers used by the GSAP animations. */

// One inline-block span per character, so each letter can slide in on its own.
export function Chars({ text, className }) {
  return (
    <span className={className}>
      {[...text].map((c, i) => (
        <span key={i} style={{ display: 'inline-block' }}>
          {c === ' ' ? ' ' : c}
        </span>
      ))}
    </span>
  )
}

// One span per word, so a paragraph can light up word by word on scroll.
export function Words({ text }) {
  return text.split(/(\s+)/).map((w, i) =>
    w.trim() ? (
      <span key={i} className="wd">
        {w}
      </span>
    ) : (
      w
    ),
  )
}
