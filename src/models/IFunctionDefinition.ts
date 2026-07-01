// Types e Interfaces
import type { TFunctionKey } from './TFunctionKey';

export interface IFunctionDefinition {
  /**
   * Identificador interno usado para localizar a funcao selecionada no mapa de funcoes.
   */
  key: TFunctionKey;

  /**
   * Texto curto exibido no menu da interface de terminal.
   */
  label: string;

  /**
   * Representacao matematica exibida no relatorio final do calculo.
   */
  expression: string;

  /**
   * Calcula f(x) para o ponto informado.
   */
  evaluate(pX: number): number;

  /**
   * Calcula a integral exata no intervalo para fins de conferencia do erro real.
   */
  exactIntegral(pLowerLimit: number, pUpperLimit: number): number;

  /**
   * Retorna um limitante superior para |f''(x)| dentro do intervalo informado.
   */
  secondDerivativeUpperBound(pLowerLimit: number, pUpperLimit: number): number;

  /**
   * Valida restricoes de dominio especificas da funcao antes de executar os calculos.
   */
  validateDomain(pLowerLimit: number, pUpperLimit: number): string | null;
}
