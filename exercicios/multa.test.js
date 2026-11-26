/**
 * EXERCÍCIO 2 — escreva aqui os seus testes de CAIXA BRANCA.
 *
 * Rodar com cobertura:
 *   npx vitest run exercicios/multa --coverage --coverage.include=exercicios/multa.js
 *
 * Olhe as colunas "% Branch" e "Uncovered Line #s". Meta: 100%.
 */
import { describe, it, expect } from 'vitest'
import { calcularMulta } from './multa'

describe('calcularMulta', () => {
  it('exemplo: sem atraso não há multa', () => {
    expect(calcularMulta(0, 'normal', false)).toBe(0)
  })

  // TODO: livro "reservado"

  // TODO: tipo de livro inválido -> toThrow()

  // TODO: mais de 30 dias de atraso

  // TODO: reincidente

  // TODO: atingir o teto de 5000
})
