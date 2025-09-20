import { useMemo, useState } from 'react'
import Cabecalho from './componentes/Cabecalho.jsx'
import BarraAbas from './componentes/BarraAbas.jsx'
import GradePares from './componentes/GradePares.jsx'
import IndiceDireita from './componentes/IndiceDireita.jsx'
import dados from './dados.js'

export default function App() {
  const [busca, setBusca] = useState('')

  const filtrados = useMemo(() => {
    const q = busca.trim().toLowerCase()
    if (!q) return dados.artigos
    return dados.artigos.filter(a =>
      a.title.toLowerCase().includes(q) ||
      a.text.toLowerCase().includes(q)
    )
  }, [busca])

  return (
    <div className="page">
      <Cabecalho topicos={dados.topicos} query={busca} onQueryChange={setBusca} />
      <div className="divider" />
      <BarraAbas secoes={dados.abas} />
      <main className="main3col">
        <GradePares midia={dados.midia} itens={filtrados} />
        <IndiceDireita itens={dados.indiceDireita} />
      </main>
    </div>
  )
}