import { validarFechaHora } from './funciones.js';

describe('Validar formato de fecha y hora', () => {
  it('debería aceptar una fecha válida', () => {
    expect(validarFechaHora('2025-09-10 14:30')).toEqual(true);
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
