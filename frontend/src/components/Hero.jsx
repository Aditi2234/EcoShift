import { Link } from 'react-router-dom'

export default function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-8 px-6 py-6 md:grid-cols-2 md:py-20">
      <div>
        <h1 className="text-3xl font-bold sm:text-5xl">See waste? Report it.</h1>
        <p className="mt-4 text-gray-600">Snap a photo, pin the spot and track the cleanup.</p>
        <div className="mt-6 flex flex-wrap gap-4">
          <Link to="/login" className="rounded-full bg-green-700 px-6 py-3 text-white">Report waste</Link>
          <Link to="/about" className="rounded-full bg-gray-200 px-6 py-3">Learn more</Link>
        </div>
      </div>
      <div className="flex h-36 items-center justify-center rounded-3xl bg-gray-200 text-4xl md:h-80">🖼️</div>
    </section>
  )
}