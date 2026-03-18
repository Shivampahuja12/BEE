const express = require('express')
const app = express();

// middleware
// these two lines are used to parse the json based data to given information form again
app.use(express.json());
app.use(express.urlencoded({extended: true}));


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
    console.log(`The link to that port is http://localhost:${PORT}`);
})