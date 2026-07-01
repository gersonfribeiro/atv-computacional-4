# Projeto Computacional ED 4 - Regra do Trapezio

Este projeto implementa uma solucao em TypeScript para calcular integrais definidas pela Regra do Trapezio e o erro limitante superior associado.

## Analise do enunciado

O enunciado solicita um programa ou planilha que:

- receba o limite inferior e o limite superior de integracao;
- permita selecionar uma das quatro funcoes: `cos(x)`, `sin(x)`, `e^x` ou `ln(x)`;
- calcule o valor aproximado da integral pela Regra do Trapezio;
- calcule o erro limitante superior da Regra do Trapezio;
- organize a sequencia de calculos e funcione corretamente.

Como o enunciado nao informa uma quantidade obrigatoria de subintervalos, o programa usa `n = 1` como valor padrao. Esse caso corresponde diretamente a Regra do Trapezio simples. Ainda assim, a implementacao permite informar `n > 1`, aplicando a forma composta da regra para melhorar a aproximacao.

## Formulas utilizadas

Para um intervalo `[a, b]` dividido em `n` subintervalos:

```txt
h = (b - a) / n
T_n = h / 2 * [f(x_0) + 2f(x_1) + 2f(x_2) + ... + 2f(x_{n-1}) + f(x_n)]
```

O erro limitante superior e calculado por:

```txt
|E_T| <= ((b - a)^3 / (12 * n^2)) * max |f''(x)|
```

O programa tambem calcula a integral exata de referencia para mostrar o erro absoluto real. Esse valor nao substitui o resultado pedido pelo enunciado, mas ajuda a conferir se o erro real fica abaixo do limitante teorico.

## Funcoes disponiveis

| Opcao | Funcao | Integral exata | Limitante de `|f''(x)|` |
| --- | --- | --- | --- |
| `1` | `cos(x)` | `sin(b) - sin(a)` | maximo exato de `|cos(x)|` no intervalo |
| `2` | `sin(x)` | `-cos(b) + cos(a)` | maximo exato de `|sin(x)|` no intervalo |
| `3` | `e^x` | `e^b - e^a` | `e^b` |
| `4` | `ln(x)` | `(b ln(b) - b) - (a ln(a) - a)` | `1 / a^2`, com `a > 0` |

Para `ln(x)`, o programa valida o dominio e rejeita intervalos com limite inferior menor ou igual a zero.

## Como executar

Instale as dependencias:

```bash
npm install
```

Compile o projeto:

```bash
npm run build
```

Execute a interface de terminal:

```bash
npm start
```

Para rodar os testes automatizados:

```bash
npm test
```

## Exemplo de uso

```txt
Escolha uma funcao:
1) f(x) = cos(x)
2) f(x) = sin(x)
3) f(x) = e^x
4) f(x) = ln(x)
0) Sair

Opcao: 1
Limite inferior a: 0
Limite superior b: 1.57079632679
Quantidade de subintervalos n (Enter = 1): 1
```

Saida esperada, com arredondamento de exibicao:

```txt
Resultado
Funcao: f(x) = cos(x)
Intervalo: [0, 1,57079632679]
Subintervalos: 1
Passo h: 1,57079632679
Integral aproximada: 0,785398163397
Erro limitante superior: 0,32298204816
Integral exata de referencia: 1
Erro absoluto real: 0,214601836603
```
