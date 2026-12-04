let registros = [
  {
    turma: "emii",
    alunos: [
      { nome: "nilo", matricula: 1200, notas: [8, 7.5, 9, 8.5], media: 8.25, frequencia: 92 }
    ]
  }
]

function q9gerenciarLocalStorage(tipo) {
  if (tipo == 'push') {
    localStorage.setItem('q9registros', JSON.stringify(registros))
    console.log("salvo no localStorage (q9)")
  }
  if (tipo == 'pull') {
    let dadosSalvos = localStorage.getItem('q9registros')
    if (dadosSalvos) {
      registros = JSON.parse(dadosSalvos)
      console.log("puxado do localStorage (q9)")
    }
    q9atualizarSelects()
    q9atualizarDashboard()
  }
}

function q9(funcao) {
  if (funcao == 'iniciar') {
    q9gerenciarLocalStorage('pull')
  }
  if (funcao == 'criarTurma') {
    q9criarTurma()
  }
  if (funcao == 'adicionarAluno') {
    q9adicionarAluno()
  }
}

function q9pegarElementos(tipo) {
  const inputTurma = document.querySelector(`#q9turma`)
  const inputNome = document.querySelector(`#q9nome`)
  const inputMatricula = document.querySelector(`#q9matricula`)
  const selectTurma = document.querySelector(`#q9selecionarTurma`)
  const selectFiltrarTurma = document.querySelector(`#q9filtrarTurma`)

  const inputNota1 = document.querySelector(`#q9nota1`)
  const inputNota2 = document.querySelector(`#q9nota2`)
  const inputNota3 = document.querySelector(`#q9nota3`)
  const inputNota4 = document.querySelector(`#q9nota4`)
  const inputFrequencia = document.querySelector(`#frequencia`)

  const container = document.querySelector(`#q9JsContainer`)

  if (tipo == 'elementos') {
    return {
      inputTurma, inputNome, inputMatricula, selectTurma, selectFiltrarTurma,
      inputNota1, inputNota2, inputNota3, inputNota4, inputFrequencia
    }
  }
  if (tipo == 'values') {
    return {
      turma: inputTurma.value.trim(),
      nome: inputNome.value.trim(),
      matricula: Number(inputMatricula.value),
      turmaSelecionada: selectTurma.value,
      turmaFiltro: selectFiltrarTurma ? selectFiltrarTurma.value : 'todas',
      nota1: Number(inputNota1.value),
      nota2: Number(inputNota2.value),
      nota3: Number(inputNota3.value),
      nota4: Number(inputNota4.value),
      frequencia: Number(inputFrequencia.value)
    }
  }
  if (tipo == 'container') {
    return container
  }
}

function q9encontrarTurma(nomeTurma) {
  return registros.findIndex(registro => registro.turma == nomeTurma)
}

function q9criarTurma() {
  let { turma } = q9pegarElementos('values')
  let { inputTurma } = q9pegarElementos('elementos')

  if (turma == "") {
    alert("escreva a turma")
    return
  }
  if (registros.some(registro => registro.turma === turma)) {
    alert(`a turma "${turma}" já existe`)
    return
  }

  registros.push({ turma: turma, alunos: [] })
  inputTurma.value = ""

  q9atualizarSelects()
  q9atualizarDashboard()
}

function q9atualizarSelects() {
  const divSelect = document.querySelector(`#divSelect`)
  const divFiltroTurma = document.querySelector(`#q9divFiltroTurma`)
  let filtroAtual = document.querySelector(`#q9filtrarTurma`)?.value || 'todas'

  // 1. Select de cadastro de aluno
  let htmlCadastro = `<select id="q9selecionarTurma">`
  registros.forEach(registro => {
    htmlCadastro += `<option value="${registro.turma}">${registro.turma}</option>`
  })
  htmlCadastro += `</select>`
  divSelect.innerHTML = htmlCadastro

  // 2. Select de filtro do Dashboard
  let htmlFiltro = `<select id="q9filtrarTurma" onchange="q9atualizarDashboard()">
    <option value="todas" ${filtroAtual == 'todas' ? 'selected' : ''}>Todas as turmas</option>`
  registros.forEach(registro => {
    let selected = filtroAtual == registro.turma ? 'selected' : ''
    htmlFiltro += `<option value="${registro.turma}" ${selected}>${registro.turma}</option>`
  })
  htmlFiltro += `</select>`
  divFiltroTurma.innerHTML = htmlFiltro
}

