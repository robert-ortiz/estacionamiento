export function validarFechaHora(valor) {
  if (!valor || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(valor)) {
    throw new Error('Formato inválido');
  }

  const date = new Date(valor);

  if (isNaN(date.getTime())) {
    throw new Error('Fecha imposible');
  }

  return date;
}

export function validarConsistenciaHoras(entrada, salida) {
  const fechaEntrada = validarFechaHora(entrada);
  const fechaSalida = validarFechaHora(salida);

  if (fechaSalida < fechaEntrada) {
    throw new Error('La hora de salida no puede ser anterior a la de entrada');
  }

  return true;
}

export function formatearLatino(fecha) {
  const opciones = {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  };
  return fecha.toLocaleString('es-ES', opciones);
}

export function calcularTarifa(entrada, salida){
  const fechaEntrada = validarFechaHora(entrada);
  const fechaSalida = validarFechaHora(salida);

  const diffMs = fechaSalida - fechaEntrada;

  const horas = Math.ceil(diffMs / (1000 * 60 * 60));

  const tarifa = horas * 10;

  return { horas, tarifa };
}