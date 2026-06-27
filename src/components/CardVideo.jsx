import useCurtidas from '../hooks/useCurtidas'

function CardVideo({ titulo, autor, duracao }) {
  const { curtidas, curtir } = useCurtidas()

  return (
    <div className="bg-white border border-pink-200 rounded-2xl p-6 shadow-md hover:shadow-lg transition-shadow">
      <div className="h-1 w-full bg-gradient-to-r from-pink-400 via-blue-200 to-blue-400 rounded-full mb-4" />
      <h2 className="text-lg font-bold text-blue-500">{titulo}</h2>
      <p className="text-pink-400 text-sm mt-1">autor: {autor}</p>
      <p className="text-blue-300 text-sm">duração: {duracao}</p>
      <button
        onClick={curtir}
        className="mt-4 px-4 py-1 rounded-full text-sm bg-gradient-to-r from-pink-400 to-blue-400 text-white hover:opacity-80 transition-opacity"
      >
        ♡ {curtidas}
      </button>
    </div>
  )
}

export default CardVideo