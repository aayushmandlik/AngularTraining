const myhttp = require('http');
const myserver = myhttp.createServer((req,res)=>{
    res.end("Hello from Server is Running");
})
myserver.listen(8080,()=>{
    console.log("Hello from server is running on port 8080")
})