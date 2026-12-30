import express, { Request, Response } from 'express';
import { createCanvas, loadImage, registerFont, Canvas } from 'canvas';
import path from 'path';

const app = express();
const PORT = Number(process.env.PORT) || 3000;

// Paths are relative to the project root, not src/dist
const fontPath = path.join(__dirname, '../utils/LuckiestGuy.ttf');
const backgroundPath = path.join(__dirname, '../utils/fondo.png');

try {
  registerFont(fontPath, { family: 'LuckiestGuy' });
} catch (e) {
  console.error('Error loading font:', e);
}

const applyText = (canvas: Canvas, text: string, defaultFontSize: number): string => {
  const ctx = canvas.getContext('2d');
  let fontSize = defaultFontSize;
  do {
    ctx.font = `${fontSize}px "LuckiestGuy"`;
    fontSize -= 5;
  } while (ctx.measureText(text).width > canvas.width - 60 && fontSize > 10);
  return ctx.font;
};

interface WelcomeQuery {
  username?: string;
  avatar?: string;
}

app.get('/welcome', async (req: Request<{}, any, any, WelcomeQuery>, res: Response) => {
  const { username, avatar } = req.query;

  if (typeof username !== 'string' || typeof avatar !== 'string' || !username || !avatar) {
    res.status(400).send('Missing parameters: username and avatar are required.');
    return;
  }

  try {
    const canvas = createCanvas(700, 350);
    const ctx = canvas.getContext('2d');

    try {
      const background = await loadImage(backgroundPath);
      ctx.drawImage(background, 0, 0, canvas.width, canvas.height);
    } catch {
      ctx.fillStyle = '#23272A';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }

    const avatarRadius = 75;
    const avatarX = canvas.width / 2;
    const avatarY = 90;

    ctx.save();
    ctx.beginPath();
    ctx.arc(avatarX, avatarY, avatarRadius, 0, Math.PI * 2, true);
    ctx.closePath();
    ctx.clip();

    const userAvatar = await loadImage(avatar);
    ctx.drawImage(
      userAvatar,
      avatarX - avatarRadius,
      avatarY - avatarRadius,
      avatarRadius * 2,
      avatarRadius * 2
    );
    ctx.restore();

    ctx.beginPath();
    ctx.arc(avatarX, avatarY, avatarRadius, 0, Math.PI * 2, true);
    ctx.lineWidth = 8;
    ctx.strokeStyle = '#33ccff';
    ctx.stroke();

    const name = username.toUpperCase();
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffffff';
    ctx.font = '90px "LuckiestGuy"';
    ctx.fillText('WELCOME', canvas.width / 2, 245);

    ctx.fillStyle = '#33ccff';
    ctx.font = applyText(canvas, name, 65);
    ctx.fillText(name, canvas.width / 2, 305);

    ctx.fillStyle = '#ffffff';
    ctx.font = '24px "LuckiestGuy"';
    ctx.fillText('YOU PASSED THE DISCORD RULES', canvas.width / 2, 340);

    res.set('Content-Type', 'image/png');
    res.send(canvas.toBuffer('image/png'));
  } catch (error) {
    console.error(error);
    res.status(500).send('Error generating image');
  }
});

app.listen(PORT, () => console.log(`API running on port ${PORT}`));
