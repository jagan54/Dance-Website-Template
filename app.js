const express = require("express");
const path = require("path");
const app = express();
const port = 8000;

app.use(express.static(path.join(__dirname, "static")));
app.use(express.urlencoded({extended: true}));


app.set('view engine', 'pug')
app.set('views', path.join(__dirname, 'views'))


app.get('/',(req, res)=>{
    const params = {}
    res.status(200).render('index.pug', params);
})


app.listen(port, ()=>{
    console.log(`the appication started successfully on port ${port}`);
});

 