import Hero from '../components/Hero'
import Card from '../components/Card'

export default function Home() {
  return (
    <main>
      <Hero />
      <section className="mx-auto grid max-w-6xl gap-4 px-4 py-6 sm:grid-cols-3 sm:gap-10 sm:px-6 sm:py-12">
        <Card title="Report waste" description="Upload a photo and pin the location." image="https://placehold.co/600x300?text=+" action="Report now" />
        <Card title="AI waste scan" description="Identify the waste type from a photo." image="https://placehold.co/600x300?text=+" action="Try scan" />
        <Card title="Track cleanup" description="Follow your report until it is cleared." image="https://placehold.co/600x300?text=+" action="View status" />
      </section>
    </main>
  )
}