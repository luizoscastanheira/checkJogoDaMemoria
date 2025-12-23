/**
 *  Este é o Jogo da Memória em terminal
 */

// Importando a biblioteca readline-sync
import entradaDeDados from 'readline-sync';

// Importando funções
import { tabuleiroOriginal, tabuleiroNumerado, virarCarta, tabuleiroResetado  } from './servicos.js';

console.clear();
console.log(" * Bem vindo ao Jogo da Memória * ");
console.log(" ");

console.log("Tabuleiro:")
console.log(tabuleiroNumerado)

let contadorReset = 0;
while (contadorReset < 6 ) {

    let carta1 = Number(entradaDeDados.question("Escolha a primeira carta: "))
    virarCarta(carta1)

    let carta2 = Number(entradaDeDados.question("Escolha a segunda carta: "))
    virarCarta(carta2)

    if (tabuleiroNumerado[carta1] != tabuleiroNumerado[carta2]){
        console.log("Erro: - as cartas não combinam '❌' !")
    } else {
        console.log("Sucesso - as cartas combinam '✅' !")
    }

contadorReset++
}


// Apeans para teste - APAGUE depois
console.log(tabuleiroOriginal)
console.log(tabuleiroNumerado)
console.log(tabuleiroResetado)








