const express = require('express');
const app = express();


app.get('/api/profile', (req, res) => {
    res.json({
        "name": "Hasnain",
        "course": "Web Development",
        "learning": true


    })
})

app.get('/api/subjects', (req, res) => {
    res.json({

        "subjects": ["HTML", "CSS", "JavaScript", "Node.js"]


    })
})

app.get('/api/progress', (req, res) => {
    res.json({

        "completedLessons": 3,
        "totalLessons": 10,
        "isComplete": false

    })
})

app.get('/api/project', (req, res) => {
    res.json({
        "name": "Student Portal",
        "technologies": ["HTML", "CSS", "JavaScript"],
        "completed": false

    })
})

app.listen(4000, () => {
    console.log('server running at port 4000');

})