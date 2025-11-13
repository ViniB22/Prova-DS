const Usuario = require('../model/Usuario')

const cadastrar = async (req, res) => {
    const valores = req.body

    if (!valores.nome ||
        !valores.email ||
        !valores.senha) {
        return res.status(400).json({ message: 'Valores são obrigatórios' })
    }

    try {
        const dados = await Usuario.create(valores)
        const devolver = {
            codUsuario: dados.codUsuario,
            nome: dados.nome,
            email: dados.email
        }

        res.status(201).json(devolver)
    } catch (err) {
        console.error('Erro ao cadastrar', err)
        res.status(500).json({ message: 'Erro ao cadastrar' })
    }
}

module.exports = { cadastrar }