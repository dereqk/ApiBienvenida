# ApiBienvenida 🎨

Una API de bienvenida para Discord que genera imágenes personalizadas en canvas. Crea tarjetas de bienvenida dinámicas y atractivas para nuevos miembros de tu servidor.

## 📋 Características

- 🎨 **Generación de imágenes en Canvas** - Crea tarjetas de bienvenida personalizadas
- 👤 **Información del usuario** - Incluye datos del usuario como nombre, avatar y más
- 🌈 **Diseños personalizables** - Adapta la apariencia de las tarjetas a tu servidor
- ⚡ **Rendimiento optimizado** - Genera imágenes rápidamente
- 🔌 **Integración con Discord** - Fácil de usar con bots de Discord

## 🚀 Inicio Rápido

### Requisitos Previos

- Node.js v14 o superior
- npm o yarn

### Instalación

```bash
# Clona el repositorio
git clone https://github.com/sxtyxx/ApiBienvenida.git

# Navega al directorio
cd ApiBienvenida

# Instala las dependencias
npm install
```

### Uso Básico

```javascript
// Ejemplo básico de uso de la API
const api = require('./ApiBienvenida');

// Generar una imagen de bienvenida
const welcomeImage = await api.generateWelcome({
  username: 'NombreUsuario',
  avatar: 'urlDelAvatar',
  // más opciones aquí
});
```

## 📚 Documentación

### Endpoints Disponibles

#### Generar Imagen de Bienvenida

```
POST /welcome
```

**Parámetros:**

| Parámetro | Tipo | Descripción |
|-----------|------|-------------|
| `username` | string | Nombre del usuario |
| `avatar` | string | URL del avatar del usuario |
| `background` | string | URL de imagen de fondo (opcional) |
| `text` | string | Texto personalizado (opcional) |
| `color` | string | Color de acentos en hexadecimal (opcional) |

**Respuesta:**

```json
{
  "success": true,
  "image": "data:image/png;base64,...",
  "message": "Imagen generada exitosamente"
}
```

## 🔧 Configuración

Configura tu API en el archivo `.env`:

```env
PORT=3000
NODE_ENV=development
# Añade tus variables de configuración aquí
```

## 📝 Ejemplos de Integración con Discord.js

```javascript
const Discord = require('discord.js');
const client = new Discord.Client();
const axios = require('axios');

client.on('guildMemberAdd', async (member) => {
  try {
    const response = await axios.post('http://localhost:3000/welcome', {
      username: member.user.username,
      avatar: member.user.displayAvatarURL({ format: 'png', size: 1024 })
    });

    const canvas = require('canvas');
    const attachment = new Discord.MessageAttachment(
      Buffer.from(response.data.image.split(',')[1], 'base64'),
      'welcome.png'
    );

    const channel = member.guild.channels.cache.find(ch => ch.name === 'bienvenida');
    if (channel) {
      channel.send(`¡Bienvenido ${member}!`, { files: [attachment] });
    }
  } catch (error) {
    console.error('Error al generar imagen de bienvenida:', error);
  }
});

client.login('TU_TOKEN_DE_BOT');
```

## 🎯 Casos de Uso

- 📌 Tarjetas de bienvenida personalizadas en canales de bienvenida
- 🏆 Imágenes de promoción para nuevos miembros VIP
- 📊 Estadísticas visuales del servidor
- 🎁 Tarjetas de regalo o felicitación personalizadas

## 🛠️ Desarrollo

### Estructura del Proyecto

```
ApiBienvenida/
├── src/
│   ├── index.js
│   ├── routes/
│   ├── utils/
│   └── canvas/
├── .env
├── package.json
└── README.md
```

### Scripts Disponibles

```bash
# Inicia el servidor en modo desarrollo
npm run dev

# Inicia el servidor en producción
npm start

# Ejecuta las pruebas
npm test
```

## 🐛 Solución de Problemas

**Problema:** La imagen no se genera correctamente
- Verifica que las URLs de avatar sean accesibles
- Comprueba que los parámetros sean válidos

**Problema:** Error de conexión con Discord
- Asegúrate de que el token del bot sea válido
- Verifica los permisos del bot en el servidor

## 📦 Dependencias

- `discord.js` - Librería para interactuar con Discord
- `canvas` - Generación de gráficos en Node.js
- `express` - Framework web para Node.js
- `axios` - Cliente HTTP

## 📄 Licencia

Este proyecto está bajo la licencia MIT. Consulta el archivo `LICENSE` para más detalles.

## 👨‍💻 Autor

**sxtyxx** - [GitHub](https://github.com/sxtyxx)

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Para cambios importantes:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 💬 Soporte

Si tienes preguntas o necesitas ayuda, abre un [issue](https://github.com/sxtyxx/ApiBienvenida/issues) en el repositorio.

---

⭐ Si este proyecto te fue útil, ¡no olvides dejar una estrella!
