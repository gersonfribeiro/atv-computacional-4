// Ecossistema
import { createInterface, type Interface } from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';

// Constantes
import { FUNCTION_DEFINITIONS } from '../constants/FUNCTION_DEFINITIONS';

// Types e Interfaces
import type { TFunctionKey } from '../models/TFunctionKey';

// Services
import { CTrapezoidRuleService } from '../services/CTrapezoidRuleService';

// Utils
import { CFormatters } from '../utils/CFormatters';

export class CConsoleApp {
  private readonly reader: Interface;

  public constructor() {
    this.reader = createInterface({ input, output });
  }

  /**
   * Mantem a aplicacao em loop para permitir varios calculos sem reiniciar o programa.
   */
  public async run(): Promise<void> {
    console.log('Projeto Computacional ED 4 - Integracao Numerica - Regra do Trapezio\n');

    let shouldContinue = true;

    while (shouldContinue) {
      try {
        shouldContinue = await this.runSingleCalculation();
      } catch (error: unknown) {
        this.printError(error);
      }
    }

    this.reader.close();
  }

  private async runSingleCalculation(): Promise<boolean> {
    const functionKey = await this.readFunctionKey();

    if (!functionKey) {
      console.log('\nPrograma encerrado.');
      return false;
    }

    const lowerLimit = await this.readNumber('Limite inferior a: ');
    const upperLimit = await this.readNumber('Limite superior b: ');
    const subintervalCount = await this.readSubintervalCount();

    const result = CTrapezoidRuleService.calculate({
      functionKey,
      lowerLimit,
      upperLimit,
      subintervalCount,
    });

    console.log('\nResultado');
    console.log(`Funcao: ${result.functionDefinition.expression}`);
    console.log(`Intervalo: [${CFormatters.decimal(lowerLimit)}, ${CFormatters.decimal(upperLimit)}]`);
    console.log(`Subintervalos: ${subintervalCount}`);
    console.log(`Passo h: ${CFormatters.decimal(result.stepSize)}`);
    console.log(`Maior valor de |f''(x)| usado: ${CFormatters.decimal(result.maxSecondDerivative)}`);
    console.log(`Integral aproximada: ${CFormatters.decimal(result.approximateIntegral)}`);
    console.log(`Erro limitante superior: ${CFormatters.decimal(result.errorUpperBound)}`);
    console.log(`Integral exata de referencia: ${CFormatters.decimal(result.exactIntegral)}`);
    console.log(`Erro absoluto real: ${CFormatters.decimal(result.actualAbsoluteError)}\n`);

    return true;
  }

  private async readFunctionKey(): Promise<TFunctionKey | null> {
    const entries = Object.values(FUNCTION_DEFINITIONS);

    console.log('Escolha uma funcao:');
    entries.forEach((pFunctionDefinition, pIndex) => {
      console.log(`${pIndex + 1}) ${pFunctionDefinition.expression}`);
    });
    console.log('0) Sair\n');

    while (true) {
      const rawOption = await this.reader.question('Opcao: ');
      const normalizedOption = rawOption.trim();

      if (!normalizedOption) {
        console.log('Opcao invalida. Escolha uma das opcoes exibidas.');
        continue;
      }

      const selectedOption = Number(normalizedOption);

      if (selectedOption === 0) {
        return null;
      }

      const selectedFunction = entries[selectedOption - 1];

      if (selectedFunction) {
        return selectedFunction.key;
      }

      console.log('Opcao invalida. Escolha uma das opcoes exibidas.');
    }
  }

  private async readNumber(pQuestion: string): Promise<number> {
    while (true) {
      const rawValue = await this.reader.question(pQuestion);
      const normalizedValue = rawValue.replace(',', '.').trim();

      if (!normalizedValue) {
        console.log('Valor invalido. Informe um numero finito.');
        continue;
      }

      const parsedValue = Number(normalizedValue);

      if (Number.isFinite(parsedValue)) {
        return parsedValue;
      }

      console.log('Valor invalido. Informe um numero finito.');
    }
  }

  private async readSubintervalCount(): Promise<number> {
    while (true) {
      const rawValue = await this.reader.question('Quantidade de subintervalos n (Enter = 1): ');
      const normalizedValue = rawValue.trim();

      if (!normalizedValue) {
        return 1;
      }

      const parsedValue = Number(normalizedValue);

      if (Number.isInteger(parsedValue) && parsedValue >= 1) {
        return parsedValue;
      }

      console.log('Valor invalido. Informe um inteiro maior ou igual a 1.');
    }
  }

  private printError(pError: unknown): void {
    if (pError instanceof Error) {
      console.log(`\nErro: ${pError.message}\n`);
      return;
    }

    console.log('\nErro inesperado durante o calculo.\n');
  }
}
