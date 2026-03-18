const path = require('path')
console.log(__dirname +"/public");
console.log(path.join(__dirname, 'public'));




const express = require('express');

const app = express();

app.use(express.json()); 
app.use(express.urlencoded({extended: true}));
app.set('view engine', 'ejs');
app.use(express.static(path.join(__dirname, 'public')));
app.get("/", (req, res) => {
    res.render("index");
});

app.get('/profile/:username', (req, res) => {
    res.send (`Welcome, ${req.params.username}`) 
    // res.send('chal rha hai')
})

app.get('/profile/:username/:age', (req, res) => {
    // res.send (`Username is ${req.params.username} and his/her age is ${req.params.age}`) 
    res.send(req.params)
    // res.send('chal rha hai')
})


app.listen(3000, () => {
    console.log("Its running at http://localhost:3000");
    
}); 