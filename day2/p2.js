const server=require("http")

server.createServer((req,res)=>{
      if(req.url==="/users"){
    res.write(JSON.stringify(users))}
    res.end("")
}).listen(5002,()=>{
    console.log("server started")

})

const users=[
    {"id":1,
    "name":"Alice"},
    {"id":2,
    "name":"bob"},
    {"id":3,
    "name":"charlie"}
]