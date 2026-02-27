const form = document.querySelector(".feedback-form");
const localStorageKey = "feedback-form-state";

let formData = { email: "", message: "" };

const savedData = localStorage.getItem(localStorageKey);
if (savedData) {
        formData = JSON.parse(savedData);
        form.elements.email.value = formData.email || "";
        form.elements.message.value = formData.message || "";
}

form.addEventListener("input", (evt) => {
  formData[evt.target.name] = evt.target.value.trim();
  localStorage.setItem(localStorageKey, JSON.stringify(formData));
});

form.addEventListener("submit", (evt) => {
  evt.preventDefault();
  
  if (formData.email === "" || formData.message === "") {
    return alert("Fill please all fields");
  }

  console.log(formData);
  
  localStorage.removeItem(localStorageKey);
  formData = { email: "", message: "" };
  form.reset();
});
