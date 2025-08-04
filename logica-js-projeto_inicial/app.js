alert("Boas vidas ao jogo do numero secreto");
let NumeroMaximo = 100;
let numeroSecreto = parseInt(Math.random()*NumeroMaximo +1);
console.log(numeroSecreto);
let chute ;
let tentativas = 1;

//enquanto o chute nao for igual ao meu numero secreto execute:
while (chute != numeroSecreto){
    chute = prompt(`Escolha um numero de 1 a ${NumeroMaximo}`);
    // se o chute for igual o numero secreto 
	if(chute==numeroSecreto){
		break;
	}else{
		if(chute>numeroSecreto){
			alert(`O numero secreto é menor que ${chute}`);
		}else{
			alert(`O numero secreto é maior que ${chute}`);
		}
		//tentativas= tentativas +1;
		tentativas++;
		}
	}
let palavraTentativa= tentativas> 1 ? "Tentavivas" : " Tentativa";
alert(`Parabens o numero secreto é ${numeroSecreto} com ${tentativas} ${palavraTentativa}.`)


//if(tentativas>1){
//	alert(`Parabens o numero secreto é ${numeroSecreto} com ${tentativas} tentativas`)
//}else{
//	alert(`Parabens o numero secreto é ${numeroSecreto} com ${tentativas} tentativa`);// para atribuir uma variavel a uma string, devemos chamar(`texto ${}`)
//}
