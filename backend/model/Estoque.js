const {DataTypes} = require('sequelize')
const db = require('../db/conn')

const Estoque = db.define('estoque',{
    codEstoque:{
        type:DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    data:{
        type:DataTypes.DATEONLY,
        allowNull:false
    },
    qtdeMov:{
        type:DataTypes.INTEGER,
        allowNull:false
    },
    tipo:{
        type:DataTypes.ENUM('ENTRADA','SAIDA'),
        allowNull:false
    },
    idUsuario:{
        type: DataTypes.INTEGER,
        allowNull:false,
        references:{
            key: 'codUsuario',
            model: 'usuarios'
        }
    },
    idProduto:{
        type: DataTypes.INTEGER,
        allowNull:false,
        references:{
            key: 'codProduto',
            model: 'produtos'
        }
    }
},{
    tableName: 'estoques',
    timestamps: false
})

module.exports = Estoque