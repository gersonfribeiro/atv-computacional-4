// Ecossistema
import assert from 'node:assert/strict';
import test from 'node:test';

// Services
import { CTrapezoidRuleService } from '../src/services/CTrapezoidRuleService';

function assertCloseTo(pActual: number, pExpected: number, pTolerance = 1e-12): void {
  assert.ok(
    Math.abs(pActual - pExpected) <= pTolerance,
    `Esperado ${pExpected}, recebido ${pActual}`,
  );
}

test('calcula a Regra do Trapezio simples para cos(x)', () => {
  const result = CTrapezoidRuleService.calculate({
    functionKey: 'cos',
    lowerLimit: 0,
    upperLimit: Math.PI / 2,
    subintervalCount: 1,
  });

  assertCloseTo(result.approximateIntegral, Math.PI / 4);
  assertCloseTo(result.exactIntegral, 1);
  assert.ok(result.actualAbsoluteError <= result.errorUpperBound);
});

test('calcula a Regra do Trapezio composta para e^x', () => {
  const result = CTrapezoidRuleService.calculate({
    functionKey: 'exp',
    lowerLimit: 0,
    upperLimit: 1,
    subintervalCount: 4,
  });

  assert.ok(result.approximateIntegral > 0);
  assert.ok(result.actualAbsoluteError <= result.errorUpperBound);
});

test('rejeita intervalo fora do dominio de ln(x)', () => {
  assert.throws(() => {
    CTrapezoidRuleService.calculate({
      functionKey: 'ln',
      lowerLimit: 0,
      upperLimit: 2,
      subintervalCount: 1,
    });
  }, /dominio x > 0/);
});

test('rejeita quantidade invalida de subintervalos', () => {
  assert.throws(() => {
    CTrapezoidRuleService.calculate({
      functionKey: 'sin',
      lowerLimit: 0,
      upperLimit: 1,
      subintervalCount: 0,
    });
  }, /inteiro maior ou igual a 1/);
});
