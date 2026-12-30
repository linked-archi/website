const all = selector => Array.from(document.querySelectorAll(selector));
const one = selector => document.querySelector(selector);
const lessons = all('.lesson');
const steps = all('.steps a');
function showStep(moveFocus) {
  const panel = lessons.find(el => el.id === location.hash.slice(1)) || lessons[0];
  for (const lesson of lessons) lesson.hidden = lesson !== panel;
  for (const link of steps) {
    if (link.hash === '#' + panel.id) link.setAttribute('aria-current', 'step');
    else link.removeAttribute('aria-current');
  }
  if (moveFocus) {
    panel.querySelector('h2').focus({preventScroll:true});
    one('.steps').scrollIntoView({block:'start'});
  }
}
function filterResults() {
  const appsOnly = one('#apps').checked;
  const extraOnly = one('#extra').checked;
  for (const row of all('.process')) row.hidden = appsOnly;
  for (const row of all('.shared')) row.hidden = extraOnly;
  one('#first-count').textContent = appsOnly
    ? 'Three applications to compare with the catalogue. The two processes still need a business test.'
    : 'Five links include three applications and two business processes.';
  one('#second-count').textContent = extraOnly
    ? 'Add Nordic Market IT and the Data Platform Team. The architecture model alone misses these two connections.'
    : 'Five applications appear in the catalogue. Three of these dependencies also appear in the architecture model.';
}
function explain() {
  const outcome = {
    date:'A date records the plan. It leaves open whether an agent can still assign a seat in April.',
    journey:'This tests the business task. Ask the agent to confirm the allocation and the service team to check the old service received no call during the test.',
    live:'A running service may have no customers yet. Check which service the booking agent actually reaches.'
  };
  one('#feedback').textContent = outcome[one('input[name="check"]:checked')?.value] || 'Choose a check to see what it would establish.';
}
one('#apps').addEventListener('change', filterResults);
one('#extra').addEventListener('change', filterResults);
for (const input of all('.choices input')) input.addEventListener('change', explain);
one('#restart').addEventListener('click', () => {
  for (const field of all('.lesson input')) field.checked = false;
  for (const box of all('details')) box.open = false;
  filterResults();
  explain();
});
function restore() {
  filterResults();
  explain();
  showStep(false);
}
window.addEventListener('hashchange', () => showStep(true));
window.addEventListener('pageshow', restore);
restore();
