import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="bg-[#4A3028] text-[#FFFDF9] px-5 sm:px-8 py-4">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">

        <Link to="/" className="text-2xl font-bold">
          Team<span className="text-[#D6B995]">Forge</span>
        </Link>

        <div className="flex flex-wrap justify-center items-center gap-5 text-sm">
          <Link to="/" className="hover:text-[#D6B995]">Home</Link>
          <Link to="/projects" className="hover:text-[#D6B995]">Projects</Link>
          <Link to="/dashboard" className="hover:text-[#D6B995]">Dashboard</Link>
          <Link to="/login" className="bg-[#D6B995] text-[#4A3028] px-4 py-2 rounded-md hover:bg-[#E8DCCB]">
            Login
          </Link>
        </div>

      </div>
    </nav>
  )
}

export default Navbar