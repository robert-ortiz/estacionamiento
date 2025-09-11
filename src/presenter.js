import { validarConsistenciaHoras, formatearLatino, calcularTarifa, calcularTarifaDesglose } from './funciones.js';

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
    const desglose = calcularTarifaDesglose(entradaInput.value, salidaInput.value);

    let html = '<p>Entrada: ' + formatearLatino(entrada) + '</p>' +
               '<p>Salida: ' + formatearLatino(salida) + '</p>' +
               '<p style="color:green;">Fechas válidas y consistentes ✅</p>' +
               '<h3>Desglose por día:</h3><ul>';

    desglose.forEach(d => {
      html += `<li>${d.fecha}: ${d.horas} horas → Bs ${d.tarifa.toFixed(2)}</li>`;
    });

    html += '</ul>';
    html += `<p><strong>Total horas:</strong> ${horas}</p>`;
    html += `<p><strong>Total a pagar:</strong> Bs ${tarifa.toFixed(2)}</p>`;

    div.innerHTML = html;

  } catch (error) {
    div.innerHTML = '<p style="color:red;">' + error.message + '</p>';
  }
});
