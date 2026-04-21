import express from 'express'
import cookieParser  from 'cookie-parser';

const app = express();

app.use(cookieParser());

app.get('/',(req,res) => {
    res.send("Hola mundo");
});

//Agregamos una cookie
app.get('/setcookie', (req, res) => {
    // El objeto de configuración va ADENTRO del paréntesis
    res.cookie('my_cookie_name', 'my_cookie_value', {
        maxAge: 7000,   // 7 segundos
        httpOnly: true, // Esto hará que aparezca la palomita
        secure: false   // Ponlo en true solo si usas HTTPS
    });
    
    res.send("Cookie con httpOnly enviada");
});

//Leer cookies
app.get('/getcookie', (req, res) => { 
    res.send(req.cookies);
});

app.listen(3000);
console.log('Servidor escuchando desde el puerto 3000');