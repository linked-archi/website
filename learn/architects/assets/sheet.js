const fields = Array.from(document.querySelectorAll('textarea'));
const worked = document.querySelector('#worked');
const drafts = new Map();
const mode = document.querySelector('#mode');
const hint = mode.textContent;
const printLabel = document.querySelector('#print-mode');
function update(field) {
  field.style.height = 'auto';
  field.style.height = field.scrollHeight + 4 + 'px';
  field.nextElementSibling.textContent = field.value;
}
function updateAll() {
  fields.forEach(update);
}
function displayExample() {
  for (const field of fields) {
    if (worked.checked) {
      drafts.set(field, field.value);
      field.value = field.dataset.example;
    } else {
      field.value = drafts.get(field) ?? '';
    }
    field.readOnly = worked.checked;
  }
  mode.textContent = worked.checked
    ? 'Read-only example. Switch it off to return to your sheet.'
    : hint;
  printLabel.textContent = worked.checked ? 'Worked example · Fictional VIO Group' : '';
  updateAll();
}
for (const field of fields) field.addEventListener('input', () => update(field));
worked.addEventListener('change', displayExample);
window.addEventListener('resize', updateAll);
window.addEventListener('beforeprint', updateAll);
window.addEventListener('pageshow', updateAll);
document.querySelector('#print').addEventListener('click', () => window.print());
document.querySelector('#save').addEventListener('click', () => {
  const title = worked.checked ? 'Impact review · Fictional VIO Group' : 'Impact review';
  const lines = fields.map(field => field.labels[0].textContent + '\n' + (field.value.trim() || '___________________'));
  const credit = worked.checked
    ? 'Adapted from VIO Group by Linked.Archi · https://github.com/linked-archi/sample-models/tree/main/integrated/vio · CC BY-SA 4.0 https://creativecommons.org/licenses/by-sa/4.0/'
    : 'Review sheet · Linked.Archi';
  const copy = [title, ...lines, credit].join('\n\n');
  const url = URL.createObjectURL(new Blob([copy + '\n'], {type:'text/plain;charset=utf-8'}));
  const link = document.createElement('a');
  link.href = url;
  link.download = worked.checked ? 'vio-impact-review.txt' : 'impact-review.txt';
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
});
worked.checked = false;
updateAll();
