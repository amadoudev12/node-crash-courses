const http = require('http');
const fs = require('fs')
const _ = require('lodash')
// creer un serveur 
const server = http.createServer((req, res)=>{
    // console.log('request made')
    //console.log(req.url, req.method) //obtenir l'url et la method
    //type de entete de la reponse
    // res.setHeader('Content-Type','text/html')
    // res.write('<h2>Hello, Ninjas</h2>')
    // res.write('<p>Hello, Ninjas</p>')
    // res.end()


    // envoyer un nfichier html 
    // res.setHeader('Content-Type','text/html')
    // fs.readFile('./views/index.html',(err,data)=>{
    //     if(err) {
    //         console.log(err)
    //         res.end()
    //     }else{
    //         res.write(data)
    //         res.end()
    //     }
 
    // })

    // lodash 
    const num = _.random(0,20)//donne un nombre aleatoir compris entre 0 et 20 
    console.log(num)
    const greet = _.once(()=>{
        console.log('hello');
    })
    greet()
    greet()
    // routing de base 
    let path = './views'

    switch (req.url) {
        case '/':
            path+= '/index.html';
            res.statusCode = 200
            break;
        case  '/about' : 
            path+='/about.html'
            res.statusCode = 200
            break;
        case  '/about-blogx' : 
            res.statusCode = 301
            res.setHeader('location','/about')
            res.end()
            break;
        default :
            path += '/404.html' 
            res.statusCode = 404
            break;
    }
    fs.readFile(path,(err,data)=>{
            if(err){
                console.log(err);
                
                res.end()
            }else{
                res.end(data)
            }
    })
});

// server.listen(3000,'localhost',()=>{
//     console.log('le serveur lit sur le port 3000 ');
    
// })