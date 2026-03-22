const productos = [
  { nombre: "Molde", minorista: 20, mayorista: 15, stock: 50 },
  { nombre: "Colorante", minorista: 10, mayorista: 7, stock: 100 },
  { nombre: "Chocolate", minorista: 25, mayorista: 20, stock: 30 }
];

function renderProductos() {
  let tipo = document.getElementById("tipoPrecio").value;
  let tabla = document.getElementById("tablaProductos");
  tabla.innerHTML = "";

  productos.forEach((p, i) => {
    tabla.innerHTML += `
      <tr>
        <td>${p.nombre}</td>
        <td>${p[tipo]}</td>
        <td>
          <input type="number" min="0" value="0" onchange="calcularTotal()" id="c${i}">
          <small>Stock: ${p.stock}</small>
        </td>
        <td id="s${i}">0</td>
      </tr>
    `;
  });
}

function calcularTotal() {
  let tipo = document.getElementById("tipoPrecio").value;
  let total = 0;

  productos.forEach((p, i) => {
    let cant = document.getElementById("c"+i).value;
    let sub = cant * p[tipo];

    document.getElementById("s"+i).innerText = sub;
    total += sub;
  });

  document.getElementById("total").innerText = total;
}

function finalizarVenta() {
  let mensaje = document.getElementById("mensaje");
  mensaje.innerText = "";
  mensaje.className = "";

  for (let i = 0; i < productos.length; i++) {
    let cant = document.getElementById("c"+i).value;

    if (cant > productos[i].stock) {
      mensaje.innerText = "❌ Stock insuficiente en " + productos[i].nombre;
      mensaje.className = "error";
      return;
    }
  }

  mensaje.innerText = "✅ Venta realizada correctamente";
  mensaje.className = "ok";
}

function imprimir() {
  window.print();
}

renderProductos();