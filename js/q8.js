let tarefas = [
  {id:0, titulo:"terminar a abençuada atividade do tecnico", descricao:"q5, q6, q7, q8, q9 , q10", statusProridade:"alta",  prazo:"2026-11-29", statusConcluida:false}
]
let geradorId = 0


function q8gerenciarLocalStorage(tipo) {
  if (tipo == 'push') {
    localStorage.clear()
    localStorage.setItem('createId', geradorId)
    localStorage.setItem('tasks', JSON.stringify(tarefas))
    console.log("salvo no localStorage")
  }
  if (tipo == 'pull') {
    geradorId = localStorage.getItem('createId')
    tarefas = JSON.parse(localStorage.getItem('tasks'))
    console.log("puchado do localStorage")
     q8atualizarTarefas()
  }
}
// q8 seria oque ficaria fora de todas as funcoes
function q8() {
  let { inputTitulo, textareaDescricao, selectPrioridade, inputPrazo, selectFiltrar, selectOrdem} = q8pegarElementos('elementos')
  selectOrdem.addEventListener('change', () => {
    console.log(selectOrdem.value)
    q8atualizarTarefas()
    
  })
  selectFiltrar.addEventListener('change', () => {
    console.log(selectFiltrar.value)
    q8atualizarTarefas()
  })
  // q8atualizarTarefas()
  q8gerenciarLocalStorage('pull')
}
function q8pegarElementos(tipo) {
  const inputTitulo = document.querySelector(`#q8titulo`)
  const textareaDescricao = document.querySelector(`#q8descricao`)
  const selectPrioridade = document.querySelector(`#q8prioridade`)
  const inputPrazo = document.querySelector(`#q8inputPrazo`)
  
  const container = document.querySelector(`#q8container`)

  const selectFiltrar = document.querySelector(`#q8selectFiltrar`)
  const selectOrdem = document.querySelector(`#q8selectOrdem`)
  
  let titulo = inputTitulo.value
  let descricao = textareaDescricao.value
  let prioridade = selectPrioridade.value
  let prazo = inputPrazo.value
  let filtro = selectFiltrar.value
  let ordem = selectOrdem.value
  if (tipo == 'elementos') {
    return { inputTitulo, textareaDescricao, selectPrioridade, inputPrazo, selectFiltrar, selectOrdem}
  }
  if (tipo == 'values') {
    return {titulo,descricao, prioridade ,prazo, filtro, ordem}
  }
  if (tipo == 'container') {
    return container
  }
}

function q8criarOUmudarTarefa(acao, index,idMudar) {
  let {titulo,descricao, prioridade ,prazo, filtro, ordem} = q8pegarElementos('values')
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
    geradorId++
    let id = geradorId
    console.log(geradorId+"id: "+id )
    tarefas.push({id:id, titulo: titulo, descricao: descricao, statusProridade: prioridade, prazo: prazo, statusConcluida: false })
    console.log(tarefas.length)
    limparPreenchimento()
    
  }
  if (acao == 'mudar') { 
    tarefas[index] = {id: idMudar, titulo: titulo, descricao: descricao, statusProridade: prioridade, prazo: prazo, statusConcluida: false }
    console.log("alterado")
    q8mudarModo('criar')
  }
  q8atualizarTarefas()
}

function q8encontarId(id) {
  let indexId = tarefas.findIndex(tarefa => tarefa.id == id)
  // provalvelmente nao ocorrera o if
  if (indexId == -1) {
    console.log("nao existe mais tarefa com id")
  }
  console.log("index do id da tarefa = "+indexId)
  return indexId
}

