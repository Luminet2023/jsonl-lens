from pathlib import Path

root = Path(__file__).resolve().parents[1]
for name in ["index.html", "styles.css", "app.js"]:
    path = root / name
    assert path.exists(), f"缺少文件: {name}"

content = "\n".join((root / name).read_text(encoding="utf-8") for name in ["index.html", "styles.css", "app.js"])
assert 'JSONL Lens' in content
assert 'parseJSONL' in content
assert 'navigator.clipboard' in content
assert '#fields' in content
print("smoke ok")
