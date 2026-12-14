# Chaninchakuy · «Valórate»

App móvil gamificada para fortalecer la autoestima, para cualquier persona. Disponible en español, inglés y chino. Proyecto de tesis de **Jorge Luis Berrocal Yucra** · Seminario de Tesis I (IS-482).

> Chaninchakuy no diagnostica ni reemplaza la atención psicológica profesional. Si te sientes muy mal: **Línea 113, opción 5** (Perú, gratuita) o la línea de emergencia de tu país.

## Qué hace

| Pantalla | Función |
|---|---|
| Bienvenida y registro | Elección de idioma, perfil local (avatar, nombre, edad, sexo) con consentimiento. Sin cuentas ni internet. |
| Test de autoestima | 10 ítems (escala 1–4, puntaje 10–40). Niveles: baja 10–19 · media 20–29 · alta 30–40. Se repite cada 28 días. |
| Inicio | Avatar, escalón actual (7 escalones, 200 pts c/u), racha, reto de hoy y logros del día. |
| Mi camino | Mapa tipo juego de los 7 escalones: bloqueados, actual y completados. Cada escalón desbloquea una recompensa para el avatar (chullo, lentes, flor de cantuta, fondo dorado, corona de sol, marco Wari) y se celebra al subir. |
| Avatar | Editor con piel, peinado, color de cabello, fondo y accesorios desbloqueables. |
| Diario de logros | 3 logros diarios + estado de ánimo (+10 pts/día). Historial de días anteriores. |
| Retos | 4 retos diarios (uno por pilar: me conozco, me acepto, confío en mí, me respeto), 3 retos semanales y 12 insignias. |
| Yachay | Asistente guiado sin internet: técnica del «buen amigo» para reformular autocríticas y rescatar logros. **Voz**: dictado por micrófono y lectura en voz alta (modo conversación). Detecta frases de riesgo y muestra ayuda. |
| Mi progreso | Gráfico de puntajes del test, racha, logros, retos, pilares y próximo test. |
| Ajustes | Avatar, tema claro/oscuro/automático, idioma (es/en/zh), voz de Yachay, código anónimo, exportación CSV (mediciones y registro de uso) para JASP, borrar datos. |

Todo se guarda **solo en el celular** (almacenamiento local del WebView).

## Obtener el APK

Cada `push` a `main` ejecuta **GitHub Actions** (`.github/workflows/apk.yml`) y:

1. Compila la app web (Vite + React + TypeScript).
2. La empaqueta con **Capacitor 7** en un proyecto Android.
3. Genera `Chaninchakuy-v1.0.N.apk` firmado con la llave de desarrollo del repo.
4. Lo publica en **Releases** (descarga directa desde el celular) y como artefacto del workflow.

También puedes lanzarlo a mano: pestaña **Actions → Construir APK → Run workflow**.

## Desarrollo local

```bash
npm install
npm run dev          # abre la app en el navegador (usa la vista móvil de DevTools)
npm run build        # compila a dist/
npx cap sync android # copia dist/ al proyecto Android
```

Para compilar el APK en tu PC necesitas JDK 21 y Android SDK 35: `cd android && ./gradlew assembleRelease`.

## Estructura

```
src/
  i18n/             # textos en español, inglés y chino (incluye ítems del test y diálogos de Yachay)
  data/escala.ts    # puntuación, ítems inversos y niveles
  data/avatar.ts    # opciones del avatar y escalón de desbloqueo
  data/retos.ts     # retos, escalones y frases
  lib/store.ts      # datos locales, puntos, rachas, insignias
  lib/yachay.ts     # lógica del asistente guiado
  lib/exportar.ts   # CSV anónimos
  lib/voz.ts        # voz (texto a voz y reconocimiento)
  lib/tema.ts       # modo claro/oscuro
  screens/          # pantallas
android/            # proyecto nativo (Capacitor)
```

## Pendientes conocidos

- Reemplazar los ítems del test (`src/i18n/*.ts` → `test.items`, e `INVERSOS` en `src/data/escala.ts`) por los 10 ítems exactos de la **EAR-P** cuando los tengas; hoy usa la versión clásica de Rosenberg con ítems inversos.
- La voz usa el motor del celular: el dictado necesita los servicios de voz de Google y, según el equipo, internet; para chino o inglés puede requerir descargar ese idioma en Ajustes de Android.
- La llave `android/app/chaninchakuy-dev.jks` es solo para pruebas. Para publicar en Play Store, crea una llave privada y guárdala como *secret* del repositorio.
