from PIL import Image, ImageOps, ImageDraw
import glob, os, math

files = sorted(glob.glob(r"public\images\*.jpeg"))
thumb_w, thumb_h = 180, 120
cols = 6
for start in range(0, len(files), 24):
    batch = files[start:start + 24]
    rows = math.ceil(len(batch) / cols)
    sheet = Image.new("RGB", (cols * thumb_w, rows * (thumb_h + 28)), "white")
    draw = ImageDraw.Draw(sheet)
    for i, filename in enumerate(batch):
        image = Image.open(filename).convert("RGB")
        image = ImageOps.fit(image, (thumb_w, thumb_h), method=Image.Resampling.LANCZOS)
        x = (i % cols) * thumb_w
        y = (i // cols) * (thumb_h + 28)
        sheet.paste(image, (x, y))
        draw.text((x + 4, y + thumb_h + 4), os.path.basename(filename), fill="black")
    sheet.save(os.path.join("public", "images", f"contact-sheet-{start // 24 + 1}.jpg"))
