export default function Produtos({ products, }) {
  return (
    <section className="produtos">
      <h2>Nossos Produtos</h2>

      <div className="produtos-grid">
        {products.map((p) => (
          <div key={p.id} className="card">
            <img src={p.img} alt={p.name} className="card-img" />
            <h3>{p.name}</h3>
            <h2>{p.preco}</h2>
            <p>{p.desc}</p>
            <div className="card-buttons">
              <button>Comprar</button>
            </div>

          </div>
        ))}
      </div>
    </section>
  );
}