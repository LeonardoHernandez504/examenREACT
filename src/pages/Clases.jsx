import clases from '../data/clases'

function Clases() {
  return (
    <div className="clases">
      <h2>Módulos disponibles</h2>

      <div className="cards-grid">
        {clases.map((clase) => (
          <article className="clase-card" key={clase.id}>
            <img className="clase-card__imagen" src={clase.imagen} alt={clase.nombre} />

            <div className="clase-card__body">
              <h3>{clase.nombre}</h3>
              <p>{clase.descripcion}</p>
              <button className="clase-card__boton" type="button">
                Suscribirse
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}

export default Clases
