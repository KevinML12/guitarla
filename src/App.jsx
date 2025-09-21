import { useMemo, useState } from 'react'
import Guitar from "./components/Guitar"
import Header from "./components/Header"
import { db } from './data/db'

function App() {
  const [data] = useState(db)
  const [carrito, setCarrito] = useState([])
  const [cartBump, setCartBump] = useState(false) // para animar el icono del carrito

  const agregarAlCarrito = (producto) => {
    const price = Number(producto.precio ?? producto.price ?? 0)

    const existe = carrito.find(item => item.id === producto.id)
    if (existe) {
      const actualizado = carrito.map(item =>
        item.id === producto.id
          ? { ...item, cantidad: item.cantidad + 1 }
          : item
      )
      setCarrito(actualizado)
    } else {
      setCarrito([...carrito, { ...producto, price, cantidad: 1 }])
    }

    setCartBump(true)
    setTimeout(() => setCartBump(false), 300)
  }

  const incrementarCantidad = (id) => {
    const actualizado = carrito.map(item =>
      item.id === id ? { ...item, cantidad: item.cantidad + 1 } : item
    )
    setCarrito(actualizado)
  }

  const decrementarCantidad = (id) => {
    const actualizado = carrito
      .map(item =>
        item.id === id && item.cantidad > 1
          ? { ...item, cantidad: item.cantidad - 1 }
          : item
      )
      .filter(item => item.cantidad > 0)
    setCarrito(actualizado)
  }

  const eliminarProducto = (id) => {
    const actualizado = carrito.filter(item => item.id !== id)
    setCarrito(actualizado)
  }

  const vaciarCarrito = () => setCarrito([])

  // Total del carrito (precio * cantidad)
  const total = useMemo(
    () => carrito.reduce((acc, item) => acc + Number(item.price ?? 0) * item.cantidad, 0),
    [carrito]
  )

  // Número de tipos de productos (NO el total de unidades)
  const cartCount = carrito.length

  return (
    <>
      <Header
        carrito={carrito}
        total={total}
        cartCount={cartCount}
        cartBump={cartBump}
        incrementarCantidad={incrementarCantidad}
        decrementarCantidad={decrementarCantidad}
        eliminarProducto={eliminarProducto}
        vaciarCarrito={vaciarCarrito}
      />

      <main className="container-xl mt-5">
        <h2 className="text-center">Nuestra Colección</h2>

        <div className="row mt-5">
          {data.map((guitar) => (
            <Guitar
              key={guitar.id}
              guitar={guitar}
              agregarAlCarrito={agregarAlCarrito}
            />
          ))}
        </div>
      </main>

      <footer className="bg-dark mt-5 py-5">
        <div className="container-xl">
          <p className="text-white text-center fs-4 mt-4 m-md-0">
            GuitarLA - Todos los derechos Reservados
          </p>
        </div>
      </footer>
    </>
  )
}

export default App
