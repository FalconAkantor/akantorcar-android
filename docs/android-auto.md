# AkantorCar en Android Auto

[← Volver al README](../README.md)

## Qué es Android Auto, en dos líneas

Android Auto proyecta apps del móvil en la pantalla del coche. Las apps no dibujan lo que quieren: Google da unas **plantillas** fijas (listas, tarjetas de giro, botones) para que todas sean seguras de usar conduciendo. Las **apps de navegación** son las únicas que, además, pueden dibujar su propio mapa en la pantalla.

## Cómo está hecha AkantorCar en el coche

- **Categoría:** app de **navegación**, y también de **puntos de interés**, que es la categoría de las gasolineras.
- **Librería:** *Android for Cars App Library* (Car App Library), versión 1.7.0.
- **El mapa:** la app dibuja su propio mapa (MapLibre) en la superficie que le da el coche. Encima pinta los avisos, la velocidad y el panel con la foto de la cámara.
- **Las pantallas** usan plantillas de Google:

| Plantilla | Para qué |
|---|---|
| De navegación | Navegar |
| De vista previa de ruta | Elegir entre rutas alternativas |
| De búsqueda | Buscar destino |
| De lista | Gasolineras, cámaras, ajustes y «Cerca de ti» |

- **El móvil y el coche comparten el viaje:**
  - si empiezas a navegar en el móvil, se ve en el coche;
  - si se desconecta el coche, el viaje sigue en el móvil.
- **Cuadro de instrumentos:** la app manda la próxima maniobra y la hora de llegada al coche, para los que lo muestran en el cuadro o en el HUD.

## Los dos diseños al navegar

| | «Cámaras DGT» (por defecto) | Clásico |
|---|---|---|
| Giro y llegada | Los dibuja la app en el panel de la derecha | Tarjetas de Android Auto |
| Foto de la cámara DGT | Sí, en el panel | No |
| Mapa | En la parte izquierda | En toda la pantalla libre |
| Dónde se cambia | Móvil: Ajustes → «Cámaras DGT en Android Auto». Coche: ⋯ → Ajustes → «Cámaras DGT al navegar» | Lo mismo |

## Cómo se ha probado

- **Simulador oficial de Google**, el *Desktop Head Unit* (DHU), a 1280×720. El móvil de pruebas es un Android 12.
- **Rutas simuladas:** la ubicación del GPS se simula para recorrer rutas reales; las capturas son de Madrid.

**Comprobado en el simulador:**
- el mapa;
- la búsqueda;
- elegir ruta y navegar;
- los avisos;
- el panel con la foto;
- el botón de parar;
- «Cerca de ti»;
- las cámaras;
- que el viaje sigue en el móvil al desconectar.

**No comprobado todavía:**
- **ningún coche real**;
- pantallas grandes o con otras proporciones;
- Android Auto inalámbrico;
- el aviso de «gasolina barata con poco depósito», que no se ha forzado;
- los helicópteros en el mapa del coche, porque no había ninguno cerca.

> [!WARNING]
> El simulador se congela a ratos mientras se navega, y el móvil sigue funcionando bien mientras tanto. Parece un fallo del simulador, pero **no se sabrá con seguridad hasta probarlo en un coche**.

## Lo que Android Auto no deja hacer

