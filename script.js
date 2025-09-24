function calcularAguinaldo() {
  const nombre = document.getElementById("nombre").value;
  const sueldo = parseFloat(document.getElementById("sueldo").value);
  const meses = parseInt(document.getElementById("meses").value);

  if (!nombre || isNaN(sueldo) || isNaN(meses)) {
    alert("Por favor llena todos los campos correctamente.");
    return;
  }

  const anios = Math.floor(meses / 12);
  const mesesSobrantes = meses % 12;

  let pagoAnios = anios * 2000;
  if (pagoAnios > 10000) pagoAnios = 10000;

  const pagoMeses = mesesSobrantes * 100;
  const aguinaldo = sueldo + pagoAnios + pagoMeses;

  const div = document.getElementById("resultado");
  div.classList.remove("d-none");
  div.innerHTML = `
    <h5>Empleado: ${nombre}</h5>
    <p><strong>Aguinaldo extra:</strong> $${pagoAnios + pagoMeses}</p>
    <p><strong>Total a pagar en diciembre:</strong> $${aguinaldo}</p>
  `;
}
