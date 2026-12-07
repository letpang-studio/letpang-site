"""홈 첫 화면 장면에 쓰는 그림을 public/home/ 에 WebP로 만든다.

실행: python3 design/home-hero/build.py  (Pillow 필요)

이미지는 img/ 폴더가 우선이고, 없으면 왁뿌팝 장난감 폴더에서 찾는다.
캐릭터는 모든 모습(정면·감은 눈·옆·뒤)을 같은 배율로, 발이 바닥에 닿게 맞춘다.
"""
import os, re
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
IMG = os.path.join(HERE, "img")
TOYS = os.path.join(HERE, "../../public/toys/wakppop")
OUT = os.path.join(HERE, "../../public/home")
PREFIX = "squishy-studio-20261025--"
VIEWS = ("", "-blink", "-side", "-back")


def find(stem):
    for folder in (IMG, TOYS):
        for ext in ("png", "webp", "jpg"):
            path = os.path.join(folder, f"{stem}.{ext}")
            if os.path.exists(path):
                return path


def trimmed(path):
    im = Image.open(path).convert("RGBA")
    # 눈에 안 보이는 옅은 픽셀(지운 그림자 자국)은 빼고, 실제로 보이는 몸 기준으로 자른다. 안 그러면 발이 땅에서 뜬다.
    return im.crop(im.getchannel("A").point(lambda v: 255 if v > 128 else 0).getbbox())


