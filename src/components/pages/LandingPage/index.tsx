import { useHashScroll } from '../../../hooks/hashScroll/index.ts'
import { ApiOverviewSection } from '../../landing/ApiOverviewSection/index.tsx'
import { CampaignTypesSection } from '../../landing/CampaignTypesSection/index.tsx'
import { HeroSection } from '../../landing/HeroSection/index.tsx'
import { ProblemSection } from '../../landing/ProblemSection/index.tsx'
import { RoadmapSection } from '../../landing/RoadmapSection/index.tsx'
import { ServiceSection } from '../../landing/ServiceSection/index.tsx'
import { SiteFooter } from '../../landing/SiteFooter/index.tsx'
import { SiteHeader } from '../../landing/SiteHeader/index.tsx'

/** Landing page that presents the project. */
export function LandingPage() {
  useHashScroll()

  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <ProblemSection />
        <ServiceSection />
        <CampaignTypesSection />
        <RoadmapSection />
        <ApiOverviewSection />
      </main>
      <SiteFooter />
    </>
  )
}
