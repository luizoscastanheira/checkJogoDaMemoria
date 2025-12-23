// Este é o Jogo da Memória, feito para rodar em Terminal com Node.js.

// Importando módulos
import entradaDeDados from "readline-sync";



import { refreshTabuleiro, tabuleiro, montarTabuleiro, virarCarta, resetarStatus, compararCartas, contadorReset} from "./service.js";

console.clear();

console.log(" *********** Bem-vindo ao Jogo da Memória *************** ");
console.log(" ******************************************************** ");
console.log(" Tabuleiro - Jogo da Memória ");

// Montando o tabuleiro inicial
montarTabuleiro();


console.log("Jogando");


let primeiroNumero = entradaDeDados.question("Digite o primeiro número:");
virarCarta(primeiroNumero)
refreshTabuleiro();

let segundoNumero =  entradaDeDados.question("Digite o segundo número:");
virarCarta(segundoNumero)
refreshTabuleiro();

// Comparando Cartas
       
compararCartas(tabuleiro, primeiroNumero, segundoNumero);