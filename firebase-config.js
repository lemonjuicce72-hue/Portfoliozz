import { initializeApp } from "https://www.gstatic.com/firebasejs/12.12.0/firebase-app.js";
import {
  getFirestore,
  doc,
  getDoc,
  updateDoc,
  collection,
  addDoc,
  setDoc,
  serverTimestamp,
  onSnapshot,
  getDocs,
  query,
  where,
  orderBy
} from "https://www.gstatic.com/firebasejs/12.12.0/firebase-firestore.js";

import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  signInAnonymously,
  onAuthStateChanged,
  setPersistence,
  browserLocalPersistence
} from "https://www.gstatic.com/firebasejs/12.12.0/firebase-auth.js";

import {
  getStorage,
  ref,
  uploadBytes,
  getDownloadURL
} from "https://www.gstatic.com/firebasejs/12.12.0/firebase-storage.js";

const firebaseConfig = {
  apiKey: "AIzaSyB9PGskyh-Pm-W4cOc78laTRI_iyMOG1k0",
  authDomain: "portfolios-cde67.firebaseapp.com",
  projectId: "portfolios-cde67",
  storageBucket: "portfolios-cde67.firebasestorage.app",
  messagingSenderId: "330574445444",
  appId: "1:330574445444:web:e93613463da72511c13bd1",
  measurementId: "G-C942EQ7PX8"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);
const storage = getStorage(app);

setPersistence(auth, browserLocalPersistence).catch((error) => {
  console.warn('No se pudo fijar persistencia local de sesión:', error);
});

let authReadyResolve = null;
const authReadyPromise = new Promise((resolve) => {
  authReadyResolve = resolve;
});

onAuthStateChanged(auth, (user) => {
  if (authReadyResolve) {
    authReadyResolve(user || null);
    authReadyResolve = null;
  }
});

async function waitForAuthReady() {
  if (authReadyPromise) {
    await authReadyPromise;
  }
}

let anonAuthPromise = null;

async function ensureAnonAuth() {
  await waitForAuthReady();
  if (auth.currentUser) return auth.currentUser;

  if (!anonAuthPromise) {
    anonAuthPromise = signInAnonymously(auth)
      .then((result) => result.user)
      .catch((error) => {
        anonAuthPromise = null;
        throw error;
      });
  }

  return anonAuthPromise;
}

function ensureAuth() {
  const user = auth.currentUser;
  if (!user || user.isAnonymous) {
    throw new Error('Debes iniciar sesión con correo y contraseña para usar esta función.');
  }
  return user;
}

function normalizeArray(value) {
  return Array.isArray(value) ? value : [];
}

function normalizeElement(raw) {
  if (raw && typeof raw === 'object' && !Array.isArray(raw)) {
    if (typeof raw.type === 'string' && raw.type.trim()) {
      return raw;
    }
    if (typeof raw.content === 'string' && raw.content.trim()) {
      return { type: 'text', content: raw.content.trim() };
    }
    if (typeof raw.html === 'string' && raw.html.trim()) {
      return { type: 'text', content: raw.html.trim() };
    }
  }

  if (typeof raw === 'string' && raw.trim()) {
    return { type: 'text', content: raw.trim() };
  }

  return null;
}

function normalizePageElements(page) {
  if (!page || typeof page !== 'object') {
    return [];
  }

  return normalizeArray(page.elements).flatMap(item => {
    if (item && typeof item === 'object' && Array.isArray(item.elements)) {
      return normalizeArray(item.elements).map(normalizeElement).filter(Boolean);
    }

    const normalized = normalizeElement(item);
    return normalized ? [normalized] : [];
  });
}

function flattenElements(data) {
  const elements = [];

  normalizeArray(data.elements).forEach(item => {
    if (item && typeof item === 'object' && Array.isArray(item.elements)) {
      normalizeArray(item.elements).forEach(subItem => {
        const normalized = normalizeElement(subItem);
        if (normalized) elements.push(normalized);
      });
      return;
    }

    const normalized = normalizeElement(item);
    if (normalized) elements.push(normalized);
  });

  normalizeArray(data.pages).forEach(page => {
    normalizePageElements(page).forEach(el => elements.push(el));
  });

  const unique = [];
  const seen = new Set();
  elements.forEach(el => {
    try {
      const key = JSON.stringify(el);
      if (!seen.has(key)) {
        seen.add(key);
        unique.push(el);
      }
    } catch (err) {
      unique.push(el);
    }
  });

  return unique;
}

function normalizePages(data) {
  const pages = normalizeArray(data.pages);
  if (pages.length > 0) {
    return pages.map(page => ({
      title: typeof page.title === 'string' && page.title.trim() ? page.title.trim() : data.title || 'Portfolio',
      elements: normalizePageElements(page),
      style: page.style || data.style || {},
      template: page.template || data.template || 'default',
      showBorders: page.showBorders ?? data.showBorders ?? false
    }));
  }

  return [{
    title: data.title || 'Portfolio',
    elements: flattenElements(data),
    style: data.style || {},
    template: data.template || 'default',
    showBorders: data.showBorders ?? false
  }];
}

