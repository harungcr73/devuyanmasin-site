# en/ sayfalarını Türkçe sayfalardaki data-en karşılıklarından üretir: python araclar.py
import re, html, pathlib
K = pathlib.Path(__file__).parent
def cevir(yol):
    s = (K / yol).read_text(encoding="utf8")
    def meta(m):
        e = m.group(0); d = re.search(r' data-en="([^"]*)"', e).group(1)
        return re.sub(r' data-en="[^"]*"', "", re.sub(r'content="[^"]*"', lambda _: 'content="%s"' % d, e, count=1))
    s = re.sub(r'<meta [^>]*data-en="[^>]*>', meta, s)
    s = re.sub(r'<(\w+)([^>]*?) data-en="([^"]*)"([^>]*)>[^<]*</\1>', lambda m: "<%s%s%s>%s</%s>" % (m[1], m[2], m[4], m[3], m[1]), s)
    def etiket(m):
        e = m.group(0); d = re.search(r' data-en-label="([^"]*)"', e).group(1); e = re.sub(r' data-en-label="[^"]*"', "", e)
        return re.sub(r'(aria-label|alt)="[^"]*"', lambda q: '%s="%s"' % (q[1], d), e, count=1)
    s = re.sub(r'<\w+[^>]*data-en-label="[^>]*>', etiket, s)
    u = "/" + yol.replace("index.html", ""); T = "https://devuyanmasin.vercel.app"
    s = s.replace('<html lang="tr">', '<html lang="en">').replace('rel="canonical" href="%s%s"' % (T, u), 'rel="canonical" href="%s/en%s"' % (T, u)).replace('og:url" content="%s%s"' % (T, u), 'og:url" content="%s/en%s"' % (T, u))
    s = s.replace("/assets/shots/tr_", "/assets/shots/en_").replace("og_tr.jpg", "og_en.jpg").replace('"name":"Dev Uyanmasın!","alternateName":["Don\'t Wake the Giant: Village"', '"name":"Don\'t Wake the Giant: Village","alternateName":["Dev Uyanmasın!"')
    s = s.replace('"description":"Uyuyan bir devin göbeğinde köy kurduğun strateji oyunu: 32 gece, 8 dev, 13 muska."', '"description":"A strategy game where you build a village on a sleeping giant: 32 nights, 8 giants, 13 charms."').replace('"url":"%s/"' % T, '"url":"%s/en/"' % T)
    for a in ("destek", "gizlilik"): s = s.replace('href="/%s/"' % a, 'href="/en/%s/"' % a)
    s = s.replace('class="brand" href="/"', 'class="brand" href="/en/"').replace('href="/" class="ev"', 'href="/en/" class="ev"')
    s = re.sub(r'(id="dil" href=")[^"]*(" hreflang=")en(" lang=")en"', lambda m: m[1] + u + m[2] + "tr" + m[3] + 'tr"', s)
    s = re.sub(r'<!--tr-->.*?<!--/tr-->', "", s, flags=re.S).replace("<!--en", "").replace("en-->", "")
    kalan = re.findall(r'data-en[^>]{0,60}', s); assert not kalan, kalan
    o = K / "en" / yol; o.parent.mkdir(parents=True, exist_ok=True); o.write_text(s, encoding="utf8", newline="\n"); print("en/" + yol)
for y in ("index.html", "destek/index.html", "gizlilik/index.html"): cevir(y)
