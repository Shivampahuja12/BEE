const express = require('express')

const app = express();

app.get("/", function(req, res){
    res.send("Shivam Pahuja The Software Engineer")
})

app.get('/profile', function(req, res){
    res.send("Pahuja Family's First Software Engineer");
})


const PORT = 8000;
app.listen(PORT, (err)=>{
    console.log(`Server is Started at PORT ${PORT} and the link to that port is http://localhost:${PORT}`);
    
})