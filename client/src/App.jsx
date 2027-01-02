import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Card from './components/Card'
import Footer from './components/Footer'

import Projects from './pages/Projects'
import Dashboard from './pages/Dashboard'
import Login from './pages/Login'

function Home() {
  return (
    <>
      <Navbar />

      <Hero />

      <main className="max-w-6xl mx-auto px-5 sm:px-8 py-12">

        <p className="text-sm font-semibold text-[#A07858] mb-2">
          MADE FOR STUDENT TEAMS
        </p>

        <h2 className="text-2xl font-bold text-[#4A3028] mb-3">
          Projects worth building
        </h2>

        <p className="text-[#795548] mb-7">
          Explore ideas and see what students are working on.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          <Card
            title="TeamForge"
            description="A platform where students can manage projects and collaborate with their teammates."
            status="In Progress"
          />

          <Card
            title="Study Buddy"
            description="A student project focused on making learning and sharing resources easier."
            status="Planning"
          />

          <Card
            title="Campus Connect"
            description="An idea to help students connect with others and participate in campus activities."
            status="Planning"
          />

        </div>

      </main>

      <Footer />
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App