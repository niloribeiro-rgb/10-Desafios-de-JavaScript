let produtos = [
  { produto: "Minecraft", codigo: 123, quantidade: 3, precoUnitario: 100 }
]

function q6(funcao) {
  if (funcao == 'adicionar') {
    q6adicionar()
  }
  if (funcao == 'mostrar') {
    q6atualizarEstoque()
  }
  if (funcao == 'entrada') {
    q6movimentar('entrada')
  }
  if (funcao == 'saida') {
    q6movimentar('saida')
  }
}

function q6pegarElementos(tipo) {
  const inputProduto = document.querySelector(`#Q6produto`)
  const inputCodigo = document.querySelector(`#Q6codigo`)
  const inputQuatidade = document.querySelector(`#Q6quatidade`)
  const inputPrecoUnitario = document.querySelector(`#Q6precoUnitario`)

  const inputCodigoMov = document.querySelector(`#Q6codigoMov`)
  const inputQtdMov = document.querySelector(`#Q6qtdMov`)

  const container = document.querySelector(`#q6JsContainer`)

  if (tipo == 'elementos') {
    return { inputProduto, inputCodigo, inputQuatidade, inputPrecoUnitario, inputCodigoMov, inputQtdMov }
  }
  if (tipo == 'values') {
    return {
      produto: inputProduto.value,
      codigo: Number(inputCodigo.value),
      quantidade: Number(inputQuatidade.value),
      precoUnitario: Number(inputPrecoUnitario.value),
      codigoMov: Number(inputCodigoMov.value),
      qtdMov: Number(inputQtdMov.value)
    }
  }
  if (tipo == 'container') {
    return container
  }
}

function q6encontrarCodigo(codigo) {
  let indexCodigo = produtos.findIndex(item => item.codigo == codigo)
  if (indexCodigo == -1) {
    console.log("não existe produto com esse código")
  }
  return indexCodigo
}

function q6adicionar() {
  let { produto, codigo, quantidade, precoUnitario } = q6pegarElementos('values')
  let { inputProduto, inputCodigo, inputQuatidade, inputPrecoUnitario } = q6pegarElementos('elementos')

  if (produto == "") {
    alert("digite produto")
    return
  }
  if (inputCodigo.value == "") {
    alert("digite codigo")
    return
  }
  if (inputQuatidade.value == "" || quantidade < 0) {
    alert("digite uma quantidade válida")
    return
  }
  if (inputPrecoUnitario.value == "" || precoUnitario <= 0) {
    alert("digite um Preco Unitario válido")
    return
  }
  if (q6encontrarCodigo(codigo) != -1) {
    alert("Já existe um produto cadastrado com esse código!")
    return
  }

  produtos.push({
    produto: produto,
    codigo: codigo,
    quantidade: quantidade,
    precoUnitario: precoUnitario
  })

  // Limpa os campos (igual limparPreenchimento da Q8)
  inputProduto.value = ""
  inputCodigo.value = ""
  inputQuatidade.value = ""
  inputPrecoUnitario.value = ""

  q6atualizarEstoque()
}

function q6movimentar(tipo) {
  let { codigoMov, qtdMov } = q6pegarElementos('values')
  let { inputCodigoMov, inputQtdMov } = q6pegarElementos('elementos')

  if (inputCodigoMov.value == "" || inputQtdMov.value == "" || qtdMov <= 0) {
    alert("Preencha o código e uma quantidade maior que zero.")
    return
  }

  let index = q6encontrarCodigo(codigoMov)
  if (index == -1) {
    alert("Produto não encontrado com este código.")
    return
  }

  if (tipo == 'entrada') {
    produtos[index].quantidade += qtdMov
    console.log("Entrada registrada no index " + index)
  }

  if (tipo == 'saida') {
    // Requisito: Impedir saídas superiores à quantidade disponível
    if (qtdMov > produtos[index].quantidade) {
      alert(`Estoque insuficiente! Disponível apenas: ${produtos[index].quantidade} unidades.`)
      return
    }
    produtos[index].quantidade -= qtdMov
    console.log("Saída registrada no index " + index)
  }

  inputCodigoMov.value = ""
  inputQtdMov.value = ""

  q6atualizarEstoque()
}

function q6atualizarEstoque() {
  let container = q6pegarElementos('container')
  let html = "Sem nenhum produto cadastrado"

  if (produtos.length != 0) {
    // Requisito: Calcular o valor total dos produtos em estoque
    let valorTotalEstoque = produtos.reduce((acumulador, item) => {
      return acumulador + (item.quantidade * item.precoUnitario)
    }, 0)

    html = `<br><table>
      <tr>
        <th>Produto</th>
        <th>Código</th>
        <th>Quantidade</th>
        <th>Preço Unitário</th>
        <th>Subtotal</th>
        <th>Status</th>
      </tr>`

    produtos.forEach((item) => {
      let subtotal = item.quantidade * item.precoUnitario
      
      // Requisito: Destacar produtos com quantidade inferior a 5 unidades
      let estiloDestaque = ""
      let statusEstoque = "Normal"
      if (item.quantidade < 5) {
        estiloDestaque = `style="background-color: #ffcccc; color: #900; font-weight: bold;"`
        statusEstoque = "Estoque Baixo (< 5)"
      }

      html += `<tr ${estiloDestaque}>
        <td>${item.produto}</td>
        <td>${item.codigo}</td>
        <td>${item.quantidade}</td>
        <td>R$ ${item.precoUnitario.toFixed(2)}</td>
        <td>R$ ${subtotal.toFixed(2)}</td>
        <td>${statusEstoque}</td>
      </tr>`
    })

    html += `</table>`
    html += `<h4>Valor Total em Estoque: R$ ${valorTotalEstoque.toFixed(2)}</h4>`
  }

  container.innerHTML = html
}