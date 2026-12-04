let estudantes = [
  {
    nome: "nilo",
    matricula: 100100,
    turma: "emii",
    curso: "ti",
    statusPresenca: [
      { data: "2026-11-15", presenca: false, justifica: false },
      { data: "2026-11-16", presenca: false, justifica: false },
      { data: "2026-11-17", presenca: false, justifica: false },
      { data: "2026-11-18", presenca: false, justifica: false }
    ]
  }
]

function q7gerenciarLocalStorage(tipo) {
  if (tipo == 'push') {
    localStorage.setItem('q7estudantes', JSON.stringify(estudantes))
    console.log("salvo no localStorage (q7)")
  }
  if (tipo == 'pull') {
    let dadosSalvos = localStorage.getItem('q7estudantes')
    if (dadosSalvos) {
      estudantes = JSON.parse(dadosSalvos)
      console.log("puxado do localStorage (q7)")
    }
    q7atualizarTabela()
  }
}

function q7(funcao) {
  if (funcao == 'iniciar') {
    q7gerenciarLocalStorage('pull')
  }
  if (funcao == 'cadastrar') {
    q7cadastrar()
  }
}

function q7pegarElementos(tipo) {
  const inputNome = document.querySelector(`#q7nome`)
  const inputMatricula = document.querySelector(`#q7matricula`)
  const inputTurma = document.querySelector(`#q7turma`)
  const inputCurso = document.querySelector(`#q7curso`)
  const inputData = document.querySelector(`#q7data`)
  const container = document.querySelector(`#q7JsContainer`)

  if (tipo == 'elementos') {
    return { inputNome, inputMatricula, inputTurma, inputCurso, inputData }
  }
  if (tipo == 'values') {
    return {
      nome: inputNome.value,
      matricula: Number(inputMatricula.value),
      turma: inputTurma.value,
      curso: inputCurso.value,
      data: inputData.value
    }
  }
  if (tipo == 'container') {
    return container
  }
}

function q7encontrarMatricula(matricula) {
  let index = estudantes.findIndex(est => est.matricula == matricula)
  if (index == -1) {
    console.log("matrícula não encontrada")
  }
  return index
}

function q7cadastrar() {
  let { nome, matricula, turma, curso } = q7pegarElementos('values')
  let { inputNome, inputMatricula, inputTurma, inputCurso } = q7pegarElementos('elementos')

  if (nome == "") {
    alert("digite nome")
    return
  }
  if (inputMatricula.value == "") {
    alert("digite matricula")
    return
  }
  if (turma == "") {
    alert("digite turma")
    return
  }
  if (curso == "") {
    alert("digite curso")
    return
  }
  if (q7encontrarMatricula(matricula) != -1) {
    alert("Já existe estudante com esta matrícula!")
    return
  }

  estudantes.push({
    nome: nome,
    matricula: matricula,
    turma: turma,
    curso: curso,
    statusPresenca: []
  })

  inputNome.value = ""
  inputMatricula.value = ""
  inputTurma.value = ""
  inputCurso.value = ""

  q7atualizarTabela()
}

// Registrar presença, falta ou falta justificada na data escolhida
function q7registrarChamada(matricula, tipoRegistro) {
  let { data } = q7pegarElementos('values')

  if (data == "") {
    alert("Selecione uma data no campo 'Chamada por Data' primeiro!")
    return
  }

  let indexAluno = q7encontrarMatricula(matricula)
  let historico = estudantes[indexAluno].statusPresenca

  let novoRegistro = {
    data: data,
    presenca: tipoRegistro == 'presente',
    justifica: tipoRegistro == 'justificada'
  }

  // Se já existir registro nessa data, atualiza; senão, adiciona
  let indexData = historico.findIndex(reg => reg.data == data)
  if (indexData != -1) {
    historico[indexData] = novoRegistro
  } else {
    historico.push(novoRegistro)
  }

  q7atualizarTabela()
}

// Reaproveitando sua lógica da Q8 de converter "AAAA-MM-DD" em número AAAAMMDD
function q7dataParaNumero(dataStr) {
  let ano = dataStr[0] + dataStr[1] + dataStr[2] + dataStr[3]
  let mes = dataStr[5] + dataStr[6]
  let dia = dataStr[8] + dataStr[9]
  return Number(ano + "" + mes + "" + dia)
}

