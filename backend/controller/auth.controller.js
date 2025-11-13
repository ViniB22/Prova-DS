const Usuario = require('../model/Usuario')

const logar = async(req,res)=>{
    const valores = req.body
    if(!valores.email ||
        !valores.senha ) {
            return res.status(400).json({message:'Valores são obrigatórios'})
        }
        console.log(valores)
    try {
        const dados = await Usuario.findOne({where:{email:valores.email}})
        console.log(dados)
        if(!dados){
            return res.status(404).json({message:'Usuario não encontrado'})
        }
        if(dados.senha === valores.senha){
            return res.status(200).json({
                message:'Você esta Logado',
                statusLog: true,
                nome: dados.nome
            })
        }
        res.status(400).json({message:'Senha incorreta tente novamente'})
    } catch (err) {
        console.error('Erro ao logar',err)
        res.status(500).json({message:'Erro ao logar'})
    }
}
module.exports = {logar}