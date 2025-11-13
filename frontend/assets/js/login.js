let res = document.getElementById('res')
let nome = document.getElementById('nome')
let login = document.getElementById('login')
let logout = document.getElementById('logout')

login.addEventListener('click',()=>{
    const email = document.getElementById('email').value
    const senha = document.getElementById('senha').value

    const valores = {
        email:email,
        senha:senha
    }
    console.log(valores)
    fetch(`http://localhost:3000/login`,{
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body: JSON.stringify(valores)
    })
    .then(resp => resp.json())
    .then(dados => {
        localStorage.setItem('statusLog',dados.statusLog)
        localStorage.setItem('nome',dados.nome)

        nome.innerHTML = `Nome: ${dados.nome}`
        res.innerHTML = `${dados.message}` 
    })
    .catch((err)=>{
        console.error('Erro ao login',err)
    })
})
logout.addEventListener('click',()=>{
    localStorage.clear()
})