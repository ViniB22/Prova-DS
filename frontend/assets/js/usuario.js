let res = document.getElementById('res')
let cadastrar = document.getElementById('cadastrar')

cadastrar.addEventListener('click', () => {

    const nome = document.getElementById('nome').value
    const email = document.getElementById('email').value
    const senha = document.getElementById('senha').value

    const valores = {
        nome,
        email,
        senha
    }

    console.log(valores);


    fetch(`http://localhost:3000/usuario`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(valores)
    })
        .then(resp => resp.json())
        .then(dados => {
            console.log(dados);
            
            res.innerHTML = `Usuario cadastrado: <br>
                        codígo: ${dados.codUsuario} <br>
                        nome: ${dados.nome} <br>
                        email: ${dados.email} <hr>`
        })
        .catch((err) => {
            console.error('Erro ao cadastrar', err)
        })
})