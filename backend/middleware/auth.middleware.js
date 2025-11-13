function authMiddleware(req,res,next){
    const statusLog = req.query.statusLog
    console.log('statusLog =',statusLog)

    if(statusLog !== 'true'){
        return res.status(400).json({message:'Você não tem esse acesso'})
    }
    next()
}
module.exports = authMiddleware