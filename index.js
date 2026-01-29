const express = require('express');
const Canvas = require('canvas');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Configuración de rutas de recursos
const fontPath = path.join(__dirname, 'utils/LuckiestGuy.ttf');
const backgroundPath = path.join(__dirname, 'utils/fondo.png');

// Registrar fuente
try {
    Canvas.registerFont(fontPath, { family: 'LuckiestGuy' });
} catch (e) {
    console.error("Error cargando fuente:", e);
}

// Función de ajuste de texto
const applyText = (canvas, text, defaultFontSize) => {
    const ctx = canvas.getContext('2d');
    let fontSize = defaultFontSize;
    do {
        ctx.font = `${fontSize}px "LuckiestGuy"`;
        fontSize -= 5;
    } while (ctx.measureText(text).width > canvas.width - 60 && fontSize > 10);
    return ctx.font;
};

app.get('/welcome', async (req, res) => {
    const { username, avatar } = req.query;

    if (!username || !avatar) {
        return res.status(400).send('Faltan parámetros: username y avatar son requeridos.');
    }

    try {
        const canvas = Canvas.createCanvas(700, 350);
        const ctx = canvas.getContext('2d');

        // 1. Fondo
        try {
            const background = await Canvas.loadImage(backgroundPath);
            ctx.drawImage(background, 0, 0, canvas.width, canvas.height);
        } catch (e) {
            ctx.fillStyle = '#23272A';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
        }

        // 2. Avatar
        const avatarRadius = 75;
        const avatarX = canvas.width / 2;
        const avatarY = 90;

        ctx.save();
        ctx.beginPath();
        ctx.arc(avatarX, avatarY, avatarRadius, 0, Math.PI * 2, true);
        ctx.closePath();
        ctx.clip();

        const userAvatar = await Canvas.loadImage(avatar);
        ctx.drawImage(userAvatar, avatarX - avatarRadius, avatarY - avatarRadius, avatarRadius * 2, avatarRadius * 2);
        ctx.restore();

        // Borde Cyan
        ctx.beginPath();
        ctx.arc(avatarX, avatarY, avatarRadius, 0, Math.PI * 2, true);
        ctx.lineWidth = 8;
        ctx.strokeStyle = '#33ccff';
        ctx.stroke();

        // 3. Textos
        ctx.textAlign = 'center';
        ctx.fillStyle = '#ffffff';
        ctx.font = '90px "LuckiestGuy"';
        ctx.fillText('WELCOME', canvas.width / 2, 245);

        ctx.fillStyle = '#33ccff';
        ctx.font = applyText(canvas, username.toUpperCase(), 65);
        ctx.fillText(username.toUpperCase(), canvas.width / 2, 305);

        ctx.fillStyle = '#ffffff';
        ctx.font = '24px "LuckiestGuy"';
        ctx.fillText('PASATE POR LAS REGLAS DEL DISCORD', canvas.width / 2, 340);

        // Enviar imagen
        res.set('Content-Type', 'image/png');
        res.send(canvas.toBuffer());

    } catch (error) {
        console.error(error);
        res.status(500).send('Error generando la imagen');
    }
});

app.listen(PORT, () => console.log(`API corriendo en puerto ${PORT}`));