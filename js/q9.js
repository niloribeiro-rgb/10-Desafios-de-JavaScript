let registros = [{ turma: "emii", alunos: [{ nome: "nilo", matricula: 1200, notas:[], media:0}] }]

function q9(funcao) {
  // para adicionar aluno
  const inputTurma = document.querySelector(`#q9turma`)
  const divSelect = document.querySelector(`#divSelect`)
  const selectTurma = document.querySelector(`#q9selecionarTurma`)
  const inputNota1 = document.querySelector(`#q9nota1`)
  const inputNota2 = document.querySelector(`#q9nota2`)
  const inputNota3 = document.querySelector(`#q9nota3`)
  const inputNota4 = document.querySelector(`#q9nota4`)
  
  let turma = inputTurma.value
  let turmaSelecionada = selectTurma.value

  let nota1 = Number(inputNota1.value)
  let nota2 = Number(inputNota2.value)
  let nota3 = Number(inputNota3.value)
  let nota4 = Number(inputNota4.value)

  if (funcao == 'criarTurma') {
    criarTurma()
  }
  if (funcao == 'adicionarAluno') {
    adicionarAluno()
  }
  
  
  function calcularMediaAluno(nota1, nota2,nota3, nota4) {
    let media = (nota1 + nota2 + nota3 + nota4) / 4 
    return media
  }
  function adicionarAluno() {
    if (nota1 == "") {
      alert("escreva a nota 1")
      return
    }
    if (nota2 == "") {
      alert("escreva a nota 2")
      return
    }
    if (nota3 == "") {
      alert("escreva a nota 3")
      return
    }
    if (nota4 == "") {
      alert("escreva a nota 4")
      return
    }
    console.log(calcularMediaAluno(nota1, nota2, nota3, nota4))
    
  }
  // criar turma
  function criarTurma() {

    if (turma == "") {
      alert("escreva a turma")
      return
    }
    if (registros.some(registro => registro.turma === turma ) == true) {
      alert(`a turma "${turma}" ja existe`)
     return
    }
    registros.push({ turma: turma, alunos: [] })
    alert(`turma "${turma}"" criada`)
    console.log(registros[registros.length - 1].turma + " " + registros.length)
    inputTurma.value = ""
    atualizarSelect()
    }
    
  function atualizarSelect() {
    let html = `<select name="" id="q9selecionarTurma">`
    registros.forEach((registro) => {
      html += `<option value="${registro.turma}">${registro.turma}</option>`
    })
    html += `</select>`
     divSelect.innerHTML = html
  }

}
