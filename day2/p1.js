const server=require("http")

server.createServer((req,res)=>{

    if(req.url==="/"){
        res.write("this is my home page")
    }
    else
        if(req.url==="/about"){
            res.write("this is my about page")
        }
        else{
            res.write("page not found")
        }

    res.end("")
}).listen(5001,()=>{
    console.log("server started")

})