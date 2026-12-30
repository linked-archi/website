const catalogue = document.querySelector('#catalogue');
function showSources() {
  const included = catalogue.checked;
  document.querySelector('.map').classList.toggle('single', !included);
  for (const row of document.querySelectorAll('.extra')) row.hidden = !included;
  document.querySelector('#result').textContent = included ? '5 applications' : '3 applications';
  document.querySelector('#explain').textContent = included
    ? 'The catalogue adds two dependencies to the three in the architecture model.'
    : 'The architecture model links three applications to the service. Add the catalogue to compare.';
}
catalogue.addEventListener('change', showSources);
window.addEventListener('pageshow', showSources);
showSources();
