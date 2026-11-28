const dados = [
    {
        titulo: "Questão 1 — Calculadora de Média Escolar", html: `<input type="text" id="nomeAluno" placeholder=" nome do aluno"><input type='number' id='nota1' placeholder='Nota 1'>
    <input type='number' id='nota2' placeholder='Nota 2'>
    <input type='number' id='nota3' placeholder='Nota 3'>
    <button onclick='q1()'>Calcular</button>`},
    {
        titulo: "Questão 2 — Gerador de Tabuada Interativa", html: `<input type="number" id="numTabuada" placeholder="Num para Tabuada">
        <button onclick="q2()">Tabuada</button>`}
    ,
    {
        titulo: "Questão 3 — Simulador de Compras com Desconto", html: `<input type="text" id="nomeProduto" placeholder=" nome do produto">
    <input type="number" id="valor" placeholder="valor unitário">
    <input type="number" id="quantidade" placeholder="quantidade">
    <input type="number" id="desconto" placeholder="percentual de desconto(%)">
    <button onclick="q3()">Calcular</button>`}
    ,
    {
        titulo: "Questão 4 — Cadastro e Listagem de Alunos", html: ` <input type="text" id="q4nome" placeholder="nome">
    <input type="number" id="idade" placeholder="idade">
    <input type="text" id="curso" placeholder="curso">
    <input type="text" id="matricula" placeholder="matrícula">
    <button onclick="q4('salvar')">salvar</button>
    <button onclick="q4('mostrar')">mostrar</button>

`}
    ,
    {
        titulo: "Questão 5 — Sistema de Pesquisa e Filtro", html: ` <input type="text" id="inputPesquisaAluno">
        <div class="selectContainer">
            <select name="" id="inputFiltrarCurso">
                <option value="todos">Todos</option>
                <option value="ti">TI</option>
                <option value="moda">Moda</option>
            </select>
        </div>
        <div id="q5JsContainer"></div>

`}
    ,
    {
        titulo: "Questão 6 — Controle de Estoque", html: ` <input type="text" id="Q6produto" placeholder="Produto">
        <input type="number" id="Q6codigo" placeholder="Codigo">
        <input type="number" id="Q6quatidade" placeholder="Quatidade">
        <input type="number" id="Q6precoUnitario" placeholder="Preco Unitario">
        <button onclick="q6('adicionar')">adicionar</button>
        <button onclick="q6('mostrar')">mostrar</button>
        
        <div id="q6JsContainer"></div>

`}
    
]

const questoes = document.querySelector(`#questoes`)
const jsContainer = document.querySelector(`#jsContainer`)
const titulo = document.querySelector(`.titulo`)

// evento change no addEventlistener para select
questoes.addEventListener('change', () => { inserirQuestoes(questoes.value) })

inserirQuestoes(1)
function inserirQuestoes(questao) {
  if (questao == "4e5") {
    let posicao4 = 4 - 1 
    let posicao5 = 5 - 1 
    let html = dados[posicao4].html
    html += `<br>`
    html += `<h1>${dados[posicao5].titulo}</h1>`
    html += dados[posicao5].html
    jsContainer.innerHTML = html
    titulo.innerHTML = `
        <h1>${dados[posicao4].titulo}</h1>`
    q5()
  }
  else{
    let posicao = Number(questao) - 1

    let html = dados[posicao].html
    jsContainer.innerHTML = html
    titulo.innerHTML = `
        <h1>${dados[posicao].titulo}</h1>`
  }
}
