const express = require('express')
const app = express()
app.get('/',(req,res)=>{
    let date=new Date
    res.send(`${date.getDate()}-${date.getMonth()+1}-${date.getFullYear()}`)
})
module.exports=app