import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Card from '../components/Card'

function Projects() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#F7F2EA] px-5 sm:px-8 py-12">
        <div className="max-w-6xl mx-auto">

          <p className="text-sm font-semibold text-[#A07858] mb-2">
            DISCOVER AND CREATE
          </p>

          <h1 className="text-3xl font-bold text-[#4A3028] mb-3">
            Explore Projects
          </h1>

          <p className="text-[#795548] mb-8">
            Discover ideas, connect with students and find projects to work on.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

            <Card
              title="TeamForge"
              description="A student collaboration platform to organise teams, projects and tasks."
              status="In Progress"
            />

            <Card
              title="Study Buddy"
              description="A learning platform for sharing study resources and connecting with peers."
              status="Planning"
            />

            <Card
              title="Campus Connect"
              description="An idea to help students discover campus activities and communities."
              status="Planning"
            />

          </div>
        </div>
      </main>

      <Footer />
    </>
  )
}

export default Projects