'use strict'

// 1. Pegar as referências dos elementos da tela
const valor1Input = document.getElementById('caixa-valor1')
const valor2Input = document.getElementById('caixa-valor2')
const resultadoDiv = document.getElementById('resultado')

const botaoSoma = document.getElementById('botao-somar')
const botaoSubtrair = document.getElementById('botao-subtrair')
const botaoMultiplicar = document.getElementById('botao-multiplicar')
const botaoDividir = document.getElementById('botao-dividir')

// 2. Criar as funções de cálculo
function somar() {
    const n1 = Number(valor1Input.value)
    const n2 = Number(valor2Input.value)
    const conta = n1 + n2
    resultadoDiv.textContent = `Resultado = ${conta}`
}

function subtrair() {
    const n1 = Number(valor1Input.value)
    const n2 = Number(valor2Input.value)
    const conta = n1 - n2
    resultadoDiv.textContent = `Resultado = ${conta}`
}

function multiplicar() {
    const n1 = Number(valor1Input.value)
    const n2 = Number(valor2Input.value)
    const conta = n1 * n2
    resultadoDiv.textContent = `Resultado = ${conta}`
}

function dividir() {
    const n1 = Number(valor1Input.value)
    const n2 = Number(valor2Input.value)
    const conta = n1 / n2
    resultadoDiv.textContent = `Resultado = ${conta}`
}

// 3. Conectar os botões do HTML com as funções do JavaScript (Eventos)
botaoSoma.addEventListener('click', somar)
botaoSubtrair.addEventListener('click', subtrair)
botaoMultiplicar.addEventListener('click', multiplicar)
botaoDividir.addEventListener('click', dividir)
