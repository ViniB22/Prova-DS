let resList = document.getElementById('resList')
let resCad = document.getElementById('resCad')
let resCon = document.getElementById('resCon')
let resDel = document.getElementById('resDel')
let resAtul = document.getElementById('resAtul')
let cadastrar = document.getElementById('cadastrar')
let consultar = document.getElementById('consultar')
let apagar = document.getElementById('apagar')
let atualizar = document.getElementById('atualizar')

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

        const nome = document.getElementById('nome').value
        const marca = document.getElementById('marca').value
        const quantidade = Number(document.getElementById('quantidade').value)
        const preco = Number(document.getElementById('preco').value)

        const valores = {
            nome,
            marca,
            quantidade,
            preco
        }

        console.log(valores)

        fetch(`http://localhost:3000/produto?statusLog=${statusLog}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(valores)
        })
            .then(resp => resp.json())
            .then(dados => {
                console.log(dados);

                resCad.innerHTML = `Produto cadastrado: <br>
                            codígo: ${dados.codProduto} <br>
                            nome: ${dados.nome} <br>
                            marca: ${dados.marca} <br>
                            quantidade: ${dados.quantidade} <br>
                            preço Unitário: ${dados.preco} <hr>`
            })
            .catch((err) => {
                console.error('Erro ao cadastrar', err)
            })
    })
    consultar.addEventListener('click', () => {
        
        const nome = document.getElementById('nomes').value
        
        const valores = {
            nome
        }
        
        console.log(valores)
        
        fetch(`http://localhost:3000/produto/consultar?statusLog=${statusLog}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(valores)
        })
        .then(resp => resp.json())
        .then(dados => {
            console.log(dados);

            resCon.innerHTML = `Produto encontrado: <br>
                            codígo: ${dados.codProduto} <br>
                            nome: ${dados.nome} <br>
                            marca: ${dados.marca} <br>
                            quantidade: ${dados.quantidade} <br>
                            preço Unitário: ${dados.preco} <hr>`
                        })
            .catch((err) => {
                console.error('Erro ao consultar', err)
            })
        })
        apagar.addEventListener('click', () => {
            
            const codProduto = Number(document.getElementById('codProduto').value)
            
            fetch(`http://localhost:3000/produto/${codProduto}?statusLog=${statusLog}`, {
                method: 'DELETE',
                headers: { 'Content-Type': 'application/json' }
            })
            .then(resp => {
                if(resp.status === 204){
                    resDel.innerHTML = `Dados apagados com sucesso`
                }else{
                    resDel.innerHTML = `Id não encontrado`
                }
            })
            .catch((err) => {
                console.error('Erro ao apagar', err)
            })
        })
        atualizar.addEventListener('click', () => {
            
            const codProduto = Number(document.getElementById('codProdutos').value)
            const nome = document.getElementById('nomess').value
            const marca = document.getElementById('marcas').value
            const quantidade = Number(document.getElementById('quantidades').value)
            const preco = Number(document.getElementById('precos').value)
            
            const valores = {
                nome,
                marca,
                quantidade,
                preco
            }
    
            console.log(valores)
    
            fetch(`http://localhost:3000/produto/${codProduto}?statusLog=${statusLog}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(valores)
            })
                .then(resp => resp.json())
                .then(dados => {
                    console.log(dados)
    
                    resAtul.innerHTML = `Produto atualizado: <br>
                                codígo: ${dados.codProduto} <br>
                                nome: ${dados.nome} <br>
                                marca: ${dados.marca} <br>
                                quantidade: ${dados.quantidade} <br>
                                preço Unitário: ${dados.preco} <hr>`
                })
                .catch((err) => {
                    console.error('Erro ao atualizar', err)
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