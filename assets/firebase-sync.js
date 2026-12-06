/* ================= Sincronización con Firebase (Firestore) — opcional =================
   Script clásico (sin módulos): el hub lo carga después del SDK vendado y
   de assets/firebase-config.js.

   - Si el config sigue siendo el placeholder ("PEGAR_AQUI") o el SDK no
     cargó, NO hace nada: todas las funciones existen pero no envían nada,
     así que el flujo local (localStorage) sigue igual.
   - Si hay config real, inicia sesión anónima para el estudiante y
     sincroniza perfil, puntos, exámenes y récords a Firestore.
   - Todo es fire-and-forget con try/catch: sin red o con un error, no pasa
     nada y la app local sigue funcionando.

   Modelo de datos en Firestore:
     students/{uidAnonimo} { name, code, group, points, streak, badges, updatedAt }
       exams/{moduleId}   { score, total, passed, date }
       records/{gameId}   { best, updatedAt }

   Nota: si un estudiante borra los datos del navegador, Firebase le da un
   UID anónimo nuevo y aparece como estudiante duplicado en el panel del
   docente. Es un compromiso aceptado: el docente los junta importando
   respaldos JSON. No se usa el código del estudiante como ID. */
(function () {
  'use strict';

  var enabled = false;
  var authReady = false;
  var currentUser = null;
  var queue = []; // llamadas hechas antes de que el login anónimo esté listo

  function isRealConfig() {
    try {
      var c = window.QG2_FIREBASE_CONFIG;
      return !!(c && c.apiKey && c.apiKey !== 'PEGAR_AQUI' && c.projectId && c.projectId !== 'PEGAR_AQUI');
    } catch (e) { return false; }
  }

  try {
    if (isRealConfig() && typeof firebase !== 'undefined' && firebase.apps) {
      if (!firebase.apps.length) firebase.initializeApp(window.QG2_FIREBASE_CONFIG);
      enabled = true;
      firebase.auth().onAuthStateChanged(function (u) {
        currentUser = u;
        authReady = true;
        var q = queue; queue = [];
        q.forEach(function (fn) { try { fn(); } catch (e) {} });
      });
      // Login anónimo del estudiante (hay que activarlo en Authentication).
      firebase.auth().signInAnonymously().catch(function () { /* sin red o anónimo desactivado: el flujo local sigue */ });
    }
  } catch (e) { enabled = false; }

  function whenReady(fn) {
    if (!enabled) return; // sin config real: no se hace nada
    if (authReady && currentUser) { try { fn(); } catch (e) {} }
    else queue.push(fn); // se ejecuta cuando el login anónimo esté listo
  }

  function studentDoc() {
    return firebase.firestore().collection('students').doc(currentUser.uid);
  }

  function touch() {
    try {
      studentDoc().set({ updatedAt: firebase.firestore.FieldValue.serverTimestamp() }, { merge: true }).catch(function () {});
    } catch (e) {}
  }

  /* Perfil del estudiante (nombre, código, grupo). */
  window.qg2SyncProfile = function (name, code, group) {
    whenReady(function () {
      try {
        studentDoc().set({
          name: name || '', code: code || '', group: group || '',
          updatedAt: firebase.firestore.FieldValue.serverTimestamp()
        }, { merge: true }).catch(function () {});
      } catch (e) {}
    });
  };

  /* Puntos, racha e insignias actuales. */
  window.qg2SyncPoints = function (points, streak, badges) {
    whenReady(function () {
      try {
        studentDoc().set({
          points: points || 0, streak: streak || 0, badges: badges || [],
          updatedAt: firebase.firestore.FieldValue.serverTimestamp()
        }, { merge: true }).catch(function () {});
      } catch (e) {}
    });
  };

  /* Resultado de un examen de módulo. */
  window.qg2SyncExam = function (moduleId, score, total, passed) {
    whenReady(function () {
      try {
        studentDoc().collection('exams').doc(moduleId).set({
          score: score, total: total, passed: !!passed,
          date: firebase.firestore.FieldValue.serverTimestamp()
        }, { merge: true }).catch(function () {});
        touch();
      } catch (e) {}
    });
  };

  /* Mejor puntaje de un juego. */
  window.qg2SyncRecord = function (gameId, best) {
    whenReady(function () {
      try {
        studentDoc().collection('records').doc(gameId).set({
          best: best,
          updatedAt: firebase.firestore.FieldValue.serverTimestamp()
        }, { merge: true }).catch(function () {});
        touch();
      } catch (e) {}
    });
  };
})();
