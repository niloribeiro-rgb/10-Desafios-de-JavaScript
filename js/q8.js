let tarefas = [
  { titulo:"terminar a abençuada atividade do tecnico", descricao:"q5, q6, q7, q8, q9 , q10", statusProridade:"alta",  prazo:"2026-11-29", statusConcluida:false}
]
function q8pegarElementos(tipo) {
  const inputTitulo = document.querySelector(`#q8titulo`)
  const textareaDescricao = document.querySelector(`#q8descricao`)
  const selectPrioridade = document.querySelector(`#q8prioridade`)
  const inputPrazo = document.querySelector(`#q8inputPrazo`)
  
  const container = document.querySelector(`#q8container`)
 

  
  let titulo = inputTitulo.value
  let descricao = textareaDescricao.value
  let prioridade = selectPrioridade.value
  let prazo = inputPrazo.value
  if (tipo == 'elementos') {
    return { inputTitulo, textareaDescricao, selectPrioridade, inputPrazo }
  }
  if (tipo == 'values') {
    return {titulo,descricao, prioridade ,prazo}
  }
  if (tipo == 'container') {
    return container
  }
}

function q8criarOUmudarTarefa(acao, index) {
  let {titulo,descricao, prioridade ,prazo} = q8pegarElementos('values')
  if (titulo == "") {
    alert("escreva titulo")
    return
  }
  // if (descricao == "") {
  //   alert("escreva descricao")
  //   return
  // }
  if (prazo == "") {
    alert("selecione prazo")
    return
  }
  if (acao == 'criar') {
    tarefas.push({ titulo: titulo, descricao: descricao, statusProridade: prioridade, prazo: prazo, statusConcluida: false })
    console.log(tarefas.length)
  }
  if (acao == 'mudar') { 
    tarefas[index] = { titulo: titulo, descricao: descricao, statusProridade: prioridade, prazo: prazo, statusConcluida: false }
    console.log("alterado")
    q8mudarModo('criar')
  }
  q8atualizarTarefas()
}

const selectOrdem = document.querySelector(`#q8selectOrdem`)
selectOrdem.addEventListener('change', () => {
  alert("Ola")
  q8atualizarTarefas()
})
// chamar no script.js
function q8atualizarTarefas() {
   let container = q8pegarElementos('container')
  let html = `<table>`
  html += `<tr>
  <th>titulo</th>
  <th>descricao</th>
  <th>prioridade</th>
  <th>prazo</th>
  <th>status</th>
  <th>editar</th>`
  html += `</tr>`
  let checked = ""
  tarefas.forEach((tarefa, index) => {
    html += `<tr>`
    checked = ""
    if (tarefa.statusConcluida == true) {
      checked = "checked"
    }
    html += `<td><p>${tarefa.titulo}</p></td>
    <td><p>${tarefa.descricao}</p></td>
    <td>${tarefa.statusProridade}</td>
    <td>${tarefa.prazo}</td>
    <td><input type="checkbox" onclick="q8mudarStatusConcluida(${index})" ${checked}></td>
    <td><button onclick="q8deletar(${index})" class="botaoPequeno">DELET</button>
    <button onclick="q8editar(${index})" class="botaoPequeno">Editar</button></td>`
    html += `</tr>`
  })
  container.innerHTML = html
}

function q8mudarStatusConcluida(index) {
  console.log("checkbox "+index)
  // ! iverte o valor de uma variavel booleana
  tarefas[index].statusConcluida = !tarefas[index].statusConcluida
}

function q8deletar(index) {
  tarefas.splice(index,1)
  console.log("deletar "+index)
  q8atualizarTarefas()
}

function q8editar(index) {
  q8mudarModo('editar', index)
  let { inputTitulo, textareaDescricao, selectPrioridade, inputPrazo } = q8pegarElementos('elementos')
  console.log("editar "+index)
  inputTitulo.value = tarefas[index].titulo
  textareaDescricao.value = tarefas[index].descricao
  selectPrioridade.value = tarefas[index].statusProridade
  inputPrazo.value = tarefas[index].prazo
  // q8atualizarTarefas()
}


function q8mudarModo(tipo, index) {
  const containerTituloFuncao = document.querySelector(`#q8divTituloFuncao`)
   const containerBotao = document.querySelector(`#q8divBotao`)
  if (tipo == 'editar') {
    containerTituloFuncao.innerHTML = `<h4>editar tarefa</h4>`
    containerBotao.innerHTML = `<button onclick="q8criarOUmudarTarefa('mudar', ${index})">Salvar</button>
      <button onclick="q8cancelar()">Cancelar</button>`
  }
  if (tipo == 'criar') {
    containerTituloFuncao.innerHTML = `<h4>Cadastrar tarefa</h4>`
    containerBotao.innerHTML = `<button onclick="q8criarOUmudarTarefa('criar')">Criar tarefa</button>`
    let { inputTitulo, textareaDescricao, selectPrioridade, inputPrazo } = q8pegarElementos('elementos')
    
    inputTitulo.value = ""
    textareaDescricao.value = ""
    selectPrioridade.value = 'media'
    inputPrazo.value = ""
  }
}

function q8cancelar() {
  console.log("cancelado")
  q8mudarModo('criar')
}