// chamar no script.js
function q8atualizarTarefas() {
  console.log("visualização atualizada")
  let container = q8pegarElementos('container')
  let {titulo,descricao, prioridade ,prazo, filtro, ordem} = q8pegarElementos('values')

  let html = "Sem nenhuma tarefa"
  if (tarefas.length != 0) {
     // Organizacao
    let ordemDasTarefas = ""
    if (ordem == 'ordenarPrioridade') {
      ordemDasTarefas = Q8organizarPorPrioridade()
      // adicionar num data
      ordemDasTarefas = addTarefasNumData('jaOrganizado', ordemDasTarefas)
    }
    if (ordem == 'ordenarPrazo') {
      ordemDasTarefas = q8organizarPorPrazo()
    }

    // filtragem
    let ordemDasTarefasFiltrada = ordemDasTarefas
    if (filtro == 'filtrarConcluidas') {
      ordemDasTarefasFiltrada = filtrarConcluidas(ordemDasTarefas)
    }
    if (filtro == 'filtrarPendentes') {
      ordemDasTarefasFiltrada = filtrarPendentes(ordemDasTarefas)
    }
    if (filtro == 'filtrarAtrazadas') {
      ordemDasTarefasFiltrada = filtrarAtrazadas(ordemDasTarefas)
    }
  
  html = `<table>`
  html += `<tr>
  <th>titulo</th>
  <th>descricao</th>
  <th>prioridade</th>
  <th>prazo</th>
  <th>status</th>
  <th>editar</th>`
    html += `</tr>`
    if (ordemDasTarefasFiltrada != "") {
      let checked = ""
      ordemDasTarefasFiltrada.forEach((tarefa, index) => {
        html += `<tr>`
        checked = ""
        if (tarefa.statusConcluida == true) {
          checked = "checked"
        }
        html += `<td><p>${tarefa.titulo}</p></td>
    <td><p>${tarefa.descricao}</p></td>
    <td>${tarefa.statusProridade}</td>
    <td><input type="date" value="${tarefa.prazo}" class="dateOnlyRead" readonly></td>
    <td><input type="checkbox" onclick="q8mudarStatusConcluida(${tarefa.id})" ${checked}></td>
    <td><button onclick="q8deletar(${tarefa.id})" class="botaoPequeno">DELET</button>
    <button onclick="q8editar(${tarefa.id})" class="botaoPequeno">Editar</button></td>`
    
        html += `</tr>`
      })
    }
    else {
      html = "nenhum resultado"
    }
  }
  else {
    console.log("sem material para preencher")
    limparPreenchimento()
    q8mudarModo('criar')
  }
  container.innerHTML = html
  q8gerenciarLocalStorage('push')
}
function filtrarPendentes(terefasOrganizada) {
  let filtro = terefasOrganizada.filter(tarefa => tarefa.statusConcluida == false)
  console.log("filtrada pendentes")
  return filtro
}
function filtrarConcluidas(terefasOrganizada) {
  let filtro = terefasOrganizada.filter(tarefa => tarefa.statusConcluida == true)
  console.log("filtrada concluidas")
  return filtro
}

function filtrarAtrazadas(terefasOrganizada) {
  // new date() pega as informacoes do tempo (dara, hora ...) do computador
  let hoje = new Date()
  // getFullYear pega so o ano
  let ano = hoje.getFullYear()
  // getMonth() pega so o mes considerando o 01 como 0
  // padStart(2, '0') adiciona 0 se a data tiver so numero tiver so um digito
  let mes = String(hoje.getMonth() + 1).padStart(2, '0')
  // getDate() pega so o dia
  let dia = String(hoje.getDate()).padStart(2, '0')
  let numDataHoje = Number(ano + "" + mes + "" + dia)
  let filtro = terefasOrganizada.filter(tarefa => tarefa.numAnoMesDia < numDataHoje && tarefa.statusConcluida == false)
  console.log(numDataHoje)
  console.log("filtrada atrazadas")
  return filtro
}

function Q8organizarPorPrioridade() {
  let tarefasPrioridadeAlta = tarefas.filter(tarefa => tarefa.statusProridade.includes('alta'))
  let tarefasPrioridadeMedia = tarefas.filter(tarefa => tarefa.statusProridade.includes('media'))
  let tarefasPrioridadeBaixa = tarefas.filter(tarefa => tarefa.statusProridade.includes('baixa'))

  console.log(tarefasPrioridadeAlta.length +" "+ tarefasPrioridadeMedia.length +" " + tarefasPrioridadeBaixa.length)
  let tarefasOrganizadasPrioridade = []
  tarefasPrioridadeAlta.forEach(terefa => {
    tarefasOrganizadasPrioridade.push(terefa)
  })
  tarefasPrioridadeMedia.forEach(terefa => {
     tarefasOrganizadasPrioridade.push(terefa)
  })
  tarefasPrioridadeBaixa.forEach(terefa => {
    tarefasOrganizadasPrioridade.push(terefa)
  })

  console.log(tarefasOrganizadasPrioridade.length)
  return tarefasOrganizadasPrioridade
}

