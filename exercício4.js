//questão 4
function jurosAcumulados(meses){
let valorEmprestimo = 1000;
let taxaJuros = 0.05;
let num_meses = meses;
let juros = valorEmprestimo * taxaJuros * num_meses;
let total = valorEmprestimo + juros;
return{juros,total};

}

console.log(jurosAcumulados(2));