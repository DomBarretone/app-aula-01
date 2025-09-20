export default function IndiceDireita({ itens = [] }) {
  return (
    <aside className="col-right">
      <ul className="right-index">
        {itens.map(it => (
          <li key={it.id}><a href="#" className="right-link">{it.label}</a></li>
        ))}
      </ul>
    </aside>
  )
}