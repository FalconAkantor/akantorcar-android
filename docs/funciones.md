# Funciones de AkantorCar

[← Volver al README](../README.md)

Lista de todo lo que hace la app hoy y el estado de cada cosa. Primero el significado de los iconos:

| | Significa |
|---|---|
| ✅ | Hecho y probado en un móvil real |
| 🧪 | Hecho, pero solo probado en el simulador de Android Auto, o todavía experimental |
| 🧭 | Planeado |

«Probado» quiere decir probado por mí, en un móvil de pruebas y en el simulador oficial de Android Auto. **No** hay pruebas con usuarios ni en coches reales todavía.

---

## 1. Navegación

| Función | Móvil | Coche | Notas |
|---|:-:|:-:|---|
| Navegación giro a giro con voz | ✅ | 🧪 | La ruta se calcula con Valhalla; si falla, con OSRM. Ambos usan datos de OpenStreetMap |
| Búsqueda de direcciones mientras escribes, con números de portal exactos | ✅ | 🧪 | CartoCiudad (IGN), Photon y Nominatim |
| Casa, Trabajo y destinos recientes | ✅ | 🧪 | |
| Varias rutas alternativas para elegir | ✅ | 🧪 | |
| Recalcular la ruta al salirte de ella | ✅ | 🧪 | |
| Evitar peajes o autopistas | ✅ | — | Se elige en el móvil y vale también para el coche |
| Rutas para moto | ✅ | — | |
| Carriles, números de salida y destinos de los carteles | ✅ | — | En el móvil |
| Giros seguidos («y enseguida…») | ✅ | — | |
| Sigue guiando con la pantalla apagada o la app en segundo plano | ✅ | — | La próxima maniobra sale en la notificación |
| Viajes con paradas | ✅ | 🧪 | |
| Compartir la hora de llegada | ✅ | — | |
| Resumen del viaje al llegar | ✅ | — | |
| Próxima maniobra en el cuadro de instrumentos del coche | — | 🧪 | Solo en coches que lo permitan |
| Mapa nocturno con edificios en 3D y cambio automático día/noche | ✅ | 🧪 | |
| Elegir tu coche (modelo y color) para el icono del mapa | ✅ | 🧪 | |
| Modo HUD (pantalla en espejo para reflejarla en el parabrisas) | ✅ | — | |
| «¿Dónde aparqué?» | ✅ | — | |

## 2. Radares y velocidad

| Función | Móvil | Coche | Notas |
|---|:-:|:-:|---|
| Radares fijos, de tramo y remolque | ✅ | 🧪 | Más de 2.800 radares incluidos en la app; funciona sin internet y se actualiza solo |
| Zonas de radar móvil y radares móviles anunciados o frecuentes | ✅ | 🧪 | |
| Posibles radares avisados por otros conductores | ✅ | 🧪 | |
| Solo avisa de radares de tu carretera y en tu sentido | ✅ | 🧪 | Para no avisar de los de la carretera de al lado |
| Campanita y voz antes de cada radar, a cualquier velocidad | ✅ | 🧪 | |
| Señal del límite de velocidad de la vía | ✅ | 🧪 | En gris cuando el mapa no tiene el límite y se usa el genérico de España para ese tipo de vía |
| Aviso al superar el límite (velocidad en rojo) | ✅ | 🧪 | |
| Cámaras de cinturón y móvil de la DGT en tu ruta | ✅ | 🧪 | |
| Semanas de campañas de vigilancia de la DGT | ✅ | — | |

## 3. Cámaras de la DGT

| Función | Móvil | Coche | Notas |
|---|:-:|:-:|---|
| Foto de la próxima cámara de tu ruta mientras navegas | ✅ | 🧪 | En el coche, dentro del panel «cámaras DGT», 3 km antes de llegar a la cámara |
| Lista de cámaras cercanas o de tu ruta, con miniatura | ✅ | 🧪 | |
| Foto en grande al tocar una cámara | ✅ | 🧪 | |
| Antigüedad de cada imagen y aviso de cámara a oscuras o congelada | ✅ | 🧪 | |
| Marcar una cámara como rota (se oculta una semana) | ✅ | 🧪 | |
| Cuenta aproximada de vehículos en la imagen, calculada en el móvil | 🧪 | 🧪 | Es una estimación: la app avisa de que hay que mirar la foto |
| Costumbres de cada cámara (cuándo suele haber tráfico) | 🧪 | — | |
| Timelapse de una cámara | 🧪 | — | |
| Widget en la pantalla de inicio | ✅ | — | |
| Cámaras del Gobierno Vasco y de la Diputación de Bizkaia | ✅ | 🧪 | |

## 4. Incidencias y avisos en la ruta

| Función | Móvil | Coche | Notas |
|---|:-:|:-:|---|
| Atascos, cortes y accidentes de la DGT por delante, con voz | ✅ | 🧪 | En Euskadi, del Gobierno Vasco: la DGT no publica esa comunidad |
| Coches parados con baliza V16 | ✅ | 🧪 | |
| Paneles luminosos de la DGT de tu ruta | ✅ | 🧪 | |
| «España ahora»: todas las incidencias en un mapa | ✅ | 🧪 | En el coche, solo las de menos de 60 km, de la más cercana a la más lejana |
| Avisos de AEMET en tu ruta y donde estás | ✅ | 🧪 | |
| Tiempo en la ruta | ✅ | 🧪 | Open-Meteo |
| Pasos a nivel de tren | ✅ | 🧪 | |
| Curvas peligrosas | ✅ | 🧪 | |
| Tramos con riesgo de animales en la vía | ✅ | — | |
| Tramos de riesgo para motoristas | ✅ | — | |
| Puntos del Camino de Santiago (peregrinos en la carretera) | ✅ | — | |
| Zonas de bajas emisiones | ✅ | 🧪 | |
| Sol de frente al amanecer y al atardecer | ✅ | — | |
| Recordatorio para descansar | ✅ | — | |
| Nivel de avisos: «Solo lo gordo», «Normal» o «Todo» | ✅ | 🧪 | |
| Interruptor para cada tipo de aviso | ✅ | 🧪 | |

