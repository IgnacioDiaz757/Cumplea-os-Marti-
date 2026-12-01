# Un pedacito de nosotros ❤️

Una plataforma web privada, interactiva y romántica. HTML5 + CSS3 + JavaScript vanilla, sin frameworks, sin backend, sin APIs pagas. Todo se guarda en el `localStorage` del navegador de ella: no se envía nada a ningún servidor.

## Cómo verla

- **Rápido:** abrí `index.html` con doble clic (funciona porque usa scripts clásicos, no módulos).
- **Mejor:** servila localmente, por ejemplo `npx serve .` o `python -m http.server`.
- **Publicarla:** subí la carpeta tal cual a **Vercel** o **GitHub Pages**. No hay build.

## Versión compacta de cumpleaños

Por defecto solo están activas: Inicio, Nuestra historia, Cartas, Cajita de sorpresas, Álbum y Final. Para activar más (quiz, día difícil, sueños, playlist, corazón, futuro, progreso) agregá su id a `enabledSections` en `js/config.js`. Poné la fecha real en `birthday.date` (formato `MM-DD`): el inicio muestra la cuenta regresiva y el saludo el día del cumpleaños. El final se desbloquea visitando 3 secciones (`finale.requiredVisits`).

## Personalizar (todo en `js/config.js`)

Es el único archivo que necesitás tocar. Todo lo marcado con `★ EDITÁ` es un placeholder de ejemplo.

| Qué | Dónde en `config.js` |
|---|---|
| Nombres y fechas | `herName`, `myName`, `startDate`, `importantDate`, `futureGiftDate` |
| Contraseña de entrada | `access` (`enabled: true` para activarla) |
| Bienvenida y mensajes del inicio | `welcome`, `dashboardMessages` |
| Recuerdos de la línea de tiempo | `memories` (varias fotos por recuerdo en `photos`) |
| Cartas | `letters` |
| Preguntas del juego (15) | `quiz.questions` (`answer` = posición correcta, empieza en 0) |
| Cajas de regalo y vales | `gifts` (con `unlock` para bloquearlas) |
| Botones de "día difícil" | `badDay` (con `audio` y `photo` opcionales) |
| Sueños | `dreams.categories` |
| Canciones | `songs` |
| Corazón: mensajes y recompensas | `heart` |
| Álbum | `album` |
| Secretos | `secrets` |
| Futuro y final | `future`, `finale` |

Los textos aceptan `{{name}}` y `{{me}}` para el nombre de ella y el tuyo.

## Fotos, música y audios

- **Fotos:** copialas a `assets/memories/` y poné su ruta en `config.js`. Si una foto no existe, se muestra un marco de ejemplo (nunca se rompe nada).
- **Canciones:** MP3 propios en `assets/music/` y listados en `songs`. Nada suena solo: siempre requiere que ella toque play.
- **Mensajes de voz:** grabá un audio, ponelo en `assets/audio/` y referencialo en el botón "Necesito escuchar tu voz" (`badDay`).
- **Videos:** en `album.items` usá `type: "video"`.

Consejo: achicá las fotos antes de subirlas (1200 px de lado largo alcanza) para que cargue rápido en el celular.

## Secretos (no revelar)

Hay 6, programados en `js/easter-eggs.js` y editables en `config.js`:

1. Un corazón casi invisible en el pie de la sección **Cartas**.
2. Tocar **7 veces** el nombre arriba (la marca).
3. **Mantener apretado** el corazón grande 2,5 segundos.
4. Escribir **"te amo"** con el teclado (escritorio).
5. Tocar **5 veces** el número de días juntos en el inicio.
6. Entrar **de madrugada** (00:00–05:00).

## Progreso y desbloqueos

- Cartas, recuerdos, cajas, sueños, secretos, corazones y juego se guardan solos.
- Las cajitas pueden bloquearse con `unlock` (`letters`, `memories`, `quiz`, `dreams`, `hearts`, `secrets`, `gifts`, `sections`, `date`).
- **"Siempre te elegiría"** se desbloquea al visitar `finale.requiredVisits` secciones principales (por defecto 7 de 10).
- Desde ⚙ Ajustes se puede volver a ver la bienvenida o reiniciar el recorrido.

## Privacidad y seguridad

⚠️ La contraseña de acceso es solo un detalle romántico: está en el código y cualquiera que inspeccione la página puede leerla. Si necesitás privacidad real, no publiques el enlace públicamente (o usá protección de acceso de tu hosting). `index.html` incluye `noindex` para que los buscadores no la listen.

## Estructura

```
├── index.html
├── css/        style.css · components.css · animations.css · responsive.css
├── js/         config · storage · ui · effects · navigation · progress · welcome
│               dashboard · memories · letters · quiz · gifts · bad-days · dreams
│               music · heart · album · future · finale · easter-eggs · settings · app
└── assets/     images · memories · music · audio · icons
```

Arquitectura: un único namespace global `NOS`. Cada sección se registra con `NOS.register(id, { mount, enter, leave, refresh })`; la navegación (`navigation.js`) la monta la primera vez y la refresca cuando cambia el estado (`storage.js`). Para agregar una sección nueva: crear su módulo, sumarla a `sections` en `navigation.js` y al `<script>` de `index.html`.

## Accesibilidad y rendimiento

- Modo de animaciones reducido (automático con `prefers-reduced-motion` o manual en Ajustes).
- Navegación por teclado, foco visible, modales con foco atrapado, `aria-live` en avisos.
- Partículas adaptativas: menos en dispositivos de poca potencia y se pausan con la pestaña oculta.
- Iconos SVG embebidos y sonidos sintetizados: sin archivos extra. Solo las tipografías vienen de Google Fonts (si no cargan, se usan tipografías del sistema).
