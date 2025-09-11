import { validarFechaHora, validarConsistenciaHoras } from './funciones.js';

describe('Validar formato de fecha y hora', () => {
  it('debería aceptar una fecha válida', () => {
    expect(validarFechaHora('2025-09-10 14:30')).toBeInstanceOf(Date);
  });

  it('debería rechazar formato incorrecto', () => {
    expect(() => validarFechaHora('10-09-2025 14:30')).toThrow('Formato inválido');
  });

  it('debería rechazar fechas imposibles', () => {
    expect(() => validarFechaHora('2025-02-30 10:00')).toThrow('Fecha imposible');
  });

  it('debería rechazar horas imposibles', () => {
    expect(() => validarFechaHora('2025-09-10 25:00')).toThrow('Fecha imposible');
  });
});

describe('Validar consistencia de horas', () => {
  it('debería aceptar si la salida es después de la entrada', () => {
    expect(
      validarConsistenciaHoras('2025-09-10 14:30', '2025-09-10 16:00')
    ).toEqual(true);
  });

  it('debería rechazar si la salida es antes que la entrada', () => {
    expect(() =>
      validarConsistenciaHoras('2025-09-10 16:00', '2025-09-10 14:30')
    ).toThrow('La hora de salida no puede ser anterior a la de entrada');
  });

  it('debería permitir cruce de medianoche (día siguiente)', () => {
    expect(
      validarConsistenciaHoras('2025-09-10 22:00', '2025-09-11 02:00')
    ).toEqual(true);
  });
});
