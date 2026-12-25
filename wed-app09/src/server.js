import { count } from "console"
import http from "http"
import { config } from "process"

const server = http.createServer((req,res)=>{
    switch (req.url) {
        case "/":
            res.writeHead(200, {"content-type": "text/html"})
            res.end(`<p>Hello CSRMU</p>`)
            break;
    
        default:
            res.writeHead(404, {"content-type": "text/html"})
            res.end(`<p>Not Found</p>`)
            break;
    }
})

const host = "127.0.0.1"
const port = 4000
server.listen(port, host, ()=>{
    console.log(`Wed Server running on http://${host}:${port}`)
})