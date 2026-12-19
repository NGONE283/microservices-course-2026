
const express = require('express');
const app = express();
const port = 8888;

app.get('/ms-student/api/health', (req, res) => {
    res.json({
        status: "UP",
       "name": "ms-student",
        version: 1.5
    });
});

app.listen(port, () => {
    console.log(`Microservice étudiant démarré sur le port ${port}`);
});
