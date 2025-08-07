var app = require("express")() //method 2 of creating app()
app.get("/User/:UserId/test/:test",(req,res)=>{
    res.send(req.params)
})
app.listen(3000)