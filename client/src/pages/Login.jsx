import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function Login() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#F7F2EA] px-5 py-16">

        <div className="max-w-md mx-auto bg-[#FFFDF9] border border-[#E2D3C1] rounded-lg p-8">

          <p className="text-sm font-semibold text-[#A07858] mb-2">
            WELCOME TO TEAMFORGE
          </p>

          <h1 className="text-3xl font-bold text-[#4A3028] mb-3">
            Welcome back!
          </h1>

          <p className="text-[#795548] text-sm mb-7">
            Sign in to continue working on your projects.
          </p>

          <form className="space-y-5">

            <div>
              <label className="block text-sm font-medium text-[#4A3028] mb-2">
                Email Address
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full border border-[#DCCBB8] rounded-md px-4 py-3 outline-none focus:border-[#A07858]"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#4A3028] mb-2">
                Password
              </label>
              <input
                type="password"
                placeholder="Enter your password"
                className="w-full border border-[#DCCBB8] rounded-md px-4 py-3 outline-none focus:border-[#A07858]"
              />
            </div>

            <button
              type="button"
              className="w-full bg-[#795548] text-white py-3 rounded-md hover:bg-[#4A3028]"
            >
              Sign In
            </button>

          </form>

          <p className="text-center text-sm text-[#795548] mt-6">
            New to TeamForge? Create an account soon.
          </p>

        </div>

      </main>

      <Footer />
    </>
  )
}

export default Login