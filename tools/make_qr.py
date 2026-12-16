"""후르츠팡팡 QR 메뉴판 — QR 코드 이미지 생성기

사용법:  python3 tools/make_qr.py <메뉴판 주소> [출력 폴더]
예:      python3 tools/make_qr.py https://kebydays.github.io/fruitpangpang-menu/ ./qr

만드는 파일
  qr_code.png      QR만 (2000px, 디자인 작업용)
  qr_code.svg      QR만 (벡터, 크기 제한 없이 인쇄 가능)
  qr_sign_A6.png   매장 부착용 안내판 (A6 100×148mm, 300dpi)

필요한 패키지: reportlab, Pillow (인식 검사는 opencv-python이 있으면 자동 실행)
"""
import os
import sys

from PIL import Image, ImageDraw, ImageFont
from reportlab.graphics.barcode import qrencoder as q

INK = (59, 36, 22)          # 브라운
ORANGE = (243, 112, 33)     # 에르메스 오렌지 #F37021
PAPER = (255, 251, 244)
HERE = os.path.dirname(os.path.abspath(__file__))
LOGO = os.path.join(HERE, "..", "images", "logo.webp")
FONT = "/usr/share/fonts/opentype/noto/NotoSansCJK-{w}.ttc"
FACE = {"ja": 0, "ko": 1, "zh-CN": 2, "zh-TW": 3, "en": 1}


def matrix(data):
    """오류 보정 Q(약 25%): 코팅 반사나 약간의 오염에도 인식되도록."""
    for version in range(1, 41):
        try:
            qr = q.QRCode(version, q.QRErrorCorrectLevel.Q)
            qr.addData(data)
            qr.make()
            n = qr.getModuleCount()
            return [[bool(qr.isDark(r, c)) for c in range(n)] for r in range(n)]
        except Exception:
            continue
    raise ValueError("주소가 너무 깁니다")


def qr_image(m, px, quiet=4, fg=INK, bg=(255, 255, 255)):
    n = len(m) + quiet * 2
    cell = max(1, px // n)
    img = Image.new("RGB", (n * cell, n * cell), bg)
    d = ImageDraw.Draw(img)
    for r, row in enumerate(m):
        for c, dark in enumerate(row):
            if dark:
                x, y = (c + quiet) * cell, (r + quiet) * cell
                d.rectangle([x, y, x + cell - 1, y + cell - 1], fill=fg)
    return img


def qr_svg(m, quiet=4):
    n = len(m) + quiet * 2
    path = "".join(f"M{c + quiet},{r + quiet}h1v1h-1z"
                   for r, row in enumerate(m) for c, dark in enumerate(row) if dark)
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {n} {n}" shape-rendering="crispEdges">'
            f'<rect width="{n}" height="{n}" fill="#fff"/><path d="{path}" fill="#3B2416"/></svg>')


def font(size, lang="ko", weight="Bold"):
    return ImageFont.truetype(FONT.format(w=weight), size, index=FACE[lang])


def center(d, y, text, f, W, fill=INK):
    w = d.textlength(text, font=f)
    d.text(((W - w) / 2, y), text, font=f, fill=fill)


def sign(m):
    W, H = 1181, 1748                                   # A6 @ 300dpi
    img = Image.new("RGB", (W, H), ORANGE)
    d = ImageDraw.Draw(img)
    d.rounded_rectangle([36, 36, W - 36, H - 36], 48, outline=INK, width=5)

    y = 110
    if os.path.exists(LOGO):
        logo = Image.open(LOGO).convert("RGBA")
        logo.thumbnail((860, 300))
        img.paste(logo, ((W - logo.width) // 2, y), logo)
        y += logo.height + 40
    else:
        center(d, y, "후르츠팡팡", font(120, "ko", "Black"), W)
        y += 180

    f = font(44, "en", "Bold")
    label = "MENU  ·  메뉴"
    lw = d.textlength(label, font=f)
    d.line([(W / 2 - lw / 2 - 110, y + 30), (W / 2 - lw / 2 - 30, y + 30)], fill=INK, width=4)
    d.line([(W / 2 + lw / 2 + 30, y + 30), (W / 2 + lw / 2 + 110, y + 30)], fill=INK, width=4)
    center(d, y, label, f, W)
    y += 100

    qsize = 640
    qi = qr_image(m, qsize, quiet=3).resize((qsize, qsize), Image.NEAREST)
    box = (W - qsize) // 2
    d.rounded_rectangle([box - 30, y - 30, box + qsize + 30, y + qsize + 30], 36, fill=PAPER, outline=INK, width=4)
    img.paste(qi, (box, y))
    y += qsize + 80

    lines = [("ko", "QR을 찍고 언어를 선택하세요", 50, "Bold"),
             ("en", "Scan for the menu in your language", 40, "Bold"),
             ("zh-CN", "扫码查看中文菜单", 40, "Medium"),
             ("zh-TW", "掃碼查看中文菜單", 40, "Medium"),
             ("ja", "スキャンして日本語メニューへ", 40, "Medium")]
    for i, (lang, text, size, weight) in enumerate(lines):
        center(d, y, text, font(size, lang, weight), W)
        y += 74 if i == 0 else 58
    return img


def verify(path, url):
    try:
        import cv2
    except ImportError:
        return None
    im = cv2.imread(path)
    h, w = im.shape[:2]
    s = 800 / max(h, w)
    im = cv2.resize(im, (int(w * s), int(h * s)), interpolation=cv2.INTER_AREA)
    text, _, _ = cv2.QRCodeDetector().detectAndDecode(im)
    return text == url


def main():
    if len(sys.argv) < 2:
        print(__doc__)
        sys.exit(1)
    url = sys.argv[1]
    out = sys.argv[2] if len(sys.argv) > 2 else "."
    os.makedirs(out, exist_ok=True)
    m = matrix(url)
    qr_image(m, 2000).save(os.path.join(out, "qr_code.png"), dpi=(300, 300))
    with open(os.path.join(out, "qr_code.svg"), "w") as fh:
        fh.write(qr_svg(m))
    sign(m).save(os.path.join(out, "qr_sign_A6.png"), dpi=(300, 300))
    for name in ("qr_code.png", "qr_sign_A6.png"):
        ok = verify(os.path.join(out, name), url)
        print(f"{name}: {'인식 확인' if ok else ('검증 불가' if ok is None else '인식 실패')}")
    print("주소:", url)


if __name__ == "__main__":
    main()
