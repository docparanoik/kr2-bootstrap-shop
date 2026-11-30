const filters = document.querySelector('#catalog-filters');
const purposeField = document.querySelector('#filter-purpose');
const resetButton = document.querySelector('#reset-filters');
const catalogCount = document.querySelector('#catalog-count');
const products = document.querySelectorAll('#catalog-models [data-purpose]');

const requestedPurpose = new URLSearchParams(window.location.search).get('purpose');
const hasRequestedPurpose = Array.from(purposeField.options).some((option) => option.value === requestedPurpose);

if (hasRequestedPurpose) {
  purposeField.value = requestedPurpose;
}

function updateCatalog() {
  const purpose = purposeField.value;
  let visibleCount = 0;

  for (const product of products) {
    const matchesPurpose = purpose === '' || product.dataset.purpose === purpose;
    product.hidden = !matchesPurpose;
    visibleCount += Number(matchesPurpose);
  }

  catalogCount.textContent = `Показано моделей: ${visibleCount} из ${products.length}.`;
}

purposeField.addEventListener('change', updateCatalog);
resetButton.addEventListener('click', () => {
  purposeField.value = '';
  updateCatalog();
});

updateCatalog();
filters.hidden = false;
