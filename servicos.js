// Arquivo de serviço para funções do jogo.

// Importando array
import { emojis } from './dados.js';

// Tabuleiro inicial reorganizado aleatoriamente
let tabuleiroOriginal = emojis.sort(()=> Math.random() - 0.5 );

// Tabuleiro inicial apenas com os números de indice
let tabuleiroNumerado = tabuleiroOriginal.map((array, index) => {
    return index;
});

// Array que contem o tabuleiro resetado à partirr do tabuleiroNumerado
let tabuleiroResetado = [...tabuleiroNumerado]

// Função para resetar o tabuleiro numerado
function resetarTabuleiro(){
    tabuleiroNumerado =[...tabuleiroResetado]
    console.clear();
    console.log(tabuleiroNumerado);
}

// Função para virar uma carta
function virarCarta(carta){
    tabuleiroNumerado[carta] = tabuleiroOriginal[carta];
    console.clear();
    console.log(tabuleiroNumerado);
}

// Função para verificar se é um numero
function verificaSeNumero(entrada){
    if(isNaN(entrada)){
        return false;
    }else{
        if(entrada >= 0 && entrada <= 15){
            return true;
        }else{
            return false;
        }
    }
};


// Função de data/hora
function exibirDataHora(){
    let data = new Date();
    return data;
}


// Exportando as funções
export { tabuleiroOriginal, tabuleiroNumerado, virarCarta,  tabuleiroResetado, resetarTabuleiro, verificaSeNumero, exibirDataHora }

