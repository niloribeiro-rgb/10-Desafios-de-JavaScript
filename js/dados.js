let q10estudantes = [
  {
    id: 1,
    nome: "Nilo",
    matricula: 100100,
    turma: "emii",
    curso: "TI",
    notas: [8.0, 7.5, 9.0, 8.5],
    statusPresenca: [
      { data: "2026-11-10", presenca: true, justifica: false },
      { data: "2026-11-11", presenca: true, justifica: false },
      { data: "2026-11-12", presenca: true, justifica: false },
      { data: "2026-11-13", presenca: true, justifica: false }
    ]
  },
  {
    id: 2,
    nome: "Ana Clara",
    matricula: 100101,
    turma: "emii",
    curso: "TI",
    notas: [5.5, 6.0, 5.0, 6.5],
    statusPresenca: [
      { data: "2026-11-10", presenca: false, justifica: false },
      { data: "2026-11-11", presenca: false, justifica: false },
      { data: "2026-11-12", presenca: false, justifica: false },
      { data: "2026-11-13", presenca: false, justifica: false }
    ]
  }
]

let q10geradorId = 2

function q10gerenciarLocalStorage(tipo) {
  if (tipo == 'push') {
    localStorage.setItem('q10geradorId', q10geradorId)
    localStorage.setItem('q10estudantes', JSON.stringify(q10estudantes))
  }
  if (tipo == 'pull') {
    let dadosSalvos = localStorage.getItem('q10estudantes')
    if (dadosSalvos) {
      q10geradorId = Number(localStorage.getItem('q10geradorId'))
      q10estudantes = JSON.parse(dadosSalvos)
    }
  }
}

function q10encontrarIndexPorId(id) {
  return q10estudantes.findIndex(est => est.id == id)
}

function q10calcularMedia(notas) {
  if (!notas || notas.length == 0) return 0
  let soma = notas.reduce((acc, n) => acc + n, 0)
  return soma / notas.length
}

function q10calcularPercentualFrequencia(historico) {
  if (!historico || historico.length == 0) return 100
  // Faltas justificadas não descontam como ausência injustificada
  let presencasValidas = historico.filter(reg => reg.presenca == true || reg.justifica == true).length
  return (presencasValidas / historico.length) * 100
}

function q10dataParaNumero(dataStr) {
  let ano = dataStr[0] + dataStr[1] + dataStr[2] + dataStr[3]
  let mes = dataStr[5] + dataStr[6]
  let dia = dataStr[8] + dataStr[9]
  return Number(ano + "" + mes + "" + dia)
}

function q10verificarAlertaPedagogico(historico) {
  if (!historico || historico.length == 0) return false
  let ordenado = [...historico].sort((a, b) => q10dataParaNumero(a.data) - q10dataParaNumero(b.data))

  let faltasSeguidas = 0
  let maxSeguidas = 0

  ordenado.forEach(reg => {
    if (reg.presenca == false && reg.justifica == false) {
      faltasSeguidas++
      if (faltasSeguidas > maxSeguidas) maxSeguidas = faltasSeguidas
    } else {
      faltasSeguidas = 0
    }
  })

  return maxSeguidas > 3
}

function q10classificarSituacao(est) {
  let media = q10calcularMedia(est.notas)
  let freq = q10calcularPercentualFrequencia(est.statusPresenca)

  if (freq < 75 || media < 5) return "Reprovado"
  if (media < 7) return "Recuperação"
  return "Aprovado"
}