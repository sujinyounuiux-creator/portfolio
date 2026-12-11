import { AscloGallery } from '../components/AscloGallery'
import { ContactCTA } from '../components/ContactCTA'
import { FeaturedWorks } from '../components/FeaturedWorks'
import { HeroSection } from '../components/HeroSection'
import { VolunteerWork } from '../components/VolunteerWork'
import { site } from '../data/site'
import { usePageMeta } from '../hooks/usePageMeta'

// hero → volunteer work (Rizsq social design) → featured works → ASCLO gallery → contact
export function HomePage() {
  usePageMeta(
    null,
    `${site.name} is a graphic and UX/UI designer in ${site.location}. Social media design for Rizsq, and case studies: BCA Website Redesign, Open Door Yoga, PROFITKEY and LastCow.`,
  )

  return (
    <>
      <HeroSection />
      <VolunteerWork />
      <FeaturedWorks />
      <AscloGallery />
      <ContactCTA />
    </>
  )
}
