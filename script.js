import { savePortfolio, loginUser, registerUser, logoutUser, authStateObserver, getUserPortfolios, getCurrentUser } from './firebase-config.js';
import { TEMPLATES, listTemplates, getTemplate, getTemplatePresets, getTemplateSampleElements, applyTemplateCSS } from './templates.js';

const canvas = document.getElementById('canvas');
const titleInput = document.getElementById('title');
const resultDiv = document.getElementById('result');
const loadingDiv = document.getElementById('loading');

// Expose result and loading divs for index.html compatibility
window.resultDiv = resultDiv || document.getElementById('result');
window.loadingDiv = loadingDiv || document.getElementById('loading');

let elements = [];
let dragState = null;
let idCounter = 0;
let currentUser = null;

window.globalStyle = {};
window.selectedTemplate = 'default';
window.showBorders = false;
window.defaultFont = 'Arial';

function uid() {
  return `el-${Date.now()}-${idCounter++}`;
}

function setAuthMessage(message, type = 'info') {
  const authMessage = document.getElementById('authMessage');
  if (!authMessage) return;
  authMessage.textContent = message;
  authMessage.style.color = type === 'error' ? '#c0392b' : '#1a8f42';
}

function showAuthForm(form) {
  const loginForm = document.getElementById('loginForm');
  const registerForm = document.getElementById('registerForm');
  const loginBtn = document.getElementById('showLoginBtn');
  const registerBtn = document.getElementById('showRegisterBtn');

  if (form === 'register') {
    loginForm?.classList.remove('active');
    registerForm?.classList.add('active');
    loginBtn?.classList.remove('active');
    registerBtn?.classList.add('active');
  } else {
    loginForm?.classList.add('active');
    registerForm?.classList.remove('active');
    loginBtn?.classList.add('active');
    registerBtn?.classList.remove('active');
  }
}

function renderPortfolioList(portfolios) {
  const list = document.getElementById('portfolioList');
  if (!list) return;
  list.innerHTML = '';

  if (!portfolios || portfolios.length === 0) {
    list.innerHTML = '<p style="color:#333;">No tienes portfolios aún. Crea uno y aparecerá aquí para editarlo.</p>';
    return;
  }

  portfolios.forEach(portfolio => {
    const entry = document.createElement('div');
    entry.className = 'portfolio-entry';
    entry.innerHTML = `
      <div class="portfolio-title">${portfolio.title || 'Portfolio sin título'}</div>
      <div class="portfolio-actions">
        <a href="view.html?id=${portfolio.id}" target="_blank" class="btn-primary">Ver</a>
      </div>
    `;
    list.appendChild(entry);
  });
}

async function loadUserPortfolios() {
  try {
    const portfolios = await getUserPortfolios();
    renderPortfolioList(portfolios);
  } catch (error) {
    console.error('Error al cargar portfolios del usuario:', error);
    setAuthMessage('No se pudieron cargar tus portfolios. Recarga la página.', 'error');
  }
}

async function handleAuthState(user) {
  const authCard = document.getElementById('authCard');
  const dashboardCard = document.getElementById('dashboardCard');
  const authSubtitle = document.getElementById('authSubtitle');
  const userEmailDisplay = document.getElementById('userEmailDisplay');

  if (user && !user.isAnonymous && user.email) {
    currentUser = user;
    authCard?.classList.add('hidden');
    dashboardCard?.classList.remove('hidden');
    if (authSubtitle) authSubtitle.textContent = 'La función de edición está ahora más completa. Usa Mis portfolios en el lobby para añadir más cosas y editar desde tu cuenta.';
    if (userEmailDisplay) userEmailDisplay.textContent = user.email;
    await loadUserPortfolios();
    setAuthMessage('Sesión activa. Ahora puedes crear y editar desde tu cuenta.', 'info');
  } else {
    currentUser = null;
    authCard?.classList.remove('hidden');
    dashboardCard?.classList.add('hidden');
    if (authSubtitle) authSubtitle.textContent = 'Inicia sesión o regístrate para guardar portfolios y ver tus creaciones.';
    setAuthMessage('Conéctate para guardar tus portfolios y usar edición en tu cuenta.', 'info');
  }
}

