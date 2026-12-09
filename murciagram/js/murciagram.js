import {
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import {
  arrayRemove,
  arrayUnion,
  doc,
  getDoc,
  setDoc
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import { auth, db } from "./firebase-config.js";

/*
  "Me gusta" de MurciaGram
  - Con sesión iniciada: se guardan en Firestore, en usuarios/{uid} -> campo "meGusta" (array de ids de tarjeta).
  - Sin sesión: se guardan en el navegador (localStorage).
*/
const LOCAL_KEY = "murciagram:meGusta";

const session = document.getElementById("session");
const notice = document.getElementById("aviso");
const likeButtons = document.querySelectorAll(".btn-like");
const loggedOutMarkup = session.innerHTML; // enlaces a login/registro definidos en el HTML

let currentUser = null;
let liked = new Set();
let noticeTimer;

// Mientras Firebase comprueba la sesión, se oculta la zona de usuario para evitar parpadeos
session.dataset.state = "loading";

function showNotice(message) {
  notice.textContent = message;
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => { notice.textContent = ""; }, 7000);
}

function readLocalLikes() {
  try {
    const list = JSON.parse(localStorage.getItem(LOCAL_KEY) || "[]");
    return new Set(Array.isArray(list) ? list : []);
  } catch {
    return new Set();
  }
}

function writeLocalLikes() {
  try {
    localStorage.setItem(LOCAL_KEY, JSON.stringify([...liked]));
  } catch {
    showNotice("No se pudo guardar tu Me gusta en este navegador.");
  }
}

// Pinta el estado de todos los botones y reordena las tarjetas (.card.is-liked { order: -1 })
function renderLikes() {
  likeButtons.forEach((button) => {
    const card = button.closest(".card");
    const name = card.querySelector(".card__title").textContent.trim();
    const isLiked = liked.has(card.id);

    button.setAttribute("aria-pressed", String(isLiked));
    button.setAttribute(
      "aria-label",
      isLiked ? `Quitar Me gusta de ${name}` : `Marcar ${name} como Me gusta`
    );
    card.classList.toggle("is-liked", isLiked);
  });
}

// Zona de usuario de la cabecera (esquina superior derecha)
function renderSession(user, displayName) {
  session.replaceChildren();

  if (!user) {
    session.innerHTML = loggedOutMarkup;
  } else {
    const hello = document.createElement("span");
    hello.className = "session__user";
    hello.textContent = `Hola, ${displayName}`;

    const logout = document.createElement("button");
    logout.type = "button";
    logout.className = "btn-session";
    logout.textContent = "Cerrar sesión";
    logout.addEventListener("click", () => signOut(auth));

    session.append(hello, logout);
  }

  delete session.dataset.state;
}

onAuthStateChanged(auth, async (user) => {
  currentUser = user;

  if (!user) {
    liked = readLocalLikes();
    renderSession(null);
    renderLikes();
    return;
  }

  let displayName = user.email;
  liked = new Set();

  try {
    const snapshot = await getDoc(doc(db, "usuarios", user.uid));
    if (snapshot.exists()) {
      const data = snapshot.data();
      if (data.nombre) displayName = data.nombre;
      if (Array.isArray(data.meGusta)) liked = new Set(data.meGusta);
    }
  } catch (error) {
    console.warn("No se pudieron leer los datos del usuario:", error);
    showNotice("No se pudieron cargar tus Me gusta guardados. Revisa las reglas de Firestore.");
  }

  if (currentUser !== user) return; // la sesión cambió mientras se leían los datos
  renderSession(user, displayName);
  renderLikes();
});

likeButtons.forEach((button) => {
  button.addEventListener("click", async () => {
    const id = button.closest(".card").id;
    const makeLiked = !liked.has(id);

    // Respuesta inmediata en pantalla
    if (makeLiked) liked.add(id); else liked.delete(id);
    renderLikes();

    if (!currentUser) {
      writeLocalLikes();
      return;
    }

    try {
      await setDoc(
        doc(db, "usuarios", currentUser.uid),
        { meGusta: makeLiked ? arrayUnion(id) : arrayRemove(id) },
        { merge: true }
      );
    } catch (error) {
      console.error("No se pudo guardar el Me gusta:", error);
      // Se deshace el cambio para no mostrar algo que no está guardado
      if (makeLiked) liked.delete(id); else liked.add(id);
      renderLikes();
      showNotice("No se pudo guardar tu Me gusta en tu cuenta. Revisa las reglas de Firestore e inténtalo de nuevo.");
    }
  });
});
