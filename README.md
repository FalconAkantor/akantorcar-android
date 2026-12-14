<div align="center">

# AkantorCar

**Navegador para España, en el móvil y en Android Auto, que te enseña la carretera antes de llegar a ella.**

Radares · cámaras de la DGT en directo · incidencias · gasolina más barata en tu ruta · navegación giro a giro

`Android 9+` · `Android Auto` · `Solo España` · `En desarrollo y en pruebas`

<img src="assets/screenshots/coche/navegacion-panel-camara-dgt.png" alt="AkantorCar navegando en Android Auto: mapa a la izquierda y, a la derecha, el próximo giro, un aviso de radar, la foto de la próxima cámara de la DGT, la llegada y el botón de parar" width="820">

<sub>Captura real de la app en el simulador oficial de Android Auto (Desktop Head Unit), con una ruta simulada por Madrid (A-6, de Moncloa hacia Majadahonda).<br>La foto es la imagen pública de una cámara de tráfico, tal como la publica su organismo.</sub>

</div>

---

## Qué es

AkantorCar es una app de navegación para Android y Android Auto pensada **solo para las carreteras de España**. Junta en una sola pantalla lo que normalmente está repartido en varias apps y webs:

- la ruta giro a giro;
- los radares;
- **las cámaras de tráfico de la DGT, con su foto en directo**;
- los atascos y cortes;
- las balizas V16;
- los avisos de AEMET;
- y la gasolinera que de verdad compensa.

La idea central: **ver cómo está la carretera antes de llegar**. Al acercarte a una cámara de la DGT de tu ruta, su foto aparece sola en pantalla, en el móvil y en el coche.

