/*console.log("APP JS CARREGADO!");

// IMPORTS FIREBASE
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
    getAuth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    GoogleAuthProvider,
    signInWithPopup,
    signOut,
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
    getFirestore,
    collection,
    addDoc,
    getDocs,
    onSnapshot
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";


// API KEY DO GEMINI 
const API_KEY = "AIzaSyDXLHpWxjweDPIdHfBvXRfx7ch9ho7Amd4";

// FUNÇÃO GEMINI
async function gemini(prompt) {
    const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=${API_KEY}`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                contents: [{
                    parts: [{
                        text: prompt
                    }]
                }]
            })
        }
    );

    if (!response.ok) {
        const erro = await response.text();
        throw new Error(`Erro na API Gemini: ${response.status} → ${erro}`);
    }

    const data = await response.json();
    return data.candidates[0].content.parts[0].text;
}



// CONFIG REAL DO FIREBASE
const firebaseConfig = {
    apiKey: "AIzaSyCCd2oc_8L8lYBaxqVuPXMl-0DmP_8vTMA",
    authDomain: "meu-projeto-e3de1.firebaseapp.com",
    projectId: "meu-projeto-e3de1",
    storageBucket: "meu-projeto-e3de1.firebasestorage.app",
    messagingSenderId: "775679667832",
    appId: "1:775679667832:web:9ec9074dbca81d07d3478d",
    measurementId: "G-5XX1H8V40X"
};

// Firebase
const appFB = initializeApp(firebaseConfig);
const auth = getAuth(appFB);
const db = getFirestore(appFB);


// ELEMENTOS HTML
const email = document.getElementById("email");
const password = document.getElementById("password");
const signup = document.getElementById("signup");
const signin = document.getElementById("signin");
const googleBtn = document.getElementById("google-signin");
const signoutBtn = document.getElementById("signout");

const firestoreCard = document.getElementById("firestore-card");
const itemInput = document.getElementById("item-input");
const addItem = document.getElementById("add-item");
const fetchItems = document.getElementById("fetch-items");
const listenItems = document.getElementById("listen-items");
const stopListen = document.getElementById("stop-listen");
let unsubscribe = null;

const aiCard = document.getElementById("ai-card");
const aiInput = document.getElementById("ai-input");
const aiBtn = document.getElementById("ai-generate");
const aiOutput = document.getElementById("ai-output");


// AUTH STATE
onAuthStateChanged(auth, user => {
    if (user) {
        firestoreCard.style.display = "block";
        aiCard.style.display = "block";
        signoutBtn.classList.remove("hidden");
    } else {
        firestoreCard.style.display = "none";
        aiCard.style.display = "none";
        signoutBtn.classList.add("hidden");
    }
});


// AUTH FUNÇÕES
signup.addEventListener("click", async () => {
    await createUserWithEmailAndPassword(auth, email.value, password.value);
    alert("Conta criada!");
});

signin.addEventListener("click", async () => {
    await signInWithEmailAndPassword(auth, email.value, password.value);
    alert("Entrou!");
});

googleBtn.addEventListener("click", async () => {
    const provider = new GoogleAuthProvider();
    await signInWithPopup(auth, provider);
});

signoutBtn.addEventListener("click", async () => {
    await signOut(auth);
});


// FIRESTORE
addItem.addEventListener("click", async () => {
    await addDoc(collection(db, "itens"), {
        texto: itemInput.value,
        criado: new Date()
    });
});

fetchItems.addEventListener("click", async () => {
    const snap = await getDocs(collection(db, "itens"));
    render(snap.docs.map(d => d.data()));
});

listenItems.addEventListener("click", () => {
    unsubscribe = onSnapshot(collection(db, "itens"), snap => {
        render(snap.docs.map(d => d.data()));
    });

    listenItems.classList.add("hidden");
    stopListen.classList.remove("hidden");
});

stopListen.addEventListener("click", () => {
    if (unsubscribe) unsubscribe();
    stopListen.classList.add("hidden");
    listenItems.classList.remove("hidden");
});

function render(lista) {
    document.getElementById("items-list").innerHTML =
        lista.map(i => `<p>${i.texto}</p>`).join("");
}


// IA - GEMINI
aiBtn.addEventListener("click", async () => {
    const prompt = aiInput.value.trim();
    if (!prompt) return;

    aiOutput.innerHTML = "<p>Gerando resposta...</p>";

    try {
        const text = await gemini(prompt);
        aiOutput.innerHTML = `<p>${text}</p>`;
    } catch (err) {
        aiOutput.innerHTML = `<p style="color:red">Erro: ${err}</p>`;
    }
});
*/

// app.js — versão corrigida
console.log("APP JS CARREGADO!");

