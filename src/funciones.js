export function validarFechaHora(valor) {
  const regex = /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}$/;

  if (!regex.test(valor)) {
    throw new Error('Formato inválido');
  }

  const [fecha, hora] = valor.split(' ');
  const [anio, mes, dia] = fecha.split('-').map(Number);
  const [horas, minutos] = hora.split(':').map(Number);

  const date = new Date(anio, mes - 1, dia, horas, minutos);

  if (
    date.getFullYear() !== anio ||
    date.getMonth() + 1 !== mes ||
    date.getDate() !== dia ||
    date.getHours() !== horas ||
    date.getMinutes() !== minutos
  ) {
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
