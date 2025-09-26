const tela = document.querySelector('.tela')

let conta = '';
function clique(valor){
    if(valor == 'AC'){
        conta = ''
    } else if(valor == '='){
        conta = eval(conta);
    } else if(valor == 'back'){
        conta = conta.slice(0, -1);
    } else {
        conta += `${valor}`;
    }
    tela.innerHTML = `<p>${conta}</p>`

}