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

export function calcularTarifa(entrada, salida) {
  const fechaEntrada = validarFechaHora(entrada);
  const fechaSalida = validarFechaHora(salida);

  let totalHoras = 0;
  let totalTarifa = 0;

  let actual = new Date(fechaEntrada);

  while (actual < fechaSalida) {
    const siguiente = new Date(actual);
    siguiente.setHours(actual.getHours() + 1);
    if (siguiente > fechaSalida) {
      siguiente.setTime(fechaSalida.getTime());
    }

    const hora = actual.getHours();
    const esNocturna = hora >= 22 || hora < 6;

    totalTarifa += esNocturna ? 6 : 10;
    totalHoras++;

    actual = siguiente;
  }

  return { horas: totalHoras, tarifa: totalTarifa };
}
