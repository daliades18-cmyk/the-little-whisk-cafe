import { CafeProvider } from '@/components/cafe-provider'
import { Contact } from '@/components/contact'
import { DrinkCustomizer } from '@/components/customizer/drink-customizer'
import { Favorites } from '@/components/favorites'
import { Footer } from '@/components/footer'
import { Gallery } from '@/components/gallery'
import { Hero } from '@/components/hero'
import { Menu } from '@/components/menu/menu'
import { MoodFinder } from '@/components/mood-finder'
import { Navbar } from '@/components/navbar'
import { OurStory } from '@/components/our-story'
import { Testimonials } from '@/components/testimonials'
import { TodaysSpecial } from '@/components/todays-special'

export default function Page() {
  return (
    <CafeProvider>
      <Navbar />
      <main>
        <Hero />
        <Favorites />
        <Menu />
        <TodaysSpecial />
        <DrinkCustomizer />
        <MoodFinder />
        <OurStory />
        <Gallery />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </CafeProvider>
  )
}