## 5. Gasolina y carga

| Función | Móvil | Coche | Notas |
|---|:-:|:-:|---|
| Precios oficiales de todas las gasolineras de España | ✅ | 🧪 | Ministerio para la Transición Ecológica |
| «La que compensa» | ✅ | 🧪 | Tiene en cuenta el precio, el desvío y lo que gastas en ir |
| Abierta ahora, gasolineras en tu sentido y media de la zona | ✅ | 🧪 | |
| La más barata de tu ruta, añadida como parada con un toque | ✅ | 🧪 | En el coche sale como aviso cuando queda poco depósito |
| Autonomía al llegar | ✅ | — | |
| Planificar un viaje largo con paradas según autonomía y precio | ✅ | 🧪 | |
| Opción «Sin desvíos»: solo gasolineras pegadas a la carretera | ✅ | 🧪 | |
| Cargadores rápidos para eléctricos en la ruta | ✅ | — | Registro oficial del Ministerio |
| Diario de repostajes con consumo real y ahorro | ✅ | — | |
| Historial de precios y aviso de «más cara de lo normal» | ✅ | — | |
| Búsqueda por voz («me quedan 30 km, dime la más barata») | ✅ | 🧪 | |

## 6. Radar aéreo

| Función | Móvil | Coche | Notas |
|---|:-:|:-:|---|
| Helicópteros de tráfico cerca (DGT, Trànsit, Ertzaintza) | ✅ | 🧪 | Datos públicos de aviones (ADS-B) de adsb.lol, con adsb.fi de respaldo |
| Aviso con pitido y voz, con radio de búsqueda configurable | ✅ | 🧪 | |
| Se enciende solo al conectar Android Auto | ✅ | 🧪 | |
| Helicópteros en el mapa del coche | — | 🧪 | En el simulador no había ninguno cerca durante las pruebas |

## 6b. Diario de carretera

Detalle en [diario-de-carretera.md](diario-de-carretera.md).

| Función | Móvil | Coche | Notas |
|---|:-:|:-:|---|
| Grabar cada viaje solo, aunque no navegues | ✅ | 🧪 | Empieza con Android Auto o con la app abierta; ruta simulada |
| Empezar a grabar al conectar el Bluetooth del coche | 🧪 | — | Falta probarlo en el móvil |
| Fotos de las cámaras de la DGT de la ruta (hasta 9 por viaje) | ✅ | — | |
| Pantalla «Carretera»: cronología por días y ficha de cada viaje | ✅ | — | |
| Publicar en Discord: hilo por día, ficha, mapa y fotos | ✅ | — | Con un bot propio |
| Marcadores en canales de voz de Discord | ✅ | — | Estado, km del año y del mes, horas, gasolina |
| Publicar en Telegram, con mensaje fijado de marcadores | 🧪 | — | Falta probarlo con un grupo real |
| Resumen semanal y mensual con mapa de todas las rutas | 🧪 | — | |

## 7. Experimentos con la cámara y el micrófono

Todo funciona dentro del móvil y no se graba nada. **Son experimentales y no sustituyen a la atención del conductor.**

| Función | Estado | Cómo |
|---|:-:|---|
| Aviso de sirenas de emergencia | 🧪 | Escucha con el micrófono (modelo YAMNet) |
| Aviso de colisión y de ir demasiado pegado | 🧪 | Cámara trasera del móvil, mirando a la carretera (modelo EfficientDet-Lite0) |
| Vigilancia de somnolencia | 🧪 | Cámara delantera (MediaPipe Face Landmarker) |

## 8. Android Auto: lo propio del coche

Detalle en [android-auto.md](android-auto.md).

| Función | Estado |
|---|:-:|
| Mapa propio en la pantalla del coche, con pines | 🧪 |
| Diseño «cámaras DGT»: mapa a la izquierda y panel a la derecha | 🧪 |
| Diseño clásico con las tarjetas de Android Auto | 🧪 |
| Interruptor para elegir entre los dos diseños, en el móvil y en el coche | 🧪 |
| Avisos sobre el mapa: radar, curvas, atascos… | 🧪 |
| Velocidad y señal del límite | 🧪 |
| Menú «⋯» con «Cerca de ti», cámaras, helicópteros, gasolineras y ajustes | 🧪 |
| Si se desconecta el coche, el viaje sigue en el móvil | 🧪 |

---

## Lo que no hace (a propósito)

- **No detecta radares.** Solo avisa de radares que son públicos.
- **No funciona fuera de España**, salvo el mapa y la ruta.
- **No tiene cuentas ni guarda tus datos fuera del móvil.** La única excepción la eliges tú: el diario de carretera puede publicar tus viajes en tu propio Discord o Telegram.
- **No usa tráfico en tiempo real para calcular la hora de llegada**: la estimación sale de la ruta, sin atascos. [Pendiente de mejorar]