// IMPORTS FIREBASE
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
    getAuth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    GoogleAuthProvider,
    signInWithPopup,
    signOut,
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
    getFirestore,
    collection,
    addDoc,
    getDocs,
    onSnapshot
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// Chave Gemini (Gerative Language API)
const GEMINI_API_KEY = "AIzaSyDXLHpWxjweDPIdHfBvXRfx7ch9ho7Amd4";

// Função para chamar o Gemini (endpoint v1)
async function gemini(prompt) {
    const url = `https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`;

    const resp = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }]
        })
    });

    if (!resp.ok) {
        const txt = await resp.text();
        throw new Error(`Erro na API Gemini: ${resp.status} → ${txt}`);
    }

    const json = await resp.json();

    if (json.candidates && json.candidates[0] && json.candidates[0].content && json.candidates[0].content.parts && json.candidates[0].content.parts[0]) {
        return json.candidates[0].content.parts[0].text;
    }
    throw new Error('Resposta Gemini em formato inesperado');
}

// FIREBASE CONFIG
const firebaseConfig = {
    apiKey: "AIzaSyCCd2oc_8L8lYBaxqVuPXMl-0DmP_8vTMA",
    authDomain: "meu-projeto-e3de1.firebaseapp.com",
    projectId: "meu-projeto-e3de1",
    storageBucket: "meu-projeto-e3de1.firebasestorage.app",
    messagingSenderId: "775679667832",
    appId: "1:775679667832:web:9ec9074dbca81d07d3478d",
    measurementId: "G-5XX1H8V40X"
};

// INITIALIZE FIREBASE
const appFB = initializeApp(firebaseConfig);
const auth = getAuth(appFB);
const db = getFirestore(appFB);

// ELEMENTOS HTML
const email = document.getElementById("email");
const password = document.getElementById("password");
const signup = document.getElementById("signup");
const signin = document.getElementById("signin");
const googleBtn = document.getElementById("google-signin");
const signoutBtn = document.getElementById("signout");

const firestoreCard = document.getElementById("firestore-card");
const itemInput = document.getElementById("item-input");
const addItem = document.getElementById("add-item");
const fetchItems = document.getElementById("fetch-items");
const listenItems = document.getElementById("listen-items");
const stopListen = document.getElementById("stop-listen");
let unsubscribe = null;

const aiCard = document.getElementById("ai-card");
const aiInput = document.getElementById("ai-input");
const aiBtn = document.getElementById("ai-generate");
const aiOutput = document.getElementById("ai-output");

// AUTH STATE
onAuthStateChanged(auth, user => {
    if (user) {
        firestoreCard.style.display = "block";
        aiCard.style.display = "block";
        signoutBtn.classList.remove("hidden");
    } else {
        firestoreCard.style.display = "none";
        aiCard.style.display = "none";
        signoutBtn.classList.add("hidden");
    }
});

// AUTH HANDLERS
signup.addEventListener("click", async () => {
    try {
        await createUserWithEmailAndPassword(auth, email.value, password.value);
        alert("Conta criada!");
    } catch (e) { alert('Erro ao criar conta: ' + e); }
});

signin.addEventListener("click", async () => {
    try {
        await signInWithEmailAndPassword(auth, email.value, password.value);
        alert("Entrou!");
    } catch (e) { alert('Erro ao entrar: ' + e); }
});

googleBtn.addEventListener("click", async () => {
    try {
        const provider = new GoogleAuthProvider();
        await signInWithPopup(auth, provider);
    } catch (e) { alert('Erro Google Sign-In: ' + e); }
});

signoutBtn.addEventListener("click", async () => {
    await signOut(auth);
});

// FIRESTORE
addItem.addEventListener("click", async () => {
    if (!itemInput.value) return alert('Digite um texto');
    await addDoc(collection(db, "itens"), { texto: itemInput.value, criado: new Date() });
    itemInput.value = '';
});

fetchItems.addEventListener("click", async () => {
    const snap = await getDocs(collection(db, "itens"));
    render(snap.docs.map(d => d.data()));
});

listenItems.addEventListener("click", () => {
    unsubscribe = onSnapshot(collection(db, "itens"), snap => {
        render(snap.docs.map(d => d.data()));
    });
    listenItems.classList.add("hidden");
    stopListen.classList.remove("hidden");
});

stopListen.addEventListener("click", () => { if (unsubscribe) unsubscribe(); stopListen.classList.add("hidden"); listenItems.classList.remove("hidden"); });

function render(lista) {
    document.getElementById("items-list").innerHTML = lista.map(i => `<p>${i.texto}</p>`).join("");
}

// IA - GEMINI
aiBtn.addEventListener("click", async () => {
    const prompt = aiInput.value.trim();
    if (!prompt) return;
    aiOutput.innerHTML = "<p>Gerando resposta...</p>";
    try {
        const text = await gemini(prompt);
        aiOutput.innerHTML = `<p>${text}</p>`;
    } catch (err) {
        aiOutput.innerHTML = `<p style="color:red">Erro: ${err}</p>`;
    }
});