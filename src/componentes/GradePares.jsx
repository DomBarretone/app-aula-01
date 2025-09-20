export default function GradePares({ midia = [], itens = [] }) {
  const rows = Math.max(midia.length, itens.length);
  const list = Array.from({ length: rows }, (_, i) => i);

  return (
    <section className="pair-grid" aria-label="Mídia e textos alinhados">
      {list.map((i) => {
        const m = midia[i];
        const a = itens[i];
        return (
          <div key={i} className="pair">
            {m ? (
              <div className="media-box" role="img" aria-label={m.alt || `Mídia ${i+1}`} />
            ) : (
              <div />
            )}
            {a ? (
              <article className="text-card">
                <h3 className="text-title">{a.title}</h3>
                <p className="text-body">{a.text}</p>
              </article>
            ) : (
              <div />
            )}
          </div>
        )
      })}
    </section>
  )
}