function normalizePortfolioData(data) {
  let raw = data;

  if (Array.isArray(raw)) {
    console.warn('normalizePortfolioData: documento raíz es array, convirtiendo a pages', raw);
    raw = { pages: raw };
  }

  if (raw && typeof raw === 'object' && !Array.isArray(raw)) {
    const rootValues = Object.values(raw);
    const onlyElementContainers = rootValues.length > 0 && rootValues.every(item => item && typeof item === 'object' && (Array.isArray(item.elements) || Array.isArray(item)));
    if (onlyElementContainers && !Array.isArray(raw.elements) && !Array.isArray(raw.pages)) {
      console.warn('normalizePortfolioData: root object contiene múltiples contenedores de elementos, unificando', raw);
      raw = {
        ...raw,
        elements: rootValues.flatMap(item => Array.isArray(item.elements) ? normalizeArray(item.elements) : Array.isArray(item) ? normalizeArray(item) : [])
      };
    }
  }

  if (!raw || typeof raw !== 'object') {
    console.warn('normalizePortfolioData: estructura inválida, usando fallback seguro', raw);
    raw = {};
  }

  const elements = flattenElements(raw);
  const pages = normalizePages(raw);
  const title = typeof raw.title === 'string' && raw.title.trim()
    ? raw.title.trim()
    : pages[0]?.title || 'Portfolio';

  return {
    ...raw,
    ownerUid: raw.ownerUid ? String(raw.ownerUid) : null,
    ownerEmail: raw.ownerEmail ? String(raw.ownerEmail) : '',
    title,
    elements,
    pages,
    style: raw.style || pages[0].style || {},
    template: typeof raw.template === 'string' && raw.template ? raw.template : pages[0].template || 'default',
    showBorders: raw.showBorders ?? pages[0].showBorders ?? false,
    createdAt: raw.createdAt || null
  };
}

async function assertPackageSize(data) {
  const payload = JSON.stringify(data);
  const sizeBytes = new TextEncoder().encode(payload).length;
  const maxBytes = 1024 * 1024;  // 1MB límite de Firestore
  console.log('Tamaño del payload:', sizeBytes, 'bytes');
  if (sizeBytes > maxBytes) {
    throw new Error(`El portfolio excede el límite de 1MB (${sizeBytes} bytes). Reduce imágenes o contenido pesado.`);
  }
}

export async function registerUser(email, password) {
  await waitForAuthReady();
  const credentials = await createUserWithEmailAndPassword(auth, email, password);
  return credentials.user;
}

export async function loginUser(email, password) {
  await waitForAuthReady();
  const credentials = await signInWithEmailAndPassword(auth, email, password);
  return credentials.user;
}

export async function logoutUser() {
  await waitForAuthReady();
  await signOut(auth);
}

export function authStateObserver(callback) {
  return onAuthStateChanged(auth, callback);
}

export async function getCurrentUser() {
  await waitForAuthReady();
  const user = auth.currentUser;
  return user && !user.isAnonymous ? user : null;
}

export async function savePortfolio(data) {
  const user = ensureAuth();
  await assertPackageSize(data);

  const normalized = normalizePortfolioData(data);
  const pages = normalizePages(normalized);
  const elements = normalizeArray(normalized.elements);

  const docRef = await addDoc(collection(db, "portfolios"), {
    title: normalized.title,
    pages,
    elements,
    style: normalized.style,
    template: normalized.template,
    showBorders: normalized.showBorders,
    ownerUid: user.uid,
    ownerEmail: user.email || '',
    createdAt: serverTimestamp()
  });

  console.log('Portfolio guardado con ID:', docRef.id);

  return {
    id: docRef.id
  };
}

export async function getPortfolio(id) {
  console.log('Intentando cargar portfolio con ID:', id);
  console.log('Auth actual:', auth.currentUser ? `${auth.currentUser.email} (anon: ${auth.currentUser.isAnonymous})` : 'Sin auth');

  // SOLO hacer ensureAnonAuth si REALMENTE no hay usuario
  // (La sesión persistente ya debería haberse cargado en view.html)
  if (!auth.currentUser) {
    console.log('⚠️  Sin autenticación real. Intentando anonymous auth para acceder a portfolio público...');
    try {
      await ensureAnonAuth();
      console.log('✅ Autenticación anónima exitosa');
    } catch (error) {
      console.error('❌ Error en autenticación anónima:', error);
      // Intentar sin auth de todas formas - quizas las reglas lo permiten
    }
  }

  const docRef = doc(db, "portfolios", id);
  const snap = await getDoc(docRef);

  if (!snap.exists()) {
    console.error('Documento no existe para ID:', id);
    throw new Error("Portfolio no encontrado");
  }

  console.log('Documento encontrado para ID:', id);
  const data = snap.data();

  const rawData = snap.data();
  console.log('Firestore raw portfolio data:', rawData);
  const normalized = normalizePortfolioData(rawData);
  console.log('Firestore normalized portfolio data:', normalized);
  return normalized;
}

