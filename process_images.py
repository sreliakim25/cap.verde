from PIL import Image
import os

def process_image(path, is_spritesheet=False):
    try:
        img = Image.open(path)
        img = img.convert("RGBA")
        datas = img.getdata()
        
        newData = []
        for item in datas:
            # Check if pixel is white (or close to it)
            if item[0] > 230 and item[1] > 230 and item[2] > 230:
                newData.append((255, 255, 255, 0)) # Transparent
            else:
                newData.append(item)
        
        img.putdata(newData)
        
        # If it's the sprite sheet, we crop the text out.
        # Original has 2 rows and text. Let's crop to just the first row of sprites.
        # Assuming roughly: Top 50px is text? Bottom half is duplicate?
        # Let's try to auto-crop to bounding box of non-transparent pixels, 
        # BUT we want to keep the grid alignment.
        
        # Heuristic: Cut off the top 40 pixels (text) and keep height of 64px?
        # Or just crop to the first row. Use bbox of the green pixels?
        
        if is_spritesheet:
            # Crop top 50 pixels (remove header text)
            # And limit height to standard sprite height ~80px?
            # Let's crop: (0, 40, width, 120) - estimating
            # Better: Let's clean the text (black pixels) too?
            # Text is usually black/dark. Character is green.
            
            # Simple approach: Crop the top quarter.
            # Img size check
            w, h = img.size
            # Crop to: (0, 40, w, h/2) - take top row, skip header
            box = (0, 50, w, int(h/2))
            img = img.crop(box)
            
        img.save(path, "PNG")
        print(f"Processed: {path}")
    except Exception as e:
        print(f"Error processing {path}: {e}")

process_image("assets/images/spritesheet.png", is_spritesheet=True)
process_image("assets/images/obstacles.png")
process_image("assets/images/collectibles.png")
