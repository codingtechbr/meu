// Configuração do Firebase (Console do Firebase → ⚙ Configurações do projeto → Seus apps → Web → "Configuração do SDK").
// Esses valores são públicos por natureza; a segurança fica nas regras do firestore.rules.
export const firebaseConfig = {
   apiKey: "AIzaSyBVB_-wBsysVVWBrRM40x0DVjs1LHsH_Io",
  authDomain: "area-do-aluno-9a344.firebaseapp.com",
  databaseURL: "https://area-do-aluno-9a344-default-rtdb.firebaseio.com",
  projectId: "area-do-aluno-9a344",
  storageBucket: "area-do-aluno-9a344.firebasestorage.app",
  messagingSenderId: "269879275474",
  appId: "1:269879275474:web:06888809c6c62d1820a20b",
  measurementId: "G-W9ETE626GX"
};

export const isConfigured = !firebaseConfig.apiKey.startsWith("COLE");
