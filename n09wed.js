const http = require("http");

const server = http.createServer((req, res) => {
    switch (req.url) {
        case "/":
            res.writeHead(200, { "Content-Type": "text/html" });
            res.end(`
                <p style="color: red; font-size: 58px">Hello CS</p>
                <hr>
                <img src="https://picsum.photos/300/200?random=1"><br>
                <a href="/about">go About page</a>
            `);
            break;
        case "/about":
            res.writeHead(200, { "Content-Type": "text/html" });
            res.end(`
                <p>About CSRMU</p><br>
                <p>csrmu@cs.rmu.ac.th</p>
                <a href="/">go Home page</a>
            `);
            break;
        default:
            res.writeHead(404, { "Content-Type": "text/plain" });
            res.end("Not Found");
            break;
    }
});

server.listen(4000, "127.0.0.1", () => {
    console.log("Web Server running on http://127.0.0.1:4000");
});