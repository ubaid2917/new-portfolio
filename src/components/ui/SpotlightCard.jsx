/*
  SpotlightCard
  A rounded card where a soft light and a glowing border follow the mouse.
  The look lives in the .spotlight-card styles in index.css; this component
  only tells the CSS where the mouse is.
  as: which HTML tag to render (div, article, li…)
*/
export default function SpotlightCard({ as: Tag = 'div', className = '', children, ...rest }) {
  const followMouse = (event) => {
    const box = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--spot-x', `${event.clientX - box.left}px`)
    event.currentTarget.style.setProperty('--spot-y', `${event.clientY - box.top}px`)
  }

  return (
    <Tag
      onPointerMove={followMouse}
      className={`spotlight-card relative overflow-hidden rounded-3xl border border-line bg-raised ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  )
}
