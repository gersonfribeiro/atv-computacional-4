export class CFormatters {
  /**
   * Formata numeros para leitura humana em pt-BR, preservando precisao suficiente
   * para conferir resultados de integracao numerica.
   */
  public static decimal(pValue: number): string {
    if (!Number.isFinite(pValue)) {
      return String(pValue);
    }

    const absoluteValue = Math.abs(pValue);

    if (absoluteValue !== 0 && (absoluteValue < 1e-8 || absoluteValue >= 1e12)) {
      return pValue.toExponential(10);
    }

    return new Intl.NumberFormat('pt-BR', {
      maximumFractionDigits: 12,
    }).format(pValue);
  }
}
