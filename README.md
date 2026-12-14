# Chaninchakuy · «Valórate»

App móvil gamificada para fortalecer la autoestima de estudiantes de Ingeniería de Sistemas de la UNSCH (Ayacucho). Proyecto de tesis de **Jorge Luis Berrocal Yucra** · Seminario de Tesis I (IS-482).

> Chaninchakuy no diagnostica ni reemplaza la atención psicológica profesional. Si te sientes muy mal: **Línea 113, opción 5** (gratuita) o Bienestar Universitario de la UNSCH.

## Qué hace (v1)

| Pantalla | Función |
|---|---|
| Bienvenida y registro | Perfil local (nombre, edad, sexo, ciclo) con consentimiento. Sin cuentas ni internet. |
| Test de autoestima | 10 ítems (escala 1–4, puntaje 10–40). Niveles: baja 10–19 · media 20–29 · alta 30–40. Se repite cada 28 días. |
| Inicio | Escalón actual (7 escalones, 200 pts c/u), racha, reto de hoy y logros del día. |
| Diario de logros | 3 logros diarios + estado de ánimo (+10 pts/día). Historial de días anteriores. |
| Retos | 4 retos diarios (uno por pilar: me conozco, me acepto, confío en mí, me respeto), 3 retos semanales y 12 insignias. |
| Yachay | Asistente guiado sin internet: técnica del «buen amigo» para reformular autocríticas y rescatar logros. Detecta frases de riesgo y muestra ayuda. |
| Mi progreso | Gráfico de puntajes del test, racha, logros, retos, pilares y próximo test. |
| Mis datos | Código anónimo, exportación CSV (mediciones y registro de uso) para el análisis en JASP, borrar datos. |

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
  data/escala.ts    # ítems del test, puntuación y niveles  ← aquí se cambian los ítems por los de la EAR-P
  data/retos.ts     # retos, escalones y frases
  lib/store.ts      # datos locales, puntos, rachas, insignias
  lib/yachay.ts     # lógica del asistente guiado
  lib/exportar.ts   # CSV anónimos
  screens/          # pantallas
android/            # proyecto nativo (Capacitor)
```

## Pendientes conocidos

- Reemplazar los ítems de `src/data/escala.ts` por los 10 ítems exactos de la **EAR-P** (Vilca et al., 2022) cuando los tengas; hoy usa la versión clásica de Rosenberg con ítems inversos.
- La llave `android/app/chaninchakuy-dev.jks` es solo para pruebas. Para publicar en Play Store, crea una llave privada y guárdala como *secret* del repositorio.
