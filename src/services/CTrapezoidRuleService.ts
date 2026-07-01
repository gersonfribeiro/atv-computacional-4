// Constantes
import { FUNCTION_DEFINITIONS } from '../constants/FUNCTION_DEFINITIONS';

// Types e Interfaces
import type { IFunctionDefinition } from '../models/IFunctionDefinition';
import type { ITrapezoidRequest } from '../models/ITrapezoidRequest';
import type { ITrapezoidResult } from '../models/ITrapezoidResult';

export class CTrapezoidRuleService {
  /**
   * Executa o fluxo completo da Regra do Trapezio composta:
   * valida entrada, calcula a aproximacao, calcula o limitante superior do erro
   * e calcula a integral exata apenas como referencia de conferencia.
   */
  public static calculate(pRequest: ITrapezoidRequest): ITrapezoidResult {
    const functionDefinition = CTrapezoidRuleService.getFunctionDefinition(pRequest);

    CTrapezoidRuleService.validateRequest(pRequest, functionDefinition);

    const intervalLength = pRequest.upperLimit - pRequest.lowerLimit;
    const stepSize = intervalLength / pRequest.subintervalCount;
    const approximateIntegral = CTrapezoidRuleService.calculateApproximateIntegral(
      pRequest,
      functionDefinition,
      stepSize,
    );
    const maxSecondDerivative = functionDefinition.secondDerivativeUpperBound(
      pRequest.lowerLimit,
      pRequest.upperLimit,
    );
    const errorUpperBound = CTrapezoidRuleService.calculateErrorUpperBound(
      intervalLength,
      pRequest.subintervalCount,
      maxSecondDerivative,
    );
    const exactIntegral = functionDefinition.exactIntegral(pRequest.lowerLimit, pRequest.upperLimit);
    const actualAbsoluteError = Math.abs(exactIntegral - approximateIntegral);

    return {
      functionDefinition,
      stepSize,
      approximateIntegral,
      maxSecondDerivative,
      errorUpperBound,
      exactIntegral,
      actualAbsoluteError,
    };
  }

  private static getFunctionDefinition(pRequest: ITrapezoidRequest): IFunctionDefinition {
    const functionDefinition = FUNCTION_DEFINITIONS[pRequest.functionKey];

    if (!functionDefinition) {
      throw new Error('Funcao selecionada nao existe.');
    }

    return functionDefinition;
  }

  private static validateRequest(
    pRequest: ITrapezoidRequest,
    pFunctionDefinition: IFunctionDefinition,
  ): void {
    if (!Number.isFinite(pRequest.lowerLimit) || !Number.isFinite(pRequest.upperLimit)) {
      throw new Error('Os limites de integracao devem ser numeros finitos.');
    }

    if (pRequest.upperLimit <= pRequest.lowerLimit) {
      throw new Error('O limite superior deve ser maior que o limite inferior.');
    }

    if (!Number.isInteger(pRequest.subintervalCount) || pRequest.subintervalCount < 1) {
      throw new Error('A quantidade de subintervalos deve ser um numero inteiro maior ou igual a 1.');
    }

    const domainError = pFunctionDefinition.validateDomain(pRequest.lowerLimit, pRequest.upperLimit);

    if (domainError) {
      throw new Error(domainError);
    }
  }

  private static calculateApproximateIntegral(
    pRequest: ITrapezoidRequest,
    pFunctionDefinition: IFunctionDefinition,
    pStepSize: number,
  ): number {
    let weightedSum = pFunctionDefinition.evaluate(pRequest.lowerLimit)
      + pFunctionDefinition.evaluate(pRequest.upperLimit);

    // Pontos internos recebem peso 2 na Regra do Trapezio composta.
    for (let currentIndex = 1; currentIndex < pRequest.subintervalCount; currentIndex += 1) {
      const currentX = pRequest.lowerLimit + currentIndex * pStepSize;
      weightedSum += 2 * pFunctionDefinition.evaluate(currentX);
    }

    return (pStepSize / 2) * weightedSum;
  }

  private static calculateErrorUpperBound(
    pIntervalLength: number,
    pSubintervalCount: number,
    pMaxSecondDerivative: number,
  ): number {
    return (pIntervalLength ** 3 / (12 * pSubintervalCount ** 2)) * pMaxSecondDerivative;
  }
}
