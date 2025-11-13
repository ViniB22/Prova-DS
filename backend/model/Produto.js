const {DataTypes} = require('sequelize')
const db = require('../db/conn')

const Produto = db.define('produto',{
    codProduto:{
        type:DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    nome:{
        type:DataTypes.STRING(40),
        allowNull:false
    },
    marca:{
        type:DataTypes.STRING(40),
        allowNull:false
    },
    quantidade:{
        type:DataTypes.INTEGER,
        allowNull:false,
        defaultValue: 0
    },
    preco:{
        type:DataTypes.DECIMAL(10,2),
        allowNull:false
    }
},{
    tableName: 'produtos',
    timestamps: false
})

module.exports = Produto