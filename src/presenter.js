import { validarFechaHora } from './funciones.js';

const form = document.getElementById('form');
const entradaInput = document.getElementById('entrada');
const salidaInput = document.getElementById('salida');
const div = document.getElementById('result');

form.addEventListener('submit', (event) => {
  event.preventDefault();

  try {
    validarFechaHora(entradaInput.value);
    validarFechaHora(salidaInput.value);

    div.innerHTML = '<p>Fechas válidas ✅</p>';
  } catch (error) {
    div.innerHTML = '<p style="color:red;">' + error.message + '</p>';
  }
});
