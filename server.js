const express = require('express');
const fs = require('fs');
const app = express();
const PORT = 3000;


app.get('/isciler', (req, res) => {
    fs.readFile('isciler.json', 'utf8', (err, data) => {
        if (err) {
            res.status(500).json({ message: "Fayl oxunarkən xəta baş verdi" });
            return;
        }
        res.json(JSON.parse(data));
    });
});

app.listen(PORT, () => {
    console.log(`Server uğurla işə düşdü: http://localhost:${PORT}/isciler`);
});