// const http = require('http')

// const server = http.createServer((req,res) =>
// {
// if(req.url == '/')
// {
// res.writeHead(200, {'Content-Type' : 'text/plain'});
// res.end("welcome to node js sever");
// }
// else if(req.url == '/about')
// {
// res.writeHead(200, {'Content-Type' : 'text/plain'});
// res.end('this is about page');
// }
// else
// {
// res.writeHead(404, {'Content-Type' : 'text/plain'});
// res.end("page not found");
// }
// });

// server.listen(3000, ()=> {
// console.log("node js server listening to http://localhost:3000");
// });



//alternative 
const http = require('http');
const server = http.createServer((req,res) =>
{
if(req.url == '/' && req.method == 'GET')
{
res.writeHead(200, {'Content-Type' : 'text/plain'});
res.end("welcome to node js server")
}
else if(req.url == '/about')
{
res.writeHead(200, {'Content-Type' : 'text/plain'});
res.end("about page");
}
else
{
res.writeHead(404, {'Content-Type' : 'text/plain'});
res.end("page not found");
}
});

server.listen(3000, ()=>{ 
console.log("node js server is runningo on http://localhost:3000");
});
