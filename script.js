const form = document.querySelector('#calorie-form');
const errorMessage = document.querySelector('#form-error');
const placeholder = document.querySelector('#results-placeholder');
const content = document.querySelector('#results-content');

const calories = (value) => Math.round(value / 10) * 10;

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const age = Number(document.querySelector('#age').value);
  const height = Number(document.querySelector('#height').value);
  const weight = Number(document.querySelector('#weight').value);
  const activity = Number(document.querySelector('#activity').value);
  const gender = document.querySelector('input[name="gender"]:checked').value;

  if (!age || !height || !weight || age < 13 || age > 100 || height < 100 || height > 250 || weight < 30 || weight > 300) {
    errorMessage.textContent = 'Please enter realistic values: age 13–100, height 100–250 cm, weight 30–300 kg.';
    return;
  }

  errorMessage.textContent = '';
  const bmr = gender === 'male'
    ? (10 * weight) + (6.25 * height) - (5 * age) + 5
    : (10 * weight) + (6.25 * height) - (5 * age) - 161;
  const maintain = calories(bmr * activity);
  document.querySelector('#maintain-calories').textContent = maintain.toLocaleString();
  document.querySelector('#lose-light').textContent = calories(maintain - 275).toLocaleString();
  document.querySelector('#lose-fast').textContent = calories(maintain - 550).toLocaleString();
  document.querySelector('#gain-light').textContent = calories(maintain + 275).toLocaleString();
  placeholder.classList.add('hidden');
  content.classList.remove('hidden');
});