def character(stem):
    """한 캐릭터의 모든 모습을 같은 크기의 정사각 캔버스에, 아래 가운데 정렬로 돌려준다."""
    views = {}
    for v in VIEWS:
        if p := find(stem + v):
            views[v] = (trimmed(p), Image.open(p).width)
    front_w = views[""][1] if "" in views else None
    for v, (im, w) in views.items():   # 원본 캔버스 크기가 다르면(나중에 따로 만든 옆모습 등) 정면 기준으로 맞춘다
        if front_w and w != front_w:
            im = im.resize((round(im.width * front_w / w), round(im.height * front_w / w)), Image.LANCZOS)
        views[v] = im
    ref = views.get("-blink")
    if ref and "" in views and abs(views[""].height - ref.height) > 4:  # 정면만 다른 캔버스에서 만든 경우
        f = ref.height / views[""].height
        views[""] = views[""].resize((round(views[""].width * f), ref.height), Image.LANCZOS)
    side = max(max(im.size) for im in views.values())
    out = {}
    for v, im in views.items():
        canvas = Image.new("RGBA", (side, side), (0, 0, 0, 0))
        canvas.paste(im, ((side - im.width) // 2, side - im.height))
        out[stem + v + ".webp"] = canvas
    return out


# 소파 그림(1536×1024)에서 두 캐릭터를 따로 움직이려고 손으로 딴 윤곽
POPO = [(292,255),(315,200),(365,150),(415,102),(478,66),(545,56),(605,76),(665,106),(708,158),(750,198),(776,262),(764,305),(748,420),(730,520),(738,585),(708,625),(684,662),(684,765),(652,815),(580,817),(540,775),(520,805),(468,817),(406,795),(396,720),(418,652),(376,632),(346,604),(326,560),(340,518),(326,420),(296,312)]
CONI = [(752,300),(735,430),(724,500),(742,562),(786,604),(838,642),(848,662),(822,722),(822,784),(858,815),(942,817),(977,774),(990,744),(1000,794),(1040,817),(1112,810),(1146,762),(1139,700),(1114,652),(1164,604),(1204,542),(1219,470),(1204,400),(1199,330),(1174,258),(1124,192),(1052,146),(970,131),(888,146),(818,186),(772,248)]


def duo():
    """소파(두 캐릭터를 지운 것)와 캐릭터 조각들을 같은 캔버스로 돌려준다."""
    from PIL import ImageDraw, ImageFilter
    front = Image.open(find("sofa-duo")).convert("RGBA")
    blink = Image.open(find("sofa-duo-blink")).convert("RGBA")
    masks = {}
    for name, poly in (("popo", POPO), ("coni", CONI)):
        m = Image.new("L", front.size, 0)
        ImageDraw.Draw(m).polygon(poly, fill=255)
        masks[name] = m
    union = Image.composite(masks["popo"], masks["coni"], masks["popo"]).filter(ImageFilter.MaxFilter(5))
    sofa = front.copy(); px = sofa.load(); um = union.load()
    for y in range(front.height):   # 캐릭터 자리를 양옆 소파 색으로 메운다(기울 때 뒤가 비치지 않게)
        x = 0
        while x < front.width:
            if not um[x, y]:
                x += 1; continue
            x0 = x
            while x < front.width and um[x, y]: x += 1
            left, right = px[max(0, x0 - 4), y], px[min(front.width - 1, x + 3), y]
            if left[3] < 128: left = right
            if right[3] < 128: right = left
            for i in range(x0, x):
                f = (i - x0) / max(1, x - x0 - 1)
                px[i, y] = tuple(round(left[c] + (right[c] - left[c]) * f) for c in range(4))
    sofa = Image.composite(sofa.filter(ImageFilter.GaussianBlur(5)), sofa, union)
    box = front.getchannel("A").point(lambda v: 255 if v > 128 else 0).getbbox(); side = max(box[2] - box[0], box[3] - box[1])

    def canvas(im):
        im = im.crop(box); c = Image.new("RGBA", (side, side), (0, 0, 0, 0))
        c.paste(im, ((side - im.width) // 2, side - im.height)); return c

    out = {"sofa-duo.webp": canvas(sofa)}
    for name, m in masks.items():
        soft = m.filter(ImageFilter.GaussianBlur(1.5))
        for suffix, source in (("", front), ("-blink", blink)):
            cut = source.copy(); cut.putalpha(Image.composite(source.getchannel("A"), Image.new("L", front.size, 0), soft))
            out[f"duo-{name}{suffix}.webp"] = canvas(cut)
    return out


# 장면이 쓰는 그림 이름. 캐릭터는 -blink, -side, -back 그림이 있으면 함께 만든다.
STEMS = [
    "ball-real-cotton-candy",
    "ball-real-perlite-lavender",
    "ball-real-perlite-lemon",
    "ball-real-perlite-peach",
    "bg-hills",
    "cat",
    "gacha",
    "gacha-machine",
    "hangul",
    "hanja",
    "japanese",
    "sofa-duo",
    "squishy-studio-20261025--baby-seal",
    "squishy-studio-20261025--cloud-soft",
    "squishy-studio-20261025--frog-mochi",
    "squishy-studio-20261025--lemon-duck",
    "squishy-studio-20261025--marshmallow",
    "squishy-studio-20261025--panda-mochi",
    "squishy-studio-20261025--peach-hamster",
    "squishy-studio-20261025--penguin-soft",
    "squishy-studio-20261025--shiba-bun",
    "squishy-studio-20261025--strawberry-bunny",
    "squishy-studio-20261025--strawberry-mushroom",
    "squishy-studio-20261025--whale-soft",
    "travel",
    "wakppu-new-20261025--starlight-unicorn",
    "wakppu-shapes--bear-v1",
    "wakppu-shapes--star-v2",
]

images, missing = {}, []
for stem in STEMS:
    path = find(stem)
    if not path:
        missing.append(stem)
    elif stem.startswith("bg-"):
        images[stem + ".webp"] = Image.open(path).convert("RGB")
    elif stem == "sofa-duo":
        images.update(duo())
    else:
        images.update(character(stem))


def size_and_quality(name):
    stem = re.sub(r"(-blink|-side|-back)?\.webp$", "", name)
    if stem.startswith("bg-"):
        return 1920, 82
    if "duo" in stem:   # 두 캐릭터와 소파가 한 장이라 더 크게
        return 1000, 88
    main = os.path.exists(os.path.join(IMG, stem + ".png"))
    return (720, 90) if main else (480, 90)


os.makedirs(OUT, exist_ok=True)
for name, im in images.items():
    size, quality = size_and_quality(name)
    im = im.copy()
    im.thumbnail((size, size), Image.LANCZOS)
    im.save(os.path.join(OUT, name), "WEBP", quality=quality)
print(len(images), "images; missing:", missing or "none")
