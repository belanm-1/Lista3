// questao 1 
function valorCompra(){
    const precoCaderno = 12.50;
    let quantidade = prompt("quantidade de cadernos comprados:");
    let total = quantidade * precoCaderno;
    return("Valor total da compra: R$ " + total());
}
console.log(valorCompra());