async function initAuth() {
  const loginForm = document.getElementById('loginForm');
  const registerForm = document.getElementById('registerForm');
  const logoutBtn = document.getElementById('logoutBtn');
  const showLoginBtn = document.getElementById('showLoginBtn');
  const showRegisterBtn = document.getElementById('showRegisterBtn');

  showLoginBtn?.addEventListener('click', () => showAuthForm('login'));
  showRegisterBtn?.addEventListener('click', () => showAuthForm('register'));

  loginForm?.addEventListener('submit', async (event) => {
    event.preventDefault();
    const email = document.getElementById('loginEmail')?.value.trim();
    const password = document.getElementById('loginPassword')?.value;
    if (!email || !password) {
      setAuthMessage('Completa email y contraseña.', 'error');
      return;
    }
    try {
      await loginUser(email, password);
      setAuthMessage('Has iniciado sesión correctamente.', 'info');
    } catch (error) {
      setAuthMessage(error.message, 'error');
    }
  });

  registerForm?.addEventListener('submit', async (event) => {
    event.preventDefault();
    const email = document.getElementById('registerEmail')?.value.trim();
    const password = document.getElementById('registerPassword')?.value;
    if (!email || !password) {
      setAuthMessage('Completa email y contraseña.', 'error');
      return;
    }
    try {
      await registerUser(email, password);
      setAuthMessage('Cuenta creada. Ya puedes iniciar sesión.', 'info');
      showAuthForm('login');
    } catch (error) {
      setAuthMessage(error.message, 'error');
    }
  });

  logoutBtn?.addEventListener('click', async () => {
    try {
      await logoutUser();
      setAuthMessage('Sesión cerrada correctamente.', 'info');
    } catch (error) {
      setAuthMessage('Error al cerrar sesión.', 'error');
      console.error(error);
    }
  });

  authStateObserver(handleAuthState);
}

