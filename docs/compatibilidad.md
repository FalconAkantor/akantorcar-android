# Compatibilidad

[← Volver al README](../README.md)

Consultado el 14 de diciembre de 2026. Las condiciones de Google cambian a menudo: lo que pone aquí **no es un requisito oficial** salvo donde se enlaza la fuente oficial.

## Dos cosas distintas

1. **Lo que pide la app**, que lo decido yo al programarla.
2. **Lo que pide Android Auto**, que lo decide Google y puede cambiar sin que la app cambie.

| | Valor | Origen |
|---|---|---|
| Versión mínima de Android para la app | **Android 9** (API 28) | Configuración de la app |
| Versión de Android para la que está hecha | Android 17 (API 37) | Configuración de la app |
| Nivel mínimo de Android Auto en el coche | Nivel 1, el más bajo | Configuración de la app ([qué son los niveles](https://developer.android.com/reference/androidx/car/app/versioning/CarAppApiLevels)) |
| Versión mínima de Android para usar **Android Auto** | Según la prensa, **Android 11** desde finales de 2026 | [9to5Google, 9-11-2026](https://9to5google.com/2026/11/09/android-auto-minimum-requirements-android-11/). [POR CONFIRMAR en la [página de ayuda de Google](https://support.google.com/androidauto/)] |

Esto quiere decir que **la app funciona en el móvil desde Android 9**, pero **para usarla en el coche** hace falta la versión de Android que exija Android Auto en ese momento.

## Tabla de compatibilidad

**Leyenda:**
- ✅ **confirmado** = probado de verdad;
- ⏳ **pendiente** = debería funcionar, pero no se ha probado;
- ❌ **no compatible**.

| Situación | Móvil | Android Auto | Notas |
|---|:-:|:-:|---|
| Android 12, instalada desde el ordenador (Android Auto en el simulador) | ✅ | ✅ | Móvil de pruebas iBRIT A25 |
| Android 17, instalada como APK | ✅ | ❌ | Android Auto la esconde en el coche (ver [android-auto.md](android-auto.md#instalación-y-por-qué-importa-google-play)) |
| Android 17, instalada desde Google Play (prueba interna) | ⏳ | ⏳ | Es la vía prevista |
| Android 9 y 10 | ⏳ | ❌ | La app debería abrir, pero Android Auto ya no las admite (según la prensa) |
| Android 11 | ⏳ | ⏳ | |
| Coche real, Android Auto con cable | — | ⏳ | |
| Coche real, Android Auto inalámbrico | — | ⏳ | |
| Pantalla de coche ancha (1920×720) | — | ⏳ | El panel se adapta al tamaño, pero no se ha visto |
| Fuera de España | ⚠️ | ⚠️ | Mapa y ruta sí; casi todo lo demás no |

## Qué puede cambiar según el móvil o el coche

| Función | Depende de | Qué pasa si no está |
|---|---|---|
| Avisos emergentes en el coche (gasolina barata) | Nivel 5 o superior de Android Auto en el coche | No sale el aviso; la gasolinera sigue saliendo como pin en el mapa |
| Botón rojo de parar del panel | Que el coche pase los toques en el mapa a la app | Queda el botón «Terminar» de Android Auto |
| Próxima maniobra en el cuadro de instrumentos | Que el coche lo admita | Solo se ve en la pantalla central |
| Fotos en marcha | Lo que permita cada coche | Puede que solo se vean parado [POR CONFIRMAR] |
| Detectores con cámara y micrófono | La potencia del móvil y sus cámaras | Pueden ir lentos o no estar disponibles |
| Mapa con edificios en 3D | Que la tarjeta gráfica del móvil admita OpenGL ES 3 | [POR CONFIRMAR en móviles antiguos] |

## En móviles antiguos

Lo que está previsto, o ya pasa, en móviles más viejos:

- **Sin Android Auto,** pero con la app completa en el móvil, desde Android 9.
- **Detectores experimentales desactivados por defecto:** quien quiera los enciende a mano.
- **Mensajes claros cuando algo no está:**
  - «Sin señal GPS todavía»;
  - «Sin imagen»;
  - «Cargando imagen…».
- **Si el coche no tiene el nivel necesario,** la app no falla: simplemente no muestra esa función.
- [POR CONFIRMAR] Avisar en la propia app si el móvil no cumple los requisitos de Android Auto.

## Fuentes

- [CarAppApiLevels — developer.android.com](https://developer.android.com/reference/androidx/car/app/versioning/CarAppApiLevels)
- [Use the Android for Cars App Library — developer.android.com](https://developer.android.com/training/cars/apps)
- [Build a navigation app — developer.android.com](https://developer.android.com/training/cars/apps/navigation)
- [Android Auto minimum requirements: Android 11 — 9to5Google](https://9to5google.com/2026/11/09/android-auto-minimum-requirements-android-11/) (prensa, no oficial)
- [Ayuda de Android Auto — support.google.com](https://support.google.com/androidauto/)
