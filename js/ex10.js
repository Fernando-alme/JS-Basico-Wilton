let x = parseInt( prompt("Informe um numero maior que 0",0));
let nome = prompt("Digite o seu nome completo?", "Fernando Almeida");

    
if (x == 0) 
    document.write(`<p>Não terá repetição do nome = ${nome.toUpperCase()}</p>`);
 else 
    document.write(`<p>${(nome.toUpperCase() + "<br>").repeat(x)}</p>`);
