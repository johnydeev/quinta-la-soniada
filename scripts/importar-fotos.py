import shutil
from pathlib import Path
from PIL import Image, ImageOps

ORIGEN = Path(r"C:\Users\jony\Desktop\imagenes la soniada")
DESTINO = Path(__file__).resolve().parent.parent / "src" / "assets" / "fotos"
P = "WhatsApp Image 2026-09-29 at "

MAPEO = {
    "pileta": [
        ("portada.jpeg", "pileta-con-escalera"),
        (P + "19.04.12 (2).jpeg", "pileta-y-glorieta"),
        (P + "19.04.11.jpeg", "glorieta-de-paja"),
        (P + "19.04.18 (1).jpeg", "glorieta-y-senderos"),
        (P + "19.04.07 (2).jpeg", "parque-pileta-y-glorieta"),
        (P + "19.04.14.jpeg", "pileta-al-atardecer"),
        (P + "19.04.08.jpeg", "vista-de-la-pileta"),
        (P + "19.04.19.jpeg", "glorieta-y-jardin"),
        (P + "19.04.11 (1).jpeg", "sendero-a-la-glorieta"),
        (P + "19.04.22 (1).jpeg", "glorieta-junto-a-la-pileta"),
    ],
    "quincho": [
        (P + "19.04.23 (1).jpeg", "quincho-con-mesa"),
        (P + "19.04.12.jpeg", "quincho-y-parrilla"),
        (P + "19.04.11 (2).jpeg", "parrilla"),
        (P + "19.04.12 (1).jpeg", "horno-de-barro"),
        (P + "19.04.28 (2).jpeg", "frente-del-quincho"),
        (P + "19.04.09 (1).jpeg", "quincho-y-jardin"),
        (P + "19.04.22 (3).jpeg", "galeria-del-quincho"),
        (P + "19.04.22.jpeg", "galeria-hacia-la-pileta"),
    ],
    "casa": [
        (P + "19.04.07 (1).jpeg", "patio-iluminado-de-noche"),
        (P + "19.04.17.jpeg", "comedor"),
        (P + "19.04.18.jpeg", "comedor-y-estufa-a-leña"),
        (P + "19.04.16 (2).jpeg", "living"),
        (P + "19.04.16 (1).jpeg", "cocina"),
        (P + "19.04.16.jpeg", "galeria-cerrada"),
        (P + "19.04.27.jpeg", "exterior-de-la-casa"),
        (P + "19.04.28 (1).jpeg", "frente-de-la-casa"),
        (P + "19.04.09.jpeg", "pergola"),
    ],
    "parque": [
        (P + "19.04.07 (3).jpeg", "parque-hacia-la-pileta"),
        (P + "19.04.08 (1).jpeg", "parque-con-juegos"),
        (P + "19.04.15 (1).jpeg", "cancha-de-voley"),
        (P + "19.04.15.jpeg", "red-de-voley"),
        (P + "19.04.15 (2).jpeg", "cancha-de-futbol"),
        (P + "19.04.26 (1).jpeg", "farol-y-canteros"),
        (P + "19.04.26 (2).jpeg", "arboleda"),
        (P + "19.04.27 (3).jpeg", "parque-arbolado"),
        (P + "19.04.24 (1).jpeg", "jardin"),
        (P + "19.04.25 (1).jpeg", "jardin-y-glorieta"),
        (P + "19.04.27 (4).jpeg", "rincon-del-parque"),
        (P + "19.04.28.jpeg", "frutales"),
    ],
}

for area, fotos in MAPEO.items():
    carpeta = DESTINO / area
    carpeta.mkdir(parents=True, exist_ok=True)
    for i, (origen, nombre) in enumerate(fotos, 1):
        shutil.copy2(ORIGEN / origen, carpeta / f"{i:02d}-{nombre}.jpeg")

shutil.copy2(ORIGEN / "portada.jpeg", DESTINO / "hero.jpeg")

og = ImageOps.fit(ImageOps.exif_transpose(Image.open(ORIGEN / "portada.jpeg")).convert("RGB"), (1200, 630))
og.save(DESTINO.parent.parent.parent / "public" / "og.jpg", quality=85)
print("ok")
