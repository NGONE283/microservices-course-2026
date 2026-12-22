const rand = require('node:crypto');

const students = [
  { "id": rand.randomUUID(),  nom: "Diop",   prenom: "Awa",      email: "awa.diop@example.com",         telephone: "+221 77 100 00 01", langages: ["Java", "Python"],       tools: ["Docker", "Git"] },
  { "id": rand.randomUUID(),  nom: "Thiam",  prenom: "Mariama",  email: "mariama.thiam@example.com",    telephone: "+221 77 100 00 09", langages: ["Java", "SQL"],          tools: ["Eclipse", "DBeaver"] },
  { "id": rand.randomUUID(),  nom: "Cissé",  prenom: "Abdoulaye",email: "abdoulaye.cisse@example.com",  telephone: "+221 77 100 00 10", langages: ["TypeScript", "Python"], tools: ["VS Code", "GitHub Actions"] },
];

module.exports = students;