// Chave única
const CHAVE_STORAGE = 'primeiro_emprego_usuarios';

// Mapeamento dos elementos do HTML (DOM)
const inputNome = document.getElementById('nome');
const inputEmail = document.getElementById('email');
const btnCadastrar = document.getElementById('btnCadastrar');
const btnLimpar = document.getElementById('btnLimpar');
const listaUsuarios = document.getElementById('listaUsuarios');
const btnExcluirTodos = document.getElementById('btnExcluirTodos');
const inputPesquisa = document.getElementById('inputPesquisa');
const btnPesquisar = document.getElementById('btnPesquisar');

// Função para buscar dados do Local Storage (retorna um array JS)
function obterDados() {
    const dados = localStorage.getItem(CHAVE_STORAGE); // Recupera os dados armazenados como string JSON
    return dados ? JSON.parse(dados) : []; // Retorna um array vazio se não houver dados, se houver, converte de volta para array JS
}

// Função para salvar o array de volta no Local Storage como JSON
function salvarDados(dadosArray) {
    localStorage.setItem(CHAVE_STORAGE, JSON.stringify(dadosArray)); // Armazena o array como string JSON
}

// Função para renderizar a lista na tela
function atualizarLista(termoPesquisa = '') {
    listaUsuarios.innerHTML = ''; // Limpa a lista atual na tela
    const dados = obterDados();

    // Filtra os dados se houver termo de pesquisa (Critério 4)
    const dadosFiltrados = dados.filter(usuario => {
        const termo = termoPesquisa.toLowerCase();
        return usuario.nome.toLowerCase().includes(termo) || usuario.email.toLowerCase().includes(termo);
    });

    dadosFiltrados.forEach((usuario, index) => {
        const li = document.createElement('li'); //Cria um elemento <li> para cada usuário
        
        // Formata os dados para exibição (data, nome e email)
        const info = document.createElement('div'); //Cria um <div> para conter as informações do usuário
        info.innerHTML = `<strong>Data:</strong> ${usuario.data} <br>
                          <strong>Nome:</strong> ${usuario.nome} <br>
                          <strong>E-mail:</strong> ${usuario.email}`;
        
        // Botão para excluir um determinado item
        const btnExcluir = document.createElement('button');
        btnExcluir.textContent = 'Excluir';
        btnExcluir.className = 'btn-excluir';
        btnExcluir.onclick = () => excluirItem(usuario.id);

        li.appendChild(info); // Adiciona as informações do usuário ao <li>
        li.appendChild(btnExcluir); // Adiciona o botão de excluir ao <li>
        listaUsuarios.appendChild(li); // Adiciona o <li> na lista de usuários na tela
    });
}

// 1. Função para Cadastrar (Critério 1 - Incluir numa lista e Local Storage)
btnCadastrar.addEventListener('click', () => {
    const nome = inputNome.value.trim();
    const email = inputEmail.value.trim();

    if (nome === '' || email === '') {
        alert('Por favor, preencha todos os campos!');
        return;
    }

    const dataAtual = new Date().toLocaleString('pt-BR'); // Pega data e hora atual

    const novoUsuario = {
        id: Date.now(), // ID único baseado no timestamp
        nome: nome,
        email: email,
        data: dataAtual
    };

    const dados = obterDados(); //Recupera os dados atuais do Local Storage
    dados.push(novoUsuario); // Adiciona no array
    salvarDados(dados); // Salva tudo com os novos dados no Local Storage

    // Limpa inputs e atualiza tela
    limparCampos();
    atualizarLista();
});

// 5. Função para limpar os campos (Critério 5)
function limparCampos() {
    inputNome.value = '';
    inputEmail.value = '';
}
btnLimpar.addEventListener('click', limparCampos);

// 2. Função para excluir um único item (Critério 2)
function excluirItem(id) {
    if (confirm('Tem certeza que deseja excluir este usuário?')) {
        let dados = obterDados();
        // Filtra mantendo todos que tem o ID diferente do que queremos excluir
        dados = dados.filter(usuario => usuario.id !== id);
        salvarDados(dados);
        atualizarLista();
    }
}

// 3. Função para excluir todos os itens (Critério 3)
btnExcluirTodos.addEventListener('click', () => {
    const dados = obterDados();
    if (dados.length === 0) {
        alert('A lista já está vazia.');
        return;
    }

    if (confirm('ATENÇÃO: Deseja realmente excluir TODOS os usuários?')) {
        salvarDados([]); // Salva um array vazio no lugar
        atualizarLista();
    }
});

// 4. Função para pesquisar (Critério 4)
btnPesquisar.addEventListener('click', () => {
    const termo = inputPesquisa.value.trim();
    atualizarLista(termo);
});

// Atualizar lista conforme digita (Opcional, melhora a experiência)
inputPesquisa.addEventListener('keyup', (e) => {
    if(e.key === 'Enter') {
        atualizarLista(inputPesquisa.value.trim());
    }
});

// Carrega a lista ao abrir a página
window.onload = () => atualizarLista();