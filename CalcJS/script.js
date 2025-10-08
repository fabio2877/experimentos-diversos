let display = document.getElementById('display');

//adiciona numeros e operadores ao visor

function adicionar(valor){
    display.value += valor;

}

//limpa display

function limpar(){
    display.value = '';

}

// calcule os resultados

function calcular() {
    try {
        display.value = eval(display.value);   //usa eval para simplificar
    } catch(e) {
     display.value = 'erro';
    
    }
}



