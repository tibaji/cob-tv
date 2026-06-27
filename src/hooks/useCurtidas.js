import { useState } from 'react'

function useCurtidas() {
  const [curtidas, setCurtidas] = useState(0)

  const curtir = () => setCurtidas(c => c + 1)

  return { curtidas, curtir }
}

export default useCurtidas