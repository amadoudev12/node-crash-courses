const fs = require('fs')
// reading file
// fs.readFile('./docs/blog1.txt',(err,data)=>{
//     if(err){
//         console.log(err)
//     }
//     console.log(data.toString())
// })
// writing file
// fs.writeFile('./docs/blog1.txt','je deviendrai un grand dev',()=>{
//     console.log('file was written');                         
// })
// directories
if(!fs.existsSync('./assets')){
    fs.mkdir('./assets',(err)=>{
    console.log(err)
    console.log('folder created')
    })
}else{
     fs.rmdir('./assets',(err)=>{
        if(err){
            console.log(err)
        }
        console.log('le dossier assets a été supprimé');
     })
}
// deleting file
if(fs.existsSync('./docs/deleteme.txt')){
    fs.unlink('./docs/deleteme.txt',(err)=>{
        if(err){
            console.log(err)
        }
        console.log('fichier supprimé')
    })
}