function addTarefasNumData(tipo, tarefasOrganizada) {
  let base = tarefas
  if (tipo == 'jaOrganizado') {
  base = tarefasOrganizada
  }  
  
  let ano = 0
  let mes = 0
  let dia = 0
  let anoMesDia = 0
  let tarefasNumData = base.map(tarefa => {
    ano = tarefa.prazo[0] + tarefa.prazo[1] + tarefa.prazo[2] + tarefa.prazo[3]
    mes = tarefa.prazo[5] + tarefa.prazo[6]
    dia = tarefa.prazo[8] + tarefa.prazo[9]
    anoMesDia = Number(ano + "" + mes + "" + dia)
    // ...tarefa é oque ja tinha na lista, em poucas linhas (resumido o comando)
    return ({ ...tarefa, numAnoMesDia: anoMesDia })
  })
  return tarefasNumData
}
function q8organizarPorPrazo() {
  let tarefasNumData = addTarefasNumData('naoOrganizado')
  tarefasNumData.sort((tarefaA, tarefaB) => tarefaB.numAnoMesDia - tarefaA.numAnoMesDia)
  console.log(`Organizado por prazo (${tarefasNumData[0].prazo} ate ${tarefasNumData[tarefasNumData.length-1].prazo})`)
  return tarefasNumData
}

function q8mudarStatusConcluida(id) {
  let index = q8encontarId(id)
  console.log("checkbox "+index)
  // ! iverte o valor de uma variavel booleana
  tarefas[index].statusConcluida = !tarefas[index].statusConcluida
  q8atualizarTarefas()
}

function q8deletar(id) {
  let index = q8encontarId(id)
  tarefas.splice(index,1)
  console.log("deletar " + index)  
  q8atualizarTarefas()
}

function q8editar(id) {
  let index = q8encontarId(id)
  q8mudarModo('editar', index,id)
  let { inputTitulo, textareaDescricao, selectPrioridade, inputPrazo, selectFiltrar, selectOrdem} = q8pegarElementos('elementos')
  console.log("editar "+index)
  inputTitulo.value = tarefas[index].titulo
  textareaDescricao.value = tarefas[index].descricao
  selectPrioridade.value = tarefas[index].statusProridade
  inputPrazo.value = tarefas[index].prazo
}


function q8mudarModo(tipo, index, id) {
  const containerTituloFuncao = document.querySelector(`#q8divTituloFuncao`)
   const containerBotao = document.querySelector(`#q8divBotao`)
  if (tipo == 'editar') {
    containerTituloFuncao.innerHTML = `<h4>editar tarefa</h4>`
    containerBotao.innerHTML = `<button onclick="q8criarOUmudarTarefa('mudar', ${index},${id})">Salvar</button>
      <button onclick="q8cancelar()">Cancelar</button>`
  }
  if (tipo == 'criar') {
    containerTituloFuncao.innerHTML = `<h4>Cadastrar tarefa</h4>`
    containerBotao.innerHTML = `<button onclick="q8criarOUmudarTarefa('criar')">Criar tarefa</button>`
   limparPreenchimento()
  }
}
function limparPreenchimento() {
  let { inputTitulo, textareaDescricao, selectPrioridade, inputPrazo, selectFiltrar, selectOrdem} = q8pegarElementos('elementos')
  
  inputTitulo.value = ""
  textareaDescricao.value = ""
  selectPrioridade.value = 'media'
  inputPrazo.value = ""
}

function q8cancelar() {
  console.log("cancelado")
  q8mudarModo('criar')
}