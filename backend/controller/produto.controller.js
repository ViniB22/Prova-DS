const Produto = require('../model/Produto')

const cadastrar = async(req,res)=>{
    const valores = req.body
    if(!valores.nome|| 
        !valores.marca ||
        !valores.preco ) {
            return res.status(400).json({message:'Valores são obrigatórios'})
        }
    try {
        const dados = await Produto.create(valores)
        res.status(201).json(dados)
    } catch (err) {
        console.error('Erro ao cadastrar',err)
        res.status(500).json({message:'Erro ao cadastrar'})
    }
}
const listar = async(req,res)=>{
    try {
        const dados = await Produto.findAll()
        res.status(200).json(dados)
    } catch (err) {
        console.error('Erro ao listar',err)
        res.status(500).json({message:'Erro ao listar'})
    }
}
const consultar = async(req,res)=>{
    const nome = req.body.nome
    try {
        const dados = await Produto.findOne({where:{nome:nome}})
        if(dados){
            res.status(200).json(dados)
        }else{
            res.status(404).json({message:'Produto não encontrado'})
        }
    } catch (err) {
        console.error('Erro ao consultar',err)
        res.status(500).json({message:'Erro ao consultar'})
    }
}
const apagar = async(req,res)=>{
    const id = req.params.id
    try {
        const dados = await Produto.findByPk(id)
        if (dados) {
            await Produto.destroy({where:{codProduto:id}})
            res.status(204).json({message:'Produto apagado'})
        } else {
            res.status(404).json({message:'Erro, Produto não encontrado'})
        }
    } catch (err) {
        console.error('Erro ao apagar',err)
        res.status(500).json({message:'Erro ao apagar'})
    }
}
const atualizar = async(req,res)=>{
    const id = req.params.id
    const valores = req.body
    try {
        let dados = await Produto.findByPk(id)
        if (dados) {
            await Produto.update(valores,{where:{codProduto:id}})
            dados = await Produto.findByPk(id)
            res.status(200).json(dados)
        } else {
            res.status(404).json({message:'Erro, Produto não encontrado'})
        }
    } catch (err) {
        console.error('Erro ao apagar',err)
        res.status(500).json({message:'Erro ao apagar'})
    }
}
module.exports = {cadastrar,listar,consultar,apagar,atualizar}