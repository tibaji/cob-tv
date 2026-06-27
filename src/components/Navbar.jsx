import { useNavigate } from 'react-router-dom'

function Navbar() {
  const navigate = useNavigate()
  const token = localStorage.getItem("token")

  const handleLogout = () => {
    localStorage.removeItem("token")
    navigate("/login")
  }

  return (
    <nav className="w-full px-8 py-4 bg-white border-b border-pink-100 flex justify-between items-center shadow-sm">
      <span
        onClick={() => navigate("/")}
        className="text-2xl font-bold cursor-pointer bg-gradient-to-r from-pink-400 via-blue-200 to-blue-500 bg-clip-text text-transparent"
      >
        COB.TV
      </span>
      {token ? (
        <button
          onClick={handleLogout}
          className="px-4 py-2 rounded-full border border-pink-200 text-pink-400 text-sm hover:bg-pink-50 transition"
        >
          sair
        </button>
      ) : (
        <button
          onClick={() => navigate("/login")}
          className="px-4 py-2 rounded-full bg-gradient-to-r from-pink-400 to-blue-400 text-white text-sm hover:opacity-80 transition"
        >
          entrar
        </button>
      )}
    </nav>
  )
}

export default Navbar