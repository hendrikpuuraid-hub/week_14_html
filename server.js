const express = require('express');
const path = equire('path');

const app = express();
const PORT = 3000;

app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (request, response) => {

response.senfFile(path.join(__dirname, 'index.html'));

});

app.listen(PORT, () => {
    console.log('server is running on port: ' + PORT);
});