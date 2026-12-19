import { useEffect, useRef, useState } from 'react'

const pages = [
  { number: 1, label: 'Portada', alt: 'Feliz Navidad. De: Wendy. Para: Shassem <3. Una foto de Wendy y Shassem con suéteres navideños, enmarcada por acebo y un lazo rojo.' },
  { number: 2, label: 'La carta', alt: '¡Mi Shassem! ¡Feliz Navidad! Le doy gracias a Dios por la hermosa amistad que me ha dado contigo. Gracias por apoyar mis sueños y dejarme acompañarte en los tuyos. Gracias porque a pesar de estar a distancia, siempre nos acompañamos. ¡Te quiero mucho mucho MUCHO mi Shassem!' },
  { number: 3, label: 'Los recuerdos', alt: 'Gracias por los recuerdos de este año <3. Un collage de tres fotografías sobre un fondo de cuadros rojos, con lazos y bordes de encaje.' },
  { number: 4, label: 'Contraportada', alt: 'Describe aquí la imagen de la contraportada.' },
]

const littleStars = [[56, 73, 11], [130, 325, 8], [95, 550, 10], [545, 118, 11], [555, 685, 13], [650, 260, 8], [674, 553, 9], [1214, 129, 11], [1252, 388, 8], [1144, 507, 12], [1207, 659, 8], [189, 701, 8]]

function Spark({ className = '' }: { className?: string }) {
  return <svg aria-hidden="true" className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c1.3 8.3 3.7 10.7 12 12-8.3 1.3-10.7 3.7-12 12C10.7 15.7 8.3 13.3 0 12 8.3 10.7 10.7 8.3 12 0Z" /></svg>
}

function WinterBackdrop() {
  return (
    <>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(45deg,transparent_0_35px,#76332209_35px_36px),repeating-linear-gradient(-45deg,transparent_0_35px,#76332209_35px_36px)] [mask-image:radial-gradient(ellipse_at_center,transparent_18%,black_94%)]" />
      <svg aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full opacity-35 mix-blend-multiply" width="100%" height="100%">
        <filter id="paper-grain"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="3" stitchTiles="stitch" /></filter>
        <rect width="100%" height="100%" filter="url(#paper-grain)" opacity=".24" />
      </svg>
      <svg aria-hidden="true" className="pointer-events-none absolute inset-0 hidden h-full w-full md:block" viewBox="0 0 1320 790" preserveAspectRatio="xMidYMid slice">
        <defs>
          <g id="pine-twig" fill="none" stroke="currentColor" strokeLinecap="round">
            <path d="M0 0Q58-12 115-4" strokeWidth="1.3" />
            {Array.from({ length: 25 }, (_, i) => {
              const x = 7 + i * 4.15
              const y = -8 * Math.sin(i / 25 * Math.PI)
              const length = 22 * Math.sin((i + 3) / 31 * Math.PI)
              return <path key={i} d={`M${x} ${y}q${length * .54} ${-length * .65} ${length} ${-length} M${x} ${y}q${length * .63} ${length * .25} ${length * 1.22} ${length * .67}`} strokeWidth={i % 3 === 0 ? '1.1' : '.68'} />
            })}
          </g>
          <g id="sprig">
            <path d="M0 0Q72-32 152-129" fill="none" stroke="currentColor" strokeWidth="1.5" />
            {([[9, -5, -91, .96], [23, -12, -16, 1.12], [40, -23, -105, .86], [57, -36, -22, 1], [75, -51, -101, .79], [89, -65, -27, .83], [106, -83, -91, .62], [123, -103, -31, .66], [142, -119, -55, .53]]).map(([x, y, r, s]) => <use key={x} href="#pine-twig" transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} />)}
          </g>
          <g id="berry-sprig">
            <path d="M0 0Q24-30 57-37M22-22Q29-44 42-51M29-26Q50-20 67-22M44-33L60-51" fill="none" stroke="#77633d" />
            {[[57, -37], [42, -51], [67, -22], [60, -51]].map(([x, y]) => <g key={x}><circle cx={x} cy={y} r="4.4" fill="#963948" /><circle cx={x - 1} cy={y - 1.2} r=".85" fill="#e6ac8f" /></g>)}
          </g>
        </defs>
        <g className="text-[#596546]" opacity=".73">
          <use href="#sprig" transform="translate(1329 912) rotate(-64) scale(2.4)" />
          <use href="#sprig" transform="translate(1370 907) rotate(-107) scale(1.81)" />
          <use href="#sprig" transform="translate(-29 57) rotate(57) scale(1.35)" />
        </g>
        <use href="#berry-sprig" transform="translate(1313 766) rotate(-74) scale(2.25)" />
        <use href="#berry-sprig" transform="translate(1283 756) rotate(-132) scale(1.73)" />
        <use href="#berry-sprig" transform="translate(-14 130) rotate(40) scale(1.23)" />
        <g fill="#9a6e39">
          {littleStars.map(([x, y, size]) => <path key={x} transform={`translate(${x} ${y}) scale(${size / 12})`} d="M0-6Q1-1 6 0 1 1 0 6-1 1-6 0-1-1 0-6Z" />)}
        </g>
      </svg>
    </>
  )
}

function CardImage({ index, eager }: { index: number; eager: boolean }) {
  const [failed, setFailed] = useState(false)
  const page = pages[index]

  return failed ? (
    <div className="grid h-full place-content-center bg-[#244335] p-6 text-center text-[#ffefda]">
      <Spark className="mx-auto mb-4 size-5" />
      <p className="font-display text-3xl">{page.label}</p>
      <p className="mt-2 text-sm">No se pudo cargar la imagen.</p>
    </div>
  ) : <img src={`${import.meta.env.BASE_URL}card/${page.number}.png`} alt={page.alt} width="1429" height="2000" draggable={false} fetchPriority={eager ? 'high' : 'auto'} onError={() => setFailed(true)} className="block h-full w-full object-contain" />
}

