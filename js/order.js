const orderForm = document.querySelector('#order-form');
const modelField = document.querySelector('#order-model');
const submitButton = orderForm.querySelector('button[type="submit"]');
const confirmationElement = document.querySelector('#order-confirmation');
const confirmation = new bootstrap.Modal(confirmationElement);
const confirmedModel = document.querySelector('#confirmed-model');

const requestedModel = new URLSearchParams(window.location.search).get('model');
const hasRequestedModel = Array.from(modelField.options).some((option) => option.value === requestedModel);

if (hasRequestedModel) {
  modelField.value = requestedModel;
}

orderForm.addEventListener('submit', (event) => {
  event.preventDefault();
  confirmedModel.textContent = modelField.selectedOptions[0].textContent.trim();
  confirmation.show();
});

confirmationElement.addEventListener('hidden.bs.modal', () => {
  submitButton.focus();
});

submitButton.disabled = false;
