def process_image(path):
    try:
        img = Image.open(path)
        img = img.convert("RGBA")
        datas = img.getdata()
        
        # Get background color from top-left pixel
        bg_color = datas[0] # (r, g, b, a)
        print(f"File: {path}, Background Color: {bg_color}")
        
        newData = []
        for item in datas:
            # Check if pixel matches background color (with tolerance)
            # We check RGB, ignore A
            if abs(item[0] - bg_color[0]) < 10 and \
               abs(item[1] - bg_color[1]) < 10 and \
               abs(item[2] - bg_color[2]) < 10:
                newData.append((255, 255, 255, 0)) # Transparent
            else:
                newData.append(item)
        
        img.putdata(newData)
        img.save(path, "PNG")
        print(f"Processed Transparency: {path}")
    except Exception as e:
        print(f"Error processing {path}: {e}")

process_image("assets/images/spritesheet_v3.png")
process_image("assets/images/obstacles_v3.png")
process_image("assets/images/collectibles_v3.png")
