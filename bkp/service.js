import { emjBrasil} from "./dados.js";

// Variável Contadora de resets
let contadorReset = 5;

// Variável que contém o tabuleiro inicial embaralhado ao carregar o jogo
let tabuleiro = emjBrasil.sort(()=> Math.random() - 0.5 );

// Função para montar um tabuleiro inicial apenas com os indices do array de objetos
function montarTabuleiro(){
    console.log(tabuleiro.map((peca, index)=>{
        return index;
    }))
}

// Função para alterar o status - virar uma carta - de uma peça de false para true
function virarCarta(numero){
    tabuleiro[numero].virada = true;
}

// Função para recriar o tabuleiro após alterações no status de uma carta
function refreshTabuleiro(){

    let newTab = []

    tabuleiro.forEach((item, indice)=>{
        if (item.virada == true){
            newTab.push(item.emj)
        } else {
            newTab.push(indice)
        }
    });

    console.clear();
    console.log(" *********** Bem-vindo ao Jogo da Memória *************** ");
    console.log(" ************** Continuando a jogar ********************* ");
    console.log(" Tabuleiro - Jogo da Memória ");
    console.log(newTab)
}

// Função para resetar o status de todas as cartas para false
function resetarStatus (){

    tabuleiro.map((item)=>{
        if(item.virada == true) {
            item.virada = false;
        }
    });

    contadorReset--
}

// Função para comparar cartas
function compararCartas(array, carta1, carta2){

    
        if (array[carta1].emj == array[carta2].emj){
            console.clear()
            refreshTabuleiro();
            console.log("Que legal! Acertou, vamos continuar...")

        } else {
            resetarStatus();
            refreshTabuleiro()
            console.log("Que pena! Errou uma, vamos continuar...")
            console.log(contadorReset)
        
        }

        
        
}

export { tabuleiro, montarTabuleiro, refreshTabuleiro, virarCarta, resetarStatus, compararCartas, contadorReset }
