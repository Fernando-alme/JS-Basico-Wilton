let expressao = prompt("Digite uma expressão matemática (ex: (5*8)-9):");

    // Calcula o resultado usando eval
    let resultado = eval(expressao);

    // Mostra o resultado
    alert(`O resultado da expressão ${expressao} é: ${resultado}`);