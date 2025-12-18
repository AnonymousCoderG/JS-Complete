//example for node js's built in http moduke
const http = require('http')
const server = http.createServer((req,res) => {
res.writeHead(200, {'content-Type' : 'text/plain'});
res.end('welcome to node js server');
});

server.listen(3000,()=> {
console.log("running node js server at 3000port http://localhost:3000/");
});

//the above code has annonymous arrow function 
// what is an arrow function ->
/*
its an es6 syntax for writing functions in shorter form than traditional functions 
/* we can write anonymous functions which does not have any names in the arrow function 
now in above example we are using an arrow function as an callback function
now callback function is the one which passed as an argument to some other function and whenever the event happens this function runs
(req.res) => { function  body}
now in above example this anonymous arrow function is passed to the http.createServer()
 whenever http request is received it will get back to this function */
 