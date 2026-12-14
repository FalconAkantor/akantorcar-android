# Producto: visión, usuarios y diseño

[← Volver al README](../README.md)

## Visión

**Ver la carretera antes de llegar a ella.**

Los navegadores te dicen por dónde ir. AkantorCar quiere decirte además **cómo está lo que tienes delante**:

- si hay un radar;
- si la cámara de la DGT del siguiente kilómetro enseña retención;
- si hay un coche parado con la baliza V16;
- si nieva en el puerto;
- y dónde te sale más barato repostar sin desviarte.

Todo con datos públicos españoles que ya existen, pero que hoy están repartidos en webs y apps distintas que no se pueden consultar conduciendo.

## Para quién es

| Quién | Qué busca |
|---|---|
| Quien hace trayectos diarios por autovía | Saber si hay atasco antes de meterse, ver la cámara, no llevarse sorpresas con los radares |
| Quien hace viajes largos | Repostar donde compensa, saber el tiempo y los cortes en la ruta, descansos |
| Quien vive en zonas con nieve o niebla | Avisos de AEMET, cadenas y cortes, y la foto real de la carretera |
| Quien conduce con Android Auto | Todo lo anterior en la pantalla del coche, sin tocar el móvil |

**No está pensado para** conducir fuera de España, ni para flotas o uso profesional. [POR CONFIRMAR si se quiere ampliar]

## Casos de uso

1. **«¿Hay atasco en la A-8?»** Empiezas la ruta. Antes de cada cámara de la DGT, su foto aparece sola y ves si hay coches parados.
2. **«Me queda poco depósito.»** La app propone la gasolinera más barata que tienes por delante. Con un toque la añade como parada.
3. **«Viaje a la meseta en enero.»** Te avisa de que hay un aviso amarillo de nieve en la ruta, de que la carretera exige cadenas y de que hay un coche parado con V16 a 3 km.
4. **«Voy por una carretera que no conozco.»** Te avisa con voz de cada radar de tu sentido, de las curvas peligrosas y de los pasos a nivel.

## La experiencia en el móvil

- **Al abrir la app**, se ve el mapa con tu coche, los radares y las cámaras cercanas, aunque no hayas pedido ninguna ruta.
- **Buscar destino:** escribes y salen direcciones cercanas al instante, o tocas Casa o Trabajo.
- **Durante la navegación:**
  - arriba, el próximo giro;
  - debajo, los avisos como «Radar a 320 m»;
  - a la izquierda, tu velocidad y el límite;
  - abajo, la foto de la próxima cámara y la hora de llegada.
- **Las demás secciones**, desde la barra inferior:
  - gasolineras;
  - viaje con paradas;
  - cámaras;
  - radar aéreo;
  - «España ahora».

## La experiencia en Android Auto

Detalle técnico en [android-auto.md](android-auto.md).

- **Sin ruta:** el mapa sigue a tu coche y hay tres botones: Buscar, Gasolineras y «⋯».
- **Al elegir destino:** se ven las rutas alternativas en el mapa y se elige una.
- **Al navegar** hay dos diseños, a elegir con un interruptor:
  - **«Cámaras DGT»** (viene encendido): el panel de la derecha que se explica abajo.
  - **Clásico:** las tarjetas normales de Android Auto, sin fotos.

## El panel de navegación, pieza a pieza

<img src="../assets/screenshots/coche/navegacion-panel-camara-dgt.png" width="720" alt="Pantalla del coche con el panel de navegación">

| # | Pieza | Qué enseña | Por qué está ahí |
|---|---|---|---|
| 1 | **Mapa (izquierda)** | El coche, la ruta en azul y pines de radares, cámaras e incidencias | El mapa sigue al coche dentro de la parte izquierda, para que el panel no lo tape |
| 2 | **Próximo giro** | Flecha, distancia («40 m») e instrucción en dos líneas | Es lo más importante, por eso va arriba |
| 3 | **Aviso** | Solo el más urgente, por ejemplo «80 · Radar a 980 m», con el color de su tipo | Uno solo, para no saturar. El resto se oye por voz |
| 4 | **Foto de la cámara DGT** | Última imagen de la próxima cámara de la ruta, con distancia, carretera y sentido | Aparece 3 km antes de la cámara, se actualiza cada minuto y desaparece al pasarla |
| 5 | **Llegada** | Tiempo restante, hora de llegada y kilómetros | Lo mismo que daría Android Auto en su tarjeta |
| 6 | **Botón rojo ■** | Para la navegación | Botón grande y fácil de acertar. También está «Terminar» en los botones de Android Auto |
| 7 | **Velocidad y límite (abajo a la izquierda)** | Tu velocidad, en rojo si superas el límite, y la señal del límite | Fuera del panel y sin tapar el coche |

**Cuando no hay cámara cerca,** el panel sale igual pero sin la foto: [captura](../assets/screenshots/coche/navegacion-panel-sin-camara.png).

### Concepto frente a resultado

La imagen [referencia-panel-navegacion.webp](../assets/concepto/referencia-panel-navegacion.webp) es un **concepto** hecho antes de programar el panel. **No es una captura de la app.**

El resultado real se parece mucho, con estas diferencias:

- en la pantalla del coche los textos son algo más pequeños;
- la velocidad va abajo a la izquierda del mapa;
- el botón de parar es un cuadrado rojo junto a la llegada, en vez de una barra entera.

## Decisiones tomadas

| Decisión | Por qué |
|---|---|
| Solo España | Los datos que la hacen útil (DGT, radares, precios, AEMET) son españoles |
| La foto aparece sola, sin tocar | Conduciendo no se debe buscar nada en la pantalla |
| Un solo aviso a la vista en el coche | Menos cosas a la vez, más fácil de leer de un vistazo |
| El diseño con fotos se puede quitar | Hay a quien le distrae o prefiere la pantalla normal de Android Auto |
| Solo radares de tu carretera y sentido | Avisar de los de la carretera paralela hace que dejes de hacer caso a los avisos |
| Sin cuentas ni servidores propios | Privacidad y coste cero de mantenimiento |
| Avisos por defecto en «Solo lo gordo» | La primera versión avisaba de demasiadas cosas |

## Supuestos

- Las cámaras públicas de la DGT y del Gobierno Vasco seguirán publicando sus imágenes con el formato actual.
- Los servicios gratuitos de rutas y búsqueda (Valhalla, OSRM, Photon y Nominatim) seguirán disponibles para un uso pequeño.
- Hay coches que no dejarán mostrar las fotos con el coche en marcha. [POR CONFIRMAR en coches reales]

## Cuestiones abiertas

- ¿Cómo se ve el panel en pantallas de coche anchas (1920×720) y en las cuadradas?
- ¿Distrae la foto? Hace falta probarlo con conductores reales.
- ¿Cuánta batería y datos gasta en un viaje largo? [POR MEDIR]
- ¿Hace falta un servidor propio si muchos usuarios usan los servicios gratuitos de rutas?
- ¿Publicación en Google Play, y con qué nombre definitivo?
