import { Fragment, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import './hero.css'
import { NewsletterForm } from '@/components/shared/NewsletterForm'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import {
  FLAVOUR_COLOURS,
  HERO_ART,
  HOLD_MS,
  TURN_MS,
  bowlPose,
  cubicBezier,
  heroLayout,
  mixHex,
  type Layout,
  type Pos,
} from '@/lib/carousel'
import { taglines } from '@/lib/data/content'
import { site } from '@/lib/data/site'
import { gsap, useGSAP } from '@/lib/gsap'
import { showNotifySignup } from '@/lib/launch'
import { STAGGER } from '@/lib/motion'

// The spec's turn easing: cubic-bezier(0.42, 0, 0.58, 1), Figma's "ease in and out".
const ease = cubicBezier(0.42, 0, 0.58, 1)
const settle = (promise: Promise<unknown>) => promise.catch(() => undefined)

export function Hero() {
  const scope = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const [ready, setReady] = useState(false)

  useGSAP(
    () => {
      if (reduced) return
      gsap.from('[data-hero-fade]', {
        y: 16,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        stagger: STAGGER,
        delay: 0.2,
      })
    },
    { scope, dependencies: [reduced] },
  )

  useEffect(() => {
    const section = scope.current
    const stage = stageRef.current
    if (!section || !stage) return

    const q = <T extends HTMLElement>(sel: string) => stage.querySelector<T>(sel) as T
    const ring = q('.hero-ring')
    const ringShadow = q('.hero-ring-shadow')
    const title = q('.hero-title')
    const titleText = q<HTMLSpanElement>('.hero-title > span')
    const eyebrow = q('.hero-eyebrow')
    const flavour = q<HTMLParagraphElement>('.hero-flavour')
    const buy = q('.hero-buy')
    const notify = stage.querySelector<HTMLElement>('.hero-notify')
    const coupes = HERO_ART.bowls.map((_, i) => ({
      img: q<HTMLImageElement>(`.hero-coupe[data-bowl="${i}"]`),
      shadow: q(`.hero-coupe-shadow[data-bowl="${i}"]`),
    }))
    const propEls = Array.from({ length: 5 }, (_, i) => q(`.hero-prop[data-prop="${i}"]`))

    // Reduced motion: the same flavours and colours, switched every 3 s with no turn.
    const hold = reduced ? 3000 : HOLD_MS
    const turn = reduced ? 1 : TURN_MS

    const measure = (): Layout => {
      const r = section.getBoundingClientRect()
      return heroLayout(r.width, r.height)
    }
    let L = measure()
    let p = 0
    let shownName = ''
    const px = (n: number) => `${n * L.u}px`

    const place = (el: HTMLElement, pos: Pos) => {
      el.style.left = px(pos.x)
      el.style.top = px(pos.y)
      el.style.width = pos.w === undefined ? '' : px(pos.w)
    }

    // Sizes and fixed positions. Runs on mount and on every resize.
    const applyLayout = () => {
      const { u } = L
      const D = L.ringD
      const ro = (D / 2) * u
      const ri = ro * (354 / 462.5)
      section.style.setProperty('--u', `${u}px`)
      section.style.setProperty('--sw', String(L.sw))
      section.style.setProperty('--sh', String(L.sh))
      section.toggleAttribute('data-portrait', L.portrait)

      ring.style.width = ring.style.height = `${D * u}px`
      ringShadow.style.width = ringShadow.style.height = `${D * u}px`
      const k = D / (2 * 462.5)
      ring.style.backgroundSize = `${1024 * k * u}px ${1024 * k * u}px`
      ring.style.backgroundPosition = `${(D / 2 - 507.5 * k) * u}px ${(D / 2 - 502.5 * k) * u}px`
      const mask = `radial-gradient(circle closest-side, transparent ${ri - 1}px, #000 ${ri + 0.5}px, #000 ${ro - 1.5}px, transparent ${ro}px)`
      ring.style.setProperty('mask-image', mask)
      ring.style.setProperty('-webkit-mask-image', mask)
      ringShadow.style.background = `radial-gradient(circle closest-side, transparent ${ri - 10 * u}px, rgba(25, 12, 45, 0.16) ${ri + 6 * u}px, rgba(25, 12, 45, 0.16) ${ro - 4 * u}px, transparent ${ro + 14 * u}px)`
      ringShadow.style.transform = `translate(${px(L.cx - D / 2)}, ${px(L.cy - D / 2 + 10)})`

      for (const { img, shadow } of coupes) {
        img.style.width = img.style.height = px(L.big / 0.985)
        shadow.style.width = shadow.style.height = px(1.12 * L.big)
      }

      propEls.forEach((el, i) => {
        const prop = L.props[i]
        if (!prop) return
        const [bx, by, bw, bh] = prop.box
        const s = prop.w / bw
        el.style.width = px(prop.w)
        el.style.height = px(bh * s)
        el.style.backgroundSize = `${px(1024 * s)} ${px(688 * s)}`
        el.style.backgroundPosition = `${px(-bx * s)} ${px(-by * s)}`
        el.style.transform = `translate(${px(prop.x)}, ${px(prop.y)}) rotate(${prop.rot}deg)`
      })

      place(eyebrow, L.eyebrow)
      place(flavour, L.flavour)
      place(buy, L.buy)
      if (notify) place(notify, L.notify)
      place(title, L.title)
      // Fit the word to its width: measure at 100px, then scale. Needs the font loaded first.
      title.style.fontSize = '100px'
      const measured = titleText.getBoundingClientRect().width
      title.style.fontSize = `${(100 * L.titleFit * u) / measured}px`
    }

    // One frame: the ring turns by p, each bowl moves on its arc, and the colours and name follow.
    const render = () => {
      const { u } = L
      const k = Math.floor(p)
      const t = p - k // already eased, because p is
      const cur = k % 5
      const next = (k + 1) % 5
      const from = FLAVOUR_COLOURS[cur]
      const to = FLAVOUR_COLOURS[next]
      if (!from || !to) return

      section.style.setProperty('--bg', mixHex(from.bg, to.bg, t))
      section.style.setProperty('--ink', mixHex(from.ink, to.ink, t))

      // The old name fades up and out in the first half of the turn; the new one rises in after.
      const outgoing = t < 0.5
      const name = taglines[outgoing ? cur : next] ?? ''
      if (name !== shownName) {
        flavour.textContent = name
        shownName = name
      }
      flavour.style.opacity = String(outgoing ? 1 - 2 * t : 1 - 2 * (1 - t))
      flavour.style.transform = `translateY(${(outgoing ? -2 * t : 2 * (1 - t)) * 8 * u}px)`

      const D = L.ringD
      ring.style.transform = `translate(${px(L.cx - D / 2)}, ${px(L.cy - D / 2)}) rotate(${p * 72}deg)`

      const shadowSize = 1.12 * L.big
      coupes.forEach(({ img, shadow }, i) => {
        const pose = bowlPose(i, p, L)
        const size = L.big / 0.985
        img.style.transform = `translate(${px(pose.x - size / 2)}, ${px(pose.y - size / 2)}) scale(${pose.scale}) rotate(${pose.rot}deg)`
        img.style.zIndex = String(pose.z)
        shadow.style.transform = `translate(${px(pose.x - shadowSize / 2)}, ${px(pose.y + 0.05 * L.big * pose.scale - shadowSize / 2)}) scale(${pose.scale})`
        shadow.style.zIndex = String(pose.z - 1)
      })
    }

    const onResize = () => {
      L = measure()
      applyLayout()
      render()
    }

    // Each step: hold, then turn. The clock is reset when the tab was hidden, so it resumes on a hold.
    let raf = 0
    let phaseStart = -1
    let last = 0
    let step = 0
    const frame = (now: number) => {
      if (phaseStart < 0) phaseStart = last = now
      if (now - last > 250) phaseStart = now
      last = now
      if (now - phaseStart >= hold + turn) {
        step = (step + 1) % 5
        phaseStart += hold + turn
      }
      const e = now - phaseStart
      p = e < hold ? step : step + ease(Math.min(1, (e - hold) / turn))
      render()
      raf = requestAnimationFrame(frame)
    }

    let cancelled = false
    onResize()
    window.addEventListener('resize', onResize)

    // Wait for the fonts (the title is fitted to its width) and the images, then reveal and start.
    const preload = (src: string) => {
      const img = new Image()
      img.src = src
      return img.decode()
    }
    Promise.all([
      settle(document.fonts.load("100px 'Dela Gothic One'")),
      settle(document.fonts.load("600 20px 'Archivo'")),
      settle(document.fonts.load("700 20px 'Archivo'")),
      ...coupes.map(({ img }) => settle(img.decode())),
      settle(preload(HERO_ART.ring)),
      settle(preload(HERO_ART.props)),
    ]).then(() => {
      if (cancelled) return
      onResize()
      setReady(true)
      raf = requestAnimationFrame(frame)
    })

    return () => {
      cancelled = true
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
    }
  }, [reduced])

  return (
    <section ref={scope} aria-labelledby="hero-title" className={`hero${ready ? ' is-ready' : ''}`}>
      <div className="hero-waves" aria-hidden="true" />
      <div className="hero-stage" ref={stageRef}>
        <div className="hero-ring-shadow hero-art" />
        <div className="hero-ring hero-art" style={{ backgroundImage: `url(${HERO_ART.ring})` }} />
        <h1 id="hero-title" className="hero-title hero-art">
          <span>{site.name}</span>
        </h1>
        {HERO_ART.bowls.map((src, i) => (
          <Fragment key={src}>
            <div className="hero-coupe-shadow hero-art" data-bowl={i} />
            <img
              className="hero-coupe hero-art"
              data-bowl={i}
              src={src}
              alt=""
              crossOrigin="anonymous"
              draggable={false}
            />
          </Fragment>
        ))}
        {Array.from({ length: 5 }, (_, i) => (
          <div
            key={i}
            className="hero-prop hero-art"
            data-prop={i}
            aria-hidden="true"
            style={{ backgroundImage: `url(${HERO_ART.props})` }}
          />
        ))}
        <div className="hero-eyebrow" data-hero-fade>
          {site.address.locality}
        </div>
        <p className="hero-flavour">{taglines[0]}</p>
        <Link to="/menu" className="hero-buy" data-hero-fade>
          View the menu
        </Link>
        {showNotifySignup(site.launchMode) && (
          <div className="hero-notify" data-hero-fade>
            <p className="hero-notify-title">Almost ready</p>
            <NewsletterForm variant="notify" className="mt-3" />
          </div>
        )}
      </div>
      <div className="hero-vignette" aria-hidden="true" />
    </section>
  )
}
