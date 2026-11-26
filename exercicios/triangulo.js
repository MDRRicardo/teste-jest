/**
 * EXERCÍCIO 1 — Caixa Preta (NÃO leia o código abaixo da especificação!)
 *
 * Especificação:
 *   classificarTriangulo(a, b, c) recebe os três lados e devolve:
 *     - "Equilátero"  se os três lados forem iguais
 *     - "Isósceles"   se exatamente dois lados forem iguais
 *     - "Escaleno"    se os três lados forem diferentes
 *     - "Inválido"    se os lados não formarem um triângulo
 *                     (um lado maior OU IGUAL à soma dos outros dois)
 *   Lados menores ou iguais a zero lançam Error.
 *
 * ATENÇÃO: esta função tem UM bug escondido.
 * Use Partição de Equivalência e Valor Limite para encontrá-lo.
 */

// ============================================================
//  Não role para baixo durante o exercício :)
// ============================================================
//
//
//
//
//
//
//
//
//
//
//

export function classificarTriangulo(a, b, c) {
  if (a <= 0 || b <= 0 || c <= 0) {
    throw new Error('Os lados devem ser positivos')
  }
  if (a + b < c || a + c < b || b + c < a) {
    return 'Inválido'
  }
  if (a === b && b === c) return 'Equilátero'
  if (a === b || b === c || a === c) return 'Isósceles'
  return 'Escaleno'
}
