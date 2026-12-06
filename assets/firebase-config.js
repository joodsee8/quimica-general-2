/* ================= Configuración de Firebase =================
   Pega aquí el config real de tu proyecto de Firebase:
   Consola de Firebase → Configuración del proyecto → Tus apps → Web
   (si aún no hay app web, créala: "Agregar app" → Web </>).

   Mientras los valores sigan en "PEGAR_AQUI", la app NO se conecta a
   Firebase y todo sigue funcionando en local (localStorage / IndexedDB),
   así que puedes subir este archivo tal cual sin romper nada.

   La seguridad NO está en esconder esta clave (es pública por diseño):
   está en firestore.rules, que decide quién puede leer y escribir qué.
   No compartas nunca la clave privada de una cuenta de servicio; esta
   config de cliente no es esa clave. */

/* Pasos en la consola (ver también firestore.rules):
   1. Crea el proyecto en https://console.firebase.google.com
   2. Compilación → Authentication → Método de acceso: activa
      "Anónimo" (estudiantes) y "Correo electrónico/contraseña" (docente).
   3. Authentication → Usuarios → Agregar usuario: crea el correo y la
      contraseña del docente.
   4. Compilación → Firestore Database → Crear base de datos.
   5. Firestore → Reglas: pega el contenido de firestore.rules y publica.
   6. Firestore → Datos: crea la colección "teachers" con un documento
      cuyo ID sea el UID del usuario docente (Authentication → Usuarios →
      UID) y un campo role: "teacher". Sin ese documento, el docente no
      puede leer los datos de los estudiantes. */

window.QG2_FIREBASE_CONFIG = {
  apiKey: "AIzaSyBlfTTceJ1aXlb2nmfQjT6XPz2vaEuQBuI",
  authDomain: "quimica-general-2.firebaseapp.com",
  projectId: "quimica-general-2",
  storageBucket: "quimica-general-2.firebasestorage.app",
  messagingSenderId: "867360411537",
  appId: "1:867360411537:web:c0b977a9ee7f5eba0d1430"
};
