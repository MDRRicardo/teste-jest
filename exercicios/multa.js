/**
 * EXERCÍCIO 2 — Caixa Branca (agora PODE e DEVE ler o código!)
 *
 * Biblioteca: calcula a multa por atraso na devolução de um livro.
 *
 *  1. Desenhe o fluxo de decisões e calcule a complexidade ciclomática.
 *  2. Escreva o MÍNIMO de testes para atingir 100% de cobertura de ramos.
 *  3. Confirme com:
 *     npx vitest run exercicios/multa --coverage --coverage.include=exercicios/multa.js
 */
export function calcularMulta(diasAtraso, tipoLivro, reincidente) {
  if (diasAtraso <= 0) {
    return 0
  }

  let diaria
  if (tipoLivro === 'reservado') {
    diaria = 50
  } else if (tipoLivro === 'normal') {
    diaria = 20
  } else {
    throw new Error(`Tipo de livro desconhecido: ${tipoLivro}`)
  }

  let multa = diasAtraso * diaria

  if (diasAtraso > 30) {
    multa += 1000            // taxa de bloqueio do cartão
  }

  if (reincidente) {
    multa *= 1.5
  }

  if (multa > 5000) {
    multa = 5000             // teto máximo
  }

  return multa
}
