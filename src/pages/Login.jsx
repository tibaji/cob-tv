import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Login() {
  const [usuario, setUsuario] = useState("")
  const [senha, setSenha] = useState("")
  const [erro, setErro] = useState(null)
  const navigate = useNavigate()

  const handleLogin = async () => {
    const formData = new FormData()
    formData.append("username", usuario)
    formData.append("password", senha)

    try {
      const res = await fetch("http://127.0.0.1:8000/login", {
        method: "POST",
        body: formData
      })
      const dados = await res.json()
      if (!res.ok) throw new Error(dados.detail)
      localStorage.setItem("token", dados.access_token)
      navigate("/")
    } catch (err) {
      setErro(err.message)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-100 via-white to-blue-100 flex items-center justify-center">
      <div className="bg-white rounded-2xl p-8 shadow-md w-full max-w-sm border border-pink-200">
        <h1 className="text-2xl font-bold text-center bg-gradient-to-r from-pink-400 to-blue-400 bg-clip-text text-transparent mb-6">
          COB.TV
        </h1>
        {erro && <p className="text-pink-400 text-sm text-center mb-4">{erro}</p>}
        <input
          type="text"
          placeholder="usuário"
          value={usuario}
          onChange={e => setUsuario(e.target.value)}
          className="w-full px-4 py-2 rounded-full border border-pink-200 focus:outline-none focus:border-blue-300 text-blue-400 mb-3"
        />
        <input
          type="password"
          placeholder="senha"
          value={senha}
          onChange={e => setSenha(e.target.value)}
          className="w-full px-4 py-2 rounded-full border border-pink-200 focus:outline-none focus:border-blue-300 text-blue-400 mb-6"
        />
        <button
          onClick={handleLogin}
          className="w-full py-2 rounded-full bg-gradient-to-r from-pink-400 to-blue-400 text-white hover:opacity-80 transition-opacity"
        >
          entrar
        </button>
      </div>
    </div>
  )
}

export default Login