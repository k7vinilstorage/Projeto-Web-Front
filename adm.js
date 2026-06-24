const CHAVE_STORAGE = 'primeiro_emprego_usuarios';

const inputNome = document.getElementById('nome');
const inputEmail = document.getElementById('email');
const btnCadastrar = document.getElementById('btnCadastrar');
const btnLimpar = document.getElementById('btnLimpar');
const listaUsuarios = document.getElementById('listaUsuarios');
const btnExcluirTodos = document.getElementById('btnExcluirTodos');
const inputPesquisa = document.getElementById('inputPesquisa');
const btnPesquisar = document.getElementById('btnPesquisar');

function obterDados() {
    const dados = localStorage.getItem(CHAVE_STORAGE); 
    return dados ? JSON.parse(dados) : [];
}


function salvarDados(dadosArray) {
    localStorage.setItem(CHAVE_STORAGE, JSON.stringify(dadosArray)); 
}

function atualizarLista(termoPesquisa = '') {
    listaUsuarios.innerHTML = ''; 
    const dados = obterDados();

    const dadosFiltrados = dados.filter(usuario => {
        const termo = termoPesquisa.toLowerCase();
        return usuario.nome.toLowerCase().includes(termo) || usuario.email.toLowerCase().includes(termo);
    });

    dadosFiltrados.forEach((usuario, index) => {
        const li = document.createElement('li'); 
        
        
        const info = document.createElement('div'); 
        info.innerHTML = `<strong>Data:</strong> ${usuario.data} <br>
                          <strong>Nome:</strong> ${usuario.nome} <br>
                          <strong>E-mail:</strong> ${usuario.email}`;
        
        
        const btnExcluir = document.createElement('button');
        btnExcluir.textContent = 'Excluir';
        btnExcluir.className = 'btn-excluir';
        btnExcluir.onclick = () => excluirItem(usuario.id);

        li.appendChild(info); 
        li.appendChild(btnExcluir); 
        listaUsuarios.appendChild(li); 
    });
}


btnCadastrar.addEventListener('click', () => {
    const nome = inputNome.value.trim();
    const email = inputEmail.value.trim();

    if (nome === '' || email === '') {
        alert('Por favor, preencha todos os campos!');
        return;
    }

    const dataAtual = new Date().toLocaleString('pt-BR'); 

    const novoUsuario = {
        id: Date.now(), 
        nome: nome,
        email: email,
        data: dataAtual
    };

    const dados = obterDados(); 
    dados.push(novoUsuario); 
    salvarDados(dados); 

   
    limparCampos();
    atualizarLista();
});


function limparCampos() {
    inputNome.value = '';
    inputEmail.value = '';
}
btnLimpar.addEventListener('click', limparCampos);


function excluirItem(id) {
    if (confirm('Tem certeza que deseja excluir este usuário?')) {
        let dados = obterDados();
        dados = dados.filter(usuario => usuario.id !== id);
        salvarDados(dados);
        atualizarLista();
    }
}

btnExcluirTodos.addEventListener('click', () => {
    const dados = obterDados();
    if (dados.length === 0) {
        alert('A lista já está vazia.');
        return;
    }

    if (confirm('ATENÇÃO: Deseja realmente excluir TODOS os usuários?')) {
        salvarDados([]);
        atualizarLista();
    }
});

btnPesquisar.addEventListener('click', () => {
    const termo = inputPesquisa.value.trim();
    atualizarLista(termo);
});

inputPesquisa.addEventListener('keyup', (e) => {
    if(e.key === 'Enter') {
        atualizarLista(inputPesquisa.value.trim());
    }
});

window.onload = () => atualizarLista();