import { Link } from 'react-router-dom'

function Hero() {
  return (
    <section className="bg-[#E8DCCB] px-6 py-20 text-center">

      <p className="text-[#795548] font-semibold text-sm mb-4">
        A SPACE TO CREATE AND COLLABORATE
      </p>

      <h1 className="text-3xl sm:text-5xl font-bold text-[#4A3028] mb-5">
        Build Projects Together
      </h1>

      <p className="text-[#795548] max-w-xl mx-auto mb-8 leading-relaxed">
        Bring your ideas to life, find teammates and manage
        your student projects with TeamForge.
      </p>

      <Link
        to="/projects"
        className="inline-block bg-[#795548] text-white px-7 py-3 rounded-md hover:bg-[#4A3028]"
      >
        Explore Projects
      </Link>

    </section>
  )
}

export default Hero