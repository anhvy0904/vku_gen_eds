"""Đối chiếu tại máy. Không tạo bản sao nội dung tài liệu."""
from collections import Counter
from hashlib import sha256
from pathlib import Path
import json
import re
import sys
from xml.etree import ElementTree as ET
from zipfile import ZipFile

folder = Path(sys.argv[1])
dataset = (folder / "VKU_KTCT_du_lieu.json").read_bytes()
config = (Path(__file__).resolve().parents[1] / "src/course.ts").read_text("utf-8")
assert sha256(dataset).hexdigest() in config, "Unknown dataset version"
doc = json.loads(dataset)
with ZipFile(folder / doc["source"]) as file:
    tree = ET.fromstring(file.read("word/document.xml"))
w = "{http://schemas.openxmlformats.org/wordprocessingml/2006/main}"
pars = ["".join(t.text or "" for t in p.iter(w + "t"))
        for p in tree.find(w+"body").findall(w+"p")]
assert "11/2024" in pars[1]
assert len(pars) == 1238
assert [sum(1 for p in pars[a-1:b] if p.strip().startswith("-"))
        for a, b in [(5,14),(16,33),(35,39),(42,51),(53,63)]] == [9,16,5,7,9]
qs = doc["questions"]
assert [q["number"] for q in qs] == [*range(1,107), *range(111,161)]
assert len(set(q["id"] for q in qs)) == 156
assert Counter(q["status"] for q in qs) == {"unreviewed":133, "suggested":16, "needs_review":7}

def compact(x):
    return re.sub(r"\s+", "", x).lower()

for i,q in enumerate(qs):
    end = qs[i+1]["wordParagraph"]-1 if i+1<len(qs) else len(pars)
    block = compact(" ".join(pars[q["wordParagraph"]-1:end]))
    assert re.match(r"^(?:câu)?"+str(q["number"])+r"[.:]",block), q["number"]
    assert list(q["choices"]) == list("ABCD")
    expected = (r"(?:câu)?" + str(q["number"]) + r"[.:]" + re.escape(compact(q["stem"]))
                + "".join(k.lower() + r"\." + re.escape(compact(v))
                          for k,v in q["choices"].items()))
    assert re.fullmatch(expected, block), ("Question or option order mismatch",q["number"])
    if q["number"] == 154:
        assert "3.000.000" in q["stem"]
    if q["number"] in (153,156):
        assert q["context"]
audit = (Path(__file__).resolve().parents[1] / "src/review.ts").read_text("utf-8")
rows = audit.split("const audit = `")[1].split("`")[0].splitlines()
keys = {int(row.split()[0]):row.split()[3] for row in rows}
assert len(rows)==len(keys)==len(qs)
assert list(keys) == [q["number"] for q in qs], "Question order differs from Word"
assert [q["number"] for q in qs if q.get("answer") and keys[q["number"]]!=q["answer"]] == []
assert all(keys[q["number"]]=="?" for q in qs if q["status"]=="needs_review")
for q in qs:
    if q["number"]>=152:
        expected={153:120,154:600000,157:900,158:8,159:400,160:300000}.get(q['number'])
        if expected:
            value=str(expected) if expected<1000 else format(expected,',').replace(',','.')
            assert value in q['choices'][keys[q['number']]]
        else:
            assert keys[q["number"]]=="?"
for c in doc["chapters"]:
    path = folder/c["file"]
    assert sha256(path.read_bytes()).hexdigest() in config, c["id"]
print("OK: 46 topics, 156 stems, 624 options, 5 PDF fingerprints")
