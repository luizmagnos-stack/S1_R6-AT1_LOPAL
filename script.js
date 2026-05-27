// Cadastro de personagem

let personagem = {
    nome: "",
    obra: "",
    tipo: ""
};
// Nome
while (personagem.nome.trim() == "") {
    personagem.nome = prompt("Digite o nome do personagem:");

    if (personagem.nome.trim() == "") {
        alert("O nome não pode ficar vazio!");
    }
}
// Obra
while (personagem.obra.trim() == "") {
    personagem.obra = prompt("Digite o nome da obra:");

    if (personagem.obra.trim() == "") {
        alert("A obra não pode ficar vazia!");
    }
}
while (personagem.tipo.trim() == "") {
    personagem.tipo = prompt("A obra é filme, série ou jogo?");

    if (personagem.tipo.trim() == "") {
        alert("Digite um tipo válido!");
    }
}  
alert(
    `${personagem.nome} aparece na obra ${personagem.obra}, que é um(a) ${personagem.tipo}.`
  );