> [!NOTE]
> **Por qué existe.** Empecé AkantorCar para resolver un problema: encontrar la gasolinera más barata, la que más conviene o la más cercana. Al principio era solo un buscador de gasolineras baratas. Se me fueron ocurriendo más y más ideas y ha acabado siendo un navegador completo.
>
> AkantorCar es **un proyecto mío de principio a fin**: la idea, el diseño, el desarrollo, las pruebas y esta documentación. Ver [Autor y derechos](#autor-y-derechos).
>
> Hoy está **desarrollado y en pruebas**, pero **no está publicado** en Google Play y no sé si llegaré a publicar el código completo. Este repositorio sirve para enseñar qué hace y hacia dónde va.

## Índice

- [Qué es](#qué-es)
- [Cómo se ve](#cómo-se-ve)
- [Qué hace](#qué-hace)
- [Diario de carretera](#diario-de-carretera)
- [Android Auto](#android-auto)
- [Estado actual](#estado-actual)
- [Compatibilidad](#compatibilidad)
- [Privacidad](#privacidad)
- [Instalación](#instalación)
- [Preguntas frecuentes](#preguntas-frecuentes)
- [Autor y derechos](#autor-y-derechos)
- [Documentación completa](#documentación-completa)

---

## Cómo se ve

### En el coche (Android Auto)

| Navegando con cámara DGT por delante | Navegando sin cámara cerca |
|---|---|
| <img src="assets/screenshots/coche/navegacion-panel-camara-dgt.png" width="400"> | <img src="assets/screenshots/coche/navegacion-panel-sin-camara.png" width="400"> |
| **«Cerca de ti»:** incidencias a menos de 60 km | **Foto de una cámara en grande** |
| <img src="assets/screenshots/coche/espana-ahora-cerca.png" width="400"> | <img src="assets/screenshots/coche/camara-foto-grande.png" width="400"> |
| **Cámaras cercanas con miniatura** | **Pantalla clásica de Android Auto con aviso de radar** |
| <img src="assets/screenshots/coche/camaras-cerca-lista.png" width="400"> | <img src="assets/screenshots/coche/navegacion-clasica-radar.png" width="400"> |

### En el móvil

| Navegación | Mapa al arrancar | Gasolineras |
|---|---|---|
| <img src="assets/screenshots/movil/navegacion-movil-radar-camara.png" width="240"> | <img src="assets/screenshots/movil/inicio-mapa-radar-camara.png" width="240"> | <img src="assets/screenshots/movil/gasolineras-la-que-compensa.png" width="240"> |
| **Cámaras DGT** | **España ahora** | **Radar de helicópteros** |
| <img src="assets/screenshots/movil/camaras-dgt-cerca.png" width="240"> | <img src="assets/screenshots/movil/espana-ahora.png" width="240"> | <img src="assets/screenshots/movil/radar-helicopteros.png" width="240"> |
| **Elegir ruta** | **Conducción libre, sin ruta** | **Rotonda con cámara DGT** |
| <img src="assets/screenshots/movil/rutas-alternativas.png" width="240"> | <img src="assets/screenshots/movil/conduccion-libre-camara.png" width="240"> | <img src="assets/screenshots/movil/navegacion-movil-rotonda.png" width="240"> |

<sub>Todas son capturas reales de la app, hechas en un móvil de pruebas con la ubicación simulada en Madrid.</sub>

### Del concepto a la app real

Antes de programar la pantalla de navegación de Android Auto, la dibujé como una idea: el mapa a la izquierda y un panel a la derecha. A la izquierda está esa **imagen de concepto**, que no es la app. A la derecha, **cómo quedó de verdad**.

| Concepto (no es la app) | Resultado real |
|---|---|
| <img src="assets/concepto/referencia-panel-navegacion.webp" width="400"> | <img src="assets/screenshots/coche/navegacion-panel-camara-dgt.png" width="400"> |

Cada pieza de ese panel se explica en [docs/producto.md](docs/producto.md#el-panel-de-navegación-pieza-a-pieza).

---

## Qué hace

Este es un resumen; la lista completa, con el estado de cada función, está en **[docs/funciones.md](docs/funciones.md)**.

**Navegación**
- Navegación giro a giro en el móvil y en Android Auto, con voz.
- Avisos de carril, números de salida y destinos de los carteles.
- Te vuelve a calcular la ruta si te sales de ella.
- Rutas sin peajes o sin autopistas, y rutas en moto.
- Sigue guiando con la pantalla apagada.
- Viajes con paradas.
- Al acabar, compartes la hora de llegada y ves un resumen del viaje.

**Radares y velocidad**
- Radares fijos, de tramo y remolque, zonas de radar móvil, radares móviles anunciados y frecuentes, y posibles radares avisados por otros conductores.
- Solo avisa de los que están en tu carretera y en tu sentido.
- Señal del límite de velocidad y aviso si lo superas. Donde el mapa no tiene el límite, pone el genérico de España en gris.

**La carretera en directo**
- Foto en directo de la próxima cámara de la DGT de tu ruta.
- Atascos, cortes y accidentes de la DGT. En Euskadi también los del Gobierno Vasco, porque la DGT no los publica.
- Coches parados con baliza V16 y paneles luminosos de la DGT.
- Avisos de AEMET y tiempo en la ruta.
- «España ahora»: todo lo que pasa en las carreteras, en un mapa.

**Más avisos**
- Pasos a nivel y curvas peligrosas.
- Tramos con riesgo de animales en la vía y de riesgo para motoristas.
- Cámaras de cinturón y móvil.
- Zonas de bajas emisiones.
- Sol de frente.
- Recordatorio para descansar.

**Gasolina**
- Precios oficiales del Ministerio.
- «La que compensa»: tiene en cuenta el desvío, no solo el precio.
- La más barata de tu ruta se añade como parada con un toque.
- Autonomía al llegar, cargadores rápidos para eléctricos, diario de repostajes e historial de precios.

**Experimentos con la cámara y el micrófono del móvil** (en pruebas)
- Aviso de sirenas de emergencia.
- Aviso de colisión y de ir demasiado pegado, usando la cámara trasera del móvil.
- Vigilancia de somnolencia con la cámara delantera.
- Todo se procesa en el propio móvil; no se envía nada.

**Radar aéreo**
- Avisa si hay helicópteros de tráfico cerca, usando datos públicos de aviones (ADS-B).

**Diario de carretera**
- Apunta solo cada viaje, aunque no navegues: recorrido, km, tiempos, velocidades, radares y fotos de las cámaras de la DGT.
- Lo publica, si quieres, en tu Discord o tu Telegram: un hilo por día y marcadores que se actualizan solos.

---

## Diario de carretera

Cada viaje queda apuntado como una página de álbum y, si quieres, se publica en **tu** servidor de Discord o en **tu** grupo de Telegram. Hay un hilo por día con todos los datos, el mapa y las fotos de las cámaras. Además, unos canales de voz hacen de marcadores y cambian de nombre solos: «🟢 Conduciendo ahora», «🚗 12.346 km en 2026», «⛽ 63 € de gasolina en diciembre»…

| Hilo del día en Discord | Marcadores | En el móvil |
|:-:|:-:|:-:|
| <img src="assets/screenshots/diario/discord-hilo-del-dia.png" width="400"> | <img src="assets/screenshots/diario/discord-marcadores.png" width="200"> | <img src="assets/screenshots/diario/app-cronologia.png" width="200"> |

Todo, con capturas, en **[docs/diario-de-carretera.md](docs/diario-de-carretera.md)**.

---

## Android Auto

AkantorCar es una **app de navegación para Android Auto**: dibuja su propio mapa en la pantalla del coche. No se limita a enviar la ruta a otra app.

<details>
<summary><b>Qué se ve en el coche</b></summary>

- **Diseño «cámaras DGT»** (se puede quitar): el mapa a la izquierda y, a la derecha, un panel de arriba abajo con:
  1. el próximo giro;
  2. el aviso más urgente;
  3. la foto de la próxima cámara;
  4. la llegada;
  5. un botón para parar.
- **Diseño clásico:** las tarjetas normales de Android Auto, sin fotos.
- Pines en el mapa de radares, cámaras, incidencias, la gasolinera más barata y helicópteros.
- Botón «⋯» con:
  - «Cerca de ti»: incidencias a menos de 60 km;
  - cámaras de la ruta;
  - helicópteros;
  - gasolineras;
  - ajustes.
- La próxima maniobra también sale en el cuadro de instrumentos del coche, si el coche lo permite.

</details>

Más detalle en **[docs/android-auto.md](docs/android-auto.md)**.

> [!IMPORTANT]
> AkantorCar **no está publicada** en Google Play ni revisada por Google para Android Auto. Todo lo de Android Auto está probado en el **simulador oficial de Google (Desktop Head Unit)** con un móvil Android 12, pero **todavía no en un coche de verdad**.
>
> **El gran límite:** Android Auto **esconde en el coche las apps de navegación que no vienen de Google Play**, aunque en el móvil funcionen perfectas. Ni el ajuste de «fuentes desconocidas» ni los trucos habituales lo arreglan en móviles con Android 17. La solución es pasar por Google Play, aunque sea en privado. Todo explicado en [qué hace falta para que salga en el coche](docs/android-auto.md#qué-hace-falta-para-que-salga-en-el-coche).

---

## Estado actual

| Parte | Estado |
|---|---|
| App del móvil | ✅ Hecha y en uso de pruebas diario |
| Navegación en Android Auto | 🧪 Probada en el simulador; falta probarla en un coche real |
| Diseño «cámaras DGT» en el coche | 🧪 Probado en el simulador |
| Detectores con cámara y micrófono | 🧪 Experimentales |
| Publicación en Google Play | 🧭 Planeada (prueba interna), sin fecha |
| Código fuente público | ❓ Sin decidir |
| Versión en inglés de esta documentación | 🧭 Posible más adelante |

**Leyenda:**
- ✅ hecho y probado;
- 🧪 hecho, en pruebas;
- 🧭 planeado;
- ❓ por decidir o investigar.

La hoja de ruta está en **[docs/hoja-de-ruta.md](docs/hoja-de-ruta.md)**.

---

## Compatibilidad

| | Requisito |
|---|---|
| Móvil | Android 9 o superior (lo que pide la app) |
| Android Auto | Lo que exija Google en cada momento. Según la prensa, desde finales de 2026 pide **Android 11** o superior [POR CONFIRMAR en la página oficial de Google] |
| País | **Solo España**: los datos de la DGT, los radares y los precios son españoles |
| Conexión | Necesita internet para los mapas, las cámaras y los precios. Los radares fijos van incluidos en la app |

Tabla completa, con lo que está confirmado y lo que no: **[docs/compatibilidad.md](docs/compatibilidad.md)**.

---

## Privacidad

- **No hay cuentas, ni registro, ni servidores propios.** AkantorCar habla directamente con servicios públicos: DGT, Ministerio, AEMET, OpenStreetMap, etc.
- **Tu ubicación** solo se envía a esos servicios cuando hace falta para pedir la ruta, buscar sitios o consultar datos cercanos.
- **Cámara y micrófono:** solo si activas los detectores experimentales. Se procesan en el propio móvil; no se graba ni se envía nada.
- **Viajes, repostajes y favoritos** se guardan solo en tu móvil.
- **Diario de carretera:** solo si lo activas y pones tu propio bot, el móvil publica tus viajes (con la ruta completa) en tu Discord o tu Telegram, sin servidores intermedios. Los tokens de los bots no salen del móvil ni van en las copias de seguridad. Detalle en [docs/diario-de-carretera.md](docs/diario-de-carretera.md#privacidad-y-seguridad).

Las fuentes de datos y sus licencias están en **[docs/fuentes-de-datos.md](docs/fuentes-de-datos.md)**.

---

## Instalación

Ahora mismo **no hay descarga pública**. AkantorCar está en pruebas privadas.

El plan es distribuirla primero mediante la **prueba interna de Google Play**. Es un requisito práctico: en las pruebas, Android Auto ha escondido la app en el coche cuando no venía de Google Play (ver [docs/android-auto.md](docs/android-auto.md#instalación-y-por-qué-importa-google-play)). Cuando haya una forma de probarla, se indicará aquí. [POR CONFIRMAR]

---

## Preguntas frecuentes

<details>
<summary><b>¿Funciona fuera de España?</b></summary>

No. Casi todo lo que la hace distinta (cámaras de la DGT, radares, incidencias, precios del Ministerio, AEMET) son datos españoles. El mapa y la ruta funcionarían, pero sin todo lo demás.
</details>

<details>
<summary><b>¿Las fotos de las cámaras son en directo?</b></summary>

Son la **última imagen que publica cada cámara**, normalmente con pocos minutos de antigüedad. La app enseña siempre cuánto hace que se tomó, avisa si una cámara sale a oscuras o congelada, y te deja marcar una cámara como rota.
</details>

<details>
<summary><b>¿Es legal avisar de radares?</b></summary>

Sí: la propia DGT publica la ubicación de sus radares, y la app usa esos datos. Lo que está prohibido son los **detectores** de radar, y AkantorCar no detecta nada: solo avisa de lo que ya es público.
</details>

<details>
<summary><b>¿Mirar fotos mientras conduzco no distrae?</b></summary>

Es la pregunta más importante del diseño. Por eso:

- la foto aparece sola, sin tocar nada;
- es grande y fácil de leer de un vistazo;
- dice a qué distancia está la cámara;
- quien no la quiera la quita con un interruptor.

Además, algunos coches no dejan mostrar imágenes en marcha; eso lo decide el coche.
</details>

<details>
<summary><b>¿Por qué no está en Google Play?</b></summary>

Porque sigue en pruebas. Antes quiero probarla en coches de verdad. Publicar en Play requiere una cuenta de desarrollador y pasar la revisión de calidad de Google para apps de coche.
</details>

<details>
<summary><b>¿Vas a publicar el código?</b></summary>

No lo sé todavía. Este repositorio es, de momento, **solo de presentación**: no contiene el código de la app.
</details>

---

## Autor y derechos

**AkantorCar es un proyecto personal de [FalconAkantor](https://github.com/FalconAkantor)**: la idea, el diseño, el desarrollo de la app, las pruebas y esta documentación son suyos.

- El código de la app **no se publica** en este repositorio.
- Los textos, las capturas, el diseño y el nombre **no se pueden copiar ni reutilizar** sin permiso. Detalle en [LICENSE](LICENSE).
- Los datos públicos que usa la app (DGT, Ministerio, AEMET, OpenStreetMap…) pertenecen a sus dueños y se usan según sus licencias: ver [fuentes de datos](docs/fuentes-de-datos.md).

---

## Documentación completa

| Documento | Qué contiene |
|---|---|
| [docs/funciones.md](docs/funciones.md) | Todas las funciones, una a una, con su estado |
| [docs/producto.md](docs/producto.md) | Visión, para quién es, casos de uso y el panel de navegación explicado pieza a pieza |
| [docs/android-auto.md](docs/android-auto.md) | Cómo funciona en el coche, sus límites y **qué hace falta para que salga en el coche** |
| [docs/compatibilidad.md](docs/compatibilidad.md) | Versiones de Android y de Android Auto, con fuentes oficiales |
| [docs/fuentes-de-datos.md](docs/fuentes-de-datos.md) | De dónde sale cada dato y sus licencias |
| [docs/diario-de-carretera.md](docs/diario-de-carretera.md) | El diario de viajes y cómo se publica en Discord y Telegram |
| [docs/hoja-de-ruta.md](docs/hoja-de-ruta.md) | Lo que falta y lo que viene |
| [docs/presentacion-visual.md](docs/presentacion-visual.md) | Capturas que faltan y el guion del vídeo de presentación (todavía no grabado) |

---

<div align="center">
<sub>
AkantorCar es un proyecto personal, sin relación con la DGT, Google ni ninguna administración.<br>
Datos de mapas © colaboradores de OpenStreetMap. Más atribuciones en <a href="docs/fuentes-de-datos.md">fuentes de datos</a>.<br>
© 2026 FalconAkantor — Todos los derechos reservados. Ver <a href="LICENSE">LICENSE</a>.
</sub>
</div>
