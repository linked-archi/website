const sort = document.querySelector('#capability-sort');
const button = document.querySelector('#check-cards');
const response = sort.querySelector('output');
const hint = response.textContent;
const explanations = {
  engine: 'Pricing Engine is an application. What ability would survive replacing it?',
  quote: 'Calculating this quote is a single action. Find the ability that makes it possible.',
  team: 'Booking Domain Team names people. Which ability do those people support?'
};
button.hidden = false;
button.addEventListener('click', () => {
  const values = [...sort.querySelectorAll('input:checked')].map(item => item.value);
  const mistake = values.find(key => explanations[key]);
  response.textContent = values.length !== 3
    ? 'You selected ' + values.length + '. Choose exactly three abilities.'
    : mistake ? explanations[mistake]
    : 'All three fit. Try describing each one without using an application or department name.';
});
sort.addEventListener('change', () => response.textContent = hint);
sort.addEventListener('reset', () => response.textContent = hint);
