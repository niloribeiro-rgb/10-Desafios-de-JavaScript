let produtos = [
  {produto: "Minecraft", codigo:123, quantidade:0, precoUnitario:0}
] 

  // ATENCAO 
function q6(funcao) { 
  
  const inputProduto = document.querySelector(`#Q6produto`)
  const inputCodigo = document.querySelector(`#Q6codigo`)
  const inputQuatidade = document.querySelector(`#Q6quatidade`)
  const inputPrecoUnitario = document.querySelector(`#Q6precoUnitario`)
  const container = document.querySelector(`#q6JsContainer`)

  if (funcao == 'adicionar') {
    alert(funcao)
    adicionar()
  }
  if (funcao == 'mostrar') {
    alert(funcao)
    mostrar()
  }

  function adicionar() {
    let produto = inputProduto.value
    let codigo = inputCodigo.value
    let quatidade = inputQuatidade.value
    let precoUnitario = inputPrecoUnitario.value

    if (produto == "") {
      alert("digite produto")
      return
    }
    if (codigo == "") {
      alert("digite codigo")
      return
    }
    if (quatidade == "") {
      alert("digite quatidade")
      return
    }
    if (precoUnitario == "") {
      alert("digite Preco Unitario")
      return
    }

    produtos.push({ produto: produto, codigo: codigo, quantidade: quatidade, precoUnitario: precoUnitario })
    // alert(produtos[1].codigo)

     mostrar()
  }
  
 
  function mostrar() {

    let html = `<br><table>
        <tr>
            <th>produto</th>
            <th>codigo</th>
            <th>quantidade</th>
            <th>precoUnitario</th>
            <th>total</th>
        </tr>`
    
    produtos.forEach((produto, index) => {
      html += `<tr>`
      html += `<td>${produto.produto}</td>
      <td>${produto.codigo}</td>
      <td>${produto.quantidade}</td>
      <td>${produto.precoUnitario}</td>
      <td>total</td>`
      html += `</tr>`
    })
    html += `</table>`
    
    container.innerHTML = html  
  }
  
}