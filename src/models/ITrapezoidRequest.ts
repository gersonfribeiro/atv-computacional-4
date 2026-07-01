// Types e Interfaces
import type { TFunctionKey } from './TFunctionKey';

export interface ITrapezoidRequest {
  /**
   * Funcao escolhida pelo usuario para o calculo da integral.
   */
  functionKey: TFunctionKey;

  /**
   * Limite inferior do intervalo de integracao.
   */
  lowerLimit: number;

  /**
   * Limite superior do intervalo de integracao.
   */
  upperLimit: number;

  /**
   * Quantidade de subintervalos usada na Regra do Trapezio composta.
   * Quando vale 1, o calculo corresponde a Regra do Trapezio simples.
   */
  subintervalCount: number;
}
