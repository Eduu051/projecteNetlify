// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDq3ZOXP_cu7DQyLx87RDgTp5jC3a6BBiQ",
  authDomain: "projectenetlify.firebaseapp.com",
  projectId: "projectenetlify",
  storageBucket: "projectenetlify.firebasestorage.app",
  messagingSenderId: "309269214378",
  appId: "1:309269214378:web:437f2fa81e516622e44cd3",
  measurementId: "G-SKQT0LBLWX"
};

// Firebase config (la tuya)
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

const gamesRef = db.collection("games");

// DOM
const form = document.getElementById("game-form");
const nameInput = document.getElementById("game-name");
const hoursInput = document.getElementById("game-hours");
const statusInput = document.getElementById("game-status");
const gameList = document.getElementById("game-list");

// Añadir juego
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  await gamesRef.add({
    name: nameInput.value,
    hours: Number(hoursInput.value),
    status: statusInput.value,
    createdAt: firebase.firestore.FieldValue.serverTimestamp()
  });

  form.reset();
});

// Render en tiempo real
gamesRef.orderBy("createdAt", "desc").onSnapshot(snapshot => {
  gameList.innerHTML = "";

  snapshot.forEach(doc => {
    const game = doc.data();
    const li = document.createElement("li");
    li.className = `game ${game.status}`;

    li.innerHTML = `
      <div>
        <strong>${game.name}</strong>
        <span>${game.hours}h</span>
      </div>

      <select>
        <option value="jugando" ${game.status === "jugando" ? "selected" : ""}>Jugando</option>
        <option value="terminado" ${game.status === "terminado" ? "selected" : ""}>Terminado</option>
        <option value="abandonado" ${game.status === "abandonado" ? "selected" : ""}>Abandonado</option>
      </select>

      <button>❌</button>
    `;

    // Cambiar estado
    li.querySelector("select").addEventListener("change", (e) => {
      gamesRef.doc(doc.id).update({ status: e.target.value });
    });

    // Borrar
    li.querySelector("button").addEventListener("click", () => {
      gamesRef.doc(doc.id).delete();
    });

    gameList.appendChild(li);
  });
});
