let estudantes = [
  { nome: "nilo", matricula: 100100, turma: "emii", curso: "ti", statusPresenca: [{ data:"18-11-2026", presenca:false, justifica:false}]}
]
// let presencasEFaltas = [
//   { matricula: 100100, statusPresenca: [{ data:"18-11-2026", presenca:false, justifica:false}]}
// ]


function q7(funcao) {
  // alert(estudantes[0].statusPresenca[0].data)
  //   alert(estudantes[0].statusPresenca[0].presenca)
  // if (estudantes[0].statusPresenca[0].presenca == false) {
  //   alert("faltou")  
  // }
  let nome = document.querySelector(`#q7nome`).value
  let matricula = document.querySelector(`#q7matricula`).value
  let turma = document.querySelector(`#q7turma`).value
  let curso = document.querySelector(`#q7curso`).value
  let container = document.querySelector(`#q6JsContainer`)
  let data = document.querySelector(`#q7data`).value

  if (funcao == 'cadastrar') {
    cadastrar()
  }

  // alert(data.value)
  function cadastrar() {
    if (nome == "") {
      alert("digite nome")
      return
    }
    if (matricula == "") {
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
  
    estudantes.push({ nome: nome, matricula: matricula, turma: turma, curso: curso, statusPresenca: [{ data: "18-11-2026", presenca: false, justifica: false }] })
    alert(estudantes.length)
  }
  
  
}

// function q6(funcao) {
//
//   const inputProduto = document.querySelector(`#Q6produto`)
//   const inputCodigo = document.querySelector(`#Q6codigo`)
//   const inputQuatidade = document.querySelector(`#Q6quatidade`)
//   const inputPrecoUnitario = document.querySelector(`#Q6precoUnitario`)
//   const container = document.querySelector(`#q6JsContainer`)
//
//   if (funcao == 'adicionar') {
//     alert(funcao)
//     adicionar()
//   }
//   if (funcao == 'mostrar') {
//     alert(funcao)
//     mostrar()
//   }
//
//   function adicionar() {
//     let produto = inputProduto.value
//     let codigo = inputCodigo.value
//     let quatidade = inputQuatidade.value
//     let precoUnitario = inputPrecoUnitario.value
//
//     if (produto == "") {
//       alert("digite produto")
//       return
//     }
//     if (codigo == "") {
//       alert("digite codigo")
//       return
//     }
//     if (quatidade == "") {
//       alert("digite quatidade")
//       return
//     }
//     if (precoUnitario == "") {
//       alert("digite Preco Unitario")
//       return
//     }
//
//     produtos.push({ produto: produto, codigo: codigo, quantidade: quatidade, precoUnitario: precoUnitario })
//     // alert(produtos[1].codigo)
//
//      mostrar()
//   }
//
//
//   function mostrar() {
//
//     let html = `<br><table>
//         <tr>
//             <th>produto</th>
//             <th>codigo</th>
//             <th>quantidade</th>
//             <th>precoUnitario</th>
//             <th>total</th>
//         </tr>`
//
//     produtos.forEach((produto, index) => {
//       html += `<tr>`
//       html += `<td>${produto.produto}</td>
//       <td>${produto.codigo}</td>
//       <td>${produto.quantidade}</td>
//       <td>${produto.precoUnitario}</td>
//       <td>total</td>`
//       html += `</tr>`
//     })
//     html += `</table>`
//
//     container.innerHTML = html
//   }
//
// }
