var expr = require("express")
var app = expr()
app.get("/",(req,res)=>{
    res.set("content-type","text/html")
    res.write("<h1> Welcome to home page Palak !!! </h1>")
    res.send()
})
app.get("/about",(req,res)=>{
    res.set("content-type",'text/html')
    res.send("<h1> Welcome to about page </h1>")
})
app.listen(5000,()=>{
    console.log("Server Started !!")
})