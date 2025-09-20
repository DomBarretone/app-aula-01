export default function BarraAbas({ secoes = [] }) {
  return (
    <div className="tabsbar">
      <div className="tabsbar-inner">
        {secoes.map((s) => (
          <button key={s} className="tab">{s}</button>
        ))}
      </div>
    </div>
  )
}