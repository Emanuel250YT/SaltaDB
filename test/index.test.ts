import { saludar, sumar } from '../src/index';

describe('SaltaDB Tests', () => {
  describe('saludar', () => {
    it('debe saludar con el nombre proporcionado', () => {
      expect(saludar('Juan')).toBe('¡Hola, Juan!');
    });

    it('debe saludar al mundo por defecto', () => {
      expect(saludar()).toBe('¡Hola, Mundo!');
    });
  });

  describe('sumar', () => {
    it('debe sumar dos números correctamente', () => {
      expect(sumar(2, 3)).toBe(5);
      expect(sumar(10, 20)).toBe(30);
      expect(sumar(-5, 5)).toBe(0);
    });
  });
});
