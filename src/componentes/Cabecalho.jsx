import BarraBusca from './BarraBusca.jsx'

export default function Cabecalho({ topicos = [], query, onQueryChange }) {
  return (
    <header className="header">
      <div className="header-inner">
        <div className="logo">LOGO</div>
        <div className="header-right">
          <nav className="topics">
            {topicos.map(t => (
              <a key={t} href="#" className="topic-link">{t}</a>
            ))}
          </nav>
          <BarraBusca value={query} onChange={onQueryChange} />
        </div>
      </div>
    </header>
  )
}