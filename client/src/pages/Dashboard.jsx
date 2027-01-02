import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function Dashboard() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#F7F2EA] px-5 sm:px-8 py-10">
        <div className="max-w-6xl mx-auto">

          <p className="text-[#A07858] font-semibold text-sm mb-2">
            STUDENT WORKSPACE
          </p>

          <h1 className="text-3xl font-bold text-[#4A3028]">
            Your workspace, at a glance
          </h1>

          <p className="text-[#795548] mt-2 mb-8">
            Keep track of your projects and team activities.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-10">

            <div className="bg-[#FFFDF9] border border-[#E2D3C1] rounded-lg p-6">
              <p className="text-[#795548] text-sm">Active Projects</p>
              <h2 className="text-3xl font-bold text-[#4A3028] mt-2">03</h2>
            </div>

            <div className="bg-[#FFFDF9] border border-[#E2D3C1] rounded-lg p-6">
              <p className="text-[#795548] text-sm">Team Members</p>
              <h2 className="text-3xl font-bold text-[#4A3028] mt-2">08</h2>
            </div>

            <div className="bg-[#FFFDF9] border border-[#E2D3C1] rounded-lg p-6">
              <p className="text-[#795548] text-sm">Completed Tasks</p>
              <h2 className="text-3xl font-bold text-[#A07858] mt-2">12</h2>
            </div>

          </div>

          <div className="bg-[#FFFDF9] border border-[#E2D3C1] rounded-lg p-6 mb-8">

            <h2 className="text-xl font-bold text-[#4A3028] mb-5">
              Recent Projects
            </h2>

            <div className="space-y-5">

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#EEE5DA] pb-4">
                <div>
                  <h3 className="font-semibold text-[#4A3028]">TeamForge</h3>
                  <p className="text-sm text-[#795548]">Student collaboration platform</p>
                </div>
                <span className="text-sm text-[#795548] bg-[#E8DCCB] px-3 py-1 rounded">
                  In Progress
                </span>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#EEE5DA] pb-4">
                <div>
                  <h3 className="font-semibold text-[#4A3028]">Study Buddy</h3>
                  <p className="text-sm text-[#795548]">Learning and resource sharing</p>
                </div>
                <span className="text-sm text-[#795548] bg-[#F1E8DC] px-3 py-1 rounded">
                  Planning
                </span>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="font-semibold text-[#4A3028]">Campus Connect</h3>
                  <p className="text-sm text-[#795548]">Student community platform</p>
                </div>
                <span className="text-sm text-[#795548] bg-[#F1E8DC] px-3 py-1 rounded">
                  Planning
                </span>
              </div>

            </div>
          </div>

          <div className="bg-[#4A3028] text-[#FFFDF9] rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-2">
              Keep building together.
            </h2>
            <p className="text-[#E8DCCB] text-sm">
              Good ideas grow when people work on them together.
            </p>
          </div>

        </div>
      </main>

      <Footer />
    </>
  )
}

export default Dashboard