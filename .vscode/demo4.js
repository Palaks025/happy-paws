var app=require("express")()
var data = {name:"abc",age:"28"}
app.get("/",(req,res)=>{
    res.set("content-type","application/json")
    res.write(JSON.stringify(data))
    res.send()
})
app.listen(3001)