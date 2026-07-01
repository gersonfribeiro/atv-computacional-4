// Constantes
import { FLOAT_COMPARISON_EPSILON } from './NUMERIC_CONSTANTS';

// Types e Interfaces
import type { IFunctionDefinition } from '../models/IFunctionDefinition';
import type { TFunctionKey } from '../models/TFunctionKey';

/**
 * Identifica se o intervalo contem algum ponto da sequencia
 * pOffset + k * pStep. Essa verificacao permite obter o maximo exato
 * de |sin(x)| e |cos(x)| sem amostrar o intervalo numericamente.
 */
function intervalContainsSequencePoint(
  pLowerLimit: number,
  pUpperLimit: number,
  pOffset: number,
  pStep: number,
): boolean {
  const firstIndexInsideInterval = Math.ceil((pLowerLimit - pOffset) / pStep);
  const firstPointInsideInterval = pOffset + firstIndexInsideInterval * pStep;

  return firstPointInsideInterval <= pUpperLimit + FLOAT_COMPARISON_EPSILON;
}

/**
 * Calcula o maior valor de |cos(x)| em [a, b].
 * O valor maximo 1 ocorre nos pontos k*pi; caso contrario, o maximo fica em uma das extremidades.
 */
function calculateMaxAbsCos(pLowerLimit: number, pUpperLimit: number): number {
  if (intervalContainsSequencePoint(pLowerLimit, pUpperLimit, 0, Math.PI)) {
    return 1;
  }

  return Math.max(Math.abs(Math.cos(pLowerLimit)), Math.abs(Math.cos(pUpperLimit)));
}

/**
 * Calcula o maior valor de |sin(x)| em [a, b].
 * O valor maximo 1 ocorre nos pontos pi/2 + k*pi; caso contrario, o maximo fica em uma das extremidades.
 */
function calculateMaxAbsSin(pLowerLimit: number, pUpperLimit: number): number {
  if (intervalContainsSequencePoint(pLowerLimit, pUpperLimit, Math.PI / 2, Math.PI)) {
    return 1;
  }

  return Math.max(Math.abs(Math.sin(pLowerLimit)), Math.abs(Math.sin(pUpperLimit)));
}

/**
 * Retorna null quando o intervalo respeita o dominio de ln(x).
 */
function validateNaturalLogDomain(pLowerLimit: number, pUpperLimit: number): string | null {
  if (pLowerLimit <= 0 || pUpperLimit <= 0) {
    return 'A funcao ln(x) exige que todo o intervalo esteja no dominio x > 0.';
  }

  return null;
}

export const FUNCTION_DEFINITIONS: Record<TFunctionKey, IFunctionDefinition> = {
  cos: {
    key: 'cos',
    label: 'cos(x)',
    expression: 'f(x) = cos(x)',
    evaluate: (pX: number): number => Math.cos(pX),
    exactIntegral: (pLowerLimit: number, pUpperLimit: number): number => (
      Math.sin(pUpperLimit) - Math.sin(pLowerLimit)
    ),
    secondDerivativeUpperBound: (pLowerLimit: number, pUpperLimit: number): number => (
      calculateMaxAbsCos(pLowerLimit, pUpperLimit)
    ),
    validateDomain: (): string | null => null,
  },
  sin: {
    key: 'sin',
    label: 'sin(x)',
    expression: 'f(x) = sin(x)',
    evaluate: (pX: number): number => Math.sin(pX),
    exactIntegral: (pLowerLimit: number, pUpperLimit: number): number => (
      -Math.cos(pUpperLimit) + Math.cos(pLowerLimit)
    ),
    secondDerivativeUpperBound: (pLowerLimit: number, pUpperLimit: number): number => (
      calculateMaxAbsSin(pLowerLimit, pUpperLimit)
    ),
    validateDomain: (): string | null => null,
  },
  exp: {
    key: 'exp',
    label: 'e^x',
    expression: 'f(x) = e^x',
    evaluate: (pX: number): number => Math.exp(pX),
    exactIntegral: (pLowerLimit: number, pUpperLimit: number): number => (
      Math.exp(pUpperLimit) - Math.exp(pLowerLimit)
    ),
    secondDerivativeUpperBound: (pLowerLimit: number, pUpperLimit: number): number => (
      Math.exp(Math.max(pLowerLimit, pUpperLimit))
    ),
    validateDomain: (): string | null => null,
  },
  ln: {
    key: 'ln',
    label: 'ln(x)',
    expression: 'f(x) = ln(x)',
    evaluate: (pX: number): number => Math.log(pX),
    exactIntegral: (pLowerLimit: number, pUpperLimit: number): number => (
      (pUpperLimit * Math.log(pUpperLimit) - pUpperLimit)
      - (pLowerLimit * Math.log(pLowerLimit) - pLowerLimit)
    ),
    secondDerivativeUpperBound: (pLowerLimit: number): number => 1 / pLowerLimit ** 2,
    validateDomain: validateNaturalLogDomain,
  },
};
