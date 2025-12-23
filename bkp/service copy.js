import { emjBrasil } from "./dados.js";

//emojis.sort(()=> 0.5 - Math.random());
// Montando a tabuleiro inicial
let tabuleiro = emjBrasil.sort(()=> Math.random() - 0.5 );

let tabuleiroMontado = tabuleiro.map((peca)=>{
    return peca.num;
})

// Alterando o status de uma peça
function virarCarta(numero){
    tabuleiro[numero].virada = true;
}

function refreshTabuleiro(){

    let newTab = []
    for (let i = 0; i < tabuleiro.length; i++){
 
        if (tabuleiro[i].virada == true){
            //console.log(tabuleiro[i].emj);
            newTab.push(tabuleiro[i].emj)
        } else {
            //console.log(tabuleiro[i].num);
            newTab.push(tabuleiro[i].num)
        }
    }

    console.log(newTab);
}

refreshTabuleiro();

//console.log(emjBrasil)
// console.log(tabuleiro.filter( item => item.status == false));

// let game = tabuleiro.filter( item => item.status == false);

// let gameStatus = game.length;
// console.log(gameStatus)

// if (gameStatus > 0){
//     console.clear();
//     console.log(game)
//     console.log("continue jogar")
// } else {
//     console.log("Jogo encerrado.")
// }

// console.clear();
//     console.log(game)
//     console.log(game)
//     console.log(game)
//     console.log(game)



export { tabuleiro, tabuleiroMontado, refreshTabuleiro, virarCarta}
