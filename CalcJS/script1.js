const display = document.getElementById("display");

// Função para adicionar valores no visor
function adicionar(valor) {
  display.value += valor;
}

// Função para limpar
function limpar() {
  if (display.value === "") {
    alert("Nada para limpar. Digite um valor primeiro!");
    return;
  }
  display.value = "";
}

// Função principal para calcular
function calcular() {
  if (display.value === "") {
    alert("Digite algo antes de calcular!");
    return;
  }

  try {
    const resultado = avaliarExpressao(display.value);
    display.value = resultado;
  } catch (e) {
    alert("Expressão inválida!");
  }
}

// ---------- ALGORITMO SHUNTING YARD ----------

// Precedência dos operadores
const precedencia = {
  "+": 1,
  "-": 1,
  "*": 2,
  "/": 2
};

// Função que converte expressão para pós-fixa e avalia
function avaliarExpressao(expr) {
  const saida = [];
  const operadores = [];
  const tokens = expr.match(/\d+(\.\d+)?|[+\-*/]/g);

  for (const token of tokens) {
    if (!isNaN(token)) {
      saida.push(parseFloat(token));
    } else if (token in precedencia) {
      while (
        operadores.length &&
        precedencia[operadores.at(-1)] >= precedencia[token]
      ) {
        saida.push(operadores.pop());
      }
      operadores.push(token);
    }
  }

  while (operadores.length) {
    saida.push(operadores.pop());
  }

  // Avaliar pós-fixa
  const pilha = [];
  for (const token of saida) {
    if (typeof token === "number") {
      pilha.push(token);
    } else {
      const b = pilha.pop();
      const a = pilha.pop();
      switch (token) {
        case "+": pilha.push(a + b); break;
        case "-": pilha.push(a - b); break;
        case "*": pilha.push(a * b); break;
        case "/": pilha.push(a / b); break;
      }
    }
  }

  return pilha[0];
}
