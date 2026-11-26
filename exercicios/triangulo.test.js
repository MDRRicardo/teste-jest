/**
 * EXERCÍCIO 1 — escreva aqui os seus testes de CAIXA PRETA.
 *
 * Passo 1: liste as partições de equivalência (como comentário).
 * Passo 2: liste os valores limite.
 * Passo 3: transforme cada um em teste.
 *
 * Rodar:  npx vitest exercicios/triangulo
 */
import { describe, it, expect } from 'vitest'
import { classificarTriangulo } from './triangulo'

describe('classificarTriangulo', () => {
  it('exemplo: três lados iguais é equilátero', () => {
    expect(classificarTriangulo(3, 3, 3)).toBe('Equilátero')
  })

  // TODO: isósceles

  // TODO: escaleno

  // TODO: lados inválidos (zero, negativo) -> toThrow()

  // TODO: lados que NÃO formam triângulo

  // TODO: e o valor limite? (dica: quando um lado é EXATAMENTE a soma dos outros dois)
})
