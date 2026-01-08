from PIL import Image
import os

files = [
    "assets/images/spritesheet_v3.png",
    "assets/images/obstacles_v3.png"
]

for f in files:
    try:
        img = Image.open(f)
        img = img.convert("RGBA")
        pixels = img.load()
        # Check Top Left (Background?)
        tl = pixels[0,0]
        # Check Center (Sprite?)
        w, h = img.size
        c = pixels[int(w/2), int(h/2)]
        
        print(f"File: {f}")
        print(f"  TopLeft: {tl}")
        print(f"  Center:  {c}")
        
    except Exception as e:
        print(f"Error reading {f}: {e}")
