from pathlib import Path
import base64,json
destinos = {
    "Turquía": ["20.18.04 (2)", "22.11.15"],
    "Nieve": ["20.18.04", "22.13.40"],
    "Andorra": ["20.18.03 (5)", "20.18.03 (4)"],
    "Polonia": ["20.18.05 (3)"],
    "Lanzarote": ["20.18.05 (2)", "22.18.08"],
}
fixed = [Path(f"WhatsApp Image 2026-12-24 at {hora}.jpeg").read_bytes()
         for horas in destinos.values() for hora in horas]
assert len(set(fixed)) == 9
photos = list(dict.fromkeys(fixed + [p.read_bytes() for p in Path('.').glob('*.jpeg')]))
assert len(photos) >= 27
Path('index.html').write_text(Path('plantilla.html').read_text().replace('__STYLE__',Path('estilo.css').read_text()).replace('__ADVENTURE__',Path('aventura.js').read_text()).replace('__PHOTOS__',json.dumps(['data:image/jpeg;base64,'+base64.b64encode(p).decode() for p in photos])))
