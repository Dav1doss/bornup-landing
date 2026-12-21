"""Re-generate the section components that changed on the design canvas.

python3 tools/sync_design.py PART1.html PART2.html
Regenerates About, Services (with hover animations), Cases, CtaCases, Reviews, Faq, Footer
and app/design.css. Hero, Process, Start (form) and Seo are hand-maintained and left alone.
"""
import re
import sys
from pathlib import Path

from bs4 import BeautifulSoup

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "tools"))
sys.path.insert(0, "/home/claude/ux")
import html2jsx as H  # noqa: E402
import svc_anim  # noqa: E402

OUT = ROOT / "components" / "sections"
p1, p2 = sys.argv[1], sys.argv[2]
d1, d2 = H.body_of(p1), H.body_of(p2)
root1 = d1.find("div")
main1 = root1.find("main", recursive=False)
root2 = d2.find("div")

styles = [H.helmet_css(p1), H.helmet_css(p2)]

# Services: tag illustration parts so they animate on hover (canvas variant A).
svc = main1.find("section", id="services")
soup_s = BeautifulSoup(str(svc), "html.parser")
svc_anim.tag(soup_s, "A")
svc = soup_s.find("section")
svc["class"] = (svc.get("class") or []) + ["ax-sec"]
styles.append(svc_anim.CSS_COMMON + ".ax-sec .svc-card:not(:hover) [class*=\"ax-\"] { animation: none !important; }\n" + svc_anim.CSS_A)

nodes = {
    "About": main1.find("div", recursive=False),
    "Services": svc,
    "Cases": main1.find("section", id="cases"),
    "CtaCases": main1.find("section", id="cta-cases"),
    "Reviews": root2.find("section", id="reviews"),
    "Faq": root2.find("section", id="faq"),
    "Footer": root2.find("footer", recursive=False),
}
for name, node in nodes.items():
    assert node is not None, name
    (OUT / f"{name}.tsx").write_text(H.component(name, node, styles))

css = "\n\n".join(H.fix_blobs(s.strip()) for s in styles if s.strip())
(ROOT / "app" / "design.css").write_text("/* Styles carried over from the design canvas. */\n" + css + "\n")
print("synced", ", ".join(nodes))
