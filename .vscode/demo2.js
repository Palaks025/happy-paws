var app = require("express")() //method 2 of creating app()
app.get("/:id",(req,res)=>{
    res.send(req.params.id)
})
app.listen(3000)