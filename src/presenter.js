import { validarConsistenciaHoras } from './funciones.js';

const form = document.getElementById('form');
const entradaInput = document.getElementById('entrada');
const salidaInput = document.getElementById('salida');
const div = document.getElementById('result');

form.addEventListener('submit', (event) => {
  event.preventDefault();

  try {
    validarConsistenciaHoras(entradaInput.value, salidaInput.value);

    div.innerHTML = '<p>Fechas válidas y consistentes ✅</p>';
  } catch (error) {
    div.innerHTML = '<p style="color:red;">' + error.message + '</p>';
  }
});
