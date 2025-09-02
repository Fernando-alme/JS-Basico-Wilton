// solicita o nome do usuario
let Nome = prompt("Digite seu Nome Completo:","Fernando Almeida");

// Solicita a idade do usuario
let idade  = parseInt( prompt("Digite sua idade:",31)) ; 

//textos de exibição
txt1 = ", você ainda NÃO POSSUI idade para tirar carteira, ainda ";
txt2 = ", você já POSSUI idade para tirar carteira";

// Realiza uma verificação
if( idade == 0)
    alert(`${Nome}, você não tem ${idade} de idade. Insira uma idade valida!!!`);
else if( idade >= 18)
    alert(`${Nome} ${txt2}`);
    else if( idade == 17)
    alert(`${Nome} ${txt1} falta ${18 -idade} ano`);
        else  alert(`${Nome} ${txt1} faltam ${18 -idade} anos`);
        