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

app.get("/profile", function( req, res, next){
    return next(new Error("Something went wrong"));
})


app.use(function(err, req, res, next){
    console.error(err.stack)
    res.status(500).send('Something broke!')
})

const PORT = 8000;
app.listen(PORT, ()=>{
    console.log(`Server is Started at PORT ${PORT} and the link to that port is http://localhost:${PORT}`);
})