"""Convert the design-canvas HTML (inline styles) into React/TSX components.

Usage: python3 tools/html2jsx.py part1.html part2.html popup.html
Writes components/sections/*.tsx and app/design.css (CSS pulled from <style> tags).
"""
import re
import sys
from pathlib import Path

from bs4 import BeautifulSoup, Comment, NavigableString, Tag

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "components" / "sections"

BLOBS = {
    "665ef60f7d62eaddb04fdfe2b59111b4": "/img/sphere.webp",
    "142f7c98a3f963779233d2fdd4a72089": "/img/glass-cube.webp",
    "75de8c649b45b2be4a70f5b37052300f": "/img/ivory-cube.webp",
    "268d90f6854bcece87199b9d75ccf767": "/img/star.webp",
    "420797b98cc9c239f8db0b5e0fdc9285": "/img/hero-bg.webp",
    "82fc9d2f3f5219c4d769383ceefa6eb4": "/img/logo.svg",
    "29d97b98225903522ec26308eafd78df": "/img/logo-light.svg",
    "9fe7488cde003de8db43ac99dc1816a2": "/img/cluster.webp",
}

SVG_ATTRS = {
    "viewbox": "viewBox",
    "preserveaspectratio": "preserveAspectRatio",
    "gradientunits": "gradientUnits",
    "gradienttransform": "gradientTransform",
    "patternunits": "patternUnits",
    "stddeviation": "stdDeviation",
    "clippathunits": "clipPathUnits",
}
SVG_TAGS = {'lineargradient': 'linearGradient', 'radialgradient': 'radialGradient', 'clippath': 'clipPath', 'fegaussianblur': 'feGaussianBlur', 'foreignobject': 'foreignObject', 'textpath': 'textPath'}
VOID = {"img", "br", "input", "hr", "meta", "source", "link"}
SVG_VOID = {"path", "circle", "rect", "line", "polyline", "polygon", "stop", "ellipse", "use"}


def fix_blobs(s: str) -> str:
    def rep(m):
        return BLOBS.get(m.group(1), m.group(0))
    return re.sub(r"/_blob/([0-9a-f]+)", rep, s)


def split_decls(style: str):
    out, buf, depth, q = [], "", 0, None
    for ch in style:
        if q:
            buf += ch
            if ch == q:
                q = None
            continue
        if ch in "'\"":
            q = ch
        elif ch == "(":
            depth += 1
        elif ch == ")":
            depth -= 1
        if ch == ";" and depth == 0:
            out.append(buf)
            buf = ""
        else:
            buf += ch
    out.append(buf)
    return [d.strip() for d in out if d.strip()]


def camel(prop: str) -> str:
    if prop.startswith("--"):
        return prop
    if prop.startswith("-webkit-"):
        prop = "Webkit-" + prop[len("-webkit-"):]
    elif prop.startswith("-moz-"):
        prop = "Moz-" + prop[len("-moz-"):]
    parts = prop.split("-")
    return parts[0] + "".join(p[:1].upper() + p[1:] for p in parts[1:])


def js_str(v: str) -> str:
    return '"' + v.replace("\\", "\\\\").replace('"', '\\"') + '"'


def style_obj(style: str) -> str:
    items = {}
    for d in split_decls(style):
        if ":" not in d:
            continue
        k, v = d.split(":", 1)
        k, v = k.strip().lower(), v.strip()
        if not k:
            continue
        items[camel(k)] = fix_blobs(v)  # later declarations win, like CSS
    if not items:
        return ""
    body = ", ".join(
        (js_str(k) if k.startswith("--") else k) + ": " + js_str(v) for k, v in items.items()
    )
    return "{{ " + body + " }}"


def attr_name(tag: str, name: str) -> str:
    if name == "class":
        return "className"
    if name == "for":
        return "htmlFor"
    if name == "tabindex":
        return "tabIndex"
    if name in SVG_ATTRS:
        return SVG_ATTRS[name]
    if name.startswith(("aria-", "data-")):
        return name
    if name in ("xmlns:xlink", "xml:space"):
        return ""
    if name == "xlink:href":
        return "href"
    if "-" in name:
        return camel(name)
    return name


def text_jsx(t: str) -> str:
    t = t.replace("&", "&amp;").replace("{", "&#123;").replace("}", "&#125;")
    t = t.replace("<", "&lt;").replace(">", "&gt;").replace("\u00a0", "&nbsp;")
    return t