function applyTemplate(templateId) {
  const template = getTemplate(templateId);
  if (!template) return;

  window.selectedTemplate = templateId;
  window.globalStyle = {
    background: template.background,
    accentColor: template.accentColor,
    showBorders: template.showBorders,
    itemsCSS: template.itemsCSS,
    templateId: templateId
  };

  canvas.style.background = template.background;

  document.querySelectorAll('.canvas-item').forEach(item => {
    applyTemplateCSS(item, template);
    item.style.border = template.showBorders ? '2px solid ' + (template.accentColor || '#667eea') : 'none';
  });

  document.querySelectorAll('.template-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  document.querySelector(`[data-template="${templateId}"]`)?.classList.add('active');

  initPresetSelector();
  console.log('Template aplicado:', templateId);
}

function toggleBorders() {
  window.showBorders = !window.showBorders;
  document.querySelectorAll('.canvas-item').forEach(item => {
    if (window.showBorders) {
      item.style.border = '2px solid #667eea';
    } else {
      item.style.border = 'none';
    }
  });
  const btn = document.getElementById('borderToggle');
  btn.textContent = window.showBorders ? '✓ Bordes ACTIVADOS' : 'Bordes desactivados';
  btn.style.background = window.showBorders ? '#667eea' : '#999';
}

function initTemplateSelector() {
  const selector = document.getElementById('templateSelector');
  if (!selector) return;

  const templates = listTemplates();
  selector.innerHTML = '';

  templates.forEach(template => {
    const btn = document.createElement('button');
    btn.className = 'template-btn';
    btn.dataset.template = template.id;
    btn.innerHTML = `${template.icon} ${template.name}`;
    if (template.id === window.selectedTemplate) btn.classList.add('active');
    btn.onclick = () => applyTemplate(template.id);
    selector.appendChild(btn);
  });

  initPresetSelector();
}

function initPresetSelector() {
  const selector = document.getElementById('presetSelector');
  if (!selector) return;

  selector.innerHTML = '';
  const presets = getTemplatePresets(window.selectedTemplate);

  if (!presets.length) {
    selector.innerHTML = '<p style="color:#666; font-size:.95rem;">Selecciona una plantilla para ver textos prácticos.</p>';
    return;
  }

  presets.forEach(preset => {
    const btn = document.createElement('button');
    btn.className = 'template-btn';
    btn.style.width = '100%';
    btn.textContent = preset.label;
    btn.onclick = () => addTextWithContent(preset.content);
    selector.appendChild(btn);
  });
}

function addTextWithContent(content) {
  const item = {
    id: uid(),
    type: 'text',
    content: content,
    x: 40,
    y: 40
  };

  const node = createBaseNode(item);
  const body = document.createElement('div');
  body.className = 'canvas-content';
  body.contentEditable = true;
  body.textContent = content;
  body.style.fontFamily = window.defaultFont;
  body.oninput = () => item.content = body.textContent;

  node.appendChild(body);
  canvas.appendChild(node);
  item.dom = node;
  elements.push(item);
  applyTemplateCSS(node, getTemplate(window.selectedTemplate));
  if (window.showBorders) node.style.border = '2px solid ' + (getTemplate(window.selectedTemplate).accentColor || '#667eea');
}

function applyDefaultFont() {
  const font = document.getElementById('fontSelector')?.value;
  if (!font) return;
  window.defaultFont = font;
  document.querySelectorAll('.canvas-item.text .canvas-content').forEach(el => {
    el.style.fontFamily = font;
  });
}

function toggleEditorMode() {
  const button = document.getElementById('themeToggle');
  const isDark = document.body.classList.toggle('dark-mode');
  document.body.style.background = isDark ? '#11151c' : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
  document.body.style.color = isDark ? '#f1f5f9' : '#111';
  button.textContent = isDark ? 'Modo claro' : 'Modo oscuro';
}

function loadSampleTemplate() {
  const samples = getTemplateSampleElements(window.selectedTemplate);
  if (!samples.length) return;

  samples.forEach(sample => {
    if (sample.type === 'text') {
      addTextWithContent(sample.content);
    } else if (sample.type === 'image') {
      createImageElement(sample);
    } else if (sample.type === 'link') {
      createLinkElement(sample);
    }
  });
}

function clearCanvas() {
  elements = [];
  canvas.innerHTML = '';
}

window.applyDefaultFont = applyDefaultFont;
window.clearCanvas = clearCanvas;
window.loadSampleTemplate = loadSampleTemplate;
window.applyTemplate = applyTemplate;
window.toggleBorders = toggleBorders;
window.toggleEditorMode = toggleEditorMode;
window.initTemplateSelector = initTemplateSelector;
window.startPortfolioInView = startPortfolioInView;

function createBaseNode(item) {
  const node = document.createElement('div');
  node.className = `canvas-item ${item.type}`;
  node.dataset.id = item.id;
  node.style.left = `${item.x}px`;
  node.style.top = `${item.y}px`;
  node.style.background = 'transparent';

  const handle = document.createElement('div');
  handle.className = 'canvas-handle';
  handle.textContent = '⋮⋮';

  const actions = document.createElement('div');
  actions.className = 'canvas-actions';

  const removeBtn = document.createElement('button');
  removeBtn.textContent = '✕';
  removeBtn.onclick = () => removeElement(item.id);

  actions.appendChild(removeBtn);
  node.appendChild(handle);
  node.appendChild(actions);

  handle.onpointerdown = (e) => startDrag(e, item.id);

  applyTemplateCSS(node, getTemplate(window.selectedTemplate));
  if (window.showBorders) node.style.border = '2px solid ' + (window.globalStyle.accentColor || '#667eea');

  return node;
}

function createTextElement(data = {}) {
  const item = {
    id: data.id || uid(),
    type: 'text',
    content: data.content || 'Editar texto',
    x: data.x || 40,
    y: data.y || 40
  };

  const node = createBaseNode(item);

  const body = document.createElement('div');
  body.className = 'canvas-content';
  body.contentEditable = true;
  body.textContent = item.content;
  body.style.fontFamily = window.defaultFont;

  body.oninput = () => item.content = body.textContent;

  node.appendChild(body);
  canvas.appendChild(node);

  item.dom = node;
  elements.push(item);
}

function createImageElement(data = {}) {
  const url = data.content || prompt('URL imagen');
  if (!url) return;

  const item = {
    id: uid(),
    type: 'image',
    content: url,
    x: 40,
    y: 40
  };

  const node = createBaseNode(item);

  const img = document.createElement('img');
  img.src = url;

  node.appendChild(img);
  canvas.appendChild(node);

  item.dom = node;
  elements.push(item);
}

function createLinkElement(data = {}) {
  const url = data.content?.url || prompt('URL');
  if (!url) return;

  const item = {
    id: uid(),
    type: 'link',
    content: { url, text: url },
    x: 40,
    y: 40
  };

  const node = createBaseNode(item);

  const body = document.createElement('div');
  body.contentEditable = true;
  body.textContent = url;

  body.oninput = () => item.content.text = body.textContent;

  node.appendChild(body);
  canvas.appendChild(node);

  item.dom = node;
  elements.push(item);
}

function addText(){ createTextElement(); }
function addImage(){ createImageElement(); }
function addLink(){ createLinkElement(); }

function removeElement(id){
  elements = elements.filter(e => e.id !== id);
  document.querySelector(`[data-id="${id}"]`)?.remove();
}

function startDrag(e, id){
  const el = elements.find(x => x.id === id);
  if (!el || !el.dom) return;

  e.preventDefault();
  const elementRect = el.dom.getBoundingClientRect();
  dragState = {
    id,
    offsetX: e.clientX - elementRect.left,
    offsetY: e.clientY - elementRect.top
  };

  document.body.style.userSelect = 'none';
}

document.addEventListener('pointermove', e => {
  if (!dragState) return;
  const el = elements.find(x => x.id === dragState.id);
  if (!el || !el.dom) return;

  const canvasRect = canvas.getBoundingClientRect();
  const newLeft = e.clientX - canvasRect.left - dragState.offsetX;
  const newTop = e.clientY - canvasRect.top - dragState.offsetY;

  el.x = Math.max(0, Math.min(newLeft, canvas.clientWidth - el.dom.offsetWidth));
  el.y = Math.max(0, Math.min(newTop, canvas.clientHeight - el.dom.offsetHeight));
  el.dom.style.left = el.x + 'px';
  el.dom.style.top = el.y + 'px';
});

document.addEventListener('pointerup', () => {
  dragState = null;
  document.body.style.userSelect = '';
});

function collectFormData() {
  const title = titleInput.value.trim();

  if (!title) {
    resultDiv.innerHTML = '❌ Pon un título';
    return null;
  }

  const cleanElements = elements.map(el => {
    // Capturar TODOS los estilos del DOM
    const allStyles = {};
    if (el.dom && el.dom.style) {
      for (let i = 0; i < el.dom.style.length; i++) {
        const propName = el.dom.style[i];
        const propValue = el.dom.style.getPropertyValue(propName);
        if (propValue) {
          allStyles[propName] = propValue;
        }
      }
    }
    
    // Asegurar que posición, tamaño y position estén incluidos
    allStyles['position'] = 'absolute';
    allStyles['left'] = `${el.x || 0}px`;
    allStyles['top'] = `${el.y || 0}px`;
    allStyles['width'] = `${el.dom?.offsetWidth || 200}px`;
    allStyles['height'] = `${el.dom?.offsetHeight || 50}px`;
    
    return {
      type: el.type,
      content: el.content,
      x: el.x || 0,
      y: el.y || 0,
      style: allStyles
    };
  });

  return {
    title,
    pages: [{
      title,
      elements: cleanElements,
      style: window.globalStyle || {},
      template: window.selectedTemplate || 'default',
      showBorders: window.showBorders
    }],
    elements: cleanElements,
    style: window.globalStyle || {},
    template: window.selectedTemplate || 'default',
    showBorders: window.showBorders
  };
}

async function generate(){
  const data = collectFormData();
  if (!data) return;
  if (!currentUser) {
    resultDiv.innerHTML = `
      <div style="padding: 20px; background: #fff0f0; border-radius: 10px; border: 2px solid #ff6b6b;">
        <h3 style="color: #ff6b6b; margin-top: 0; margin-bottom: 12px;">❌ Necesitas iniciar sesión</h3>
        <p style="color: #333;">Inicia sesión o regístrate para guardar tu portfolio en tu cuenta. Después podrás editarlo desde Mis portfolios en el lobby.</p>
      </div>
    `;
    return;
  }

  loadingDiv.style.display = 'block';

  try {
    const { id } = await savePortfolio(data);
    const viewUrl = `view.html?id=${encodeURIComponent(id)}`;

    resultDiv.innerHTML = `
      <div style="padding: 20px; background: #f0f3ff; border-radius: 10px; border: 2px solid #667eea;">
        <h3 style="color: #667eea; margin-top: 0; margin-bottom: 15px;">✅ Portfolio Creado!</h3>
        <div style="margin: 15px 0; padding: 15px; background: white; border-radius: 8px;">
          <p style="margin: 5px 0; color: #333; font-weight: 600;">👁️ Link Para Ver (Puedes compartir):</p>
          <input type="text" value="${viewUrl}" readonly style="width: 100%; padding: 8px; border: 1px solid #ddd; border-radius: 4px; margin-top: 5px; font-size: 12px;">
          <a href="${viewUrl}" target="_blank" style="display: inline-block; margin-top: 8px; padding: 8px 12px; background: #667eea; color: white; text-decoration: none; border-radius: 4px; cursor: pointer; font-weight: 600;">Ver Portfolio</a>
        </div>
        <div style="margin-top: 10px; padding: 15px; background: #e8f3ff; border-radius: 8px; border: 1px solid #cce0ff;">
          <p style="margin: 0; color: #334b8a;">Tu portfolio se guardó en tu cuenta. Ve a Mis portfolios para editarlo después.</p>
        </div>
      </div>
    `;
    await loadUserPortfolios();
  } catch(e){
    resultDiv.innerHTML = '❌ Error al crear portfolio';
    console.error(e);
  }

  loadingDiv.style.display = 'none';
}

async function startPortfolioInView() {
  const user = await getCurrentUser();
  if (!user) {
    setAuthMessage('Inicia sesión para abrir el editor en la vista y editar tu portfolio allí.', 'error');
    showAuthForm('login');
    return;
  }

  loadingDiv.style.display = 'block';

  try {
    const title = document.getElementById('title')?.value?.trim() || 'Nuevo Portfolio';
    const data = {
      title,
      pages: [{
        title,
        elements: [],
        style: window.globalStyle || {},
        template: window.selectedTemplate || 'default',
        showBorders: window.showBorders
      }],
      elements: [],
      style: window.globalStyle || {},
      template: window.selectedTemplate || 'default',
      showBorders: window.showBorders
    };

    const { id } = await savePortfolio(data);
    const viewUrl = `view.html?id=${encodeURIComponent(id)}`;
    window.location.href = viewUrl;
  } catch (e) {
    console.error(e);
    setAuthMessage('No se pudo abrir el editor. Intenta de nuevo.', 'error');
  } finally {
    loadingDiv.style.display = 'none';
  }
}

window.addText = addText;
window.addImage = addImage;
window.addLink = addLink;
window.generate = generate;
window.startPortfolioInView = startPortfolioInView;
window.initAuth = initAuth;
window.getCurrentUser = getCurrentUser;
window.setAuthMessage = setAuthMessage;
window.showAuthForm = showAuthForm;
window.savePortfolio = savePortfolio;

export { initTemplateSelector, applyDefaultFont, initAuth, startPortfolioInView, getCurrentUser };