var app=require("express")()
app.get("/",(req,res)=>{
    res.send("Welcome to home page")
})
app.use((req,res)=>{
    res.send("Page not found")
})
app.listen(3000)