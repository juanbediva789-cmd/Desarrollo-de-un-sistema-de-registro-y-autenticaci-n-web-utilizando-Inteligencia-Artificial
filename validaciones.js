const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const forms = document.querySelectorAll(".auth-form");

function setError(input, message) {
  const error = document.getElementById(`${input.id}-error`);
  input.setAttribute("aria-invalid", message ? "true" : "false");

  if (error) {
    error.textContent = message;
  }
}

function isEmailValid(input) {
  return emailPattern.test(input.value.trim());
}

function validateRequiredFields(form) {
  let firstInvalid = null;
  const fields = form.querySelectorAll("input[required]");

  fields.forEach((input) => {
    let message = "";

    if (input.type === "checkbox") {
      if (!input.checked) {
        message = "Debes aceptar el tratamiento de datos personales para continuar.";
      }
    } else if (!input.value.trim()) {
      message = "Este campo es obligatorio.";
    } else if (input.type === "email" && !isEmailValid(input)) {
      message = "Introduce un correo electrónico válido.";
    } else if (input.type === "password" && input.minLength > 0 && input.value.length < input.minLength) {
      message = `La contraseña debe tener al menos ${input.minLength} caracteres.`;
    }

    setError(input, message);
    if (message && !firstInvalid) {
      firstInvalid = input;
    }
  });

  const password = form.querySelector("#register-password");
  const confirmation = form.querySelector("#confirm-password");

  if (password && confirmation && confirmation.value && password.value !== confirmation.value) {
    const message = "Las contraseñas no coinciden.";
    setError(confirmation, message);
    firstInvalid = firstInvalid || confirmation;
  }

  return firstInvalid;
}

export function validateForm(form) {
  const firstInvalid = validateRequiredFields(form);
  if (firstInvalid) {
    firstInvalid.focus();
    return false;
  }

  return true;
}

forms.forEach((form) => {
  form.addEventListener("input", (event) => {
    const input = event.target;
    if (!(input instanceof HTMLInputElement)) {
      return;
    }

    if (input.type === "checkbox") {
      setError(input, input.checked ? "" : "Debes aceptar el tratamiento de datos personales para continuar.");
      return;
    }

    if (!input.required && input.type !== "email") {
      return;
    }

    let message = "";
    if (!input.value.trim() && input.required) {
      message = "Este campo es obligatorio.";
    } else if (input.type === "email" && input.value.trim() && !isEmailValid(input)) {
      message = "Introduce un correo electrónico válido.";
    } else if (input.type === "password" && input.minLength > 0 && input.value.length < input.minLength) {
      message = `La contraseña debe tener al menos ${input.minLength} caracteres.`;
    }
    setError(input, message);

    const confirmation = form.querySelector("#confirm-password");
    const password = form.querySelector("#register-password");
    if (confirmation && password && (input === confirmation || input === password) && confirmation.value) {
      setError(confirmation, password.value === confirmation.value ? "" : "Las contraseñas no coinciden.");
    }
  });
});

document.querySelectorAll("[data-toggle-password]").forEach((button) => {
  button.addEventListener("click", () => {
    const input = document.getElementById(button.dataset.togglePassword);
    if (!(input instanceof HTMLInputElement)) {
      return;
    }

    const isVisible = input.type === "text";
    input.type = isVisible ? "password" : "text";
    button.setAttribute("aria-pressed", String(!isVisible));
    button.setAttribute("aria-label", isVisible ? "Mostrar contraseña" : "Ocultar contraseña");
    input.focus();
  });
});
