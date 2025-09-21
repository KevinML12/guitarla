export default function Header({
  carrito,
  total,
  cartCount,
  cartBump,
  incrementarCantidad,
  decrementarCantidad,
  eliminarProducto,
  vaciarCarrito
}) {
  return (
    <header className="py-5 header">
      <div className="container-xl">
        <div className="row justify-content-center justify-content-md-between">
          <div className="col-8 col-md-3">
            <a href="#">
              <img
                className="img-fluid"
                src="/img/logo.svg"
                alt="imagen logo"
              />
            </a>
          </div>

          <nav className="col-md-6 mt-5 d-flex align-items-start justify-content-end">
            {/* contenedor del carrito con bump */}
            <div className={`carrito ${cartBump ? 'bump' : ''}`}>
              <img
                className="img-fluid"
                src="/img/carrito.png"
                alt="imagen carrito"
              />

              {/* badge con cantidad de TIPOS */}
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}

              <div id="carrito" className="bg-white p-3">
                {carrito.length === 0 ? (
                  <p className="text-center">El carrito está vacío</p>
                ) : (
                  <>
                    <table className="w-100 table">
                      <thead>
                        <tr>
                          <th>Imagen</th>
                          <th>Nombre</th>
                          <th>Precio</th>
                          <th>Cantidad</th>
                          <th></th>
                        </tr>
                      </thead>
                      <tbody>
                        {carrito.map(item => (
                          <tr key={item.id}>
                            <td>
                              <img
                                className="img-fluid"
                                src={`/img/${item.image}.jpg`}
                                alt={`imagen ${item.name}`}
                              />
                            </td>
                            <td>{item.name}</td>
                            <td className="fw-bold">${item.price}</td>
                            <td className="flex align-items-start gap-2">
                              <button onClick={() => decrementarCantidad(item.id)} className="btn btn-dark">-</button>
                              {item.cantidad}
                              <button onClick={() => incrementarCantidad(item.id)} className="btn btn-dark">+</button>
                            </td>
                            <td>
                              <button className="btn btn-danger" onClick={() => eliminarProducto(item.id)}>
                                X
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>

                    <p className="text-end">
                      Total a pagar: <span className="fw-bold">${total}</span>
                    </p>
                    <button className="btn btn-dark w-100 mt-3 p-2" onClick={vaciarCarrito}>
                      Vaciar Carrito
                    </button>
                  </>
                )}
              </div>
            </div>
          </nav>
        </div>
      </div>
    </header>
  )
}
