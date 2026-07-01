// Types e Interfaces
import type { IFunctionDefinition } from './IFunctionDefinition';

export interface ITrapezoidResult {
  /**
   * Definicao completa da funcao usada no calculo.
   */
  functionDefinition: IFunctionDefinition;

  /**
   * Tamanho de cada subintervalo: h = (b - a) / n.
   */
  stepSize: number;

  /**
   * Valor aproximado da integral pela Regra do Trapezio.
   */
  approximateIntegral: number;

  /**
   * Maior valor de |f''(x)| considerado no intervalo.
   */
  maxSecondDerivative: number;

  /**
   * Limitante superior teorico do erro da Regra do Trapezio.
   */
  errorUpperBound: number;

  /**
   * Integral exata calculada apenas para conferencia e comparacao.
   */
  exactIntegral: number;

  /**
   * Diferenca absoluta entre a integral exata e a aproximacao.
   */
  actualAbsoluteError: number;
}
