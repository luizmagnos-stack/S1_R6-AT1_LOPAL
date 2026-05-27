// pegar 5 produtos e somar os preços dos produtos

let produtos = [];
let total= 0; 
for (let i = 0; i < 5; i++){
  let nome;
  let preco;

  // validar nome
  while (true) {
    nome = prompt(`Digite o nome do ${i + 1} produto:`);

    if (nome.trim() === "") {
      alert("Digite um nome válido!");
    } else {
      break;
    }
  }

  // validar preço
  while (true) {
    preco = Number(prompt(`Digite o preço do ${i + 1} produto:`));

    if (isNaN(preco) || preco <= 0) {
      alert("Digite um preço válido!");
    } else {
      break;
    }
  }

  produtos.push({
    nome: nome,
    preco: preco
  });

  total += preco;
}

let resultado = "===== LISTA =====\n\n";

for (let i = 0; i < produtos.length; i++) {
  resultado += `${i + 1}Produto: ${produtos[i].nome}\n`;
  resultado += `Preço: R$ ${produtos[i].preco}\n`;
  resultado += "-\n";
}

resultado += `\nTotal da compra: R$ ${total}`;

alert (resultado);

// "/n" = No programa foi utilizado para ter a quebra de linha para o sistema ficar perfeito e organizado.