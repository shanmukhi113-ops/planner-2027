/* Google sign-in (Firebase Auth) + per-user storage (Firestore).
   Every Google account gets its own document: users/{uid}/planner/main  */
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, GoogleAuthProvider, signInWithPopup, signInWithRedirect, signOut, onAuthStateChanged }
  from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore, doc, getDoc, setDoc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { firebaseConfig } from "./firebase-config.js";

const $ = id => document.getElementById(id);
const msg = t => { $('lgmsg').textContent = t || ''; };
const configured = firebaseConfig.apiKey && !firebaseConfig.apiKey.startsWith('YOUR_');

let auth = null, db = null;
if (configured) {
  const app = initializeApp(firebaseConfig);
  auth = getAuth(app); db = getFirestore(app);
}

$('gbtn').onclick = async () => {
  if (!configured) { msg('Add your Firebase keys in firebase-config.js first (see README).'); return; }
  msg('');
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  try { await signInWithPopup(auth, provider); }
  catch (e) {
    if (e.code === 'auth/popup-blocked' || e.code === 'auth/operation-not-supported-in-this-environment') return signInWithRedirect(auth, provider);
    if (e.code !== 'auth/popup-closed-by-user' && e.code !== 'auth/cancelled-popup-request') msg(e.code || e.message);
  }
};

$('guest').onclick = () => window.plannerStart({ uid: 'guest', displayName: '' }, null);

$('so').onclick = () => (auth && auth.currentUser) ? signOut(auth) : window.plannerStop();

if (configured) {
  onAuthStateChanged(auth, user => {
    if (!user) { window.plannerStop(); return; }
    const ref = doc(db, 'users', user.uid, 'planner', 'main');
    window.plannerStart(user, {
      get: async () => { const s = await getDoc(ref); return s.exists() ? s.data() : null; },
      set: (json, ts) => setDoc(ref, { json, ts })
    });
  });
} else {
  msg('Demo mode: Firebase not configured yet. You can still try it as a guest.');
}