export async function updatePortfolio(id, data) {
  console.log('updatePortfolio llamado con ID:', id);
  console.log('Datos a guardar:', data);
  const user = ensureAuth();
  console.log('Usuario autenticado:', user.email);
  const docRef = doc(db, "portfolios", id);
  const current = await getDoc(docRef);

  if (!current.exists()) {
    throw new Error("Portfolio no encontrado");
  }

  const currentData = normalizePortfolioData(current.data());
  console.log('currentData.ownerUid:', currentData.ownerUid, 'user.uid:', user.uid);
  if (currentData.ownerUid !== user.uid) {
    throw new Error("No autorizado para actualizar este portfolio");
  }

  await assertPackageSize(data);

  const merged = {
    ...currentData,
    ...data,
    pages: data.hasOwnProperty('pages') ? data.pages : currentData.pages,
    elements: data.hasOwnProperty('elements') ? data.elements : currentData.elements
  };

  if (data.hasOwnProperty('pages')) {
    merged.elements = data.pages.flatMap(page => page.elements || []);
  }

  const normalized = normalizePortfolioData(merged);
  const pages = normalizePages(normalized);
  const elements = normalizeArray(normalized.elements);

  await updateDoc(docRef, {
    title: normalized.title,
    pages,
    elements,
    style: normalized.style,
    template: normalized.template,
    showBorders: normalized.showBorders
  });
}

export async function saveReport(report) {
  const user = await ensureAnonAuth();
  const reportRef = await addDoc(collection(db, "reports"), {
    portfolioUrl: report.portfolioUrl || '',
    reason: report.reason || '',
    details: report.details || '',
    reportedAt: serverTimestamp(),
    reporterUid: user.uid
  });

  return reportRef.id;
}

export async function getUserPortfolios() {
  const user = ensureAuth();
  const portfoliosQuery = query(
    collection(db, 'portfolios'),
    where('ownerUid', '==', user.uid)
  );

  const snapshot = await getDocs(portfoliosQuery);
  const results = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  return results.sort((a, b) => (b.createdAt?.toMillis?.() || 0) - (a.createdAt?.toMillis?.() || 0));
}

// ============================================
// FIREBASE STORAGE - SUBIDA DE IMÁGENES
// ============================================

/**
 * Sube una imagen a Firebase Storage y retorna la URL pública
 * @param {File} file - Archivo de imagen
 * @param {string} portfolioId - ID del portfolio
 * @param {string} elementId - ID único del elemento
 * @returns {Promise<string>} URL pública de la imagen
 */
export async function uploadImageToStorage(file, portfolioId, elementId) {
  try {
    // Validar que sea un archivo de imagen
    if (!file || !file.type.startsWith('image/')) {
      throw new Error('El archivo debe ser una imagen');
    }

    // Validar tamaño (máx 5MB)
    if (file.size > 5 * 1024 * 1024) {
      throw new Error('La imagen es demasiado grande (máx 5MB)');
    }

    // Crear referencia única en Storage
    const timestamp = Date.now();
    const fileName = `${portfolioId}/${elementId}_${timestamp}_${file.name}`;
    const storageRef = ref(storage, `portfolio-images/${fileName}`);

    console.log('📤 Subiendo imagen a Firebase Storage:', fileName);

    // Subir archivo
    const snapshot = await uploadBytes(storageRef, file);
    console.log('✅ Archivo subido exitosamente');

    // Obtener URL pública
    const downloadURL = await getDownloadURL(snapshot.ref);
    console.log('🔗 URL pública obtenida:', downloadURL);

    return downloadURL;

  } catch (error) {
    console.error('❌ Error subiendo imagen:', error);
    throw new Error(`Error al subir imagen: ${error.message}`);
  }
}

/**
 * Sube una imagen desde base64 a Firebase Storage
 * @param {string} base64Data - Datos base64 de la imagen
 * @param {string} portfolioId - ID del portfolio
 * @param {string} elementId - ID único del elemento
 * @param {string} fileName - Nombre del archivo (opcional)
 * @returns {Promise<string>} URL pública de la imagen
 */
export async function uploadBase64ImageToStorage(base64Data, portfolioId, elementId, fileName = 'image.png') {
  try {
    // Convertir base64 a Blob
    const response = await fetch(base64Data);
    const blob = await response.blob();

    // Crear archivo desde blob
    const file = new File([blob], fileName, { type: blob.type });

    // Usar la función normal de subida
    return await uploadImageToStorage(file, portfolioId, elementId);

  } catch (error) {
    console.error('❌ Error convirtiendo base64:', error);
    throw new Error(`Error procesando imagen base64: ${error.message}`);
  }
}

export { auth, db, storage };
