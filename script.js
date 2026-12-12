document.querySelector("#order-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const name = form.elements.name.value.trim();
  const phone = form.elements.phone.value.trim();
  const message = form.elements.message.value.trim();
  const text = `Hello, my name is ${name}.\nMy phone number is ${phone}.\n\n${message}`;
  window.location.href = `https://wa.me/923346771224?text=${encodeURIComponent(text)}`;
});
