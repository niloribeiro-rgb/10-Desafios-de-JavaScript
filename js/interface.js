function q10navegar(secao, botaoClicado) {
  document.querySelectorAll('.secao').forEach(sec => sec.classList.add('oculto'))
  document.querySelectorAll('.btn-nav').forEach(btn => btn.classList.remove('ativo'))

  document.querySelector(`#sec-${secao}`).classList.remove('oculto')
  if (botaoClicado) botaoClicado.classList.add('ativo')

  q10atualizarTudo()
}

function q10atualizarSelectsGlobais() {
  // Turmas únicas extraídas dos estudantes cadastrados
  let turmasUnicas = [...new Set(q10estudantes.map(e => e.turma))]

  let idsSelectTurma = ['q10dashFiltroTurma', 'q10filtroTurma', 'q10freqFiltroTurma']
  idsSelectTurma.forEach(idSelect => {
    let el = document.querySelector(`#${idSelect}`)
    if (!el) return
    let valorAtual = el.value || 'todas'
    let html = `<option value="todas">Todas as turmas</option>`
    turmasUnicas.forEach(t => {
      html += `<option value="${t}" ${valorAtual == t ? 'selected' : ''}>${t}</option>`
    })
    el.innerHTML = html
  })

  // Selects de alunos (Notas e Relatório Individual)
  let idsSelectAluno = ['q10selectAlunoNota', 'q10relAluno']
  idsSelectAluno.forEach(idSelect => {
    let el = document.querySelector(`#${idSelect}`)
    if (!el) return
    let valorAtual = el.value
    let html = ""
    q10estudantes.forEach(est => {
      html += `<option value="${est.id}" ${valorAtual == est.id ? 'selected' : ''}>${est.nome} (Mat: ${est.matricula} - ${est.turma})</option>`
    })
    el.innerHTML = html
  })
}

function q10renderizarDashboard() {
  const container = document.querySelector(`#q10dashboardContainer`)
  let turmaFiltro = document.querySelector(`#q10dashFiltroTurma`).value

  let lista = turmaFiltro == 'todas'
    ? q10estudantes
    : q10estudantes.filter(e => e.turma == turmaFiltro)

  if (lista.length == 0) {
    container.innerHTML = `<div class="card">Nenhum estudante encontrado.</div>`
    return
  }

  let total = lista.length
  let mediaGeral = lista.reduce((acc, e) => acc + q10calcularMedia(e.notas), 0) / total
  let freqMedia = lista.reduce((acc, e) => acc + q10calcularPercentualFrequencia(e.statusPresenca), 0) / total
  let emAlerta = lista.filter(e => q10verificarAlertaPedagogico(e.statusPresenca)).length

  let aprovados = lista.filter(e => q10classificarSituacao(e) == "Aprovado").length
  let recuperacao = lista.filter(e => q10classificarSituacao(e) == "Recuperação").length
  let reprovados = lista.filter(e => q10classificarSituacao(e) == "Reprovado").length

  let pAprov = ((aprovados / total) * 100).toFixed(1)
  let pRec = ((recuperacao / total) * 100).toFixed(1)
  let pRep = ((reprovados / total) * 100).toFixed(1)

  container.innerHTML = `
    <div class="cards-kpi">
      <div class="kpi"><small>Estudantes</small><h3>${total}</h3></div>
      <div class="kpi"><small>Média Geral</small><h3>${mediaGeral.toFixed(2)}</h3></div>
      <div class="kpi"><small>Frequência Média</small><h3>${freqMedia.toFixed(1)}%</h3></div>
      <div class="kpi" style="border-color: #c62828;"><small>Em Alerta Pedagógico</small><h3>${emAlerta}</h3></div>
    </div>

    <div class="card">
      <h4>Desempenho Acadêmico (%)</h4>
      <span>Aprovados: <b>${pAprov}%</b> (${aprovados})</span>
      <div class="barra-fundo"><div class="barra-preenchimento" style="width:${pAprov}%; background:#2e7d32;"></div></div>

      <span>Em Recuperação: <b>${pRec}%</b> (${recuperacao})</span>
      <div class="barra-fundo"><div class="barra-preenchimento" style="width:${pRec}%; background:#f9a825;"></div></div>

      <span>Reprovados: <b>${pRep}%</b> (${reprovados})</span>
      <div class="barra-fundo"><div class="barra-preenchimento" style="width:${pRep}%; background:#c62828;"></div></div>
    </div>
  `
}

