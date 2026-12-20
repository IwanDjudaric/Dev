import { About } from '@/components/About'
import { AnchorScroll } from '@/components/AnchorScroll'
import { Contact } from '@/components/Contact'
import { Header } from '@/components/Header'
import { Hero } from '@/components/Hero'
import { LocaleProvider } from '@/components/LocaleProvider'
import { Reveal } from '@/components/Reveal'
import { WorkIndex } from '@/components/WorkIndex'

export default function Home() {
  return (
    <LocaleProvider>
      <div className="page">
        <Header />
        <main>
          <Hero />
          <WorkIndex />
          <About />
        </main>
        <Contact />
      </div>
      <Reveal />
      <AnchorScroll />
    </LocaleProvider>
  )
}
