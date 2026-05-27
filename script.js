let numeros = [];

for(let i = 0; i < 5; i++){

    let numero = Number(prompt("Digite um número"));

    while(isNaN(numero)){

        numero = Number(prompt("Digite apenas números"));

    }

    numeros[i] = numero;

}

alert("Números digitados:");

for(let i = 0; i < 5; i++){

    alert(numeros[i]);

}
 