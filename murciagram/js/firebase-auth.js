import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import {
  addDoc,
  collection,
  doc,
  serverTimestamp,
  setDoc
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import { auth, db } from "./firebase-config.js";
import { validateForm } from "./validaciones.js";

// Página de MurciaGram a la que se vuelve tras iniciar sesión o registrarse
const HOME_PAGE = "index.html";

const registerForm = document.getElementById("register-form");
const loginForm = document.getElementById("login-form");

const authErrorMessages = {
  "auth/email-already-in-use": "Ya existe una cuenta con ese correo electrónico.",
  "auth/invalid-email": "El correo electrónico no tiene un formato válido.",
  "auth/weak-password": "La contraseña no cumple los requisitos de seguridad de Firebase.",
  "auth/invalid-credential": "El correo o la contraseña no son correctos.",
  "auth/user-not-found": "No existe una cuenta con ese correo electrónico.",
  "auth/wrong-password": "El correo o la contraseña no son correctos.",
  "auth/too-many-requests": "Se han realizado demasiados intentos. Espera un momento e inténtalo de nuevo.",
  "auth/network-request-failed": "No se pudo conectar con Firebase. Comprueba tu conexión e inténtalo de nuevo.",
  "auth/operation-not-allowed": "El método de correo y contraseña no está habilitado en Firebase Authentication.",
  "auth/configuration-not-found": "Firebase Authentication no está activado en el proyecto (en la consola, pulsa «Comenzar» en Authentication).",
  "auth/invalid-api-key": "La apiKey de firebase-config.js no es válida.",
  "auth/api-key-not-valid.-please-pass-a-valid-api-key.": "La apiKey de firebase-config.js no es válida.",
  "auth/user-disabled": "Esta cuenta está deshabilitada."
};

function showStatus(id, message, type) {
  const status = document.getElementById(id);
  status.textContent = message;
  status.classList.toggle("form-status--success", type === "success");
  status.classList.toggle("form-status--error", type === "error");
}

function getErrorMessage(error) {
  if (authErrorMessages[error.code]) {
    return authErrorMessages[error.code];
  }

  if (error.code === "permission-denied" || error.code === "firestore/permission-denied") {
    return "Firebase rechazó la operación. Comprueba las reglas de seguridad de Firestore.";
  }

  console.error("Error de Firebase:", error);
  const code = error && error.code ? ` (${error.code})` : "";
  return `No se pudo completar la operación${code}. Inténtalo de nuevo más tarde.`;
}

function setSubmitting(form, isSubmitting, label) {
  const button = form.querySelector('button[type="submit"]');
  if (!button.dataset.defaultLabel) {
    button.dataset.defaultLabel = button.textContent.trim();
  }
  button.disabled = isSubmitting;
  button.textContent = isSubmitting ? label : button.dataset.defaultLabel;
}

if (registerForm) {
  registerForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    showStatus("register-status", "", "");

    if (!validateForm(registerForm)) {
      return;
    }

    const formData = new FormData(registerForm);
    const email = String(formData.get("correo")).trim();
    const password = String(formData.get("contrasena"));
    setSubmitting(registerForm, true, "Creando cuenta...");

    try {
      const credential = await createUserWithEmailAndPassword(auth, email, password);
      const user = credential.user;

      try {
        await setDoc(doc(db, "usuarios", user.uid), {
          nombre: String(formData.get("nombre")).trim(),
          apellidos: String(formData.get("apellidos")).trim(),
          email: user.email,
          fechaNacimiento: String(formData.get("fecha_nacimiento")),
          telefono: String(formData.get("telefono") || "").trim(),
          direccion: String(formData.get("direccion")).trim(),
          fechaRegistro: serverTimestamp()
        });
      } catch (error) {
        showStatus(
          "register-status",
          `La cuenta se creó en Authentication, pero no se pudieron guardar los datos en Firestore. ${getErrorMessage(error)}`,
          "error"
        );
        return;
      }

      registerForm.reset();
      showStatus("register-status", "Cuenta creada y datos guardados correctamente. Entrando en MurciaGram...", "success");
      // Firebase ya ha iniciado sesión con la cuenta nueva
      setTimeout(() => window.location.assign(HOME_PAGE), 1500);
    } catch (error) {
      showStatus("register-status", getErrorMessage(error), "error");
    } finally {
      setSubmitting(registerForm, false, "");
    }
  });
}

if (loginForm) {
  loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    showStatus("login-status", "", "");

    if (!validateForm(loginForm)) {
      return;
    }

    const formData = new FormData(loginForm);
    const email = String(formData.get("correo")).trim();
    const password = String(formData.get("contrasena"));
    setSubmitting(loginForm, true, "Iniciando sesión...");

    try {
      const credential = await signInWithEmailAndPassword(auth, email, password);

      try {
        await addDoc(collection(db, "accesos"), {
          uid: credential.user.uid,
          email: credential.user.email,
          fechaAcceso: serverTimestamp()
        });
      } catch (error) {
        // El inicio de sesión ya es válido: si falla el registro del acceso no bloqueamos al usuario
        console.warn("No se pudo registrar el acceso en Firestore:", error);
      }

      loginForm.reset();
      showStatus("login-status", "Has iniciado sesión correctamente. Entrando en MurciaGram...", "success");
      window.location.assign(HOME_PAGE);
    } catch (error) {
      showStatus("login-status", getErrorMessage(error), "error");
    } finally {
      setSubmitting(loginForm, false, "");
    }
  });
}
