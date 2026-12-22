import { useEffect, useRef, useState } from 'react'

export default function Reveal({
  as = 'div',
  delay = 0,
  className = '',
  children,
  ...rest
}) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return true
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })

  useEffect(() => {
    if (visible) return
    const node = ref.current
    if (!node || typeof IntersectionObserver === 'undefined') {
      setVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true)
            observer.unobserve(node)
            break
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -36px 0px' }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [visible])

  const Tag = as
  const style = delay ? { '--reveal-delay': `${delay}ms` } : undefined

  return (
    <Tag
      ref={ref}
      data-visible={visible ? 'true' : 'false'}
      style={style}
      className={`enrise-reveal ${className}`.trim()}
      {...rest}
    >
      {children}
    </Tag>
  )
}
