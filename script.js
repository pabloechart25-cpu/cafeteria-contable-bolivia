const ventas = [];

document.getElementById("ventaForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const producto = document.getElementById("producto").value.trim();
  const precio = parseFloat(document.getElementById("precio").value);
  const cantidad = parseInt(document.getElementById("cantidad").value);
  const metodo = document.getElementById("metodo").value;

  if (!producto || isNaN(precio) || isNaN(cantidad)) {
    alert("Por favor, llena todos los campos correctamente.");
    return;
  }

  const total = precio * cantidad;

  const venta = { producto, precio, cantidad, total, metodo, fecha: new Date() };
  ventas.push(venta);

  actualizarTabla();
  this.reset();
});

function actualizarTabla() {
  const tbody = document.querySelector("#ventasTable tbody");
  tbody.innerHTML = "";

  let suma = 0;
  ventas.forEach((venta, index) => {
    const fila = document.createElement("tr");

    fila.innerHTML = `
      <td>${venta.producto}</td>
      <td>${venta.precio}</td>
      <td>${venta.cantidad}</td>
      <td>${venta.total}</td>
      <td>${venta.metodo}</td>
      <td><button onclick="eliminarVenta(${index})">❌</button></td>
    `;

    tbody.appendChild(fila);
    suma += venta.total;
  });

  document.getElementById("totalVentas").textContent = `Total Ventas: ${suma} Bs`;
}

function eliminarVenta(index) {
  ventas.splice(index, 1);
  actualizarTabla();
}

// Exportar PDF
document.getElementById("descargarPDF").addEventListener("click", () => {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  const periodo = document.getElementById("periodo").value;
  let titulo = "";

  if (periodo === "dia") titulo = "Reporte Diario de Ventas";
  if (periodo === "mes") titulo = "Reporte Mensual de Ventas";
  if (periodo === "trimestre") titulo = "Reporte Trimestral de Ventas";

  doc.text("☕ Café Control", 14, 15);
  doc.text(titulo, 14, 25);

  const data = ventas.map(v => [
    v.producto, v.precio, v.cantidad, v.total, v.metodo,
    v.fecha.toLocaleDateString()
  ]);

  doc.autoTable({
    head: [["Producto", "Precio", "Cantidad", "Total", "Método", "Fecha"]],
    body: data,
    startY: 35,
  });

  doc.save(`${titulo.replace(/ /g, "_")}.pdf`);
});
