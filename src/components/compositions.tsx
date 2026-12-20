/* Abstract compositions. Pure geometry: no text, no hooks.
   Shapes are either full ink (.k) or ink at 45% multiplied (.m), so an
   overlap produces a third, deeper ink without leaving the palette.
   Each composition has a wide variant (placed beside text on larger
   screens) and a narrow band (stacked between text on small screens);
   CSS shows one or the other. */
import styles from './compositions.module.css'

const svgProps = { 'aria-hidden': true, focusable: false } as const

/* Hero, ≥640px: a disc hangs from the bar; a second overprints it and
   drifts left as the hero scrolls away. 100 user units = one module. */
export function HeroComposition() {
  return (
    <div className={styles.heroBox}>
      <svg {...svgProps} className={styles.heroLg} viewBox="0 0 700 500">
        <line className={styles.edge} x1="0.5" y1="0" x2="0.5" y2="500" vectorEffect="non-scaling-stroke" />
        <circle className={`k ${styles.discA}`} cx="250" cy="200" r="200" />
        <circle className={`m ${styles.discB}`} cx="450" cy="275" r="200" />
      </svg>
      <svg {...svgProps} className={styles.heroMd} viewBox="0 0 560 400">
        <line className={styles.edge} x1="0.5" y1="0" x2="0.5" y2="400" vectorEffect="non-scaling-stroke" />
        <circle className={`k ${styles.discA}`} cx="200" cy="160" r="160" />
        <circle className={`m ${styles.discB}`} cx="360" cy="220" r="160" />
      </svg>
    </div>
  )
}

/* Hero, <640px: the same pair as a full-bleed band under the bar. */
export function HeroBand() {
  return (
    <div className={styles.heroBand}>
      <svg {...svgProps} viewBox="0 0 100 80">
        <circle className={`k ${styles.discA}`} cx="38" cy="34" r="34" />
        <circle className={`m ${styles.discB}`} cx="68" cy="42" r="34" />
      </svg>
    </div>
  )
}

/* About, ≥1024px: two quarter-discs rising from the page's left edge. */
export function AboutComposition() {
  return (
    <div className={styles.aboutBox}>
      <svg {...svgProps} viewBox="0 0 300 300" preserveAspectRatio="xMinYMax slice">
        <path className="k" d="M0 300 L0 40 A260 260 0 0 1 260 300 Z" />
        <path className="m" d="M100 300 L100 100 A200 200 0 0 1 300 300 Z" />
      </svg>
    </div>
  )
}

/* About, <1024px: the same idea as a band above the essay. */
export function AboutBand() {
  return (
    <div className={styles.aboutBand}>
      <svg {...svgProps} viewBox="0 0 100 40" preserveAspectRatio="none">
        <path className="k" d="M0 40 L0 0 A40 40 0 0 1 40 40 Z" />
        <path className="m" d="M16 40 L16 0 A40 40 0 0 1 56 40 Z" />
      </svg>
    </div>
  )
}

/* Contact, ≥640px: a half-disc rising over the horizon with a small paper
   sun resting on its shoulder. Still, by design: it is the end of the page. */
export function ContactComposition() {
  return (
    <div className={styles.contactBox}>
      <svg {...svgProps} viewBox="0 0 600 350">
        <path className={styles.rise} d="M50 350 A250 250 0 0 1 550 350 Z" />
        <circle className={styles.sun} cx="420" cy="75" r="50" />
      </svg>
    </div>
  )
}

export function ContactBand() {
  return (
    <div className={styles.contactBand}>
      <svg {...svgProps} viewBox="0 0 100 50">
        <path className={styles.rise} d="M32 50 A38 38 0 0 1 108 50 Z" />
        <circle className={styles.sun} cx="88" cy="10" r="6" />
      </svg>
    </div>
  )
}
