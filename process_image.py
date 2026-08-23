import io
import sys
from PIL import Image
try:
    from rembg import remove
    REMBG_AVAILABLE = True
except ImportError:
    REMBG_AVAILABLE = False

def process():
    input_path = 'd:/gokul-portfolio/public/images/gokul-profile.jpg'
    output_path = 'd:/gokul-portfolio/public/images/gokul-profile-hd.png'
    
    # 1. Open original image
    img = Image.open(input_path)
    print(f"Original size: {img.size}")
    
    # 2. Upscale (2x) with Lanczos
    new_size = (img.size[0] * 2, img.size[1] * 2)
    img_up = img.resize(new_size, Image.Resampling.LANCZOS)
    print(f"Upscaled size: {new_size}")
    
    # 3. Remove background if possible
    if REMBG_AVAILABLE:
        print("Removing background...")
        img_up = remove(img_up)
    else:
        print("rembg not available, saving as is")
        
    # Save as PNG
    img_up.save(output_path, 'PNG')
    print(f"Saved to {output_path}")

if __name__ == '__main__':
    process()
