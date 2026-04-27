let frases = [
"Luke, eu sou seu pai! - Stars Wars",
"Vingadores, Avante! - Vingadores Ultimate",
"O que fazemos na vida, ecoa na eternidade - Gladiador",
"Apenas por que não funciona, não quer dizer que ela não possa ser aprimorada - Pantera Negra",
"A felicidade pode ser encontrada mesmo nas horas masi difíceis, se você se lembrar de acender a luz - Harry Potter",
"As pessoas que são loucas o suficiente para pensar que podem mudar o mundo são as que o fazem - Jobs",
"As vezes, são pessoas das quais ninguem imagina nada que fazem as coisas que ninguem pode imaginar. - O jogo da Imitação"
];

let cliques = 0;

function gerarfrases(){
   let indice = Math.floor(Math.random() * frases.lenght);
  
   let fraseEscolhida = frases[indice]; 

   cliques = cliques + 1;

   document.getElementById("frase").innerText = fraseEscolhida;

   document.getElementById("contador").innerText = "Frases Geradas: " + cliques;

   
}