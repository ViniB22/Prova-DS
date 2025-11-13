const {Sequelize} = require('sequelize')
const sequelize = new Sequelize('db_esporte','root','senai',{
    dialect: 'mysql',
    port: 3306,
    host: 'localhost'
})
sequelize.authenticate()
.then(()=>{
    console.log('Banco de dados conectado')
})
.catch((err)=>{
    console.error('Erro ao conectar com o banco',err)
})
module.exports = sequelize