const express = require('express')
const app = express()
const cors = require('cors')

const PORT = 3000
const hostname = 'localhost'

const conn = require('./db/conn')

const authMiddleware = require('./middleware/auth.middleware')
const authController = require('./controller/auth.controller')
const usuarioController = require('./controller/usuario.controller')
const produtoController = require('./controller/produto.controller')
const estoqueController = require('./controller/estoque.controller')

// middleWare
app.use(express.urlencoded({ extended: true }))
app.use(express.json())
app.use(cors())
// rota pública

app.get('/', (req, res) => {
    res.status(200).json({ message: 'Aplicação rodando' })
})

app.post('/usuario', usuarioController.cadastrar)


app.post('/login', authController.logar)

// rota privada

app.use(authMiddleware)

app.post('/produto', produtoController.cadastrar)
app.post('/produto/consultar', produtoController.consultar)
app.get('/produto', produtoController.listar)
app.delete('/produto/:id', produtoController.apagar)
app.put('/produto/:id', produtoController.atualizar)

app.post('/estoque', estoqueController.cadastrar)
app.get('/estoque', estoqueController.listar)

// ----------
conn.sync()
    .then(() => {
        app.listen(PORT, hostname, () => {
            console.log(`Servidor rodando em http://${hostname}:${PORT}`)
        })
    })
    .catch((err) => {
        console.error('Erro ao rodar servidor', err)
    })