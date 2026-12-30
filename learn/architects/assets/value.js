const calculator = document.querySelector('#calculator');
const inputs = [...calculator.querySelectorAll('input')];
const balance = calculator.querySelector('#balance');
const totals = calculator.querySelector('#totals');
const recovery = calculator.querySelector('#recovery');
const format = new Intl.NumberFormat('en-GB');
const hours = n => format.format(n) + (n === 1 ? ' staff-hour' : ' staff-hours');

function updateEstimate() {
  const invalid = inputs.find(field => !field.validity.valid);
  if (invalid) {
    balance.textContent = invalid.id === 'reviews'
      ? 'Enter a whole number of reviews from 1 to 9,999.'
      : 'Enter each time from 0 to 9,999 hours in quarter-hour increments.';
    totals.textContent = recovery.textContent = '';
    return;
  }
  const [usual, reuse, setup, reviews] = inputs.map(field => field.valueAsNumber);
  const difference = usual - reuse;
  const net = difference * reviews - setup;
  balance.textContent = net === 0 ? 'Both approaches take the same time.'
    : hours(Math.abs(net)) + (net > 0 ? ' freed' : ' extra with reuse');
  totals.textContent = hours(usual * reviews) + ' as usual. '
    + hours(reuse * reviews + setup) + ' with reuse, including setup.';
  if (difference < 0) {
    recovery.textContent = 'Each repeat review adds ' + hours(-difference) + '.';
  } else if (setup === 0) {
    recovery.textContent = 'There is no setup time to recover.';
  } else if (difference === 0) {
    recovery.textContent = 'Repeat reviews leave the setup time unrecovered.';
  } else {
    recovery.textContent = 'Setup time is recovered by the end of review '
      + format.format(Math.ceil(setup / difference)) + '.';
  }
}

calculator.addEventListener('input', updateEstimate);
calculator.querySelector('#restore').addEventListener('click', () => {
  for (const field of inputs) field.value = field.defaultValue;
  updateEstimate();
});
window.addEventListener('pageshow', updateEstimate);
updateEstimate();
calculator.hidden = false;
