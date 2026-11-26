# Aula de Testes · Exercícios (React + Vitest)

Projeto já configurado com **Vitest**, **Testing Library** e **cobertura (coverage-v8)**.
Você só precisa escrever os testes.

## Preparar

Requer Node 18 ou superior.

```bash
npm install
```

## Exercícios

| # | Tipo | Código | Onde escrever os testes |
|---|------|--------|-------------------------|
| 1 | Caixa preta | `exercicios/triangulo.js` (leia **só a especificação**) | `exercicios/triangulo.test.js` |
| 2 | Caixa branca | `exercicios/multa.js` (leia o código) | `exercicios/multa.test.js` |

Cada arquivo de teste já tem um exemplo pronto e uma lista de `TODO`.

**Exercício 1:** liste as partições e os valores limite e escreva os testes. A função tem **um bug escondido**: encontre-o.

**Exercício 2:** desenhe as decisões, calcule a complexidade ciclomática V(G) e escreva o **mínimo** de testes para chegar a 100% de ramos.

## Comandos

```bash
npm test                      # roda os testes e fica observando (salvou, roda de novo)
npx vitest exercicios/triangulo
npx vitest run exercicios/multa --coverage --coverage.include=exercicios/multa.js
npm run coverage              # cobertura de todos os exercícios
```

Na tabela de cobertura, olhe as colunas **% Branch** e **Uncovered Line #s**.
A versão visual fica em `coverage/index.html`.

## Desafio extra

Crie um componente React para o triângulo em `src/` e teste-o com a Testing Library
(`render`, `screen.getByLabelText`, `userEvent`). Veja o app com `npm run dev`.
