const fs = require('fs')
// cration de flux
const readStreams = fs.createReadStream('./docs/blog3.txt',{encoding:'utf-8'}); //cree le flus de donnnée de lecture
const writeStreams = fs.createWriteStream('./docs/blog4.txt') //cree un flux de donnée d'ecriture
// execute le flux de donnéés 
readStreams.on('data',(chunk)=>{
    console.log('_____ NEW CHUNK ______')
    console.log(chunk)
    writeStreams.write('\nNEW CHUNK\n')
    writeStreams.write(chunk)//ecris chaque chunk  donnée dans blog4.txt
})
// piping //
readStreams.pipe(writeStreams)