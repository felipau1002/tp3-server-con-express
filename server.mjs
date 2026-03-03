import express from "express"


const app = express();

const PORT = 3000;



app.get('/', (req,res) => {
    res.send('Página de inicio');
});

app.get('/user/:id', (req,res) => {
    const userID = req.params.id;
    res.send(`El ID del usuario es: ${userID}`);
    console.log(`El ID del usario es: ${userID}`);
});


app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});