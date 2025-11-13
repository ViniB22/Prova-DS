const { where } = require('sequelize')
const Estoque = require('../model/Estoque')
const Produto = require('../model/Produto')
const Usuario = require('../model/Usuario')

const cadastrar = async(req,res)=>{
    const valores = req.body
    if(!valores.data|| 
        !valores.qtdeMov ||
        !valores.tipo ||
        !valores.idUsuario ||
        !valores.idProduto ) {
            return res.status(400).json({message:'Valores são obrigatórios'})
        }
    try {
        const usuario = await Usuario.findByPk(valores.idUsuario)
        if(!usuario){
            return res.status(404).json({message:'Usuario não encontrado'})
        }
        const produto = await Produto.findByPk(valores.idProduto)
        if(!produto){
            return res.status(404).json({message:'Produto não encontrado'})
        }
        let novaQNTD = produto.quantidade
        if (valores.tipo === 'ENTRADA') {
            novaQNTD += valores.qtdeMov
        } else if (valores.tipo === 'SAIDA'){
            if (valores.qtdeMov > produto.quantidade) {
                return res.status(400).json({message:'Quantidade é maior que o estoque'})
            } else {
                novaQNTD -= valores.qtdeMov
            }
        } else {
            return res.status(400).json({message:'Tipo não encontrado'})
        }
        await produto.update({quantidade:novaQNTD})

        await Estoque.create(valores)
        res.status(201).json({message:'Dados de produto atualizados',novaQNTD})
    } catch (err) {
        console.error('Erro ao cadastrar',err)
        res.status(500).json({message:'Erro ao cadastrar'})
    }
}
const listar = async(req,res)=>{
    try {
        const dados = await Estoque.findAll()
        res.status(200).json(dados)
    } catch (err) {
        console.error('Erro ao listar',err)
        res.status(500).json({message:'Erro ao listar'})
    }
}

module.exports = {cadastrar,listar}