// const express = require('express');
// const app = express(); // Creating an Express application

// // Define a route for GET requests to the root URL
// app.get('/', (req, res) => {
//   res.send("Hello from Express");
// });

// // Start the server on port 3000
// app.listen(3000, () => {
//   console.log("Express server running at http://localhost:3000");
// });


const express = require('express');
const app = express();

app.get('/about', (req,res) => 
{
  res.send("about page of express server");
});

app.listen(3000, ()=>
{
  console.log("express server running on http://localhost:3000");
});