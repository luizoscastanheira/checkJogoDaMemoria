// Arquivo de serviço para funções do jogo.

// Importando array
import { emojis } from './dados.js';

// Tabuleiro inicial reorganizado aleatoriamente
let tabuleiroOriginal = emojis.sort(()=> Math.random() - 0.5 );

// Tabuleiro inicial apenas com os números de indice
let tabuleiroNumerado = tabuleiroOriginal.map((array, index) => {
    return index;
});

let tabuleiroResetado = [...tabuleiroNumerado]

// Função para virar uma carta
function virarCarta(carta){
    tabuleiroNumerado[carta] = tabuleiroOriginal[carta];
    console.clear();
    console.log(tabuleiroNumerado);
}

// Função para resetar o tabuleiro numerado
//let tabuleiroResetado = tabuleiroOriginal.map((array, index) => {
//    return index;
// });



// Exportando as funções
export { tabuleiroOriginal, tabuleiroNumerado, virarCarta,  tabuleiroResetado }