// Requisito: Identificar estudantes com mais de 3 faltas consecutivas sem justificativa
function q7verificarAlertaPedagogico(historico) {
  // Ordena por data crescente para checar sequência real
  let ordenado = [...historico].sort((a, b) => q7dataParaNumero(a.data) - q7dataParaNumero(b.data))

  let faltasSeguidas = 0
  let maxFaltasSeguidas = 0

  ordenado.forEach(reg => {
    if (reg.presenca == false && reg.justifica == false) {
      faltasSeguidas++
      if (faltasSeguidas > maxFaltasSeguidas) {
        maxFaltasSeguidas = faltasSeguidas
      }
    } else {
      // Presença ou falta justificada quebra a sequência
      faltasSeguidas = 0
    }
  })

  // "mais de três faltas consecutivas" -> > 3 (4 ou mais)
  return maxFaltasSeguidas > 3
}

function q7atualizarTabela() {
  let container = q7pegarElementos('container')
  let html = "Nenhum estudante cadastrado."

  if (estudantes.length != 0) {
    // 1. Bloco de Alertas Pedagógicos no topo
    let alertasHtml = ""
    estudantes.forEach(est => {
      if (q7verificarAlertaPedagogico(est.statusPresenca)) {
        alertasHtml += `<div style="background-color: #ffcccc; border: 1px solid #cc0000; color: #900; padding: 8px; margin: 5px 0;">
          <strong>ALERTA PEDAGÓGICO:</strong> O(A) estudante <b>${est.nome}</b> (Matrícula: ${est.matricula} - Turma: ${est.turma}) possui mais de 3 faltas consecutivas sem justificativa!
        </div>`
      }
    })

    // 2. Tabela principal + botões de chamada e relatório
    html = alertasHtml
    html += `<br><table>
      <tr>
        <th>Nome</th>
        <th>Matrícula</th>
        <th>Turma</th>
        <th>Curso</th>
        <th>Situação</th>
        <th>Registrar na Data</th>
        <th>Histórico</th>
      </tr>`

    estudantes.forEach(est => {
      let emAlerta = q7verificarAlertaPedagogico(est.statusPresenca)
      let estiloLinha = emAlerta ? `style="background-color: #ffe6e6;"` : ""
      let situacao = emAlerta ? `<b style="color: red;">Acompanhamento Pedagógico</b>` : "Regular"

      html += `<tr ${estiloLinha}>
        <td>${est.nome}</td>
        <td>${est.matricula}</td>
        <td>${est.turma}</td>
        <td>${est.curso}</td>
        <td>${situacao}</td>
        <td>
          <button onclick="q7registrarChamada(${est.matricula}, 'presente')">Presente</button>
          <button onclick="q7registrarChamada(${est.matricula}, 'falta')">Falta</button>
          <button onclick="q7registrarChamada(${est.matricula}, 'justificada')">Falta Justif.</button>
        </td>
        <td>
          <button onclick="q7gerarRelatorio(${est.matricula})">Ver Relatório</button>
        </td>
      </tr>`
    })

    html += `</table>
    <div id="q7relatorioContainer"></div>`
  }

  container.innerHTML = html
  q7gerenciarLocalStorage('push')
}

// Requisito: Gerar um relatório com o histórico de frequência
function q7gerarRelatorio(matricula) {
  let index = q7encontrarMatricula(matricula)
  let aluno = estudantes[index]
  const divRelatorio = document.querySelector(`#q7relatorioContainer`)

  let ordenado = [...aluno.statusPresenca].sort((a, b) => q7dataParaNumero(a.data) - q7dataParaNumero(b.data))

  let totalPresencas = ordenado.filter(r => r.presenca == true).length
  let totalFaltas = ordenado.filter(r => r.presenca == false && r.justifica == false).length
  let totalJustificadas = ordenado.filter(r => r.presenca == false && r.justifica == true).length

  let html = `<br><div style="border: 1px solid #333; padding: 10px;">
    <h4>Relatório de Frequência — ${aluno.nome} (Matrícula: ${aluno.matricula})</h4>
    <p>Presenças: <b>${totalPresencas}</b> | Faltas não justificadas: <b>${totalFaltas}</b> | Faltas justificadas: <b>${totalJustificadas}</b></p>`

  if (ordenado.length == 0) {
    html += `<p>Nenhum registro de chamada para este estudante.</p>`
  } else {
    html += `<table>
      <tr>
        <th>Data</th>
        <th>Status</th>
      </tr>`

    ordenado.forEach(reg => {
      let textoStatus = "Presente"
      if (reg.presenca == false && reg.justifica == false) {
        textoStatus = "Falta Não Justificada"
      }
      if (reg.presenca == false && reg.justifica == true) {
        textoStatus = "Falta Justificada"
      }

      html += `<tr>
        <td><input type="date" value="${reg.data}" class="dateOnlyRead" readonly></td>
        <td>${textoStatus}</td>
      </tr>`
    })
    html += `</table>`
  }

  html += `<br><button onclick="document.querySelector('#q7relatorioContainer').innerHTML = ''">Fechar Relatório</button>
  </div>`

  divRelatorio.innerHTML = html
}