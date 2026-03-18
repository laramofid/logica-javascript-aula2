# Resolução dos desafios do curso de lógica de programação

## ✨ Objetivo

Este projeto foi criado para praticar conceitos fundamentais de lógica de programação, desenvolvendo habilidades essenciais para a formação de qualquer pessoa que deseja atuar na área de tecnologia.

Durante os exercícios, foram aplicados conhecimentos como variáveis, condicionais, laços de repetição e interação com o usuário, elementos que formam a base do pensamento lógico e da construção de programas.

Mais do que aprender sintaxe, a proposta é fortalecer a capacidade de analisar problemas, estruturar soluções e compreender o funcionamento da programação desde os primeiros passos.

#### Desafios - Respostas

1) Pergunte ao usuário qual é o dia da semana. Se a resposta for "Sábado" ou "Domingo", mostre "Bom fim de semana!". Caso contrário, mostre "Boa semana!".

```js
let diaDaSemana = prompt('Qual é o dia da semana?');
if (diaDaSemana == 'Sábado') {
    alert('Bom fim de semana!');
} else if (diaDaSemana == 'Domingo') {
    alert('Bom fim de semana!');
} else {
    alert('Boa semana!');
}
```

2) Verifique se um número digitado pelo usuário é positivo ou negativo. Mostre um alerta informando.

```js
let numero = prompt('Digite um número');

if (numero > 0) {
    alert('Número positivo!');
} else if (numero < 0) {
    alert('Número negativo!');
} else {
    alert('O número é zero!');
}
```

3) Crie um sistema de pontuação para um jogo. Se a pontuação for maior ou igual a 100, mostre "Parabéns, você venceu!" no console do navegador. Caso contrário, mostre "Tente novamente para ganhar.".

```js
let pontuacao = Number(prompt('Digite sua pontuação'));

if (pontuacao >= 100) {
    console.log('Parabéns, você venceu!');
} else {
    console.log('Tente novamente para ganhar.');
}
```

4) Crie uma mensagem que informa o usuário sobre o saldo da conta, usando uma template string para incluir o valor do saldo.

```js
let saldo = Number(prompt('Informe seu saldo'));
alert('Seu saldo e de R${saldo}');
```

5) Peça ao usuário para inserir seu nome usando prompt. Em seguida, mostre um alerta de boas-vindas usando esse nome.

```js
let nome = prompt('Qual o seu nome?');
alert(`Boas vindas ${nome}`);
```