"""Build optional static study content locally, never submit files to a service."""
from hashlib import sha256
from pathlib import Path
import json
import sys

def digest(data):
    return sha256(data).hexdigest()

root = Path(__file__).resolve().parents[1]
folder = Path(sys.argv[1])
out = root / "private" / "materials" / "ktct-v2"
out.mkdir(parents=True, exist_ok=True)
config = (root / "src/course.ts").read_text("utf-8")
audit = (root / "src/review.ts").read_text("utf-8").split("const audit = `")[1].split("`")[0]
numbers = [int(s.split()[0]) for s in audit.splitlines() if s.split()[3] in "ABCD"]
dataset = (folder / "VKU_KTCT_du_lieu.json").read_bytes()
assert digest(dataset) in config
doc = json.loads(dataset)
fields = ["id", "number", "wordParagraph", "stem", "choices", "context"]
qs = [{k:q[k] for k in fields if k in q} for q in doc["questions"] if q["number"] in numbers]
assert [q["number"] for q in qs] == numbers
package = json.dumps(qs, ensure_ascii=False, separators=(",",":")).encode("utf-8")
(out/"questions.json").write_bytes(package)
print(len(qs), "verified questions", digest(package),flush=True)
if "--slides" in sys.argv:
    import pypdfium2 as pdf
    pages = {}
    for c in doc["chapters"]:
        data = (folder / c["file"]).read_bytes()
        assert digest(data) in config
        book = pdf.PdfDocument(data)
        assert len(book) == c["pageCount"]
        dest = out / str(c["id"])
        dest.mkdir(exist_ok=True)
        for i, page in enumerate(book,1):
            path = dest / f"{i}.webp"
            img = page.render(scale=2048/page.get_width()).to_pil()
            img.save(path,format="WEBP",quality=91,method=4)
            pages[path.relative_to(out).as_posix()] = digest(path.read_bytes())
        print("C",c["id"],len(book),"pages",flush=True)
    manifest = json.dumps(pages,separators=(",",":")).encode()
    (out/"slides.json").write_bytes(manifest)
    print(len(pages),"slides",digest(manifest))
