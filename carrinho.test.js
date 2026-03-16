const { calcularTotal, aplicarDesconto } = require('./carrinho');

describe('Módulo de cálculo - Total', () => {
    test('deve calcular o total corretamente para um cenário comum', () => {
        expect(calcularTotal(10.0, 2)).toBe(20.0);
    });

    test('deve retornar 0 quando a quantidade for zero', () => {
        expect(calcularTotal(50.0, 0)).toBe(0);
    });

    test('deve calcular corretamente com valores fracionados', () => {
        expect(calcularTotal(5.50, 3)).toBe(16.50);
    });
});

describe('Módulo de cálculo - Desconto', () => {
    test('deve aplicar 10% de desconto corretamente (0.1)', () => {
        expect(aplicarDesconto(100.0, 0.1)).toBe(90.0);
    });

    test('deve aplicar 50% de desconto corretamente (0.5)', () => {
        expect(aplicarDesconto(50.0, 0.5)).toBe(25.0);
    });

    test('não deve alterar o valor quando o desconto for 0', () => {
        expect(aplicarDesconto(200.0, 0.0)).toBe(200.0);
    });

    test('deve zerar o valor quando o desconto for 100% (1.0)', () => {
        expect(aplicarDesconto(150.0, 1.0)).toBe(0.0);
    });
});