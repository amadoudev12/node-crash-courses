const express = require('express')
const user = require('./user')
//creation d'une application express
const app = express()
app.set('view engine', 

)

const myMiddleware = (req, res, next) => {
    console.log(Date.now())
    next()
    
}

app.use(user)

// app.listen(3000,()=>{console.log('server start');
// })
app.use(express.json())//permet de recevoir des requete au format json

app.get('/',myMiddleware,(req,res)=>{
    res.send('hello world')
}) 

