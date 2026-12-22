const express = require('express');
const rand = require('node:crypto');

const app = express()
const port = 8888


const values = require("./students.js");


app.get('/ms-student/api/health', (req, res) => {
  res.json({
    "status": "UP",
    "name":"ms-student",
    "version":"1.5"
  })
})


//1


app.get('/ms-student/api/students', (req, res) => {
  res.json(values);
})

app.listen(port, () => {
  console.log(`Microservice Student  Listening On Port ${port}`)
})