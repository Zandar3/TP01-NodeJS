const http = require('http');
const students = [
    { id: 1, nom: 'Alami', prenom: 'Sara', filiere: 'DEV' },
    { id: 2, nom: 'Benali', prenom: 'Youssef', filiere: 'DEV' },
    { id: 3, nom: 'Idrissi', prenom: 'Amine', filiere: 'WFS' },
    { id: 4, nom: 'Karimi', prenom: 'Salma', filiere: 'DEV' },
    { id: 5, nom: 'Tazi', prenom: 'Omar', filiere: 'WFS' }
];
const server = http.createServer((req, res) => {
    if (req.method !== 'GET') {
        res.statusCode = 405;
        res.end('Methode non autorisee');
    } else if (req.url === '/') {
        res.end('Bienvenue dans Student API');
    } else if (req.url === '/students') {
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify(students));
    } else if (req.url === '/about') {
        res.end('Student API - Application de gestion des etudiants');
    } else if (req.url === '/health') {
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify({
            status: 'OK',
            service: 'Student API'
        }));
    } else {
        res.statusCode = 404;
        res.end('Page introuvable');
    }
});
const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Student API : ${PORT}`);
});