def render(node, ind=0, styles=None) -> str:
    pad = "  " * ind
    if isinstance(node, Comment):
        return ""
    if isinstance(node, NavigableString):
        raw = str(node)
        if not raw.strip(" \n\t\r"):
            return pad + '{" "}' if raw and "\n" not in raw else ""
        lead = raw[:1] in (" ", "\n", "\t")
        trail = raw[-1:] in (" ", "\n", "\t")
        core = re.sub(r"[ \n\t\r]+", " ", raw.strip(" \n\t\r"))
        s = ('{" "}' if lead else "") + text_jsx(core) + ('{" "}' if trail else "")
        return pad + s
    assert isinstance(node, Tag)
    if node.name == "style":
        if styles is not None:
            styles.append(node.get_text())
        return ""
    if node.name == "script":
        return ""
    attrs = []
    for k, v in node.attrs.items():
        if isinstance(v, list):
            v = " ".join(v)
        n = attr_name(node.name, k)
        if not n:
            continue
        if k == "style":
            so = style_obj(v)
            if so:
                attrs.append(f"style={so}")
            continue
        if k in ("src", "href"):
            v = fix_blobs(v)
        if v == "" and k in ("checked", "disabled", "selected", "hidden", "required", "readonly"):
            attrs.append(f"{n}")
            continue
        attrs.append(f"{n}={js_str(v)}")
    if node.name == "img" and "alt" not in node.attrs:
        attrs.append('alt=""')
    tag = SVG_TAGS.get(node.name, node.name)
    open_ = f"<{tag}" + ("" if not attrs else " " + " ".join(attrs))
    if node.name in VOID or (node.name in SVG_VOID and not node.contents):
        return pad + open_ + " />"
    kids = [render(c, ind + 1, styles) for c in node.children]
    kids = [k for k in kids if k]
    if not kids:
        return pad + open_ + f"></{tag}>"
    return pad + open_ + ">\n" + "\n".join(kids) + "\n" + pad + f"</{tag}>"


def component(name: str, node: Tag, styles: list) -> str:
    jsx = render(node, 2, styles)
    return (
        "// Generated from the BornUp design canvas by tools/html2jsx.py, then edited by hand.\n"
        f"export default function {name}() {{\n  return (\n{jsx}\n  );\n}}\n"
    )


def body_of(path: str) -> Tag:
    s = Path(path).read_text()
    b = s[s.index("</helmet>") + 9 : s.index("</x-dc>")]
    return BeautifulSoup(b, "html.parser")


def helmet_css(path: str) -> str:
    s = Path(path).read_text()
    h = s[s.index("<helmet>") : s.index("</helmet>")]
    return "\n".join(re.findall(r"<style>(.*?)</style>", h, re.S))


def main():
    p1, p2, pop = sys.argv[1:4]
    OUT.mkdir(parents=True, exist_ok=True)
    styles = [helmet_css(p1), helmet_css(p2)]
    d1, d2 = body_of(p1), body_of(p2)
    root1 = d1.find("div")
    root2 = d2.find("div")
    print("ROOT1", root1.get("style"))
    print("ROOT2", root2.get("style"))
    main1 = root1.find("main", recursive=False)
    print("MAIN1", main1.get("style"))
    write = {}
    write["Header"] = root1.find("header", recursive=False)
    about_wrap = main1.find("div", recursive=False)
    write["About"] = about_wrap
    for sid, name in [("services", "Services"), ("cases", "Cases"), ("cta-cases", "CtaCases")]:
        write[name] = main1.find("section", id=sid)
    for sid, name in [("process", "Process"), ("reviews", "Reviews"), ("faq", "Faq"), ("start", "Start"), ("seo", "Seo")]:
        write[name] = root2.find("section", id=sid)
    write["Footer"] = root2.find("footer", recursive=False)
    dp = body_of(pop)
    write["PopupDesign"] = dp.find("div")
    styles.append(helmet_css(pop))
    for name, node in write.items():
        assert node is not None, name
        (OUT / f"{name}.tsx").write_text(component(name, node, styles))
    css = "\n\n".join(fix_blobs(s.strip()) for s in styles if s.strip())
    (ROOT / "app" / "design.css").write_text("/* Styles carried over from the design canvas. */\n" + css + "\n")
    print("main1 style:", main1.get("style"))


if __name__ == "__main__":
    main()
