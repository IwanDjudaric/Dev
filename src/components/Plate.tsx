/* One small abstract plate per project, drawn from what the project is.
   viewBox 4×4; hover motions live in Plate.module.css. */
import type { CSSProperties } from 'react'
import type { ProjectId } from '@/content/copy'
import styles from './Plate.module.css'

/* Media Downloader: an audio waveform standing on a baseline. */
const WAVE = [1.1, 1.9, 2.5, 1.5, 2.1, 1.2, 0.7]

export function Plate({ variant }: { variant: ProjectId }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 4 4"
      className={`${styles.plate} plate`}
    >
      {variant === 'ice' && (
        // A sun sinking into ice that melts shorter with each layer.
        <>
          <circle className={`k ${styles.sun}`} cx="2.75" cy="2.1" r=".7" />
          <rect className={`m ${styles.melt}`} x=".5" y="2.5" width="3" height=".3" />
          <rect className={`m ${styles.melt}`} x=".5" y="2.95" width="2.2" height=".3" />
          <rect className={`m ${styles.melt}`} x=".5" y="3.4" width="1.4" height=".3" />
        </>
      )}
      {variant === 'downloader' && (
        // On hover the waveform settles down into the line: saved.
        <>
          <rect className="k" x=".5" y="3.1" width="3" height=".3" />
          {WAVE.map((h, i) => (
            <rect
              key={i}
              className={`m ${styles.wave}`}
              style={{ '--d': `${i * 40}ms` } as CSSProperties}
              x={0.5 + i * 0.45}
              y={3.3 - h}
              width=".3"
              height={h}
            />
          ))}
        </>
      )}
      {variant === 'court' && (
        // A padel court, its net, and a ball that crosses over on hover.
        <>
          <rect className="m" x=".5" y=".75" width="3" height="2.5" />
          <rect className="k" x="1.94" y=".45" width=".12" height="3.1" />
          <circle className={`m ${styles.ball}`} cx="2.9" cy="1.4" r=".28" />
        </>
      )}
      {variant === 'ar' && (
        // A t-shirt laid over a camera frame; hover drags and resizes it.
        <>
          <rect className="m" x=".5" y=".7" width="3" height="2.6" />
          <g className={styles.shirt}>
            <rect className="k" x="1.15" y="1.1" width="1.7" height=".45" />
            <rect className="k" x="1.5" y="1.1" width="1" height="1.6" />
          </g>
        </>
      )}
      {variant === 'motionhand' && (
        // A bowl and a column of marbles dropping into it.
        <>
          <path className="k" d="M0.6 2.6 A1.4 1.4 0 0 0 3.4 2.6 Z" />
          <circle className={`m ${styles.drop}`} cx="2" cy=".55" r=".3" />
          <circle className={`m ${styles.drop}`} cx="2" cy="1.3" r=".3" />
          <circle className="m" cx="2" cy="2.45" r=".3" />
        </>
      )}
    </svg>
  )
}
