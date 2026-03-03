import express from "express"


const app = express();

const PORT = 3000;



app.get('/', (req,res) => {
    res.send('Página de inicio');
});

app.get('/perfil', (req,res) => {
    const userEdad = req.query.edad;
    res.send(`La edad del ususario es: ${userEdad}`);
    console.log(`La edad del usuario es: ${userEdad}`);
});



app.listen(PORT, () => {
    console.log(`Server corriendo en http://localhost:${PORT}`);
});