import {
  cloneElement,
  isValidElement,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactElement,
  type ReactNode,
} from "react"

type AppearMode = "spring" | "tween"

type AppearTextProps = {
  text: string
  as?: "span" | "h1" | "h2" | "h3" | "h4" | "p"
  className?: string
  style?: CSSProperties
  startDelay?: number
  trigger?: "onMount" | "onInView"
  mode?: AppearMode
  stagger?: number
  duration?: number
  blur?: boolean
}

function splitWords(text: string) {
  return text.split(/(\s+)/)
}

/**
 * Framer "appear" character effect — exact params from the published site:
 * from: opacity .001, blur(10px), y:10
 * transition: delay .05 stagger, duration .4, ease cubic-bezier(.44,0,.56,1) or spring bounce:0
 */
export function AppearText({
  text,
  as: Tag = "span",
  className,
  style,
  startDelay = 0,
  trigger = "onInView",
  mode = "tween",
  stagger = 0.05,
  duration = 0.4,
  blur = true,
}: AppearTextProps) {
  const rootRef = useRef<HTMLElement | null>(null)
  const [play, setPlay] = useState(trigger === "onMount")

  useEffect(() => {
    if (trigger === "onMount") {
      setPlay(true)
      return
    }
    const root = rootRef.current
    if (!root) return

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPlay(true)
          io.disconnect()
        }
      },
      { threshold: 0.2 },
    )
    io.observe(root)
    return () => io.disconnect()
  }, [trigger])

  let charIndex = 0

  return (
    <Tag
      ref={rootRef as never}
      className={className}
      style={style}
      aria-label={text}
    >
      {splitWords(text).map((chunk, i) => {
        if (/^\s+$/.test(chunk)) {
          return <span key={`s-${i}`}>{"\u00A0"}</span>
        }
        return (
          <span
            key={`w-${i}`}
            className="word"
            style={{ whiteSpace: "nowrap" }}
          >
            {[...chunk].map((ch, j) => {
              const delay = startDelay + charIndex * stagger
              charIndex += 1
              return (
                <span
                  key={`${i}-${j}`}
                  className={`char${play ? " char-play" : ""}${blur ? "" : " char-no-blur"}`}
                  aria-hidden
                  style={{
                    animationDuration: `${duration}s`,
                    animationDelay: play ? `${delay}s` : undefined,
                    animationTimingFunction:
                      mode === "spring"
                        ? "cubic-bezier(0.22, 1, 0.36, 1)"
                        : "cubic-bezier(0.44, 0, 0.56, 1)",
                  }}
                >
                  {ch}
                </span>
              )
            })}
          </span>
        )
      })}
    </Tag>
  )
}

type FadeUpProps = {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
  duration?: number
  contents?: boolean
}

export function FadeUp({
  children,
  className,
  delay = 0.1,
  y = 50,
  duration = 1,
  contents = false,
}: FadeUpProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [play, setPlay] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPlay(true)
      return
    }

    const target = contents
      ? ((el.firstElementChild as HTMLElement | null) ?? el)
      : el
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPlay(true)
          io.disconnect()
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    )
    io.observe(target)
    return () => io.disconnect()
  }, [contents])

  const vars = {
    "--fade-delay": `${delay}s`,
    "--fade-duration": `${duration}s`,
    "--fade-y": `${y}px`,
  } as CSSProperties

  if (contents && isValidElement(children)) {
    const child = children as ReactElement<{ className?: string; style?: CSSProperties }>
    return (
      <div ref={ref} style={{ display: "contents" }}>
        {cloneElement(child, {
          className: `${child.props.className ?? ""} fade-up${play ? " fade-up-play" : ""}`,
          style: { ...child.props.style, ...vars },
        })}
      </div>
    )
  }

  return (
    <div
      ref={ref}
      className={`${className ?? ""} fade-up${play ? " fade-up-play" : ""}`}
      style={vars}
    >
      {children}
    </div>
  )
}

type CounterProps = {
  start: number
  end: number
  suffix?: string
  prefix?: string
  duration?: number
  className?: string
}

export function AnimatedCounter({
  start,
  end,
  suffix = "",
  prefix = "",
  duration = 2,
  className,
}: CounterProps) {
  const ref = useRef<HTMLHeadingElement>(null)
  const [value, setValue] = useState(start)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    let raf = 0
    let startTime = 0
    let started = false

    const easeOut = (t: number) => 1 - Math.pow(1 - t, 3)

    const tick = (now: number) => {
      if (!startTime) startTime = now
      const t = Math.min(1, (now - startTime) / (duration * 1000))
      setValue(Math.round(start + (end - start) * easeOut(t)))
      if (t < 1) raf = requestAnimationFrame(tick)
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          started = true
          raf = requestAnimationFrame(tick)
          io.disconnect()
        }
      },
      { threshold: 0.5 },
    )
    io.observe(el)

    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [start, end, duration])

  return (
    <h3 ref={ref} className={className}>
      {prefix}
      {value}
      {suffix}
    </h3>
  )
}

type MarqueeProps = {
  children: ReactNode
  className?: string
  duration?: number
  reverse?: boolean
}

export function Marquee({
  children,
  className,
  duration = 40,
  reverse = false,
}: MarqueeProps) {
  return (
    <div
      className={`css-marquee${reverse ? " css-marquee-reverse" : ""} ${className ?? ""}`}
      style={{ "--marquee-duration": `${duration}s` } as CSSProperties}
    >
      <div className="marquee-track">
        {children}
        {children}
      </div>
    </div>
  )
}
