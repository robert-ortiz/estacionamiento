import { validarConsistenciaHoras, formatearLatino, calcularTarifa } from './funciones.js';

const form = document.getElementById('form');
const entradaInput = document.getElementById('entrada');
const salidaInput = document.getElementById('salida');
const div = document.getElementById('result');

form.addEventListener('submit', (event) => {
  event.preventDefault();

  try {
    validarConsistenciaHoras(entradaInput.value, salidaInput.value);

    const entrada = new Date(entradaInput.value);
    const salida = new Date(salidaInput.value);

    const { horas, tarifa } = calcularTarifa(entradaInput.value, salidaInput.value);

    div.innerHTML =
      '<p>Entrada: ' + formatearLatino(entrada) + '</p>' +
      '<p>Salida: ' + formatearLatino(salida) + '</p>' +
      '<p style="color:green;">Fechas válidas y consistentes ✅</p>' +
      `<p>Horas redondeadas: ${horas}</p>` +
      `<p>Tarifa a pagar: Bs ${tarifa.toFixed(2)}</p>`;
  } catch (error) {
    div.innerHTML = '<p style="color:red;">' + error.message + '</p>';
  }
});
