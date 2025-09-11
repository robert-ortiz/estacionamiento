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

}export function calcularTarifaDia(entrada, salida) {
  let totalHoras = 0;
  let tarifaDia = 0;

  let actual = new Date(entrada);

  while (actual < salida) {
    const siguiente = new Date(actual);
    siguiente.setHours(actual.getHours() + 1);
    if (siguiente > salida) {
      siguiente.setTime(salida.getTime());
    }

    const hora = actual.getHours();
    const esNocturna = hora >= 22 || hora < 6;

    tarifaDia += esNocturna ? 6 : 10;
    totalHoras++;

    actual = siguiente;
  }

  if (tarifaDia > 50) {
    tarifaDia = 50;
  }
  return { horas: totalHoras, tarifa: tarifaDia };
}

export function calcularTarifa(entrada, salida) {
  const fechaEntrada = validarFechaHora(entrada);
  const fechaSalida = validarFechaHora(salida);

  let totalHoras = 0;
  let totalTarifa = 0;

  let actual = new Date(fechaEntrada);

  while (actual < fechaSalida) {
    const finDia = new Date(actual);
    finDia.setHours(23, 59, 59, 999);
    if (finDia > fechaSalida) {
      finDia.setTime(fechaSalida.getTime());
    }
    const { horas, tarifa } = calcularTarifaDia(actual, finDia);

    totalHoras += horas;
    totalTarifa += tarifa;

    actual = new Date(finDia);
    actual.setMilliseconds(actual.getMilliseconds() + 1);
  }

  return { horas: totalHoras, tarifa: totalTarifa };
}

export function calcularTarifaDesglose(entrada, salida) {
  const fechaEntrada = validarFechaHora(entrada);
  const fechaSalida = validarFechaHora(salida);

  let actual = new Date(fechaEntrada);
  const desglose = [];

  while (actual < fechaSalida) {
    const finDia = new Date(actual);
    finDia.setHours(23, 59, 59, 999);
    if (finDia > fechaSalida) {
        finDia.setTime(fechaSalida.getTime());
      }
    const { horas, tarifa } = calcularTarifaDia(actual, finDia);

    desglose.push({
      fecha: actual.toLocaleDateString('es-ES'),
      horas,
      tarifa
    });

    actual = new Date(finDia);
    actual.setMilliseconds(actual.getMilliseconds() + 1);
  }

  return desglose;
}
