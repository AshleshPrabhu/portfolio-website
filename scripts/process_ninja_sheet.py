from pathlib import Path

import numpy as np
from PIL import Image


ROOT = Path(__file__).resolve().parents[1]
SHEET = ROOT / "public" / "scene" / "ninja-sheet.png"
OUTPUTS = (
    ("ninja-idle.webp", (0, 0, 425, 756)),
    ("ninja-dash.webp", (420, 0, 860, 756)),
    ("ninja-slash.webp", (850, 0, 1344, 756)),
)


def smoothstep(edge0: float, edge1: float, value: np.ndarray) -> np.ndarray:
    t = np.clip((value - edge0) / (edge1 - edge0), 0, 1)
    return t * t * (3 - 2 * t)


def remove_green(image: Image.Image) -> Image.Image:
    rgb = np.asarray(image.convert("RGB"), dtype=np.float32)
    green_excess = rgb[:, :, 1] - np.maximum(rgb[:, :, 0], rgb[:, :, 2])
    keyed = (rgb[:, :, 1] > rgb[:, :, 0] * 1.08) & (
        rgb[:, :, 1] > rgb[:, :, 2] * 1.08
    )
    alpha = np.where(keyed, 1 - smoothstep(7, 38, green_excess), 1)

    screen = np.array([74, 122, 83], dtype=np.float32)
    foreground = np.divide(
        rgb - screen * (1 - alpha[:, :, None]),
        np.maximum(alpha[:, :, None], 0.04),
    )
    foreground = np.clip(foreground, 0, 255)
    foreground[alpha == 0] = 0
    rgba = np.dstack((foreground.astype(np.uint8), (alpha * 255).astype(np.uint8)))
    return Image.fromarray(rgba)


def main() -> None:
    if not SHEET.exists():
        raise FileNotFoundError(f"Expected the source sprite sheet at {SHEET}")

    sheet = Image.open(SHEET).convert("RGB")
    keyed_sheet = remove_green(sheet)
    for name, bounds in OUTPUTS:
        pose = keyed_sheet.crop(bounds)
        alpha = pose.getchannel("A")
        bbox = alpha.point(lambda value: 255 if value > 8 else 0).getbbox()
        if bbox is None:
            raise ValueError(f"No visible ninja pose found in {name}")
        pose = pose.crop(bbox)
        destination = SHEET.parent / name
        pose.save(destination, "WEBP", quality=92, method=6)
        print(f"{destination.name}: {pose.width}x{pose.height}, {destination.stat().st_size} bytes")


if __name__ == "__main__":
    main()
