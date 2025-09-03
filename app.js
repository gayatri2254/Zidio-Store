const express=require('express')
const mongoose=require('mongoose')
const bodyParser=require('body-parser')
const app=express()
const port=4567

app.use(express.static('public'))

app.use('./css',express.static(__dirname, + 'public/css'))
app.use('./img',express.static(__dirname, + 'public/img'))
app.use('./js',express.static(__dirname, + 'public/js'))
app.use('./lib',express.static(__dirname, + 'public/lib'))
app.use('./scss',express.static(__dirname, + 'public/scss'))


app.use(bodyParser.json())
app.use(bodyParser.urlencoded({
    extended:true
}))

const contact=require('./contactdb.js')



mongoose.connect("mongodb://127.0.0.1:/zidio").then(()=>{
    console.log("database connected")
})



app.set('view engine','ejs')

app.get('/',(req,res)=>{
    res.render('index')
})

app.get('/cart',(req,res)=>{
    res.render('cart')
})
app.get('/contact',(req,res)=>{
    res.render('contact')
})
app.get('/checkout',(req,res)=>{
    res.render('checkout')
})


app.get('/detail',(req,res)=>{
    res.render('detail')
})
app.get('/shop',(req,res)=>{
    res.render('shop')
})

app.post('contactdata', async(req,res)=>{
    const con=new contact(req.body)
    await con.save()
    res.redirect('/')
})

app.listen(port)
console.log("project running on port "+port)