function q9calcularMediaAluno(notas) {
  // Uso de reduce() conforme pedido nos conceitos avaliados
  let soma = notas.reduce((acc, nota) => acc + nota, 0)
  return soma / notas.length
}

function q9classificarSituacao(aluno) {
  if (aluno.frequencia < 75 || aluno.media < 5) {
    return "Reprovado"
  }
  if (aluno.media < 7) {
    return "Recuperação"
  }
  return "Aprovado"
}

function q9adicionarAluno() {
  let { nome, matricula, turmaSelecionada, nota1, nota2, nota3, nota4, frequencia } = q9pegarElementos('values')
  let { inputNome, inputMatricula, inputNota1, inputNota2, inputNota3, inputNota4, inputFrequencia } = q9pegarElementos('elementos')

  if (nome == "") {
    alert("escreva o nome do aluno")
    return
  }
  if (inputMatricula.value == "") {
    alert("escreva a matrícula")
    return
  }
  if (inputNota1.value == "" || inputNota2.value == "" || inputNota3.value == "" || inputNota4.value == "") {
    alert("preencha todas as 4 notas")
    return
  }
  if (inputFrequencia.value == "" || frequencia < 0 || frequencia > 100) {
    alert("digite uma frequência válida (0 a 100%)")
    return
  }

  let indexTurma = q9encontrarTurma(turmaSelecionada)
  let notas = [nota1, nota2, nota3, nota4]
  let media = q9calcularMediaAluno(notas)

  registros[indexTurma].alunos.push({
    nome: nome,
    matricula: matricula,
    notas: notas,
    media: media,
    frequencia: frequencia
  })

  // Limpa campos após salvar
  inputNome.value = ""
  inputMatricula.value = ""
  inputNota1.value = ""
  inputNota2.value = ""
  inputNota3.value = ""
  inputNota4.value = ""
  inputFrequencia.value = ""

  q9atualizarDashboard()
}

