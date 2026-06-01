const fileInput = document.querySelector("#file");
const queryInput = document.querySelector("#query");
const fields = document.querySelector("#fields");
const output = document.querySelector("#output");
const exportButton = document.querySelector("#export");
let rows = [];
let selectedField = "";

function parseJSONL(text) {
  return text.split(/\r?\n/).filter(Boolean).map((line, index) => {
    try { return JSON.parse(line); }
    catch (error) { return { _line: index + 1, _error: error.message, raw: line }; }
  });
}

function render() {
  const query = queryInput.value.toLowerCase();
  const filtered = rows.filter(row => {
    const haystack = JSON.stringify(selectedField ? row[selectedField] : row).toLowerCase();
    return haystack.includes(query);
  });
  output.textContent = filtered.map(row => JSON.stringify(row, null, 2)).join("\n");
}

function renderFields() {
  const keys = [...new Set(rows.flatMap(row => Object.keys(row)))].sort();
  fields.innerHTML = "";
  ["", ...keys].forEach(key => {
    const button = document.createElement("button");
    button.textContent = key || "全部字段";
    button.onclick = () => { selectedField = key; render(); };
    fields.appendChild(button);
  });
}

fileInput.addEventListener("change", async () => {
  const file = fileInput.files[0];
  rows = parseJSONL(await file.text());
  renderFields();
  render();
});
queryInput.addEventListener("input", render);
exportButton.addEventListener("click", () => navigator.clipboard.writeText(output.textContent));
