/**
 *  Este é o Jogo da Memória em terminal
 */

// Importando a biblioteca readline-sync
import entradaDeDados from 'readline-sync';

// Importando funções
import { tabuleiroOriginal, tabuleiroNumerado, virarCarta, tabuleiroResetado, resetarTabuleiro, verificaSeNumero, exibirDataHora } from './servicos.js';

console.clear();
console.log(" **** Bem vindo ao Jogo da Memória ***** ");
console.log(" ");
console.log(`Você iniciou o jogo às ${exibirDataHora()}`)

// Exibindo o Tabuleiro inicial
console.log("Tabuleiro:");
console.log(tabuleiroNumerado);

let contadorDePares = 0;
let contadorReset = 5 ;
while (contadorReset > 0 ) {

    console.log(`Vamos lá, você pode errar até ${contadorReset} vezes.`)

    // Solicitando a Primeira Carta
    let carta1 = entradaDeDados.question("Escolha a primeira carta: ");
    // Validado entrada de dados 1 - testa com um função se foi digitado um número e um segundo laço verifica se foi apenas apertado enter
    if(verificaSeNumero(carta1)){
        if(carta1.trim() !== ""){
            virarCarta(carta1); 
        } else {
            console.log("ERRO! você não escolheu um numero, apenas apertou enter.")
            entradaDeDados.question("Pressione uma tecla para continuar...")
            contadorReset--;
            resetarTabuleiro();
            continue;
        }
    } else {
        console.log("ERRO! você deve digitar um número válido entre 0 e 15")
        entradaDeDados.question("Pressione uma tecla para continuar...")
        contadorReset--;
        resetarTabuleiro();
        continue;
    }
   
    // Solitando a Segunda Carta
    let carta2 = entradaDeDados.question("Escolha a segunda carta: ");
    // Validando entrada de dados 2 - testa com um função se foi digitado um número e um segundo laço verifica se foi apenas apertado enter
    if(verificaSeNumero(carta2)){
        if(carta2.trim() !== ""){
           virarCarta(carta2); 
        } else {
            console.log("ERRO! você não escolheu um numero, apenas apertou enter.")
            entradaDeDados.question("Pressione uma tecla para continuar...")
            contadorReset--;
            resetarTabuleiro();
            continue;
        }
    } else {
        console.log("ERRO! você deve digitar um número válido entre 0 e 15")
        entradaDeDados.question("Pressione uma tecla para continuar...")
        contadorReset--;
        resetarTabuleiro();
        continue;
    }

    // Verificando se as cartam combinam
    if (tabuleiroNumerado[carta1] != tabuleiroNumerado[carta2]){
        console.log("Erro: - as cartas não combinam '❌' !");
        contadorReset--;
        console.log(`Você ainda tem ${contadorReset} tentativas.`);
        entradaDeDados.question("Pressione uma tecla para continuar... ");
        contadorDePares = 0;
        resetarTabuleiro();
        
    } else {
        console.log("Sucesso - as cartas combinam '✅' !");
        contadorDePares++
        console.log(`Você já encontou ${contadorDePares} par(es).`)
    }

    if(contadorReset == 0){
        console.log("Seu numero de Tentativas acabou. Obrigado por jogar.");
        console.clear();
        console.log(`Você terminou o jogo às ${exibirDataHora()}`)
        entradaDeDados.question("Pressione uma tecla para terminar e veja todas as cartas viradas.");
        console.log(tabuleiroOriginal)
        console.log("Até a próxima vez!!!")
    }

    if (contadorDePares == 8){
        console.log("Parabéns, você VENCEU!!!!! ");
        console.log(`você encontou os ${contadorDePares} de cartas!`)
        entradaDeDados.question("Pressione uma tecla para terminar e confira todas as cartas viradas.");
        console.log(tabuleiroOriginal)
        console.log("Até a próxima vez!!!")
    }
};