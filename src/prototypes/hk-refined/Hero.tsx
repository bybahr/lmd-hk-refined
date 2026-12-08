import { useRef, useState } from 'react'
import { slides, ui, type Lang } from './content'
import { Arrow } from './Header'

const DUR = 6500

export function Hero({ lang }: { lang: Lang }) {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const startX = useRef<number | null>(null)
  const n = slides.length
  const go = (d: number) => setI((v) => (v + d + n) % n)
  const s = slides[i]
  const rtl = lang === 'ar'

  return (
    <section
      id="top"
      aria-roledescription="carousel"
      aria-label={lang === 'en' ? 'Landmark projects' : 'مشاريع بارزة'}
      className={`relative ${paused ? 'hkr-paused' : ''}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        className="relative aspect-[4/3] w-full overflow-hidden bg-[#0d1a1f] sm:aspect-[16/9] lg:aspect-auto lg:h-[calc(100svh-116px)] lg:max-h-[860px] lg:min-h-[560px]"
        onPointerDown={(e) => (startX.current = e.clientX)}
        onPointerUp={(e) => {
          if (startX.current == null) return
          const dx = e.clientX - startX.current
          if (Math.abs(dx) > 50) go((dx < 0 ? 1 : -1) * (rtl ? -1 : 1))
          startX.current = null
        }}
      >
        {slides.map((sl, k) => (
          <img
            key={sl.img}
            src={sl.img}
            alt={k === i ? sl.title[lang] : ''}
            aria-hidden={k !== i}
            draggable={false}
            style={{ objectPosition: sl.pos ?? '50% 50%' }}
            className={`absolute inset-0 h-full w-full select-none object-cover transition-opacity duration-[1100ms] ease-out ${
              k === i ? 'hkr-kb z-[1] opacity-100' : 'opacity-0'
            }`}
          />
        ))}
      </div>

      {/* caption: a white block cut into the photo's lower corner, never text on the image */}
      <div className="relative bg-white lg:absolute lg:bottom-0 lg:start-0 lg:z-[2] lg:w-[min(600px,46vw)]">
        <div className="ps-5 pe-5 pt-6 pb-7 md:ps-10 md:pe-10 lg:pe-12 lg:pt-9 lg:pb-9 xl:ps-[max(56px,calc((100vw-1360px)/2+56px))]">
          <div key={i} className="hkr-fadeup">
            <p className="text-[13px] text-[var(--mute)]">{s.place[lang]}</p>
            <h1 className="hkr-display mt-2.5 text-[20px] uppercase sm:text-[24px] lg:text-[26px]">{s.title[lang]}</h1>
            <p className="mt-3 text-[14.5px] text-[var(--mute)]" dir="auto">{s.spec[lang]}</p>
          </div>

          <div className="mt-7 flex items-center gap-6">
            <a href="#cases" className="hkr-link">
              <span className="hkr-rule" />
              {ui.viewCase[lang]}
            </a>
            <div className="ms-auto flex items-center gap-1">
              <button type="button" aria-label={ui.prev[lang]} onClick={() => go(-1)} className="grid h-10 w-10 place-items-center rounded-[3px] border border-[var(--line)] hover:border-[var(--ink)]">
                <Arrow back />
              </button>
              <button type="button" aria-label={ui.next[lang]} onClick={() => go(1)} className="grid h-10 w-10 place-items-center rounded-[3px] border border-[var(--line)] hover:border-[var(--ink)]">
                <Arrow />
              </button>
            </div>
          </div>

          <div className="mt-6 flex gap-2" role="tablist">
            {slides.map((sl, k) => (
              <button
                key={sl.img}
                type="button"
                role="tab"
                aria-selected={k === i}
                aria-label={`${k + 1}. ${sl.title[lang]}`}
                onClick={() => setI(k)}
                className="group relative h-6 flex-1"
              >
                <span className="absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 bg-[var(--line)] group-hover:bg-[#c9d1d1]" />
                {k < i && <span className="absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 bg-[var(--ink)]" />}
                {k === i && (
                  <span
                    key={`p${i}`}
                    className="hkr-progress absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 bg-[var(--red)]"
                    style={{ ['--dur' as string]: `${DUR}ms` }}
                    onAnimationEnd={() => go(1)}
                  />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
