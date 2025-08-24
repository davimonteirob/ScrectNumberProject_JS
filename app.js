alert(`Bem Vindo ao Jogo do Número Secreto`);
let maximoNumeroSecreto = 100;
var numeroSecreto = parseInt(Math.random() * maximoNumeroSecreto + 1); //numero aleatorio que muda aleatoriamente 
console.log(numeroSecreto);
var inNumero;
let tentativas = 0;

while (inNumero != numeroSecreto) {
  inNumero = prompt(`digite um numero de 1 a ${maximoNumeroSecreto} secret: ${numeroSecreto}`);

  tentativas++;

  if (inNumero == numeroSecreto) {

    break;

  } else {
    alert("voce errou");
    if (inNumero > numeroSecreto) {
      alert(`valor é menor que ${inNumero}`);
    } else if (inNumero < numeroSecreto) {
      alert(`valor é maior que ${inNumero}`);
    }
  }
}

//tentativas maior que 1 ? guarde tentativas, se não (:) tentativa.
let palavraTentativa = tentativas > 1 ? `tentativas` : `tentativa`;


 alert(`Você descobriu o numero secreto  com ${tentativas} ${palavraTentativa}.`);


//tesntando commit interface vs codes


