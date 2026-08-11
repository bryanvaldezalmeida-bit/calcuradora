let nome;
let idade;
let numero1;
let numero2;
let sub;
let soma;
let multi;

nome = prompt("qual é seu nome");
alert("ola, " + nome +"! seja bem vindo a nossa calcuradora" );
numero1 = Number (prompt ("digite o primeiro número"));
numero2 = Number (prompt ("digite o segundo número"));
soma = numero1 + numero2;
sub = numero1 - numero2;
multi = numero1 * numero2;
div = numero1 / numero2;

alert("O reultado é \nsoma;  " + soma + "\nsubtração  " + sub + "\nmultiplicação; " + sub + "\divisão;" + div)