function q10renderizarEstudantes() {
  const container = document.querySelector(`#q10estudantesContainer`)
  let busca = document.querySelector(`#q10pesquisaNome`).value.toLowerCase()
  let turma = document.querySelector(`#q10filtroTurma`).value
  let situacaoFiltro = document.querySelector(`#q10filtroSituacao`).value

  let filtrados = q10estudantes.filter(est => {
    let bateBusca = est.nome.toLowerCase().includes(busca) || String(est.matricula).includes(busca)
    let bateTurma = turma == 'todas' || est.turma == turma
    let situacao = q10classificarSituacao(est)
    let emAlerta = q10verificarAlertaPedagogico(est.statusPresenca)

    let bateSituacao = true
    if (situacaoFiltro == 'alerta') bateSituacao = emAlerta
    else if (situacaoFiltro != 'todas') bateSituacao = (situacao == situacaoFiltro)

    return bateBusca && bateTurma && bateSituacao
  })

  if (filtrados.length == 0) {
    container.innerHTML = `<p>Nenhum estudante corresponde aos filtros.</p>`
    return
  }

  let html = `<p><small>${filtrados.length} estudante(s) encontrado(s)</small></p>
  <div class="tabela-responsiva"><table>
    <tr>
      <th>Nome</th>
      <th>Matrícula</th>
      <th>Turma / Curso</th>
      <th>Média</th>
      <th>Frequência</th>
      <th>Situação</th>
      <th>Ações</th>
    </tr>`

  filtrados.forEach(est => {
    let media = q10calcularMedia(est.notas)
    let freq = q10calcularPercentualFrequencia(est.statusPresenca)
    let situacao = q10classificarSituacao(est)
    let alerta = q10verificarAlertaPedagogico(est.statusPresenca)

    html += `<tr class="${alerta ? 'linha-alerta' : ''}">
      <td>${est.nome} ${alerta ? '<b style="color:#c62828;">[ALERTA]</b>' : ''}</td>
      <td>${est.matricula}</td>
      <td>${est.turma} / ${est.curso}</td>
      <td>${media.toFixed(2)}</td>
      <td>${freq.toFixed(1)}%</td>
      <td><b>${situacao}</b></td>
      <td>
        <button class="btn-aviso" onclick="q10editarEstudante(${est.id})">Editar</button>
        <button class="btn-perigo" onclick="q10deletarEstudante(${est.id})">Excluir</button>
      </td>
    </tr>`
  })

  html += `</table></div>`
  container.innerHTML = html
}

function q10renderizarNotas() {
  const container = document.querySelector(`#q10notasContainer`)
  let html = `<div class="card"><div class="tabela-responsiva"><table>
    <tr>
      <th>Estudante</th>
      <th>Turma</th>
      <th>N1</th>
      <th>N2</th>
      <th>N3</th>
      <th>N4</th>
      <th>Média</th>
      <th>Situação</th>
    </tr>`

  q10estudantes.forEach(est => {
    let media = q10calcularMedia(est.notas)
    html += `<tr>
      <td>${est.nome}</td>
      <td>${est.turma}</td>
      <td>${est.notas[0]}</td>
      <td>${est.notas[1]}</td>
      <td>${est.notas[2]}</td>
      <td>${est.notas[3]}</td>
      <td><b>${media.toFixed(2)}</b></td>
      <td>${q10classificarSituacao(est)}</td>
    </tr>`
  })

  html += `</table></div></div>`
  container.innerHTML = html
}

function q10renderizarFrequencia() {
  const divAlertas = document.querySelector(`#q10alertasContainer`)
  const container = document.querySelector(`#q10frequenciaContainer`)
  let turmaFiltro = document.querySelector(`#q10freqFiltroTurma`).value

  let lista = turmaFiltro == 'todas'
    ? q10estudantes
    : q10estudantes.filter(e => e.turma == turmaFiltro)

  // Alertas pedagógicos (> 3 faltas consecutivas sem justificativa)
  let alertasHtml = ""
  lista.forEach(est => {
    if (q10verificarAlertaPedagogico(est.statusPresenca)) {
      alertasHtml += `<div class="alerta-box">
        <strong>Acompanhamento Pedagógico:</strong> ${est.nome} (Matrícula ${est.matricula} - Turma ${est.turma}) possui mais de 3 faltas consecutivas não justificadas.
      </div>`
    }
  })
  divAlertas.innerHTML = alertasHtml

  let html = `<div class="card"><div class="tabela-responsiva"><table>
    <tr>
      <th>Estudante</th>
      <th>Turma</th>
      <th>Frequência</th>
      <th>Faltas Não Justif.</th>
      <th>Registrar Chamada na Data</th>
    </tr>`

  lista.forEach(est => {
    let freq = q10calcularPercentualFrequencia(est.statusPresenca)
    let faltas = est.statusPresenca.filter(r => !r.presenca && !r.justifica).length

    html += `<tr>
      <td>${est.nome}</td>
      <td>${est.turma}</td>
      <td><b>${freq.toFixed(1)}%</b></td>
      <td>${faltas}</td>
      <td>
        <button class="btn-sucesso" onclick="q10registrarChamada(${est.id}, 'presente')">Presente</button>
        <button class="btn-perigo" onclick="q10registrarChamada(${est.id}, 'falta')">Falta</button>
        <button class="btn-aviso" onclick="q10registrarChamada(${est.id}, 'justificada')">Justificada</button>
      </td>
    </tr>`
  })

  html += `</table></div></div>`
  container.innerHTML = html
}

