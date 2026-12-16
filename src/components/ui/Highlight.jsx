/*
  Highlight
  Turns "plain *highlighted* text" into text where the *starred* words stand out.
*/
export default function Highlight({ text, className = 'text-accent' }) {
  return text.split(/(\*[^*]+\*)/).map((part, index) =>
    part.startsWith('*') ? (
      <span key={index} className={className}>
        {part.slice(1, -1)}
      </span>
    ) : (
      part
    ),
  )
}
