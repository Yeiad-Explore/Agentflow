import Hero from '@/components/Hero'
import ProblemStatement from '@/components/ProblemStatement'
import Features from '@/components/Features'
import UseCases from '@/components/UseCases'
import CTASection from '@/components/CTASection'

export default function Home() {
  return (
    <main className="w-full">
      <Hero />
      <ProblemStatement />
      <Features />
      <UseCases />
      <CTASection />
    </main>
  )
}
