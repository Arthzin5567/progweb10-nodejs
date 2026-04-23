// Lista
let listaSalario = [];

function atualizarLista() {
    const listaDiv = document.getElementById('listaValores');

    // Limpa a lista atual
    listaDiv.innerHTML = '';

    // Verifica se o vetor está vazio
    if (listaSalario.length === 0) {
        listaDiv.innerHTML = '<div class="vazio">Nenhum valor cadastrado</div>';
        return;
    }

    for (let i = 0; i < listaSalario.length; i++) {
    const item = document.createElement('div');
    item.className = 'item-lista';
    item.innerHTML = `<span class="item-valor">R$ ${listaSalario[i].toFixed(2)}</span>`;
    listaDiv.appendChild(item);
  }
}



function adicionarSalario() {
    const input = document.getElementById("salario");
    const salario = parseFloat(input.value);

    // Valida se é um número
    if (isNaN(salario)) {
        alert('Por favor, digite um número válido!');
        input.focus();
        return;
    }

    listaSalario.push(salario); // Adiciona o salário na lista

    // Limpa o input
    input.value = '';
    input.focus();

    // Atualiza a lista
    atualizarLista();
    // Atualiza o maior salario
    maiorSalario()
}

function maiorSalario() {
    const maior = Math.max(...listaSalario);
    document.getElementById('maiorSalario').textContent = `R$ ${maior.toFixed(2)}`;
}

// Função para limpar toda a lista
function limparLista() {
    if (listaSalario.length === 0) {
        alert('A lista já está vazia!');
        return;
    }

    if (confirm('Deseja realmente limpar todos os números?')) {
        // Limpa o vetor
        listaSalario = [];

        // Atualiza a lista
        atualizarLista();
    }
}

// Atualiza a lista
atualizarLista();
