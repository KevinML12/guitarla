import { useState } from 'react'

export default function Guitar({ guitar, agregarAlCarrito }) {
  const { name, image, description, price } = guitar
  const [added, setAdded] = useState(false)

  const handleAdd = () => {
    agregarAlCarrito(guitar)
    setAdded(true)
    setTimeout(() => setAdded(false), 500)
  }

  return (
    <div className="col-md-6 col-lg-4 my-4 row align-items-center">
      <div className="col-4">
        <img className="img-fluid" src={`/img/${image}.jpg`} alt={`imagen ${name}`} />
      </div>
      <div className="col-8">
        <h3 className="text-black fs-4 fw-bold text-uppercase">{name}</h3>
        <p>{description}</p>
        <p className="fw-black text-primary fs-3">${price}</p>
        <button
          type="button"
          className={`btn btn-dark w-100 add-btn ${added ? 'added' : ''}`}
          onClick={handleAdd}
        >
          {added ? '✓ Añadido' : 'Agregar al Carrito'}
        </button>
      </div>
    </div>
  )
}
