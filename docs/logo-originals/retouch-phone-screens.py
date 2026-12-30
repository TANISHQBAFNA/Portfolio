"""Corrects the mock data on the exported phone screens and boards, without Figma.
Each edit lifts the old words off their background, measures their font, and sets the new words in the same one.
Run from portfolio-latest: python3 docs/logo-originals/retouch-phone-screens.py [out folder] [screen ...]   (needs Playwright + Chrome, numpy, Pillow)
The originals are only read: the results get new names (OUT), because browsers cache the old ones."""
import base64, sys
import numpy as np
from PIL import Image, ImageDraw
from playwright.sync_api import sync_playwright

SRC = 'public/assets/img/sme/'
DEST = sys.argv[1] if len(sys.argv) > 1 else SRC
ONLY = sys.argv[2:]   # names of single screens
FONTS = {400: 'normal', 500: 'medium', 600: 'semibold', 700: 'bold'}
CSS = ''.join("@font-face{font-family:L;font-weight:%d;src:url(https://cdn.jsdelivr.net/npm/lato-font@3.0.0/fonts/lato-%s/lato-%s.woff2)}" % (w, n, n) for w, n in FONTS.items())


class Setter:
    def __init__(self, page):
        self.page, self.cache = page, {}
        page.set_content('<style>%s</style>' % CSS)
        for w in FONTS:
            assert page.evaluate("async w => (await document.fonts.load(w + ' 30px L')).length", w), 'font did not load'

    def ink(self, text, size, weight, spacing=0.0):
        """How much of each pixel the words cover, 0 to 1, with the empty edge kept at 40px left."""
        key = (text, size, weight, round(spacing, 3))
        if key not in self.cache:
            raw = self.page.evaluate("""([t, s, w, l]) => {
              const c = window.c || (window.c = new OffscreenCanvas(900, 160)), x = c.getContext('2d', { willReadFrequently: true })
              x.clearRect(0, 0, 900, 160); x.font = w + ' ' + s + 'px L'; x.letterSpacing = l + 'px'; x.fillText(t, 40, 100)
              const d = x.getImageData(0, 0, 900, 160).data; let out = ''
              for (let i = 3; i < d.length; i += 4) out += String.fromCharCode(d[i])
              return btoa(out) }""", [text, size, weight, spacing])
            self.cache[key] = np.frombuffer(base64.b64decode(raw), 'uint8').reshape(160, 900).astype(float) / 255
        return self.cache[key]


def box(a, at=0.25):
    ys, xs = np.where(a > at)
    return xs.min(), ys.min(), xs.max() + 1, ys.max() + 1


def lift(img, rect):
    """Takes the words out of rect. Returns their coverage and colour; the ground is redrawn from the rows above and below."""
    x0, y0, x1, y1 = rect
    old = img[y0:y1, x0:x1].copy()
    top, low = img[y0 - 2:y0, x0:x1].mean(0), img[y1:y1 + 2, x0:x1].mean(0)
    t = np.linspace(0, 1, y1 - y0)[:, None, None]
    ground = top[None] * (1 - t) + low[None] * t
    away = np.abs(old - ground).sum(2)
    ink = np.median(old[away >= np.percentile(away[away > 60], 80)], axis=0)
    way = ink - ground
    cover = np.clip(((old - ground) * way).sum(2) / (way ** 2).sum(2), 0, 1)
    img[y0:y1, x0:x1] = ground
    return cover, ink


def paint(img, cover, ink, x, y):
    h, w = cover.shape
    img[y:y + h, x:x + w] = img[y:y + h, x:x + w] * (1 - cover[..., None]) + ink * cover[..., None]


def match(setter, text, cover):
    """The size, weight and spacing that redraw the old words best."""
    bx0, by0, bx1, by1 = box(cover)
    want, best = cover[by0:by1, bx0:bx1], None
    _, ry0, _, ry1 = box(setter.ink(text, 60, 600))
    near = round(120 * (by1 - by0) / (ry1 - ry0)) / 2   # the height gives the size, to half a pixel or two
    for size in [near + d / 2 for d in range(-3, 4)]:
        for weight in FONTS:
            x0, _, x1, _ = box(setter.ink(text, size, weight))
            fitted = ((bx1 - bx0) - (x1 - x0)) / max(1, len(text) - 1)
            for spacing in {0.0, round(fitted, 3)}:   # 0 keeps joined letters (ti, fi) joined
                a = setter.ink(text, size, weight, spacing)
                x0, y0, x1, y1 = box(a)
                h, w = max(y1 - y0, by1 - by0), max(x1 - x0, bx1 - bx0)
                one, two = np.zeros((h, w)), np.zeros((h, w))
                one[:y1 - y0, :x1 - x0] = a[y0:y1, x0:x1]
                two[:by1 - by0, :bx1 - bx0] = want
                miss = np.abs(one - two).mean() + abs(spacing) * 0.01
                if best is None or miss < best[0]:
                    best = (miss, size, weight, spacing, y0)
    assert best[0] < 0.12, 'no size fits ' + text
    return best, (bx0, by0, bx1, by1)


