export default function BarraBusca({ value, onChange }) {
  return (
    <div className="search-wrap">
      <input
        className="search-input"
        placeholder="Buscar"
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        aria-label="Buscar"
      />
      <span className="search-icon" aria-hidden="true">🔍</span>
    </div>
  )
}