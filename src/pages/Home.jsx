import { useState, useEffect, useMemo, useCallback, useRef } from 'react'
import CardVideo from '../components/CardVideo'
import BotaoRecarregar from '../components/BotaoRecarregar'

function Home() {
  const [videos, setVideos] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState(null)
  const [busca, setBusca] = useState("")
  const inputRef = useRef(null)

  const buscarVideos = useCallback(() => {
    setCarregando(true)
    fetch("http://127.0.0.1:8000/tarefas")
      .then(r => r.json())
      .then(dados => {
        setVideos(dados)
        setCarregando(false)
      })
      .catch(err => {
        console.error(err)
        setCarregando(false)
        setErro("API offline")
      })
  }, [])

  useEffect(() => {
    buscarVideos()
  }, [buscarVideos])

  const videosFiltrados = useMemo(() => {
    return videos.filter(v =>
      v.titulo.toLowerCase().includes(busca.toLowerCase())
    )
  }, [videos, busca])

  if (carregando) return <p className="text-center text-pink-400 mt-8">carregando...</p>

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-100 via-white to-blue-100 p-8">
      {erro && <p className="text-center text-pink-300 text-sm mb-4">{erro}</p>}
      <div className="max-w-4xl mx-auto mb-6 flex gap-3">
        <input
          ref={inputRef}
          type="text"
          placeholder="buscar vídeo..."
          value={busca}
          onChange={e => setBusca(e.target.value)}
          className="flex-1 px-4 py-2 rounded-full border border-pink-200 focus:outline-none focus:border-blue-300 text-blue-400"
        />
        <button
          onClick={() => inputRef.current.focus()}
          className="px-4 py-2 rounded-full border border-blue-200 text-blue-400 text-sm hover:bg-blue-50 transition"
        >
          🔍 buscar
        </button>
        <BotaoRecarregar onRecarregar={buscarVideos} />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
        {videosFiltrados.map((video, index) => (
          <CardVideo
            key={index}
            titulo={video.titulo}
            autor="COB.TV"
            duracao="—"
          />
        ))}
      </div>
    </div>
  )
}

export default Home