function q9atualizarDashboard() {
  let container = q9pegarElementos('container')
  let { turmaFiltro } = q9pegarElementos('values')

  // Uso de map() para achatar os alunos trazendo o nome da turma junto
  let todosAlunos = registros.flatMap(reg =>
    reg.alunos.map(aluno => ({ ...aluno, turma: reg.turma }))
  )

  // Uso de filter() para aplicar o filtro por turma
  let alunosFiltrados = turmaFiltro == 'todas'
    ? todosAlunos
    : todosAlunos.filter(aluno => aluno.turma == turmaFiltro)

  if (alunosFiltrados.length == 0) {
    container.innerHTML = `<p>Nenhum estudante cadastrado para o filtro selecionado.</p>`
    q9gerenciarLocalStorage('push')
    return
  }

  let total = alunosFiltrados.length

  // Uso de reduce() para média geral e frequência média
  let somaMedias = alunosFiltrados.reduce((acc, aluno) => acc + aluno.media, 0)
  let mediaGeral = somaMedias / total

  let somaFrequencias = alunosFiltrados.reduce((acc, aluno) => acc + aluno.frequencia, 0)
  let frequenciaMedia = somaFrequencias / total

  // Contagem e percentuais de situação
  let qtdAprovados = alunosFiltrados.filter(a => q9classificarSituacao(a) == "Aprovado").length
  let qtdRecuperacao = alunosFiltrados.filter(a => q9classificarSituacao(a) == "Recuperação").length
  let qtdReprovados = alunosFiltrados.filter(a => q9classificarSituacao(a) == "Reprovado").length

  let percAprovados = ((qtdAprovados / total) * 100).toFixed(1)
  let percRecuperacao = ((qtdRecuperacao / total) * 100).toFixed(1)
  let percReprovados = ((qtdReprovados / total) * 100).toFixed(1)

  // 1. Cards de Indicadores Numéricos
  let html = `
  <div style="display: flex; gap: 15px; flex-wrap: wrap; margin: 15px 0;">
    <div style="border: 1px solid #ccc; padding: 10px; min-width: 150px;">
      <small>Total de Alunos</small>
      <h3>${total}</h3>
    </div>
    <div style="border: 1px solid #ccc; padding: 10px; min-width: 150px;">
      <small>Média Geral (${turmaFiltro})</small>
      <h3>${mediaGeral.toFixed(2)}</h3>
    </div>
    <div style="border: 1px solid #ccc; padding: 10px; min-width: 150px;">
      <small>Frequência Média</small>
      <h3>${frequenciaMedia.toFixed(1)}%</h3>
    </div>
  </div>

  <!-- 2. Gráfico em HTML + CSS puro (Situação Acadêmica) -->
  <h4>Distribuição de Desempenho (%)</h4>
  <div style="max-width: 500px; border: 1px solid #ccc; padding: 12px; margin-bottom: 15px;">
    <div style="margin-bottom: 10px;">
      <span>Aprovados: <b>${percAprovados}%</b> (${qtdAprovados})</span>
      <div style="background: #eee; width: 100%; height: 20px;">
        <div style="background: #2e7d32; width: ${percAprovados}%; height: 100%;"></div>
      </div>
    </div>

    <div style="margin-bottom: 10px;">
      <span>Em Recuperação: <b>${percRecuperacao}%</b> (${qtdRecuperacao})</span>
      <div style="background: #eee; width: 100%; height: 20px;">
        <div style="background: #f9a825; width: ${percRecuperacao}%; height: 100%;"></div>
      </div>
    </div>

    <div>
      <span>Reprovados: <b>${percReprovados}%</b> (${qtdReprovados})</span>
      <div style="background: #eee; width: 100%; height: 20px;">
        <div style="background: #c62828; width: ${percReprovados}%; height: 100%;"></div>
      </div>
    </div>
  </div>`

  // 3. Gráfico Comparativo de Média por Turma (HTML + CSS puro)
  html += `<h4>Média Geral por Turma</h4>
  <div style="max-width: 500px; border: 1px solid #ccc; padding: 12px; margin-bottom: 15px;">`

  registros.forEach(reg => {
    let mediaTurma = reg.alunos.length > 0
      ? reg.alunos.reduce((acc, a) => acc + a.media, 0) / reg.alunos.length
      : 0
    let larguraBarra = (mediaTurma / 10) * 100

    html += `<div style="margin-bottom: 8px;">
      <span>Turma <b>${reg.turma}</b> (${reg.alunos.length} alunos): <b>${mediaTurma.toFixed(2)}</b></span>
      <div style="background: #eee; width: 100%; height: 18px;">
        <div style="background: #1565c0; width: ${larguraBarra}%; height: 100%;"></div>
      </div>
    </div>`
  })
  html += `</div>`

  // 4. Tabela Detalhada dos Alunos
  html += `<h4>Detalhamento dos Estudantes</h4>
  <table>
    <tr>
      <th>Nome</th>
      <th>Matrícula</th>
      <th>Turma</th>
      <th>Notas</th>
      <th>Média</th>
      <th>Frequência</th>
      <th>Situação</th>
    </tr>`

  alunosFiltrados.forEach(aluno => {
    let situacao = q9classificarSituacao(aluno)
    html += `<tr>
      <td>${aluno.nome}</td>
      <td>${aluno.matricula}</td>
      <td>${aluno.turma}</td>
      <td>${aluno.notas.join(" | ")}</td>
      <td><b>${aluno.media.toFixed(2)}</b></td>
      <td>${aluno.frequencia}%</td>
      <td>${situacao}</td>
    </tr>`
  })

  html += `</table>`

  container.innerHTML = html
  q9gerenciarLocalStorage('push')
}