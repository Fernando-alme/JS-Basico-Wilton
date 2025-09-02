// solicita as nota do 1º e 2º Simestre50
let var1 = parseFloat(prompt("Informe  nota 1:",50));
let var2 = parseFloat(prompt("Informe a nota 2:",9));
let total = var1 + var2 ; 
let ttf = parseFloat( 60.00 -total.toPrecision(2));

//var de texto
txt= "Você esta reprovado. "

//Realiza a verificação de aprovado/reprovado -->60
if( total >= 60)
    alert(`Você esta aprovado com ${total} pontos, PARABENS!!!`);
    else if( total >= 59)
        alert(`${txt} Faltou ${ttf}  ponto`);
        else alert(`${txt} faltaram ${ttf} pontos`);
        