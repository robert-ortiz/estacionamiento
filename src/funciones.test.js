import { validarFechaHora, validarConsistenciaHoras, formatearLatino,calcularTarifa } from './funciones.js';

describe('Validar formato de fecha y hora con datetime-local', () => {
  it('debería aceptar una fecha válida', () => {
    expect(validarFechaHora('2025-09-10T14:30')).toBeInstanceOf(Date);
  });

  it('debería rechazar formato incorrecto', () => {
    expect(() => validarFechaHora('10/09/2025, 14:30')).toThrow('Formato inválido');
  });

  it('debería rechazar fechas imposibles', () => {
    expect(() => validarFechaHora('2025-02-30T10:00')).toThrow('Fecha imposible');
  });

  it('debería rechazar horas imposibles', () => {
    expect(() => validarFechaHora('2025-09-10T25:00')).toThrow('Fecha imposible');
  });
});

describe('Validar consistencia de horas', () => {
  it('debería aceptar si la salida es después de la entrada', () => {
    expect(validarConsistenciaHoras('2025-09-10T14:30', '2025-09-10T16:00')).toEqual(true);
  });

  it('debería rechazar si la salida es antes que la entrada', () => {
    expect(() =>
      validarConsistenciaHoras('2025-09-10T16:00', '2025-09-10T14:30')
    ).toThrow('La hora de salida no puede ser anterior a la de entrada');
  });

  it('debería permitir cruce de medianoche', () => {
    expect(validarConsistenciaHoras('2025-09-10T22:00', '2025-09-11T02:00')).toEqual(true);
  });
});

describe('Formatear en formato latino', () => {
  it('debería devolver DD/MM/YYYY, HH:mm en 24h', () => {
    const fecha = new Date('2025-09-10T14:30');
    expect(formatearLatino(fecha)).toMatch(/10\/09\/2025, 14:30/);
  });

   it('debería redondear hacia arriba fracciones de hora', () => {
    const resultado = calcularTarifa('2025-09-10T14:00', '2025-09-10T15:10');
    expect(resultado.horas).toBe(2);
    expect(resultado.tarifa).toBe(20);
  });

  it('debería permitir cruce de medianoche', () => {
    const resultado = calcularTarifa('2025-09-10T22:00', '2025-09-11T01:30');
    expect(resultado.horas).toBe(4);
    expect(resultado.tarifa).toBe(40);
  });

  it('debería cobrar correctamente si cruza diurno y nocturno', () => {
    const resultado = calcularTarifa('2025-09-10T21:30', '2025-09-11T01:30');
    expect(resultado.horas).toBe(5);
    expect(resultado.tarifa).toBe(10 + 6*4);
  });
});
