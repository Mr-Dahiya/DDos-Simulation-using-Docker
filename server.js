const express = require('express');
const app = express();

app.get('/', (req, res) => {
    let count = 0;
    for (let i = 0; i < 1e9; i++) {
        count++;
    }
    res.send('Computation done: ' + count);
});

const PORT = 8080;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
