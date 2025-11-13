const {Usuario,Produto,Estoque} = require('./model/rel')
const conn = require('./db/conn')

async function syncDataBase() {
    try {
        await conn.sync({force:true})
        console.log('tabelas conectadas com sucesso!')
    } catch (err) {
        console.error('Erro na conexão das tabelas',err)
    } finally {
        await conn.close()
    }
}
syncDataBase()