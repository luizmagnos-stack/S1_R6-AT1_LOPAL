let total = 0;
let maisCaro = 0;
let maisBarato = 0;
//verficar o produto que o usuário escolheu,para saber qual é o mais caro e qual é o mais barato
let nomeCaro = "";
let nomeBarato = "";

for (let i = 1; i <= 5; i++) {

  let nome = prompt("Digite o nome do produto:");
  let preco = Number(prompt("Digite o preço do produto:"));

  total = total + preco;

  if (i == 1) {
    // mostra o produto mais caro e o mais barato
    maisCaro = preco;
    maisBarato = preco;

    nomeCaro = nome;
    nomeBarato = nome;
  }

  if (preco > maisCaro) {
    maisCaro = preco;
    nomeCaro = nome;
  }

  if (preco < maisBarato) {
    maisBarato = preco;
    nomeBarato = nome;
  }
}

alert("Total da compra: R$ " + total.toFixed(2));
//toFixed usado no programa para formatar um numero em relação a casas decimais.
alert(
  "Produto mais caro: " + nomeCaro + " R$ " + maisCaro.toFixed(2) +
  "\nProduto mais barato: " + nomeBarato + " R$ " + maisBarato.toFixed(2)
);