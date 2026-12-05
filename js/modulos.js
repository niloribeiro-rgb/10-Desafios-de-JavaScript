function q10pegarElementosEstudante(tipo) {
  const inputNome = document.querySelector(`#q10nome`)
  const inputMatricula = document.querySelector(`#q10matricula`)
  const inputTurma = document.querySelector(`#q10turma`)
  const inputCurso = document.querySelector(`#q10curso`)

  if (tipo == 'elementos') {
    return { inputNome, inputMatricula, inputTurma, inputCurso }
  }
  if (tipo == 'values') {
    return {
      nome: inputNome.value.trim(),
      matricula: Number(inputMatricula.value),
      turma: inputTurma.value.trim(),
      curso: inputCurso.value.trim()
    }
  }
}

function q10criarOuMudarEstudante(acao, index, idMudar) {
  let { nome, matricula, turma, curso } = q10pegarElementosEstudante('values')
  let { inputMatricula } = q10pegarElementosEstudante('elementos')

  if (nome == "" || inputMatricula.value == "" || turma == "" || curso == "") {
    alert("Preencha todos os campos do estudante.")
    return
  }

  let matriculaDuplicada = q10estudantes.some(est => est.matricula == matricula && est.id != idMudar)
  if (matriculaDuplicada) {
    alert("Já existe outro estudante com esta matrícula.")
    return
  }

  if (acao == 'criar') {
    q10geradorId++
    q10estudantes.push({
      id: q10geradorId,
      nome: nome,
      matricula: matricula,
      turma: turma,
      curso: curso,
      notas: [0, 0, 0, 0],
      statusPresenca: []
    })
    q10limparCamposEstudante()
  }

  if (acao == 'mudar') {
    q10estudantes[index].nome = nome
    q10estudantes[index].matricula = matricula
    q10estudantes[index].turma = turma
    q10estudantes[index].curso = curso
    q10mudarModoEstudante('criar')
  }

  q10atualizarTudo()
}

function q10editarEstudante(id) {
  let index = q10encontrarIndexPorId(id)
  q10mudarModoEstudante('editar', index, id)

  let { inputNome, inputMatricula, inputTurma, inputCurso } = q10pegarElementosEstudante('elementos')
  inputNome.value = q10estudantes[index].nome
  inputMatricula.value = q10estudantes[index].matricula
  inputTurma.value = q10estudantes[index].turma
  inputCurso.value = q10estudantes[index].curso
}

function q10deletarEstudante(id) {
  if (!confirm("Deseja realmente excluir este estudante?")) return
  let index = q10encontrarIndexPorId(id)
  q10estudantes.splice(index, 1)
  q10mudarModoEstudante('criar')
  q10atualizarTudo()
}

function q10mudarModoEstudante(tipo, index, id) {
  const divTitulo = document.querySelector(`#q10divTituloFuncao`)
  const divBotao = document.querySelector(`#q10divBotao`)

  if (tipo == 'editar') {
    divTitulo.innerHTML = `<h4>Editar Estudante</h4>`
    divBotao.innerHTML = `<button onclick="q10criarOuMudarEstudante('mudar', ${index}, ${id})">Salvar Alterações</button>
      <button class="btn-aviso" onclick="q10mudarModoEstudante('criar')">Cancelar</button>`
  }
  if (tipo == 'criar') {
    divTitulo.innerHTML = `<h4>Cadastrar Estudante</h4>`
    divBotao.innerHTML = `<button onclick="q10criarOuMudarEstudante('criar')">Cadastrar</button>`
    q10limparCamposEstudante()
  }
}

function q10limparCamposEstudante() {
  let { inputNome, inputMatricula, inputTurma, inputCurso } = q10pegarElementosEstudante('elementos')
  inputNome.value = ""
  inputMatricula.value = ""
  inputTurma.value = ""
  inputCurso.value = ""
}

// --- MÓDULO DE NOTAS ---
function q10carregarNotasAluno() {
  let id = Number(document.querySelector(`#q10selectAlunoNota`).value)
  let index = q10encontrarIndexPorId(id)
  if (index == -1) return

  let notas = q10estudantes[index].notas
  document.querySelector(`#q10nota1`).value = notas[0] ?? 0
  document.querySelector(`#q10nota2`).value = notas[1] ?? 0
  document.querySelector(`#q10nota3`).value = notas[2] ?? 0
  document.querySelector(`#q10nota4`).value = notas[3] ?? 0
}

function q10salvarNotas() {
  let id = Number(document.querySelector(`#q10selectAlunoNota`).value)
  let index = q10encontrarIndexPorId(id)
  if (index == -1) {
    alert("Selecione um estudante.")
    return
  }

  let n1 = Number(document.querySelector(`#q10nota1`).value)
  let n2 = Number(document.querySelector(`#q10nota2`).value)
  let n3 = Number(document.querySelector(`#q10nota3`).value)
  let n4 = Number(document.querySelector(`#q10nota4`).value)

  q10estudantes[index].notas = [n1, n2, n3, n4]
  q10atualizarTudo()
}

// --- MÓDULO DE FREQUÊNCIA ---
function q10registrarChamada(id, tipoRegistro) {
  let data = document.querySelector(`#q10dataChamada`).value
  if (data == "") {
    alert("Selecione a data da chamada primeiro.")
    return
  }

  let index = q10encontrarIndexPorId(id)
  let historico = q10estudantes[index].statusPresenca

  let novoReg = {
    data: data,
    presenca: tipoRegistro == 'presente',
    justifica: tipoRegistro == 'justificada'
  }

  let indexData = historico.findIndex(r => r.data == data)
  if (indexData != -1) {
    historico[indexData] = novoReg
  } else {
    historico.push(novoReg)
  }

  q10atualizarTudo()
}