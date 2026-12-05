const dados = [
  {
    titulo: "Questão 1 — Calculadora de Média Escolar",
    html: `<input type="text" id="nomeAluno" placeholder=" nome do aluno"><input type='number' id='nota1' placeholder='Nota 1'>
    <input type='number' id='nota2' placeholder='Nota 2'>
    <input type='number' id='nota3' placeholder='Nota 3'>
    <button onclick='q1()'>Calcular</button>`,
  },
  {
    titulo: "Questão 2 — Gerador de Tabuada Interativa",
    html: `<input type="number" id="numTabuada" placeholder="Num para Tabuada">
        <button onclick="q2()">Tabuada</button>`,
  },
  {
    titulo: "Questão 3 — Simulador de Compras com Desconto",
    html: `<input type="text" id="nomeProduto" placeholder=" nome do produto">
    <input type="number" id="valor" placeholder="valor unitário">
    <input type="number" id="quantidade" placeholder="quantidade">
    <input type="number" id="desconto" placeholder="percentual de desconto(%)">
    <button onclick="q3()">Calcular</button>`,
  },
  {
    titulo: "Questão 4 — Cadastro e Listagem de Alunos",
    html: ` <input type="text" id="q4nome" placeholder="nome">
    <input type="number" id="idade" placeholder="idade">
    <input type="text" id="curso" placeholder="curso">
    <input type="text" id="matricula" placeholder="matrícula">
    <button onclick="q4('salvar')">salvar</button>
    <button onclick="q4('mostrar')">mostrar</button>

`,
  },
  {
    titulo: "Questão 5 — Sistema de Pesquisa e Filtro",
    html: ` <input type="text" id="inputPesquisaAluno">
        <div class="selectContainer">
            <select name="" id="inputFiltrarCurso">
                <option value="todos">Todos</option>
                <option value="ti">TI</option>
                <option value="moda">Moda</option>
            </select>
        </div>
        <div id="q5JsContainer"></div>
`,
  },
 {
    titulo: "Questão 6 — Controle de Estoque",
    html: `<h4>Cadastrar Produto</h4>
        <input type="text" id="Q6produto" placeholder="Produto">
        <input type="number" id="Q6codigo" placeholder="Codigo">
        <input type="number" id="Q6quatidade" placeholder="Quantidade">
        <input type="number" id="Q6precoUnitario" placeholder="Preco Unitario">
        <button onclick="q6('adicionar')">adicionar</button>
        <button onclick="q6('mostrar')">mostrar</button>

        <br><br>
        <h4>Movimentar Estoque (Entrada / Saída)</h4>
        <input type="number" id="Q6codigoMov" placeholder="Código do produto">
        <input type="number" id="Q6qtdMov" placeholder="Quantidade">
        <button onclick="q6('entrada')">Registrar Entrada</button>
        <button onclick="q6('saida')">Registrar Saída</button>

        <div id="q6JsContainer"></div>
`,
  },
  {
    titulo: "Questão 7 — Sistema de Monitoramento da Frequencia Escolar",
    html: `<h4>Cadastrar Estudante</h4>
            <input type="text" id="q7nome" placeholder="nome">
            <input type="number" id="q7matricula" placeholder="matrícula">
            <input type="text" id="q7turma" placeholder="turma">
            <input type="text" id="q7curso" placeholder="curso">
            <button onclick="q7('cadastrar')">cadastrar</button>

            <br><br>
            <h4>Chamada por Data</h4>
            <input type="date" id="q7data">

            <div id="q7JsContainer"></div>
    `,
  },
  {
    titulo: "Questão 8 — Sistema de Gerenciamento de tarefas",
    html: `<div id="q8divTituloFuncao">
        <h4>Cadastrar tarefa</h4>
    </div>

    <input type="text" id="q8titulo" placeholder="Titulo">
    <textarea id="q8descricao" placeholder="Descricao"></textarea>
    <select id="q8prioridade">
        <option value="alta">prioridade alta</option>
        <option value="media">prioridade media</option>
        <option value="baixa">prioridade baixa</option>
    </select>
    <input type="date" id="q8inputPrazo">
    <div id="q8divBotao">
        <button onclick="q8criarOUmudarTarefa('criar')">Criar tarefa</button>
    </div>
    <br>
    <h4>Tarefas</h4>
    <select id="q8selectFiltrar">
        <option value="todas">Todas</option>
        <option value="filtrarPendentes">Filtar por pendentes</option>
        <option value="filtrarConcluidas">Filtar por concluidas</option>
        <option value="filtrarAtrazadas">Filtar por atrazadas</option>
    </select>

    <select id="q8selectOrdem">
        <option value="ordenarPrazo">Ordenar por prazo</option>
        <option value="ordenarPrioridade">Ordenar por prioridade</option>
    </select>
    <div id="q8container"></div>
        `,
  },
  {
    titulo: "Questão 9 — Dashboard de Indicadores Escolares",
    html: `<h4>Criar turma</h4>
    <input type="text" id="q9turma" placeholder="Criar turma">
    <button onclick="q9('criarTurma')">Criar turma</button>

    <br><br>
    <h4>Adicionar aluno</h4>
    <input type="text" id="q9nome" placeholder="nome">
    <input type="number" id="q9matricula" placeholder="matrícula">
    <div id="divSelect">
        <select id="q9selecionarTurma">
            <option value="emii">emii</option>
        </select>
    </div>
    <input type="number" id="q9nota1" placeholder="nota 1">
    <input type="number" id="q9nota2" placeholder="nota 2">
    <input type="number" id="q9nota3" placeholder="nota 3">
    <input type="number" id="q9nota4" placeholder="nota 4">
    <input type="number" id="frequencia" placeholder="frequência (%)">
    <button onclick="q9('adicionarAluno')">Adicionar Aluno</button>

    <hr>
    <h4>Painel de Indicadores</h4>
    <div id="q9divFiltroTurma">
        <select id="q9filtrarTurma" onchange="q9atualizarDashboard()">
            <option value="todas">Todas as turmas</option>
            <option value="emii">emii</option>
        </select>
    </div>
    <div id="q9JsContainer"></div>
            `,
  },
  {
    titulo: "Questão 9 — ",
    html: `
    <a href="html/q10.html">questao 10</a>`,
  },
];

const questoes = document.querySelector(`#questoes`);
const jsContainer = document.querySelector(`#jsContainer`);
const titulo = document.querySelector(`.titulo`);

// evento change no addEventlistener para select
questoes.addEventListener("change", () => {
  inserirQuestoes(questoes.value);
});

inserirQuestoes(1);
function inserirQuestoes(questao) {
  if (questao == "4e5") {
    let posicao4 = 4 - 1;
    let posicao5 = 5 - 1;
    let html = dados[posicao4].html;
    html += `<br>`;
    html += `<h1>${dados[posicao5].titulo}</h1>`;
    html += dados[posicao5].html;
    jsContainer.innerHTML = html;
    titulo.innerHTML = `
        <h1>${dados[posicao4].titulo}</h1>`;
    q5();
  } else {
    let posicao = Number(questao) - 1;

    let html = dados[posicao].html;
    jsContainer.innerHTML = html;
    titulo.innerHTML = `
        <h1>${dados[posicao].titulo}</h1>`;
    if (questao == "8") {
      q8()
    }
  }
}
