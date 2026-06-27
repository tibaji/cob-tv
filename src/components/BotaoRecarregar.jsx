import { memo } from 'react'

const BotaoRecarregar = memo(({ onRecarregar }) => {
  console.log("BotaoRecarregar renderizou")
  return (
    <button
      onClick={onRecarregar}
      className="px-6 py-2 rounded-full bg-gradient-to-r from-pink-400 to-blue-400 text-white text-sm hover:opacity-80 transition-opacity"
    >
      ↺ recarregar
    </button>
  )
})

export default BotaoRecarregar