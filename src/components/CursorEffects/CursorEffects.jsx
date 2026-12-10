import { useEffect, useRef, useState } from 'react'
import './CursorEffects.css'

function CursorEffects() {
  const cursorRef = useRef(null)
  const [rippleKey, setRippleKey] = useState(0)

  useEffect(() => {
    const cursor = cursorRef.current
    const handlePointerMove = (event) => {
      cursor?.style.setProperty('--cursor-x', `${event.clientX}px`)
      cursor?.style.setProperty('--cursor-y', `${event.clientY}px`)
    }
    const handlePointerDown = (event) => {
      cursor?.style.setProperty('--ripple-x', `${event.clientX}px`)
      cursor?.style.setProperty('--ripple-y', `${event.clientY}px`)
      setRippleKey((current) => current + 1)
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    window.addEventListener('pointerdown', handlePointerDown)
    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerdown', handlePointerDown)
    }
  }, [])

  return <div className="cursor-effects" ref={cursorRef} aria-hidden="true"><span className="cursor-effects__orb" /><span className="cursor-effects__ring" />{rippleKey > 0 && <span className="cursor-effects__ripple" key={rippleKey} />}</div>
}

export default CursorEffects