| Límite | Qué supone para la app |
|---|---|
| Las listas tienen un máximo de filas que decide el coche | «Cerca de ti» y las cámaras enseñan solo las primeras |
| Las listas solo admiten miniaturas pequeñas | Por eso la foto grande se dibuja sobre el mapa, en vez de en una lista |
| Algunos coches bloquean contenido mientras el coche se mueve | Puede que la foto o las listas no se vean en marcha en algunos coches [POR CONFIRMAR] |
| Ciertas funciones dependen del «nivel de API» del coche | Por ejemplo, los avisos emergentes (como la gasolinera barata) necesitan el nivel 5 o superior; en coches más antiguos no salen |
| Las apps de coche publicadas pasan una revisión de calidad de Google | Habrá que cumplir sus normas al publicar ([guía oficial](https://developer.android.com/docs/quality-guidelines/car-app-quality)) |

## Qué hace falta para que salga en el coche

Este es el mayor obstáculo del proyecto, y no es de la app: es cómo Android Auto decide qué apps enseña en el coche. Lo que sigue **se ha visto en las pruebas; no es una norma oficial escrita por Google**.

### El problema: Android Auto esconde las apps que no vienen de Google Play

- En un móvil con **Android 17** y un coche real con Android Auto inalámbrico, **AkantorCar no aparecía en la pantalla del coche**. En el móvil funcionaba perfecta y en el simulador oficial de Google también.
- La causa: Android Auto mira **quién instaló la app**. Si no la instaló Google Play, la esconde en silencio, sin ningún aviso. Instalarla desde el ordenador o como archivo APK no basta, aunque se "disfrace" de instalación de Play.
- En un móvil con **Android 12** la misma app sí aparece: Android Auto es más estricto en las versiones nuevas.

### Lo que se probó y no sirvió

| Intento | Resultado |
|---|---|
| Activar «Fuentes desconocidas» en los ajustes de desarrollador de Android Auto | ❌ Solo vale para apps de **música y audio**. AkantorCar es de **navegación**, y para esas no sirve |
| Instalar desde el ordenador indicando Google Play como instalador | ❌ Android 17 detecta igualmente que la instalación salió del ordenador |
| *UnknownAuto* con *Shizuku*, apps que "desbloquean" Android Auto | ❌ En móviles **realme, OPPO y OnePlus** el sistema les quita el permiso que necesitan. En un Pixel o un Samsung probablemente sí funcionaría |

### La otra forma: el modo música

El ajuste «Fuentes desconocidas» de Android Auto **sí vale para apps de música y audio**. Por eso AkantorCar puede salir en el coche **como reproductor**: sin root, sin Google Play y sin apps que «desbloquean» Android Auto. Conduces con Waze o Google Maps y AkantorCar avisa por encima, con la foto de la próxima cámara como carátula. Todo lo que hace está en el [README](../README.md#-modo-música-en-cualquier-coche-sin-root-y-sin-google-play).

Para activarlo:
1. En Android Auto, toca muchas veces la versión hasta que se activen los **ajustes de desarrollador**.
2. En esos ajustes, activa **«Fuentes desconocidas»**.
3. Abre AkantorCar en el coche desde las apps de audio.

### Para la navegación con mapa: Google Play, aunque sea en privado

La forma fiable es instalarla **desde Google Play**. No hace falta que sea pública: basta la **prueba interna**, una lista privada de hasta 100 probadores que la descargan de Play como cualquier otra app.

Para eso hace falta:
1. Una **cuenta de desarrollador de Google Play**: un pago único de unos 25 € y verificar la identidad.
2. Subir la app firmada, que ya está preparada.
3. Para publicarla de verdad, en abierto, pasar la **revisión de Google para apps de coche**, que es más estricta con las de navegación ([normas de calidad](https://developer.android.com/docs/quality-guidelines/car-app-quality)).

Mientras tanto, la app se prueba en el **simulador oficial** y en móviles con Android 12, donde sí sale.

### Otros límites de Android Auto para una app como esta

- **Solo plantillas de Google**: la app no puede inventarse pantallas; solo el mapa es dibujo libre, por ser de navegación.
- **Las fotos en marcha**: algunos coches bloquean imágenes y listas largas con el coche en movimiento. Lo decide el coche, no la app.
- **El nivel de API del coche**: los coches antiguos no admiten algunas funciones, como los avisos emergentes.
- **Sin teclado en marcha**: buscar un destino escribiendo solo se puede con el coche parado; en marcha, por voz.

## Fuentes oficiales

Consultadas el 14 de diciembre de 2026.

- [Use the Android for Cars App Library](https://developer.android.com/training/cars/apps), developer.android.com
- [Build a navigation app](https://developer.android.com/training/cars/apps/navigation), developer.android.com
- [CarAppApiLevels](https://developer.android.com/reference/androidx/car/app/versioning/CarAppApiLevels): los niveles de API del coche
- [Notas de versión de Car App Library](https://developer.android.com/jetpack/androidx/releases/car-app)
- [Car app quality guidelines](https://developer.android.com/docs/quality-guidelines/car-app-quality)
