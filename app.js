let diaDaSemana = prompt('Qual é o dia da semana?');
if (diaDaSemana == 'Sábado') {
    alert('Bom fim de semana!');
} else if (diaDaSemana == 'Domingo') {
    alert('Bom fim de semana!');
} else {
    alert('Boa semana!');
}



let numero = prompt('Digite um número');

if (numero > 0) {
    alert('Número positivo!');
} else if (numero < 0) {
    alert('Número negativo!');
} else {
    alert('O número é zero!');
}



let pontuacao = Number(prompt('Digite sua pontuação'));

if (pontuacao >= 100) {
    console.log('Parabéns, você venceu!');
} else {
    console.log('Tente novamente para ganhar.');
}


let saldo = Number(prompt('Informe seu saldo'));
alert('Seu saldo e de R${saldo}');



let nome = prompt('Qual o seu nome?');
alert(`Boas vindas ${nome}`);

