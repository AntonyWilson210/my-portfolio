import { useEffect, useState } from 'react'
import { usePrefersReducedMotion } from './usePrefersReducedMotion'

const TYPE_SPEED = 68
const DELETE_SPEED = 34
const HOLD_TIME = 1750

export function useTypewriter(words) {
  const reducedMotion = usePrefersReducedMotion()
  const [wordIndex, setWordIndex] = useState(0)
  const [display, setDisplay] = useState(words[0] ?? '')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (reducedMotion || words.length === 0) {
      setDisplay(words[0] ?? '')
      setDeleting(false)
      setWordIndex(0)
      return undefined
    }

    const word = words[wordIndex % words.length]
    let delay = deleting ? DELETE_SPEED : TYPE_SPEED

    if (!deleting && display === word) delay = HOLD_TIME
    if (deleting && display.length === 0) delay = 320

    const timer = window.setTimeout(() => {
      if (!deleting) {
        if (display.length < word.length) {
          setDisplay(word.slice(0, display.length + 1))
        } else {
          setDeleting(true)
        }
      } else if (display.length > 0) {
        setDisplay(word.slice(0, display.length - 1))
      } else {
        setDeleting(false)
        setWordIndex((index) => (index + 1) % words.length)
      }
    }, delay)

    return () => window.clearTimeout(timer)
  }, [display, deleting, wordIndex, words, reducedMotion])

  return { display, reducedMotion }
}
