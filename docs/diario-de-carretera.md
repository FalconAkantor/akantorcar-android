# Diario de carretera

[← Volver al README](../README.md)

Mientras conduces, AkantorCar apunta sola por dónde pasas, guarda fotos de las cámaras de la DGT de tu ruta y, al acabar, te deja el viaje resumido como una página de álbum. Si quieres, lo publica en **tu** servidor de Discord o en **tu** grupo de Telegram: un hilo por día, con todos los datos, el mapa y las fotos.

<img src="../assets/screenshots/diario/discord-hilo-del-dia.png" alt="Hilo del día en el foro de Discord: título con la fecha, los viajes y los km; dentro, la ficha del viaje con el mapa del recorrido y los datos" width="820">

<sub>Captura real: un viaje simulado por Madrid (A-6), publicado por el bot en un servidor de Discord de pruebas.</sub>

---

## Qué apunta de cada viaje

| Dato | De dónde sale |
|---|---|
| Recorrido completo en el mapa, con salida (verde) y llegada (rojo) | GPS del móvil |
| Hora de salida y de llegada, duración | GPS del móvil |
| Kilómetros | El recorrido, limpiando saltos raros del GPS |
| Tiempo en marcha y parado, número de paradas | Paradas de 2 minutos o más |
| Velocidad media, media en marcha y máxima | GPS del móvil |
| Excesos de velocidad (tramos y minutos) | Solo donde la app ya conocía el límite de la vía |
| Radares por los que pasaste y si ibas por encima | Radares públicos que ya usa la app |
| Hasta 9 fotos de cámaras de la DGT, repartidas por el viaje | Imagen pública de cada cámara, en el momento de pasar |
| Gasolina estimada | Tu consumo medio y el último precio de tu diario de repostajes |
| Destino e incidencias del viaje | Si ibas navegando |

**No hace falta navegar**: el viaje se apunta igual aunque solo conduzcas.

El mapa de cada viaje se dibuja en el propio móvil, con la ruta, la salida en verde, la llegada en rojo y un punto morado por cada foto de cámara:

<img src="../assets/screenshots/diario/mapa-del-viaje.png" alt="Mapa oscuro con la ruta del viaje en rojo por la A-6, la salida en verde, la llegada en rojo y puntos morados donde se hicieron las fotos" width="640">

## Cuándo empieza a grabar

- **Al conectar Android Auto.**
- **Al conectarse el Bluetooth de tu coche**, aunque no abras la app (eliges el coche una vez en Ajustes).
- **Con la app abierta**, si vas a velocidad de coche (más de 25 km/h durante un minuto).

Mientras graba, sale un aviso: «Grabando viaje · N km». El viaje se cierra solo unos minutos después de desconectar el coche. Los trayectos de menos de 500 m o de 2 minutos no se guardan.

## La pantalla «Carretera» en el móvil

| Cronología | Ficha de un viaje | Ajustes |
|:-:|:-:|:-:|
| <img src="../assets/screenshots/diario/app-cronologia.png" width="240"> | <img src="../assets/screenshots/diario/app-ficha-viaje.png" width="240"> | <img src="../assets/screenshots/diario/app-ajustes.png" width="240"> |
| Km del año, y los viajes día a día, el más reciente arriba | Todos los datos, el mapa y las fotos de las cámaras | Interruptor, Bluetooth del coche, Discord y Telegram |

## Publicar en Discord

- **Un hilo por día** en el foro que elijas. El título se actualiza con los totales: «📅 Lunes 14 dic · 3 viajes · 142 km · 2 h 10 min».
- **Cada viaje es una ficha** con todos los datos, el mapa grande y las fotos de las cámaras.
- **Marcadores en canales de voz.** Los canales de voz se usan como marcadores que cambian de nombre solos:

<img src="../assets/screenshots/diario/discord-marcadores.png" alt="Lista de canales de Discord con los marcadores: conduciendo o aparcado, km del año, km del mes, horas al volante y gasolina del mes" width="320">

| Marcador | Ejemplo |
|---|---|
| Estado | 🟢 Conduciendo ahora / 🅿️ Aparcado |
| Km del año | 🚗 12.346 km en 2026 |
| Km del mes | 📆 842 km en diciembre |
| Horas al volante | ⏱️ 187 h al volante en 2026 |
| Gasolina del mes | ⛽ 63 € de gasolina en diciembre |

Discord solo deja cambiar el nombre de un canal 2 veces cada 10 minutos, así que solo se cambian cuando el número cambia, y si toca esperar, la app espera sola.

- **Resumen de la semana y del mes**: km, horas, viajes, gasolina, velocidad máxima, radares, el día con más km, el viaje más largo y un mapa con todas las rutas del periodo.

## Publicar en Telegram

Lo mismo, en un grupo con temas: un tema por día, el mapa con los datos como pie de foto y un álbum con las fotos de las cámaras. En lugar de canales de voz, un **mensaje fijado** arriba del grupo con todos los marcadores, que se va editando solo.

## Sin internet

Si acabas un viaje sin cobertura, la publicación espera en cola y sale sola al volver la red. Cada paso se apunta antes de pasar al siguiente, así que nunca se publica dos veces.

## Privacidad y seguridad

- **Sin servidores intermedios**: el móvil habla directamente con Discord o Telegram, con un bot tuyo.
- **Los tokens de los bots se quedan en el móvil**: no se incluyen en las copias de seguridad de Android, no se escriben en los registros y en pantalla solo se ven los últimos 4 caracteres.
- **Nada está fijado en el código**: servidor, foro, canales y grupo los eliges tú en Ajustes.
- La ruta completa se publica sin recortes porque el canal es privado, solo para ti. **Si compartes ese canal con más gente, ellos verán por dónde conduces.**
- Recomendación: un bot creado solo para esto, con los permisos mínimos; si un token se filtra, se regenera.

## Estado

| | Estado |
|---|:-:|
| Grabación con Android Auto y con la app abierta | ✅ Probado en un móvil real con ruta simulada |
| Pantalla «Carretera» y ficha del viaje | ✅ |
| Publicar en Discord: hilo del día, ficha, mapa, fotos y marcadores | ✅ Probado con un servidor real |
| Publicar en Telegram | 🧪 Hecho, falta probarlo con un grupo real |
| Resúmenes semanal y mensual | 🧪 Hecho, se verán al acabar la primera semana |
| Empezar a grabar con el Bluetooth del coche | 🧪 Hecho, falta probarlo en el móvil |
