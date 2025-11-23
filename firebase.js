// ================================
// CARREGA FIREBASE COMPAT (obrigatório para GitHub Pages)
// ================================
document.write('<script src="https://www.gstatic.com/firebasejs/8.10.0/firebase-app.js"></script>');
document.write('<script src="https://www.gstatic.com/firebasejs/8.10.0/firebase-database.js"></script>');

// ================================
// CONFIG DO SEU FIREBASE
// ================================
const firebaseConfig = {
  apiKey: "AIzaSyA4mxV8XPkfT3J4sUpKoKvWJV_jv5FVFQ",
  authDomain: "horarios-eetepa-a2f6e.firebaseapp.com",
  databaseURL: "https://horarios-eetepa-a2f6e-default-rtdb.firebaseio.com",
  projectId: "horarios-eetepa-a2f6e",
  storageBucket: "horarios-eetepa-a2f6e.appspot.com",
  messagingSenderId: "115690572885",
  appId: "1:115690572885:web:b0656c2fa19997ca1488bd"
};

// ================================
// INICIALIZA Firebase DEPOIS DE CARREGAR AS BIBLIOTECAS
// ================================
window.addEventListener("load", () => {

  console.log("Inicializando Firebase...");
  
  firebase.initializeApp(firebaseConfig);

  // cria acesso global ao banco
  window.db = firebase.database();

  console.log("🔥 Firebase carregado com sucesso!", window.db);
});