const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.send("hello world!");

})

app.get('/student', (req, res) => {
    res.json(
        {
            name: "Hasnain",
            course: "web development",
            learning: true
        }
    )

})

app.get('/skills', (req, res) => {
    res.json(
        {
            skills: ["HTML", "CSS", "JS"]
        }
    )

})
app.get('/experience',(req,res)=>{
res.json(
    {
        years:0
    }
)

})

app.listen(4000, () => {
    console.log('my first api');

})