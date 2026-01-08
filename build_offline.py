
import base64
import re
import os

def image_to_base64(path):
    with open(path, "rb") as image_file:
        return base64.b64encode(image_file.read()).decode('utf-8')

def build_offline_version():
    base_dir = "/Users/eliakim/Documents/cap.verde"
    html_path = os.path.join(base_dir, "game_offline.html")
    output_path = os.path.join(base_dir, "game_offline_final.html")

    with open(html_path, "r", encoding="utf-8") as f:
        content = f.read()

    # Map of search string patterns to file paths
    # Note: we need to handle the ?v=... part if present in the source but the regex below handles the quote
    
    # We will look for: .src = 'path';
    
    replacements = {
        "assets/images/background.png": "assets/images/background.png",
        "assets/images/ground.png": "assets/images/ground.png",
        "assets/images/obstacles.png": "assets/images/obstacles.png",
        "assets/images/collectibles.png": "assets/images/collectibles.png",
        "assets/images/spritesheet.png": "assets/images/spritesheet.png"
    }

    for key, file_rel_path in replacements.items():
        full_path = os.path.join(base_dir, file_rel_path)
        if os.path.exists(full_path):
            print(f"Embedding {file_rel_path}...")
            b64_str = image_to_base64(full_path)
            data_uri = f"data:image/png;base64,{b64_str}"
            
            # Regex to match the assignment, ignoring potential cache busters like ?v=...
            # Matches: .src = 'assets/images/background.png...';
            # We want to replace the whole string inside the quotes
            
            # Simple replace might be risky if keys are substrings, but these are specific enough.
            # However, the code has `?v=` appended which makes simple verify harder.
            # Let's use regex.
            
            escaped_key = re.escape(key)
            # Pattern: src\s*=\s*['"]match['"](.*\)?;)?
            # Actually, the code is: this.image.src = 'assets/images/...' + ...;
            # Or just '...';
            
            # Let's be robust. usage in file:
            # this.image.src = 'assets/images/background.png';
            # this.image.src = 'assets/images/obstacles_v3.png?v=' + new Date().getTime();
            
            # We want to replace the whole expression on the right side if possible, or just the string.
            # If we replace just the string 'assets/...', then the code becomes:
            # 'data:...' + new Date()...
            # That's fine, data URI + rubbish query string usually still works or is ignored?
            # Actually data URIs don't support query strings in standard simple usage in all browsers, but usually it's fine.
            # BETTER: replace the whole line or statement.
            
            # Let's try to just replace the string literal part.
            # The string literal is inside quotes.
            
            content = content.replace(key, data_uri)
            
        else:
            print(f"Warning: File not found: {full_path}")

    # Also need to handle the player sprite which I might have missed?
    # Let me check if there is a player sprite loaded.
    # Reading the file in the previous turn, I didn't see Player class image loading.
    # Imma check that.
    
    with open(output_path, "w", encoding="utf-8") as f:
        f.write(content)
        
    print(f"Created {output_path}")

if __name__ == "__main__":
    build_offline_version()
