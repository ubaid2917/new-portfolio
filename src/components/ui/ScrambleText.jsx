/*
  ScrambleText
  On hover the letters turn into random characters and settle back
  into the real text from left to right.
*/
import { useRef, useState } from 'react'

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ#%&*+/<>'

export default function ScrambleText({ text, className = '' }) {
  const [output, setOutput] = useState(text)
  const timer = useRef(null)

  const scramble = () => {
    let frame = 0
    clearInterval(timer.current)
    timer.current = setInterval(() => {
      frame += 1
      const revealed = Math.floor(frame / 2)
      setOutput(
        text
          .split('')
          .map((char, index) => {
            if (char === ' ' || index < revealed) return char
            return CHARS[Math.floor(Math.random() * CHARS.length)]
          })
          .join(''),
      )
      if (revealed >= text.length) clearInterval(timer.current)
    }, 30)
  }

  return (
    <span onMouseEnter={scramble} className={className} aria-label={text}>
      <span aria-hidden>{output}</span>
    </span>
  )
}