def swap(img, setter, rect, old, new, anchor='l', then=None):
    """anchor: which side of the old words stays put. then: a rect to the right (the currency) that keeps its distance.
    anchor 'c' with then: both are centred again as a pair."""
    x0, y0, _, _ = rect
    tail = lift(img, then) if then else None
    cover, ink = lift(img, rect)
    (miss, size, weight, spacing, top), (bx0, by0, bx1, by1) = match(setter, old, cover)
    a = setter.ink(new, size, weight, spacing)
    nx0, _, nx1, _ = box(a)
    wide, was = nx1 - nx0, bx1 - bx0
    shift = wide - was
    left = x0 + bx0 + {'l': 0, 'c': -shift / 2, 'r': -shift}[anchor]
    ax, pad = nx0 - 3, 6
    a = a[max(0, top - pad):, ax:nx1 + 3]
    a = a[:np.where(a.max(1) > 0)[0].max() + 1]
    paint(img, a, ink, int(round(left)) - 3, y0 + by0 - min(pad, top))
    if tail:
        paint(img, tail[0], tail[1], then[0] + int(round(shift / 2 if anchor == 'c' else shift)), then[1])
    print('  %-28s -> %-30s %gpx %d, off by %.3f' % (old, new, size, weight, miss))


def phone(col, *r):
    """Rects were read off a contact sheet 1500 high; the screens are 1912."""
    k = 1912 / 1500
    return [int(round((r[0] - col) * k)), int(round(r[1] * k)), int(round((r[2] - col) * k)), int(round(r[3] * k))]


def cashflow(img, s, col, dy, total, earned, spent):
    swap(img, s, phone(col, 34 + col, 482 + dy, 285.5 + col, 526 + dy), '10,124,560.00', total, then=phone(col, 286 + col, 482 + dy, 356 + col, 526 + dy))
    swap(img, s, phone(col, 34 + col, 629 + dy, 189 + col, 662 + dy), '2,164,200.00', earned, then=phone(col, 189.6 + col, 629 + dy, 242 + col, 662 + dy))
    swap(img, s, phone(col, 323 + col, 629 + dy, 478 + col, 662 + dy), '1,058,400.00', spent, then=phone(col, 478.6 + col, 629 + dy, 530 + col, 662 + dy))


def home_1(img, s):
    cashflow(img, s, 0, 0, '68,450.00', '24,200.00', '15,750.00')
    swap(img, s, phone(0, 129, 978, 250, 1008), '12,000 AED', '1,200 AED', then=phone(0, 251, 978, 366, 1008))
    swap(img, s, phone(0, 34, 1126, 228, 1154), 'Wealth Platinum', 'Business Banking')


def home_2(img, s):
    cashflow(img, s, 710, 0, '106,211.00', '48,600.00', '31,900.00')
    for x, old, new in [(784, 'DB', 'LS'), (885, 'SB', 'MM'), (986, 'TB', 'SC'), (1087, 'NB', 'AK'), (1187, 'CB', 'BP')]:
        swap(img, s, phone(710, x - 27, 872, x + 27, 906), old, new, 'c')
    swap(img, s, phone(710, 839, 1135, 960, 1165), '12,000 AED', '1,200 AED', then=phone(710, 961, 1135, 1076, 1165))
    swap(img, s, phone(710, 744, 1295, 938, 1322), 'Wealth Platinum', 'Business Banking')


def home_3(img, s):
    swap(img, s, phone(1420, 1454, 806, 1648, 834), 'Wealth Platinum', 'Business Banking')
    swap(img, s, phone(1420, 1491, 1248, 1529, 1276), 'DB', 'OD', 'c')


def liquidity(img, s):
    # 106,211 is the balance the payroll screens already show. 136,211 + 72,000 + 12,000 = 220,211.
    swap(img, s, phone(0, 34, 438, 232, 466), 'Total Available Cash', 'Total Liquidity (incl. Credit)')
    swap(img, s, phone(0, 34, 484, 340, 541), '7,106,211.00', '220,211.00', then=phone(0, 341, 484, 424, 541))
    swap(img, s, phone(0, 60, 692, 288, 736), '2,700,211.00', '136,211.00', then=phone(0, 289, 692, 358, 736))
    swap(img, s, phone(0, 60, 808, 250, 844), '2,400,211.00', '106,211.00', then=phone(0, 251, 808, 308, 844))
    swap(img, s, phone(0, 348, 808, 513.5, 844), '300,000.00', '30,000.00', then=phone(0, 514.5, 808, 572, 844))
    swap(img, s, phone(0, 60, 971, 288, 1015), '1,720,000.00', '72,000.00', then=phone(0, 289, 971, 358, 1015))
    swap(img, s, phone(0, 129, 1091, 262, 1122), '720,000.00', '22,000.00', then=phone(0, 263, 1091, 314, 1122))
    swap(img, s, phone(0, 129, 1212, 283, 1243), '1,000,000.00', '50,000.00', then=phone(0, 284, 1212, 334, 1243))
    swap(img, s, phone(0, 60, 1371, 257, 1415), '120,211.00', '12,000.00', then=phone(0, 258, 1371, 327, 1415))
    x0, y0, x1, y1 = phone(0, 30, 1460, 660, 1500)   # the cut-off fourth card: three cards make the whole total
    img[y0:y1, x0:x1] = img[y0 - 3:y0 - 1, x0:x1].mean((0, 1))


