const expres = require('express')
const morgan = require('morgan')
const app = expres()

app.set('view engine','ejs')
app.listen(3000,()=>{console.log('server start');
})


// middleware 
// middleware fichier static
app.use(expres.static('public'))
// middleware morgan 
app.use(morgan('dev'))


// app.use((req,res,next)=>{
//   console.log('rew request')
//   console.log('host',req.hostname)
//   console.log('path',req.path)
//   console.log('method',req.method)
//   next()
// })
app.use((req,res,next)=>{
  console.log('dans le middleware suivant')
  next()
})
// rendre une vue 
app.get('/',(req,res)=>{
const blogs = [
  {
    title: "Démarrer avec Express en 10 minutes",
    snippet: "Un guide rapide pour créer un serveur Node.js avec Express, routes de base et bonnes pratiques pour débutants."
  },
  {
    title: "Les bases des Promises en JavaScript",
    snippet: "Comprendre pourquoi les Promises existent, comment les chaîner et éviter les callback hell."
  },
  {
    title: "Optimiser les performances front-end",
    snippet: "Techniques simples pour accélérer ton site : lazy-loading, minification, cache, et optimisation des images."
  }
]
    res.render('index',{title:'home',blogs})                                            
})
app.get('/about',(req,res)=>{
    res.render('about',{title:"about"})
})
app.get('/blogs/create',(req,res)=>{
    res.render('create',{title:"create new blog"})
})
//404
app.use((req,res)=>{
    res.status(404).render('404',{title:"404"})
})