export default function App() {
  const [position, setPosition] = useState<'front' | 'open' | 'back'>('front')
  const [animate, setAnimate] = useState(false)
  const forward = useRef<HTMLButtonElement>(null)
  const restart = useRef<HTMLButtonElement>(null)
  const moveFocus = useRef(false)
  const isOpen = position === 'open'
  const isBack = position === 'back'
  const motion = animate ? 'motion-safe:transition-[transform,width] motion-safe:duration-700 motion-safe:ease-[cubic-bezier(.45,.05,.2,1)]' : ''
  const face = 'absolute inset-0 overflow-hidden bg-[#294634] [-webkit-backface-visibility:hidden] backface-visibility:hidden'
  const turnTarget = 'absolute top-0 z-40 h-full w-1/2 cursor-pointer text-[#762632] outline-offset-4'

  function goTo(next: typeof position, turn = true) {
    moveFocus.current = true
    setAnimate(turn)
    setPosition(next)
  }

  useEffect(() => {
    if (!moveFocus.current) return
    moveFocus.current = false
    const target = isBack ? restart : forward
    target.current?.focus({ preventScroll: true })
  }, [isBack, position])

  return (
    <div lang="es" className="min-h-svh bg-[#6d212f] p-2 text-[#244236] sm:p-3.5">
      <div className="relative isolate flex min-h-[calc(100svh-16px)] flex-col overflow-hidden bg-[#f4ead4] bg-[radial-gradient(ellipse_at_56%_40%,#fff8e8_12%,#f4ead4_64%,#ead7b5_120%)] sm:min-h-[calc(100svh-28px)]">
        <WinterBackdrop />
        
        <header className="relative z-10 mx-auto flex w-[calc(100%-32px)] max-w-[1440px] flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-[#96754e]/45 py-4 text-[#682b32] sm:w-[calc(100%-72px)] sm:py-[19px] lg:w-[calc(100%-104px)]">
          <div className="flex items-center gap-2.5">
            <Spark className="size-4" />
            <span className="font-display text-[21px] leading-none font-semibold">Correo de Navidad</span>
          </div>
          <span className="font-mono text-sm tracking-[.16em] uppercase">Entrega especial❤️</span>
        </header>
        <main className="relative z-10 grid flex-1 grid-cols-[minmax(0,1fr)] items-center py-[clamp(4rem,9svh,6rem)]" aria-label="Tarjeta de Navidad">
          <div className="relative w-full min-w-0">
            <h1></h1>
            <div className={`relative left-1/2 aspect-[2858/2000] [perspective:2000px] ${motion} ${
                isOpen
                  ? 'w-[min(calc(100vw-40px),105svh,900px)] [transform:translateX(-50%)]'
                  : `w-[min(calc(200vw-96px),105svh,900px)] ${isBack ? '[transform:translateX(-25%)]' : '[transform:translateX(-75%)]'}`
              }`}>
              <div aria-hidden="true" className={`pointer-events-none absolute inset-y-0 left-1/2 z-20 w-1/2 origin-left [transform-style:preserve-3d] ${motion} ${position !== 'front' ? '[transform:rotateY(-180deg)]' : ''}`}>
                <div className={`${face} rounded-r-[2px] shadow-[0_15px_35px_#40241650]`}>
                  <CardImage index={0} eager />
                </div>
                <div className={`${face} rounded-l-[2px] shadow-[0_15px_35px_#40241645] [transform:rotateY(180deg)]`}>
                  <CardImage index={1} eager={false} />
                  <span className="absolute inset-y-0 right-0 w-[9%] bg-linear-to-l from-black/30 to-transparent" />
                </div>
              </div>

              <div aria-hidden="true" className={`pointer-events-none absolute inset-y-0 left-1/2 w-1/2 origin-left [transform-style:preserve-3d] ${motion} ${isBack ? 'z-30 [transform:rotateY(-180deg)]' : 'z-10'}`}>
                <div className={`${face} rounded-r-[2px] shadow-[0_15px_35px_#40241645]`}>
                  <CardImage index={2} eager={false} />
                  <span className="absolute inset-y-0 left-0 w-[9%] bg-linear-to-r from-black/35 to-transparent" />
                </div>
                <div className={`${face} rounded-l-[2px] shadow-[0_15px_35px_#40241650] [transform:rotateY(180deg)]`}>
                  <CardImage index={3} eager />
                </div>
              </div>

              {isOpen && <button type="button" className={`${turnTarget} left-0`} aria-label="Cerrar hacia la portada" onClick={() => goTo('front')} />}
              {!isBack && <button ref={forward} type="button" className={`${turnTarget} left-1/2`} aria-label={isOpen ? 'Pasar a la contraportada' : 'Abrir la tarjeta'} onClick={() => goTo(isOpen ? 'back' : 'open')} />}
            </div>

            {isBack && (
              <button ref={restart} type="button" onClick={() => goTo('front', false)} className="absolute top-full left-1/2 mt-4 min-h-11 w-max x-w-[calc(100%-2rem)] -translate-x-1/2 rounded-[2px] bg-[#762632] px-5 py-2 text-sm font-medium text-[#fff5df] shadow-[0_3px_0_#4f1822] transition-colors hover:bg-[#60202b]">
                Volver a a la portada
              </button>
            )}
          </div>
          <p className="sr-only" aria-live="polite">
            {isBack ? 'Contraportada' : isOpen ? `${pages[1].alt} ${pages[2].alt}` : pages[0].alt}
          </p>
        </main>
      </div>
    </div>
  )
}
