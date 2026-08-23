import io
import sys
from PIL import Image

def process():
    input_path = 'd:/gokul-portfolio/public/images/gokul-profile.jpg'
    output_path = 'd:/gokul-portfolio/public/images/gokul-profile-hd.jpg'
    
    img = Image.open(input_path)
    # Upscale 2x with Lanczos
    new_size = (img.size[0] * 2, img.size[1] * 2)
    img_up = img.resize(new_size, Image.Resampling.LANCZOS)
    img_up.save(output_path, 'JPEG', quality=95)
    print(f"Saved to {output_path}")

if __name__ == '__main__':
    process()
