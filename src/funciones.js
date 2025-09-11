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

// Redondea un número a dos decimales tipo financiero
export function redondearMoneda(valor) {
  return Math.round(valor * 100) / 100;
}

// Calcula tarifa total (sin desglose) entre entrada y salida
export function calcularTarifa(entradaStr, salidaStr) {
  const entrada = new Date(entradaStr);
  const salida = new Date(salidaStr);

  const totalHoras = Math.ceil((salida - entrada) / (1000 * 60 * 60)); // redondeo hacia arriba
  let tarifa = 0;

  for (let i = 0; i < totalHoras; i++) {
    const horaActual = new Date(entrada.getTime() + i * 60 * 60 * 1000);
    const h = horaActual.getHours();
    tarifa += (h >= 22 || h < 6) ? 6 : 10;
  }

  return { horas: totalHoras, tarifa: redondearMoneda(tarifa) };
}

// Calcula tarifa desglosada por día calendario, aplica tope diario
export function calcularTarifaDesglose(entradaStr, salidaStr) {
  const entrada = new Date(entradaStr);
  const salida = new Date(salidaStr);

  const desglose = [];
  let actual = new Date(entrada);

  while (actual < salida) {
    const finDia = new Date(actual);
    finDia.setHours(23, 59, 59, 999);

    const finIntervalo = finDia < salida ? finDia : salida;

    const horas = Math.ceil((finIntervalo - actual) / (1000 * 60 * 60));
    let tarifaAntesTope = 0;

    for (let i = 0; i < horas; i++) {
      const horaActual = new Date(actual.getTime() + i * 60 * 60 * 1000);
      const h = horaActual.getHours();
      tarifaAntesTope += (h >= 22 || h < 6) ? 6 : 10;
    }

    const tarifa = tarifaAntesTope > 50 ? 50 : tarifaAntesTope;

    desglose.push({
      fecha: actual.toLocaleDateString('es-ES'),
      horas,
      tarifaAntesTope: redondearMoneda(tarifaAntesTope),
      tarifa: redondearMoneda(tarifa)
    });

    actual = new Date(finDia.getTime() + 1);
  }

  return desglose;
}
