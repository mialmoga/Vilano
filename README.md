![Tres Vilanos cantando de noche](portada.jpg)

# Vilanos

De una semilla de diente de león nace un animalito de plumón, distinto cada vez.

**Jugar:** https://mialmoga.github.io/Vilanos/

| Burbujas | Lluvia | Noche | Legendario |
|---|---|---|---|
| ![Un Vilano rosa mira burbujas de jabón](capturas/burbujas.jpg) | ![Un Vilano se tapa con una hoja](capturas/lluvia.jpg) | ![Un Vilano morado bajo la luna](capturas/noche.jpg) | ![Un Vilano arcoíris con ojos de estrella](capturas/legendario.jpg) |

## Qué hacen

- **Nacen distintos.** Cada uno tiene 25 genes con dos copias, y todo él cabe en un código de 36 caracteres.
- **Comen** gomitas y gotas de rocío, y cada quien tiene su sabor favorito.
- **Bailan en pareja** y tienen un bebé que hereda de los dos. El álbum arma el árbol familiar.
- **Crecen** hasta llegar a viejitos con el pelaje metalizado.
- **Cantan** solos o en coro de hasta cuatro. La canción también se hereda.
- **Se mojan** con la lluvia, brincan en los charcos y se esponjan al secarse.
- **Cuidan un huerto** donde las gomitas se siembran y se cruzan.
- **Se visten** con lentes y gorritos.
- **Se regalan** en una tarjeta con ventana holográfica.
- **Viajan** de visita a [Monster Noises](https://github.com/mialmoga/Mono) y regresan con una maquinita, un recuerdo y un sello.

Aquí nadie pasa hambre, se enferma ni se muere.

## Cómo se juega

| Gesto | Qué hace |
|---|---|
| Un dedo sobre él | Lo acaricia |
| Un dedo fuera de él | Gira la vista. Muy de cerca, desde las orillas de la pantalla |
| Pellizcar | Acerca hacia donde pellizcas |
| Deslizar dos dedos a los lados | Gira, aunque estés encima de él |
| Deslizar dos dedos arriba o abajo | Recorre la vista |
| Tocar su maquinita, si ya viajó | Se pone a jugar o la suelta |
| Doble toque al pasto | Saca la tierrita del huerto |
| Tocar el arito de abajo | Saca o guarda el soplador de burbujas |
| Dejar el dedo en el arito, o soplarle al micrófono | Hace burbujas |

## Instalarlo

- **Android y computadora (Chrome o Edge):** en el álbum, hasta abajo, sale «Instalar en este dispositivo». También está en el menú del navegador.
- **iPhone y iPad (Safari):** Compartir → Agregar a inicio.

Después de abrirlo una vez con internet, funciona sin conexión.

## Privacidad

- El álbum se guarda solo en el navegador de cada quien. No hay cuentas ni anuncios, y el juego no manda datos a ningún servidor.
- El micrófono es opcional. Solo mide si estás soplando: no graba nada.
- Si se borran los datos del navegador, se borra el álbum. En el álbum hay un respaldo para copiar.

## Archivos

| Archivo | Qué es |
|---|---|
| `index.html` | Todo el juego |
| `lib/` | three.js r188 |
| `letras/` | Tipografías Delius y Delius Swash Caps |
| `sw.js` | Guarda el juego para abrirlo sin internet |
| `manifest.webmanifest` | Lo vuelve instalable |
| `iconos/`, `favicon.ico` | Iconos y pantallas de inicio por dispositivo |
| `portada.jpg` | Vista previa del enlace |
| `capturas/` | Imágenes del README y de la instalación |
| `.nojekyll` | Le dice a GitHub que sirva los archivos tal cual |

No hay nada que instalar ni compilar. Para probarlo en local hace falta un servidor, por ejemplo `python3 -m http.server`, porque el navegador no carga módulos desde un archivo suelto.

Usa WebGPU, y WebGL 2 donde no lo haya.

## Licencia

© 2026 Brujo. Todos los derechos reservados. Este proyecto **no** es de código abierto. Los detalles están en [LICENSE.txt](LICENSE.txt) y los créditos de terceros en [TERCEROS.txt](TERCEROS.txt).

Hecho por Brujo con Claude Opus 5.6.
