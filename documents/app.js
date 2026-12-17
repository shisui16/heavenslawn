(function () {
  'use strict';

  const API = 'https://api.github.com';
  const STORAGE_KEY = 'latex-library.v1';
  const IDLE_TIMEOUT = 15 * 60 * 1000;
  const MATHJAX_URL = 'https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-chtml-full.js';
  const app = document.getElementById('app');
  const dialog = document.getElementById('file-dialog');
  const viewerTitle = document.getElementById('viewer-title');
  const viewerContent = document.getElementById('viewer-content');
  const state = { config: null, branch: null, files: [], idleTimer: null, objectUrls: new Set() };

  function element(tag, attributes, ...children) {
    const node = document.createElement(tag);
    for (const [name, value] of Object.entries(attributes || {})) {
      if (value == null || value === false) continue;
      if (name === 'class') node.className = value;
      else if (name.startsWith('on')) node.addEventListener(name.slice(2), value);
      else if (value === true) node.setAttribute(name, '');
      else node.setAttribute(name, value);
    }
    for (const child of children.flat(Infinity)) {
      if (child == null || child === false) continue;
      node.append(child instanceof Node ? child : document.createTextNode(String(child)));
    }
    return node;
  }

  function repoPath(config) {
    return `/repos/${encodeURIComponent(config.owner)}/${encodeURIComponent(config.repo)}`;
  }

  async function request(config, path, accept) {
    let response;
    try {
      response = await fetch(API + path, {
        cache: 'no-store',
        headers: {
          Authorization: `Bearer ${config.token}`,
          Accept: accept || 'application/vnd.github+json',
          'X-GitHub-Api-Version': '2022-11-28',
        },
      });
    } catch {
      throw new Error('Could not reach GitHub. Check your connection and try again.');
    }

    if (response.ok) return response;

    let message = '';
    try {
      message = (await response.clone().json()).message || '';
    } catch {
      message = '';
    }
    if (response.status === 401) {
      throw new Error('GitHub rejected this token. Check it or create a new fine-grained token.');
    }
    if (response.status === 403 && /rate limit/i.test(message)) {
      throw new Error('GitHub API rate limit reached. Wait a few minutes and try again.');
    }
    if (response.status === 403) {
      throw new Error('This token needs Contents: read permission for the selected repository.');
    }
    if (response.status === 404) {
      throw new Error('Repository not found or this token has no access to it. Check the owner, repository name, and token scope.');
    }
    throw new Error(message || `GitHub returned error ${response.status}.`);
  }

  async function connect(config) {
    const repositoryResponse = await request(config, repoPath(config));
    const repository = await repositoryResponse.json();
    if (!repository.private) {
      throw new Error('This repository is public. Make it private before using the document library.');
    }
    if (repository.permissions && repository.permissions.pull === false) {
      throw new Error('This token cannot read the selected repository.');
    }

    const branch = repository.default_branch || 'main';
    const treeResponse = await request(config, `${repoPath(config)}/git/trees/${encodeURIComponent(branch)}?recursive=1`);
    const tree = await treeResponse.json();
    if (tree.truncated) {
      throw new Error('The repository is too large to list in one request. The library cannot safely show a partial document list.');
    }

    const files = tree.tree
      .filter((entry) => entry.type === 'blob' && /\.(html|pdf|tex)$/i.test(entry.path))
      .map((entry) => entry.path)
      .sort((a, b) => a.localeCompare(b));

    return { branch, files };
  }

  function field(label, input) {
    return element('label', { class: 'field' }, label, input);
  }

  function renderAuthError(target, error) {
    target.hidden = false;
    target.textContent = error.message || String(error);
  }

  function showSetup(message) {
    const error = element('p', { class: 'auth-error', role: 'alert', hidden: true });
    if (message) renderAuthError(error, new Error(message));

    const owner = element('input', { name: 'owner', required: true, autocomplete: 'username', value: 'shisui16' });
    const repository = element('input', { name: 'repository', required: true, autocomplete: 'off', value: 'LaTeXfiles' });
    const token = element('input', { name: 'token', type: 'password', required: true, autocomplete: 'off' });
    const passphrase = element('input', { name: 'passphrase', type: 'password', required: true, minlength: 8, autocomplete: 'new-password' });
    const repeat = element('input', { name: 'repeat', type: 'password', required: true, minlength: 8, autocomplete: 'new-password' });
    const submit = element('button', { class: 'action-button', type: 'submit' }, 'Connect securely');
    const form = element('form', { class: 'auth-form' },
      field('GitHub username', owner),
      field('Private repository', repository),
      field('Fine-grained GitHub token', token),
      field('Passphrase for this browser', passphrase),
      field('Repeat passphrase', repeat),
      submit);

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      error.hidden = true;
      if (passphrase.value !== repeat.value) {
        renderAuthError(error, new Error('The passphrases do not match.'));
        return;
      }

      submit.disabled = true;
      try {
        const config = {
          owner: owner.value.trim(),
          repo: repository.value.trim(),
          token: token.value.trim(),
        };
        const connection = await connect(config);
        const sealed = await window.Fin.Vault.seal(config, passphrase.value);
        localStorage.setItem(STORAGE_KEY, sealed);
        showLibrary(config, connection);
      } catch (caught) {
        renderAuthError(error, caught);
      } finally {
        submit.disabled = false;
      }
    });

    app.replaceChildren(
      element('a', { class: 'back-link', href: '../index.html' }, '← Back to the website'),
      element('section', { class: 'hero auth-card' },
        element('p', { class: 'eyebrow' }, 'Private document library'),
        element('h1', {}, 'Sign in to your documents'),
        element('p', { class: 'intro' }, 'This page reads files only from a private GitHub repository after your token is verified.'),
        element('p', { class: 'auth-note' }, 'Create a fine-grained token for only this repository with Contents: read. Your token is encrypted in this browser with your passphrase; it is never added to the site files or sent to a site server.'),
        form,
        error)
    );
    owner.focus();
  }

  function showUnlock(sealed) {
    const error = element('p', { class: 'auth-error', role: 'alert', hidden: true });
    const passphrase = element('input', { type: 'password', required: true, autocomplete: 'current-password', autofocus: true });
    const submit = element('button', { class: 'action-button', type: 'submit' }, 'Unlock library');
    const reset = element('button', { class: 'action-button', type: 'button' }, 'Reset this browser');
    const form = element('form', { class: 'auth-form' },
      field('Passphrase', passphrase),
      submit);

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      error.hidden = true;
      submit.disabled = true;
      try {
        const config = await window.Fin.Vault.open(sealed, passphrase.value);
        const connection = await connect(config);
        showLibrary(config, connection);
      } catch (caught) {
        renderAuthError(error, caught);
      } finally {
        submit.disabled = false;
      }
    });

    reset.addEventListener('click', () => {
      if (!confirm('Remove the encrypted token from this browser? This does not change the private repository.')) return;
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
        renderAuthError(error, new Error('The saved login could not be removed from this browser.'));
        return;
      }
      showSetup();
    });

    app.replaceChildren(
      element('a', { class: 'back-link', href: '../index.html' }, '← Back to the website'),
      element('section', { class: 'hero auth-card' },
        element('p', { class: 'eyebrow' }, 'Private document library'),
        element('h1', {}, 'Unlock your documents'),
        element('p', { class: 'intro' }, 'Enter this browser’s passphrase. The private repository and token will be checked again.'),
        form,
        reset,
        error)
    );
    passphrase.focus();
  }

  function appendAction(container, label, file, kind) {
    if (kind === 'unavailable') {
      container.append(element('span', { class: 'conversion-status' }, label));
      return;
    }
    const button = element('button', { class: 'action-button', type: 'button' }, label);
    button.addEventListener('click', () => openFile(file, kind));
    container.append(button);
  }

  function documentRow(path, actions) {
    const title = path.split('/').pop();
    const row = element('li', { class: 'document-item' },
      element('div', {},
        element('h3', {}, title),
        element('p', { class: 'document-path' }, path)),
      element('div', { class: 'document-actions' }));
    row.dataset.search = `${path} ${title}`.toLocaleLowerCase();
    for (const action of actions) {
      appendAction(row.querySelector('.document-actions'), action.label, action.path, action.kind);
    }
    return row;
  }

  function showLibrary(config, connection) {
    clearIdleTimer();
    state.config = config;
    state.branch = connection.branch;
    state.files = connection.files;

    const filesByPath = new Map(state.files.map((path) => [path.toLocaleLowerCase(), path]));
    const texFiles = state.files.filter((path) => /\.tex$/i.test(path));
    const pdfFiles = state.files.filter((path) => /\.pdf$/i.test(path));
    const texRows = texFiles.map((path) => {
      const base = path.replace(/\.tex$/i, '');
      const html = filesByPath.get(`${base}.html`.toLocaleLowerCase());
      const pdf = filesByPath.get(`${base}.pdf`.toLocaleLowerCase());
      const actions = [];
      if (html) actions.push({ label: 'Read HTML', path: html, kind: 'html' });
      if (pdf) actions.push({ label: 'Open PDF', path: pdf, kind: 'pdf' });
      actions.push({ label: 'View TeX', path, kind: 'tex' });
      if (!html) actions.unshift({ label: 'HTML unavailable', path: '', kind: 'unavailable' });
      return documentRow(path, actions);
    });
    const pdfRows = pdfFiles.map((path) => documentRow(path, [{ label: 'Open PDF', path, kind: 'pdf' }]));

    const search = element('input', { id: 'document-search', type: 'search', placeholder: 'Search by title or folder', autocomplete: 'off' });
    const noResults = element('p', { class: 'empty-state', hidden: true }, 'No documents match that search.');
    const updateSearch = () => {
      const query = search.value.trim().toLocaleLowerCase();
      let visible = 0;
      app.querySelectorAll('.document-item').forEach((row) => {
        const matches = row.dataset.search.includes(query);
        row.hidden = !matches;
        if (matches) visible++;
      });
      noResults.hidden = visible !== 0;
    };
    search.addEventListener('input', updateSearch);

    const lockButton = element('button', { class: 'action-button', type: 'button' }, 'Lock');
    lockButton.addEventListener('click', lock);
    const texList = element('ul', { class: 'document-list' }, texRows.length ? texRows : element('li', { class: 'empty-state' }, 'No TeX sources found.'));
    const pdfList = element('ul', { class: 'document-list' }, pdfRows.length ? pdfRows : element('li', { class: 'empty-state' }, 'No compiled PDFs found.'));
    const signOut = element('footer', {}, `Connected to private repository ${config.owner}/${config.repo}.`);

    app.replaceChildren(
      element('a', { class: 'back-link', href: '../index.html' }, '← Back to the website'),
      element('header', { class: 'hero library-header' },
        element('div', {},
          element('p', { class: 'eyebrow' }, 'Private document library'),
          element('h1', {}, 'LaTeX documents'),
          element('p', {}, `${texFiles.length} TeX sources · ${pdfFiles.length} PDFs`)),
        lockButton),
      element('div', { class: 'search-wrap' },
        element('label', { for: 'document-search' }, 'Search documents'),
        search),
      element('section', { class: 'document-section', 'aria-labelledby': 'tex-heading' },
        element('div', { class: 'section-heading' },
          element('h2', { id: 'tex-heading' }, 'TeX sources and HTML versions'),
          element('p', {}, 'HTML conversions are available when generated in the private repository.')),
        texList),
      element('section', { class: 'document-section', 'aria-labelledby': 'pdf-heading' },
        element('div', { class: 'section-heading' },
          element('h2', { id: 'pdf-heading' }, 'All compiled PDFs'),
          element('p', {}, 'Includes PDFs without a matching TeX file.')),
        pdfList),
      noResults,
      signOut
    );
    startIdleTimer();
  }

  async function openFile(path, kind) {
    if (!path || !state.config) return;
    const config = state.config;
    viewerTitle.textContent = path;
    viewerContent.replaceChildren(element('p', { class: 'intro' }, 'Loading file from the private repository...'));
    if (!dialog.open) dialog.showModal();

    try {
      const encodedPath = path.split('/').map(encodeURIComponent).join('/');
      const response = await request(config, `${repoPath(config)}/contents/${encodedPath}?ref=${encodeURIComponent(state.branch)}`, 'application/vnd.github.raw+json');
      if (state.config !== config) return;

      if (kind === 'pdf') {
        const url = URL.createObjectURL(await response.blob());
        state.objectUrls.add(url);
        const frame = element('iframe', { class: 'file-preview', title: path });
        frame.src = url;
        viewerContent.replaceChildren(frame);
      } else if (kind === 'html') {
        const frame = element('iframe', { class: 'file-preview', title: path, sandbox: 'allow-scripts' });
        frame.srcdoc = safeDocumentHtml(await response.text());
        viewerContent.replaceChildren(frame);
      } else {
        const source = await response.text();
        viewerContent.replaceChildren(element('pre', { class: 'source-preview' }, source));
      }
    } catch (error) {
      if (state.config !== config) return;
      viewerContent.replaceChildren(element('p', { class: 'auth-error', role: 'alert' }, error.message || String(error)));
    }
  }

  function safeDocumentHtml(markup) {
    const parsed = new DOMParser().parseFromString(markup, 'text/html');
    parsed.querySelectorAll('script').forEach((script) => {
      if (script.getAttribute('src') !== MATHJAX_URL) script.remove();
    });
    parsed.querySelectorAll('iframe, object, embed, base, form, meta[http-equiv="refresh"]').forEach((node) => node.remove());
    parsed.querySelectorAll('*').forEach((node) => {
      Array.from(node.attributes).forEach((attribute) => {
        const name = attribute.name.toLocaleLowerCase();
        const value = attribute.value.trim().toLocaleLowerCase();
        if (name.startsWith('on') || name === 'srcdoc' || ((name === 'href' || name === 'src') && /^(javascript|vbscript):/.test(value))) {
          node.removeAttribute(attribute.name);
        }
      });
    });

    const policy = parsed.createElement('meta');
    policy.httpEquiv = 'Content-Security-Policy';
    policy.content = "default-src 'none'; base-uri 'none'; form-action 'none'; script-src https://cdn.jsdelivr.net; style-src 'unsafe-inline'; img-src data:; font-src data: https://cdn.jsdelivr.net; connect-src 'none'";
    parsed.head.prepend(policy);
    return '<!doctype html>' + parsed.documentElement.outerHTML;
  }

  function clearIdleTimer() {
    clearTimeout(state.idleTimer);
    state.idleTimer = null;
  }

  function startIdleTimer() {
    clearIdleTimer();
    state.idleTimer = setTimeout(lock, IDLE_TIMEOUT);
  }

  function lock() {
    clearIdleTimer();
    state.config = null;
    state.branch = null;
    state.files = [];
    if (dialog.open) dialog.close();
    state.objectUrls.forEach((url) => URL.revokeObjectURL(url));
    state.objectUrls.clear();

    let sealed;
    try {
      sealed = localStorage.getItem(STORAGE_KEY);
    } catch {
      showSetup('This browser blocks local storage; the encrypted login cannot be read.');
      return;
    }
    if (sealed) showUnlock(sealed);
    else showSetup();
  }

  document.getElementById('close-viewer').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {
    viewerContent.replaceChildren();
    state.objectUrls.forEach((url) => URL.revokeObjectURL(url));
    state.objectUrls.clear();
  });
  document.addEventListener('pointerdown', () => state.config && startIdleTimer(), { passive: true });
  document.addEventListener('keydown', () => state.config && startIdleTimer(), { passive: true });

  if (!window.Fin || !window.Fin.Vault) {
    app.replaceChildren(element('p', { class: 'auth-error', role: 'alert' }, 'The secure vault helper could not be loaded.'));
    return;
  }

  try {
    const sealed = localStorage.getItem(STORAGE_KEY);
    if (sealed) showUnlock(sealed);
    else showSetup();
  } catch {
    showSetup('This browser blocks local storage. Use a standard browser window to unlock the library.');
  }
})();
