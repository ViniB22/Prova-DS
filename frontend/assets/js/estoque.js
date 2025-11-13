let resList = document.getElementById('resList')
let resCad = document.getElementById('resCad')
let resListEst = document.getElementById('resListEst')
let cadastrar = document.getElementById('cadastrar')
let listar = document.getElementById('listar')

let statusLog = localStorage.getItem('statusLog')

if (statusLog === 'true') {
    onload = () => {
        fetch(`http://localhost:3000/produto?statusLog=${statusLog}`)
            .then(resp => resp.json())
            .then(dados => {
                resList.innerHTML = `<table>${criarTabela(dados)}</table>`
            })
            .catch((err) => {
                console.error('Erro ao listar', err)
            })
    }
    cadastrar.addEventListener('click', () => {

        const data = document.getElementById('data').value
        const qtdeMov = Number(document.getElementById('qtdeMov').value)
        const tipo = document.getElementById('tipo').value
        const idUsuario = Number(document.getElementById('idUsuario').value)
        const idProduto = Number(document.getElementById('idProduto').value)

        const valores = {
            data,
            qtdeMov,
            tipo,
            idUsuario,
            idProduto
        }

        console.log(valores)

        fetch(`http://localhost:3000/estoque?statusLog=${statusLog}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(valores)
        })
            .then(resp => resp.json())
            .then(dados => {
                console.log(dados);

                resCad.innerHTML = `${dados.message}`
            })
            .catch((err) => {
                console.error('Erro ao cadastrar', err)
            })
    })
    listar.addEventListener('click', () => {
        fetch(`http://localhost:3000/estoque?statusLog=${statusLog}`)
            .then(resp => resp.json())
            .then(dados => {
                console.log(dados)
                
                dados.forEach(dad => {
                    resListEst.innerHTML = `Estoque: <br>
                                codígo: ${dad.codEstoque} <br>
                                data: ${dad.data} <br>
                                quantidade: ${dad.qtdeMov} <br>
                                tipo: ${dad.tipo} <br>
                                id do Usuário: ${dad.idUsuario} <br>
                                id do Produto: ${dad.idProduto} <hr>`
                });
            })
            .catch((err) => {
                console.error('Erro ao listar', err)
            })
    })
} else {
    location.href = '../index.html'
}

function criarTabela(dados) {
    console.log(dados)
    let tab = `<thead>
                    <th>Código</th>
                    <th>Nome</th>
                    <th>Marca</th>
                    <th>Quantidade</th>
                    <th>Preço Uni.</th>
               </thead>`
    tab += `<tbody>`
    dados.forEach(dad => {
        tab += `<tr>
                    <td>${dad.codProduto}</td>
                    <td>${dad.nome}</td>
                    <td>${dad.marca}</td>
                    <td>${dad.quantidade}</td>
                    <td>${dad.preco}</td>
                </tr>`
    })
    tab += `</tbody>`
    return tab
}