function q10renderizarRelatorio() {
  const container = document.querySelector(`#q10relatorioContainer`)
  let tipo = document.querySelector(`#q10relTipo`).value
  let dataEmissao = new Date().toLocaleDateString('pt-BR')

  if (tipo == 'individual') {
    let id = Number(document.querySelector(`#q10relAluno`).value)
    let est = q10estudantes.find(e => e.id == id)
    if (!est) return

    let media = q10calcularMedia(est.notas)
    let freq = q10calcularPercentualFrequencia(est.statusPresenca)
    let ordenado = [...est.statusPresenca].sort((a, b) => q10dataParaNumero(a.data) - q10dataParaNumero(b.data))

    let linhasFreq = ordenado.map(r => {
      let st = r.presenca ? "Presente" : (r.justifica ? "Falta Justificada" : "Falta Não Justificada")
      return `<tr><td>${r.data}</td><td>${st}</td></tr>`
    }).join("")

    container.innerHTML = `
      <h3>Ficha Individual do Estudante</h3>
      <p>Emissão: ${dataEmissao}</p>
      <p><b>Nome:</b> ${est.nome} | <b>Matrícula:</b> ${est.matricula} | <b>Turma:</b> ${est.turma} | <b>Curso:</b> ${est.curso}</p>
      <p><b>Notas:</b> ${est.notas.join(" | ")} — <b>Média Final:</b> ${media.toFixed(2)}</p>
      <p><b>Frequência:</b> ${freq.toFixed(1)}% — <b>Situação Final:</b> ${q10classificarSituacao(est)}</p>
      <h4>Histórico de Chamadas</h4>
      <table>
        <tr><th>Data</th><th>Registro</th></tr>
        ${linhasFreq || '<tr><td colspan="2">Sem registros de frequência.</td></tr>'}
      </table>
    `
    return
  }

  let lista = tipo == 'acompanhamento'
    ? q10estudantes.filter(e => q10verificarAlertaPedagogico(e.statusPresenca) || q10classificarSituacao(e) != "Aprovado")
    : q10estudantes

  let tituloRel = tipo == 'acompanhamento'
    ? "Relatório de Acompanhamento Pedagógico (Alertas e Risco Acadêmico)"
    : "Boletim Geral da Instituição"

  let html = `<h3>${tituloRel}</h3><p>Data de emissão: ${dataEmissao}</p>
  <table>
    <tr>
      <th>Matrícula</th>
      <th>Nome</th>
      <th>Turma</th>
      <th>Média</th>
      <th>Frequência</th>
      <th>Alerta Falta</th>
      <th>Situação</th>
    </tr>`

  lista.forEach(est => {
    html += `<tr>
      <td>${est.matricula}</td>
      <td>${est.nome}</td>
      <td>${est.turma}</td>
      <td>${q10calcularMedia(est.notas).toFixed(2)}</td>
      <td>${q10calcularPercentualFrequencia(est.statusPresenca).toFixed(1)}%</td>
      <td>${q10verificarAlertaPedagogico(est.statusPresenca) ? "Sim (>3 seguidas)" : "Não"}</td>
      <td>${q10classificarSituacao(est)}</td>
    </tr>`
  })

  html += `</table>`
  container.innerHTML = html
}

function q10atualizarTudo() {
  q10atualizarSelectsGlobais()
  q10renderizarDashboard()
  q10renderizarEstudantes()
  q10renderizarNotas()
  q10renderizarFrequencia()
  q10renderizarRelatorio()
  q10gerenciarLocalStorage('push')
}

// Inicialização ao abrir a página
q10gerenciarLocalStorage('pull')
q10atualizarTudo()
q10carregarNotasAluno()