def tasks(img, s):
    swap(img, s, phone(710, 756, 536, 796, 566), 'DB', 'OD', 'c')
    swap(img, s, phone(710, 820, 766, 1006, 794), 'REF89237842387', 'REF89237842391')
    swap(img, s, phone(710, 820, 1000, 1006, 1028), 'REF89237842387', 'REF89237842406')
    swap(img, s, phone(710, 744, 814, 911, 850), '106,211.00', '12,400.00', then=phone(710, 912, 814, 968, 850))


def add_user(img, s):
    swap(img, s, phone(1420, 1650, 1398, 1880, 1428), 'Continue to Functions', 'Continue to Permissions', 'c')


def close_up(value, new):
    def job(img, s):
        swap(img, s, (126, 170, 325, 216), value, new, 'c', then=(326, 170, 392, 216))
    return job


def liquidity_close_up(img, s):
    swap(img, s, (186, 134, 454, 176), 'Total Available Cash', 'Total Liquidity (incl. Credit)', 'c')
    swap(img, s, (70, 206, 459, 282), '7,106,211.00', '220,211.00', 'c', then=(460, 206, 572, 282))


def controls(img, s):
    swap(img, s, (200, 868, 402, 914), 'Add to Favourite', 'Add to Favorite')
    cover, ink = lift(img, (70, 389, 414, 417))   # ONE COLOUR: the U goes, the R moves into its place
    on = np.r_[False, cover.max(0) > 0.12, False]
    starts, ends = np.where(on[1:] & ~on[:-1])[0], np.where(~on[1:] & on[:-1])[0]
    u, last, end = starts[-2], starts[-1], ends[-1]
    letter = cover[:, last - 1:end + 1].copy()
    cover[:, u - 1:] = 0
    cover[:, u - 1:u - 1 + letter.shape[1]] = letter
    paint(img, cover, ink, 70, 389)


def tokens(img, s):
    # The third chain was toggle-on <- text-success <- success: true in tokens.css, but a text token filling a toggle.
    # Shown instead is another chain that is just as true there: input-field-chevron <- icon-brand <- brand-primary.
    for rect, old, new in [((459, 536, 606, 578), 'text-success', 'icon-brand'), ((797, 536, 912, 578), 'toggle-on', 'input-field-chevron')]:
        swap(img, s, rect, old, new)
    img[530:582, 104:300] = img[374:426, 104:300]   # brand-primary again
    for x in (62, 414, 752):   # the swatches of the row above
        img[538:574, x:x + 36] = img[382:418, x:x + 36]
    img[505:604, 1122:1476] = img[620, 1300]
    img[510:603, 1122:1470] = img[697:790, 1122:1470]   # the field of the row below
    swap(img, s, (1146, 535, 1322, 580), 'March salary', 'Operating Account')
    big = Image.new('L', (4 * 30, 4 * 30), 0)
    ImageDraw.Draw(big).line([(4 * 6, 4 * 10), (4 * 15, 4 * 19), (4 * 24, 4 * 10)], fill=255, width=12, joint='curve')
    paint(img, np.asarray(big.resize((30, 30), Image.LANCZOS)).astype(float) / 255, img[400, 80].copy(), 1420, 541)


JOBS = [('s04-grow-1-home-min', 's04-grow-1-home-3', home_1), ('s04-grow-2-home', 's04-grow-2-home-2', home_2),
        ('s04-grow-3-multi-entity', 's04-grow-3-multi-entity-2', home_3), ('s03-ch2-phone-liquidity', 's03-ch2-phone-liquidity-2', liquidity),
        ('s03-ch3-phone-mytask', 's03-ch3-phone-mytask-2', tasks), ('s05-access-roles', 's05-access-roles-2', add_user),
        ('s04-cash-earnings', 's04-cash-earnings-2', close_up('2,164,200.00', '24,200.00')), ('s04-cash-spendings', 's04-cash-spendings-2', close_up('1,058,400.00', '15,750.00')),
        ('s03-liquidity-total', 's03-liquidity-total-2', liquidity_close_up),
        ('ds-controls', 'ds-controls-2', controls), ('ds-controls-dark', 'ds-controls-dark-2', controls), ('ds-tokens', 'ds-tokens-2', tokens)]

if __name__ == '__main__':
    with sync_playwright() as pw:
        browser = pw.chromium.launch(channel='chrome')
        setter = Setter(browser.new_page(viewport={'width': 900, 'height': 160}))
        for name, out, job in [j for j in JOBS if not ONLY or j[1] in ONLY]:
            print(out)
            img = np.asarray(Image.open(SRC + name + '.webp').convert('RGB')).astype(float).copy()
            job(img, setter)
            Image.fromarray(img.round().clip(0, 255).astype('uint8')).save(DEST.rstrip('/') + '/' + out + '.webp', quality=92, method=6)
        browser.close()
