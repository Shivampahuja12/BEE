const express = require('express')
const app = express();

// middleware
app.use(function(req, res, next){
    console.log("This is our first middleware");
    next();
})

app.get("/", function(req, res){
    res.send("Shivam Pahuja The Software Engineer") 
})

app.get("/about", function(req, res){
    res.send("About page hai ye") 
})

app.get('/profile', function(req, res){
    res.send("Pahuja Family's First Software Engineer");
})


const PORT = 8000;
app.listen(PORT, (err)=>{
    console.log(`Server is Started at PORT ${PORT} and the link to that port is http://localhost:${PORT}`);
    
})