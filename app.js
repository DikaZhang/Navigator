'use strict';

// =============================================
//  默认站点数据（首次加载时初始化）
// =============================================
const DEFAULT_SITES = [
  { name: 'GitHub', url: 'https://github.com', icon: 'https://github.com/favicon.ico', emoji: '', desc: '全球最大代码托管平台，开源项目的家园', cat: '开发' },
  { name: 'Stack Overflow', url: 'https://stackoverflow.com', icon: 'https://stackoverflow.com/favicon.ico', emoji: '', desc: '程序员问答社区，解决技术难题', cat: '开发' },
  { name: 'MDN Web Docs', url: 'https://developer.mozilla.org', icon: 'https://developer.mozilla.org/favicon-48x48.png', emoji: '', desc: 'Web 技术权威文档，HTML/CSS/JS 参考', cat: '开发' },
  { name: 'Can I Use', url: 'https://caniuse.com', icon: '', emoji: '🌐', desc: '浏览器兼容性查询，前端开发必备', cat: '开发' },
  { name: 'Regex101', url: 'https://regex101.com', icon: '', emoji: '🔤', desc: '在线正则表达式调试与测试工具', cat: '开发' },
  { name: 'CodePen', url: 'https://codepen.io', icon: 'https://codepen.io/favicon.ico', emoji: '', desc: '前端代码在线 Playground，灵感无限', cat: '开发' },
  { name: 'ChatGPT', url: 'https://chat.openai.com', icon: 'https://chat.openai.com/favicon.ico', emoji: '', desc: 'OpenAI 出品的强大 AI 对话助手', cat: 'AI' },
  { name: 'Claude', url: 'https://claude.ai', icon: '', emoji: '🤖', desc: 'Anthropic 出品的安全可靠 AI 助手', cat: 'AI' },
  { name: 'Gemini', url: 'https://gemini.google.com', icon: '', emoji: '✨', desc: 'Google 的多模态 AI，强大的推理能力', cat: 'AI' },
  { name: 'Midjourney', url: 'https://www.midjourney.com', icon: '', emoji: '🎨', desc: 'AI 绘图平台，生成精美艺术图像', cat: 'AI' },
  { name: 'Perplexity', url: 'https://www.perplexity.ai', icon: '', emoji: '🔍', desc: 'AI 驱动的搜索引擎，实时信息查询', cat: 'AI' },
  { name: 'Figma', url: 'https://www.figma.com', icon: 'https://www.figma.com/favicon.ico', emoji: '', desc: '协作式 UI/UX 设计工具，原型设计首选', cat: '设计' },
  { name: 'Unsplash', url: 'https://unsplash.com', icon: 'https://unsplash.com/favicon.ico', emoji: '', desc: '免费高质量图片素材，全球摄影师贡献', cat: '设计' },
  { name: 'Dribbble', url: 'https://dribbble.com', icon: 'https://dribbble.com/favicon.ico', emoji: '', desc: '设计师作品展示社区，汲取创意灵感', cat: '设计' },
  { name: 'Coolors', url: 'https://coolors.co', icon: '', emoji: '🎨', desc: '超快配色方案生成工具', cat: '设计' },
  { name: 'YouTube', url: 'https://www.youtube.com', icon: 'https://www.youtube.com/favicon.ico', emoji: '', desc: '全球最大视频平台，学习教程无限', cat: '学习' },
  { name: 'Wikipedia', url: 'https://zh.wikipedia.org', icon: '', emoji: '📚', desc: '维基百科，全球最大的自由百科全书', cat: '学习' },
  { name: 'Hacker News', url: 'https://news.ycombinator.com', icon: '', emoji: '🧡', desc: 'Y Combinator 旗下科技资讯社区', cat: '资讯' },
  { name: 'V2EX', url: 'https://www.v2ex.com', icon: '', emoji: '💬', desc: '中国程序员技术与生活讨论社区', cat: '资讯' },
  { name: '少数派', url: 'https://sspai.com', icon: '', emoji: '📱', desc: '数字生活方式媒体，高质量效率工具推荐', cat: '资讯' },
  { name: 'Notion', url: 'https://www.notion.so', icon: 'https://www.notion.so/favicon.ico', emoji: '', desc: '一站式笔记与项目管理工具', cat: '效率' },
  { name: 'Excalidraw', url: 'https://excalidraw.com', icon: '', emoji: '✏️', desc: '手绘风在线白板，快速绘制流程图', cat: '效率' },
];

const PRESET_EMOJIS = [
  '\uD83C\uDF10', '\uD83D\uDD25', '\u2B50', '\uD83D\uDCCD', '\uD83D\uDEE0', '\uD83C\uDFA8', '\uD83D\uDE80', '\uD83E\uDD16', '\uD83D\uDCDA', '\uD83D\uDCBB',
  '\uD83D\uDCB0', '\uD83C\uDFAE', '\uD83D\uDCA1', '\uD83D\uDCF1', '\uD83C\uDFAC', '\uD83D\uDDA7', '\uD83D\uDCF8', '\u26A1', '\uD83C\uDF08', '\uD83C\uDF40',
  '\uD83C\uDFE0', '\uD83D\uDEB2', '\uD83C\uDF54', '\u2615', '\uD83C\uDFE2', '\uD83C\uDFD7', '\uD83D\uDDF3', '\uD83D\uDCC1', '\uD83D\uDCDD', '\uD83D\uDED2'
];

// =============================================
//  localStorage Keys
// =============================================
const K_PUBLIC = 'nav-sites-public';
const K_PRIVATE = 'nav-sites-private';
const K_PRIV_CATS = 'nav-private-cats';
const K_THEME = 'nav-theme';
const K_CAT_ORDER = 'nav-cat-order';

// =============================================
//  应用状态
// =============================================
const S = {
  publicSites: [],
  privateSites: [],   // 解锁后内存中的私密站点
  isUnlocked: false,
  currentPw: null, // 内存临时密码，刷新后清空
  currentCat: 'all',
  currentQuery: '',
  currentEngine: 'https://www.google.com/search?q=',
  editingId: null,
  pendingDelId: null,
  pwCallback: null,
  pwMode: null,
};

// =============================================
//  工具函数
// =============================================
function genId() {
  return crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}
function highlight(text, q) {
  if (!q || !text) return text || '';
  const re = new RegExp(`(${q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
  return text.replace(re, '<mark style="background:rgba(124,106,255,.3);border-radius:3px;color:inherit">$1</mark>');
}
function showToast(msg, type = 'success') {
  const wrap = document.getElementById('toastWrap');
  const t = document.createElement('div');
  t.className = `toast toast-${type}`;
  t.textContent = msg;
  wrap.appendChild(t);
  requestAnimationFrame(() => t.classList.add('show'));
  setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 300); }, 3000);
}

// =============================================
//  Store — 数据读写
// =============================================
const Store = {
  init() {
    const raw = localStorage.getItem(K_PUBLIC);
    if (!raw) {
      S.publicSites = DEFAULT_SITES.map((s, i) => ({ ...s, id: genId(), order: i, private: false }));
      this.savePublic();
    } else {
      S.publicSites = JSON.parse(raw);
    }
  },
  savePublic() { localStorage.setItem(K_PUBLIC, JSON.stringify(S.publicSites)); },
  getPrivateCiphertext() { return localStorage.getItem(K_PRIVATE); },
  savePrivateCiphertext(ct) { localStorage.setItem(K_PRIVATE, ct); },
  getPrivateCats() { try { return JSON.parse(localStorage.getItem(K_PRIV_CATS) || '[]'); } catch { return []; } },
  savePrivateCats(cats) { localStorage.setItem(K_PRIV_CATS, JSON.stringify(cats)); },
  hasPrivateData() { return !!localStorage.getItem(K_PRIVATE); },
  getAllVisible() { return S.isUnlocked ? [...S.publicSites, ...S.privateSites] : [...S.publicSites]; },
  getAllCats() {
    const allPub = [...new Set(S.publicSites.map(s => s.cat))];
    const saved = this.getCatOrder();
    // 将和已保存顺序合并，朝未分类的侚在末尾
    const ordered = [...saved.filter(c => allPub.includes(c)), ...allPub.filter(c => !saved.includes(c))];
    return { pub: ordered, priv: this.getPrivateCats() };
  },
  getCatOrder() { try { return JSON.parse(localStorage.getItem(K_CAT_ORDER) || '[]'); } catch { return []; } },
  saveCatOrder(order) { localStorage.setItem(K_CAT_ORDER, JSON.stringify(order)); },
  syncCatOrder() {
    // 将公开站点中有站点的分类同步到顺序表，但保留手动新建的空分类
    const existing = [...new Set(S.publicSites.map(s => s.cat))];
    const order = this.getCatOrder();
    // 保留 order 中已有的条目（包括手动新建的空分类），再把有站点但不在 order 中的新分类追加
    const next = [...order, ...existing.filter(c => !order.includes(c))];
    this.saveCatOrder(next);
  },
  async renameCategory(oldName, newName) {
    S.publicSites.forEach(s => { if (s.cat === oldName) s.cat = newName; });
    if (S.isUnlocked) S.privateSites.forEach(s => { if (s.cat === oldName) s.cat = newName; });
    const order = this.getCatOrder().map(c => c === oldName ? newName : c);
    this.saveCatOrder(order);
    this.savePublic();
    if (S.isUnlocked) { this.syncPrivateCats(); await this.savePrivate(); }
  },
  async deleteCategory(catName, moveTo) {
    if (moveTo) {
      S.publicSites.forEach(s => { if (s.cat === catName) s.cat = moveTo; });
      if (S.isUnlocked) S.privateSites.forEach(s => { if (s.cat === catName) s.cat = moveTo; });
    } else {
      S.publicSites = S.publicSites.filter(s => s.cat !== catName);
      if (S.isUnlocked) S.privateSites = S.privateSites.filter(s => s.cat !== catName);
    }
    const order = this.getCatOrder().filter(c => c !== catName);
    this.saveCatOrder(order);
    this.savePublic();
    if (S.isUnlocked) { this.syncPrivateCats(); await this.savePrivate(); }
  },
  reorderCategory(catName, dir) {
    const order = this.getCatOrder();
    const i = order.indexOf(catName);
    if (i < 0) return;
    const ni = dir === 'up' ? i - 1 : i + 1;
    if (ni < 0 || ni >= order.length) return;
    [order[i], order[ni]] = [order[ni], order[i]];
    this.saveCatOrder(order);
  },
  addEmptyCategory(name) {
    const order = this.getCatOrder();
    if (!order.includes(name)) { order.push(name); this.saveCatOrder(order); }
  },
  syncPrivateCats() { this.savePrivateCats([...new Set(S.privateSites.map(s => s.cat))]); },
  async savePrivate() {
    if (!S.currentPw) return;
    const ct = await CryptoUtil.encrypt(S.currentPw, JSON.stringify(S.privateSites));
    this.savePrivateCiphertext(ct);
  },

  async addSite(site) {
    if (site.private) { S.privateSites.push(site); this.syncPrivateCats(); await this.savePrivate(); }
    else { S.publicSites.push(site); this.savePublic(); }
  },
  async updateSite(id, data) {
    const pi = S.publicSites.findIndex(s => s.id === id);
    const ri = S.privateSites.findIndex(s => s.id === id);
    if (pi >= 0) {
      const old = S.publicSites[pi];
      if (data.private) { S.publicSites.splice(pi, 1); S.privateSites.push({ ...old, ...data }); }
      else { S.publicSites[pi] = { ...old, ...data }; }
      this.savePublic();
    } else if (ri >= 0) {
      const old = S.privateSites[ri];
      if (!data.private) { S.privateSites.splice(ri, 1); S.publicSites.push({ ...old, ...data }); this.savePublic(); }
      else { S.privateSites[ri] = { ...old, ...data }; }
    }
    this.syncPrivateCats(); await this.savePrivate();
  },
  async deleteSite(id) {
    const pi = S.publicSites.findIndex(s => s.id === id);
    if (pi >= 0) { S.publicSites.splice(pi, 1); this.savePublic(); return; }
    const ri = S.privateSites.findIndex(s => s.id === id);
    if (ri >= 0) { S.privateSites.splice(ri, 1); this.syncPrivateCats(); await this.savePrivate(); }
  },
  async moveSite(id, dir) {
    const move = (arr) => {
      const i = arr.findIndex(s => s.id === id);
      if (i < 0) return false;
      const ni = dir === 'up' ? i - 1 : i + 1;
      if (ni < 0 || ni >= arr.length) return true;
      [arr[i], arr[ni]] = [arr[ni], arr[i]]; return true;
    };
    if (!move(S.publicSites)) move(S.privateSites);
    this.savePublic(); await this.savePrivate();
  },
};

// =============================================
//  Private — 加密/解密
// =============================================
const Private = {
  async unlock(pw) {
    const ct = Store.getPrivateCiphertext();
    if (!ct) throw new Error('无私密数据');
    S.privateSites = JSON.parse(await CryptoUtil.decrypt(pw, ct));
    S.isUnlocked = true; S.currentPw = pw;
  },
  lock() { S.privateSites = []; S.isUnlocked = false; S.currentPw = null; },
  async setPassword(pw) {
    S.currentPw = pw; S.isUnlocked = true; S.privateSites = [];
    Store.syncPrivateCats();
    const ct = await CryptoUtil.encrypt(pw, JSON.stringify([]));
    Store.savePrivateCiphertext(ct);
  },
  async changePassword(oldPw, newPw) {
    await this.unlock(oldPw); S.currentPw = newPw; await Store.savePrivate();
  },
  async clear(pw) {
    await this.unlock(pw);
    localStorage.removeItem(K_PRIVATE); localStorage.removeItem(K_PRIV_CATS);
    S.privateSites = []; S.isUnlocked = false; S.currentPw = null;
  },
};

// =============================================
//  密码弹窗
// =============================================
const PwModal = {
  show({ title, desc, icon = '🔒', mode, onConfirm }) {
    S.pwMode = mode; S.pwCallback = onConfirm;
    document.getElementById('pwTitle').textContent = title;
    document.getElementById('pwDesc').textContent = desc;
    document.getElementById('pwIcon').textContent = icon;
    document.getElementById('pwInput1').value = '';
    document.getElementById('pwInput2').value = '';
    document.getElementById('pwInput3').value = '';
    document.getElementById('pwError').textContent = '';
    // 标签和展示逻辑
    if (mode === 'change') {
      document.getElementById('pwLbl1').textContent = '旧密码';
      document.getElementById('pwLbl2').textContent = '新密码';
      document.getElementById('pwGroup2').style.display = '';
      document.getElementById('pwGroup3').style.display = '';
    } else if (mode === 'set') {
      document.getElementById('pwLbl1').textContent = '密码';
      document.getElementById('pwLbl2').textContent = '确认密码';
      document.getElementById('pwGroup2').style.display = '';
      document.getElementById('pwGroup3').style.display = 'none';
    } else {
      document.getElementById('pwLbl1').textContent = '密码';
      document.getElementById('pwGroup2').style.display = 'none';
      document.getElementById('pwGroup3').style.display = 'none';
    }
    document.getElementById('pwBackdrop').classList.add('show');
    document.getElementById('pwInput1').focus();
  },
  hide() { document.getElementById('pwBackdrop').classList.remove('show'); },
  async confirm() {
    const pw1 = document.getElementById('pwInput1').value;
    const pw2 = document.getElementById('pwInput2').value;
    const pw3 = document.getElementById('pwInput3').value;
    const err = document.getElementById('pwError');
    err.textContent = '';
    if (!pw1) { err.textContent = '密码不能为空'; return; }
    // 设置密码：两次输入必须相同
    if (S.pwMode === 'set' && pw1 !== pw2) {
      err.textContent = '两次密码不一致'; return;
    }
    // 修改密码：需要新密码非空，且两次新密码一致
    if (S.pwMode === 'change') {
      if (!pw2) { err.textContent = '新密码不能为空'; return; }
      if (pw2 !== pw3) { err.textContent = '两次新密码不一致'; return; }
    }
    const btn = document.getElementById('pwConfirm');
    btn.disabled = true; btn.textContent = '处理中…';
    try {
      // change 模式传 (oldPw, newPw)；set 模式传 (pw) 只需一个参数
      if (S.pwMode === 'change') await S.pwCallback(pw1, pw2);
      else await S.pwCallback(pw1);
      this.hide();
    } catch (e) {
      err.textContent = e.message || '操作失败';
    } finally { btn.disabled = false; btn.textContent = '确认'; }
  },
};

// =============================================
//  主界面渲染
// =============================================
function renderFilterBar() {
  const bar = document.getElementById('filterBar');
  bar.innerHTML = '';
  const mkBtn = (label, cat, priv = false) => {
    const locked = priv && !S.isUnlocked;
    const btn = document.createElement('button');
    btn.className = 'filter-btn' + (S.currentCat === cat ? ' active' : '') + (priv ? ' filter-priv' : '');
    btn.dataset.cat = cat; btn.dataset.private = priv ? '1' : '0';
    btn.textContent = (locked ? '🔒 ' : priv ? '🔓 ' : '') + label;
    bar.appendChild(btn);
  };
  mkBtn('全部', 'all');
  const { pub, priv } = Store.getAllCats();
  pub.forEach(c => mkBtn(c, c, false));
  priv.forEach(c => mkBtn(c, c, true));
}

function renderCards() {
  const grid = document.getElementById('siteGrid');
  const empty = document.getElementById('emptyState');
  const q = S.currentQuery.toLowerCase().trim();
  const sites = Store.getAllVisible().filter(s => {
    if (S.currentCat !== 'all' && s.cat !== S.currentCat) return false;
    if (q && !s.name.toLowerCase().includes(q) && !(s.desc || '').toLowerCase().includes(q) && !s.cat.toLowerCase().includes(q)) return false;
    return true;
  });
  grid.innerHTML = '';
  if (!sites.length) { empty.style.display = 'block'; return; }
  empty.style.display = 'none';
  sites.forEach((site, i) => {
    const a = document.createElement('a');
    a.className = 'site-card' + (site.private ? ' site-card-private' : '');
    a.href = site.url; a.target = '_blank'; a.rel = 'noopener noreferrer';
    a.style.animationDelay = `${i * 0.04}s`;
    const iconHtml = site.icon
      ? `<div class="card-icon"><img src="${site.icon}" alt="" onerror="this.parentElement.textContent='${site.emoji || site.name[0]}'" /></div>`
      : `<div class="card-icon">${site.emoji || site.name[0]}</div>`;
    const displayUrl = site.url.replace(/^https?:\/\//, '').replace(/\/$/, '');
    a.innerHTML = `
      <div class="card-top">${iconHtml}<div style="min-width:0">
        <div class="card-name">${highlight(site.name, q)}</div>
        <span class="card-tag">${site.cat}${site.private ? ' 🔒' : ''}</span>
      </div></div>
      <p class="card-desc">${highlight(site.desc || '', q)}</p>
      <div class="card-url">${displayUrl}</div>`;
    grid.appendChild(a);
  });
}

function render() { renderFilterBar(); renderCards(); }

// =============================================
//  管理抽屉
// =============================================
const Drawer = {
  open(tab = 'list') {
    document.getElementById('manageDrawer').classList.add('open');
    document.getElementById('overlay').classList.add('show');
    this.switchTab(tab);
  },
  close() {
    document.getElementById('manageDrawer').classList.remove('open');
    document.getElementById('overlay').classList.remove('show');
    S.editingId = null;
  },
  switchTab(tab) {
    document.querySelectorAll('.dtab').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
    document.querySelectorAll('.drawer-panel').forEach(p => p.classList.toggle('active', p.id === `panel-${tab}`));
    if (tab === 'list') this.renderList();
    if (tab === 'form') this.renderForm(S.editingId);
    if (tab === 'cats') this.renderCats();
    if (tab === 'security') this.renderSecurity();
  },
  renderList() {
    const list = document.getElementById('manageList');
    const q = document.getElementById('drawerSearch').value.toLowerCase();
    const all = [...S.publicSites, ...(S.isUnlocked ? S.privateSites : [])];
    list.innerHTML = '';
    const filtered = all.filter(s => !q || s.name.toLowerCase().includes(q) || s.cat.toLowerCase().includes(q));
    if (!filtered.length) { list.innerHTML = '<p class="list-empty">暂无站点，点击「添加」开始</p>'; return; }
    // 分组
    const groups = {};
    filtered.forEach(s => { if (!groups[s.cat]) groups[s.cat] = []; groups[s.cat].push(s); });
    Object.entries(groups).forEach(([cat, sites]) => {
      const g = document.createElement('div');
      g.className = 'manage-group';
      g.innerHTML = `<div class="manage-group-title">${cat}</div>`;
      sites.forEach(site => {
        const item = document.createElement('div');
        item.className = 'manage-item';
        const ico = site.icon
          ? `<img src="${site.icon}" onerror="this.parentElement.textContent='${site.emoji || site.name[0]}'" />`
          : (site.emoji || site.name[0]);
        item.innerHTML = `
          <div class="manage-item-icon">${ico}</div>
          <div class="manage-item-info">
            <div class="manage-item-name">${site.name}${site.private ? '<span class="priv-badge">私密</span>' : ''}</div>
            <div class="manage-item-url">${site.url}</div>
          </div>
          <div class="manage-item-actions">
            <button class="mact-btn" data-action="up"   data-id="${site.id}" title="上移">↑</button>
            <button class="mact-btn" data-action="down" data-id="${site.id}" title="下移">↓</button>
            <button class="mact-btn" data-action="edit" data-id="${site.id}" title="编辑">✏️</button>
            <button class="mact-btn mact-del" data-action="del" data-id="${site.id}" title="删除">🗑️</button>
          </div>`;
        g.appendChild(item);
      });
      list.appendChild(g);
    });
    if (Store.hasPrivateData() && !S.isUnlocked) {
      const n = document.createElement('div');
      n.className = 'list-locked-notice';
      n.innerHTML = `<span>🔒 私密站点已锁定</span><button class="btn-link" id="unlockManageBtn">解锁查看</button>`;
      list.appendChild(n);
      document.getElementById('unlockManageBtn').onclick = () => this._doUnlock();
    }
  },
  renderForm(id = null) {
    S.editingId = id;
    const isEdit = !!id;
    document.getElementById('formTitle').textContent = isEdit ? '编辑站点' : '添加站点';
    document.getElementById('formSubmit').textContent = isEdit ? '保存修改' : '添加';
    // 更新 datalist
    const { pub, priv } = Store.getAllCats();
    const opts = [...pub, ...priv].map(c => `<option value="${c}">`).join('');
    document.getElementById('catDatalist').innerHTML = opts + `<option value="➕ 新建分类 (直接打字输入)">`;
    if (isEdit) {
      const site = [...S.publicSites, ...S.privateSites].find(s => s.id === id);
      if (!site) return;
      ['formId', 'formName', 'formUrl', 'formEmoji', 'formIcon', 'formDesc', 'formCat'].forEach(fid => {
        const map = { formId: 'id', formName: 'name', formUrl: 'url', formEmoji: 'emoji', formIcon: 'icon', formDesc: 'desc', formCat: 'cat' };
        document.getElementById(fid).value = site[map[fid]] || '';
      });
      document.getElementById('formPrivate').checked = !!site.private;
    } else {
      document.getElementById('siteForm').reset();
      document.getElementById('formId').value = '';
    }
    // 强制设置私密标签，避免 HTML 编码问题
    const privLabel = document.querySelector('.toggle-label span');
    if (privLabel) privLabel.innerHTML = '&#128274; 设为私密';

    this.renderEmojiPicker();
  },
  renderEmojiPicker() {
    const container = document.getElementById('emojiPicker');
    if (!container) return;
    const input = document.getElementById('formEmoji');
    container.innerHTML = PRESET_EMOJIS.map(e => `<span class="emoji-item" title="点击选择">${e}</span>`).join('');

    // 显示逻辑
    input.onfocus = () => container.classList.add('show');

    container.querySelectorAll('.emoji-item').forEach(item => {
      item.onclick = (e) => {
        e.stopPropagation(); // 防止触发 input 的 focus
        input.value = item.textContent;
        container.classList.remove('show');
        showToast('已选择图标 ' + item.textContent, 'info');
      };
    });

    // 点击外部关闭 — 移除旧监听器，避免重复累积
    if (container._hidePickerHandler) {
      document.removeEventListener('click', container._hidePickerHandler);
    }
    container._hidePickerHandler = (e) => {
      if (!container.contains(e.target) && e.target !== input) {
        container.classList.remove('show');
      }
    };
    document.addEventListener('click', container._hidePickerHandler);
  },
  renderSecurity() {
    const box = document.getElementById('securityStatus');
    const has = Store.hasPrivateData();
    if (!has) {
      box.innerHTML = `<div class="security-card">
        <div class="security-icon">🔓</div>
        <h4>尚未设置私密密码</h4>
        <p class="sec-desc">设置密码后，可将站点标记为"私密"，他人无法直接查看。</p>
        <button class="btn-primary full-btn" id="btnSetPw">设置密码</button>
      </div>`;
      document.getElementById('btnSetPw').onclick = () => this._doSetPw();
    } else {
      box.innerHTML = `<div class="security-card">
        <div class="security-icon">🔐</div>
        <h4>私密保护已启用</h4>
        <p class="sec-desc">私密站点已加密存储，刷新页面后需重新输入密码。</p>
        <div class="sec-status">${S.isUnlocked ? '✅ 当前已解锁' : '🔒 当前已锁定'}</div>
        <div class="sec-btns">
          ${!S.isUnlocked
          ? `<button class="btn-primary" id="btnUnlockSec">解锁</button>`
          : `<button class="btn-secondary" id="btnLockSec">锁定</button>`}
          <button class="btn-secondary" id="btnChangePw">修改密码</button>
          <button class="btn-danger" id="btnClearPriv">清除所有私密数据</button>
        </div>
      </div>`;
      if (!S.isUnlocked) {
        document.getElementById('btnUnlockSec').onclick = () => this._doUnlock(() => { this.renderSecurity(); render(); });
      } else {
        document.getElementById('btnLockSec').onclick = () => { Private.lock(); this.renderSecurity(); render(); showToast('已锁定私密内容'); };
      }
      document.getElementById('btnChangePw').onclick = () => this._doChangePw();
      document.getElementById('btnClearPriv').onclick = () => this._doClear();
    }
  },
  _doUnlock(cb) {
    PwModal.show({
      title: '解锁私密内容', desc: '请输入密码', mode: 'unlock', onConfirm: async (pw) => {
        await Private.unlock(pw); showToast('已解锁 🔓'); if (cb) cb(); else { render(); this.renderList(); }
      }
    });
  },
  _doSetPw() {
    PwModal.show({
      title: '设置私密密码', desc: '设置后私密站点将被加密保护', icon: '🔐', mode: 'set', onConfirm: async (pw) => {
        await Private.setPassword(pw); showToast('密码设置成功 🔐'); this.renderSecurity();
      }
    });
  },
  _doChangePw() {
    PwModal.show({
      title: '修改密码', desc: '请先输入旧密码，再输入新密码', icon: '🔑', mode: 'change', onConfirm: async (oldPw, newPw) => {
        await Private.changePassword(oldPw, newPw); showToast('密码已修改'); this.renderSecurity();
      }
    });
  },
  _doClear() {
    PwModal.show({
      title: '清除私密数据', desc: '输入密码确认后，所有私密站点将被永久删除', icon: '⚠️', mode: 'unlock', onConfirm: async (pw) => {
        await Private.clear(pw); showToast('私密数据已清除'); this.renderSecurity(); render();
      }
    });
  },
  renderCats() {
    const list = document.getElementById('catList');
    list.innerHTML = '';
    const allCats = Store.getCatOrder();
    const privCats = Store.getPrivateCats();

    if (!allCats.length && !privCats.length) {
      list.innerHTML = '<p class="list-empty">暂无分类，添加站点时会自动创建</p>';
      return;
    }

    // 渲染公开分类
    if (allCats.length) {
      const groupTitle = document.createElement('div');
      groupTitle.className = 'manage-group-title';
      groupTitle.textContent = '公开分类';
      list.appendChild(groupTitle);
      allCats.forEach((cat, i) => {
        const count = S.publicSites.filter(s => s.cat === cat).length;
        const item = document.createElement('div');
        item.className = 'manage-item';
        item.innerHTML = `
          <div class="manage-item-icon">📂</div>
          <div class="manage-item-info">
            <div class="manage-item-name" id="catLabel-${i}">${cat}</div>
            <div class="manage-item-url">${count} 个站点</div>
          </div>
          <div class="manage-item-actions">
            <button class="mact-btn" data-cat-action="up"   data-cat="${cat}" title="上移">↑</button>
            <button class="mact-btn" data-cat-action="down" data-cat="${cat}" title="下移">↓</button>
            <button class="mact-btn" data-cat-action="rename" data-cat="${cat}" title="重命名">✏️</button>
            <button class="mact-btn mact-del" data-cat-action="del" data-cat="${cat}" title="删除">🗑️</button>
          </div>`;
        list.appendChild(item);
      });
    }

    // 渲染私密分类（只读，除非已解锁）
    if (privCats.length) {
      const groupTitle = document.createElement('div');
      groupTitle.className = 'manage-group-title';
      groupTitle.textContent = S.isUnlocked ? '私密分类（已解锁）' : '私密分类 🔒';
      list.appendChild(groupTitle);
      privCats.forEach(cat => {
        const count = S.isUnlocked ? S.privateSites.filter(s => s.cat === cat).length : '?';
        const item = document.createElement('div');
        item.className = 'manage-item';
        item.innerHTML = `
          <div class="manage-item-icon">🔒</div>
          <div class="manage-item-info">
            <div class="manage-item-name">${cat}</div>
            <div class="manage-item-url">${S.isUnlocked ? count + ' 个站点' : '需解锁后管理'}</div>
          </div>
          <div class="manage-item-actions">
            ${S.isUnlocked
            ? `<button class="mact-btn" data-cat-action="rename" data-cat="${cat}" data-priv="1" title="重命名">✏️</button>
                 <button class="mact-btn mact-del" data-cat-action="del" data-cat="${cat}" data-priv="1" title="删除">🗑️</button>`
            : `<button class="mact-btn" data-cat-action="unlock-first" title="需先解锁">🔒</button>`
          }
          </div>`;
        list.appendChild(item);
      });
    }
  },
};

// =============================================
//  删除确认弹窗
// =============================================
function showDelModal(id, name) {
  S.pendingDelId = id;
  document.getElementById('delDesc').textContent = `确定要删除「${name}」吗？此操作不可撤销。`;
  document.getElementById('delBackdrop').classList.add('show');
}
function hideDelModal() { document.getElementById('delBackdrop').classList.remove('show'); S.pendingDelId = null; }

// =============================================
//  删除分类弹窗
// =============================================
let _pendingDelCat = null;
function showDelCatModal(catName) {
  _pendingDelCat = catName;
  const { pub, priv } = Store.getAllCats();
  const others = [...pub, ...priv].filter(c => c !== catName);
  document.getElementById('delCatDesc').textContent = `确定要删除分类「${catName}」吗？`;
  document.getElementById('delCatError').textContent = '';
  const sel = document.getElementById('delCatMoveSelect');
  sel.innerHTML = others.map(c => `<option value="${c}">${c}</option>`).join('');
  document.getElementById('delCatMoveGroup').style.display = others.length ? '' : 'none';
  document.getElementById('delCatMove').style.display = others.length ? '' : 'none';
  document.getElementById('delCatBackdrop').classList.add('show');
}
function hideDelCatModal() { document.getElementById('delCatBackdrop').classList.remove('show'); _pendingDelCat = null; }

// =============================================
//  主题
// =============================================
function applyTheme(t) {
  t === 'light' ? document.documentElement.setAttribute('data-theme', 'light') : document.documentElement.removeAttribute('data-theme');
  document.getElementById('themeToggle').textContent = t === 'light' ? '☀️' : '🌙';
  localStorage.setItem(K_THEME, t);
}
function toggleTheme() { applyTheme(localStorage.getItem(K_THEME) === 'light' ? 'dark' : 'light'); }

// =============================================
//  事件绑定
// =============================================
function bindEvents() {
  // 顶部搜索
  document.getElementById('searchInput').addEventListener('input', e => { S.currentQuery = e.target.value; renderCards(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      document.getElementById('searchInput').value = ''; S.currentQuery = ''; renderCards();
      PwModal.hide(); hideDelModal(); Drawer.close();
    }
    if (e.key === '/' && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
      e.preventDefault(); document.getElementById('searchInput').focus();
    }
  });

  // 分类过滤
  document.getElementById('filterBar').addEventListener('click', e => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    const cat = btn.dataset.cat;
    const isPriv = btn.dataset.private === '1';
    if (isPriv && !S.isUnlocked) {
      PwModal.show({
        title: '解锁私密分类', desc: `输入密码后查看「${cat}」分类`, mode: 'unlock', onConfirm: async (pw) => {
          await Private.unlock(pw); S.currentCat = cat; showToast('已解锁 🔓'); render();
        }
      });
      return;
    }
    S.currentCat = cat; render();
  });

  // 搜索引擎
  document.querySelectorAll('.engine-btn').forEach(btn => btn.addEventListener('click', () => {
    document.querySelectorAll('.engine-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active'); S.currentEngine = btn.dataset.engine;
  }));
  document.getElementById('searchEngineForm').addEventListener('submit', e => {
    e.preventDefault();
    const q = document.getElementById('engineQuery').value.trim();
    if (q) window.open(S.currentEngine + encodeURIComponent(q), '_blank');
  });

  // 主题
  document.getElementById('themeToggle').addEventListener('click', toggleTheme);

  // 管理按钮
  document.getElementById('manageBtn').addEventListener('click', () => Drawer.open('list'));
  document.getElementById('drawerClose').addEventListener('click', () => Drawer.close());
  document.getElementById('overlay').addEventListener('click', () => { Drawer.close(); PwModal.hide(); hideDelModal(); hideDelCatModal(); });

  // 抽屉标签切换
  document.querySelectorAll('.dtab').forEach(btn => btn.addEventListener('click', () => Drawer.switchTab(btn.dataset.tab)));

  // 分类下拉特殊处理
  document.getElementById('formCat').addEventListener('change', e => {
    if (e.target.value === '➕ 新建分类 (直接打字输入)') {
      e.target.value = '';
      showToast('请直接打字输入新分类的名称', 'info');
      setTimeout(() => e.target.focus(), 50);
    }
  });

  // 管理列表操作
  document.getElementById('manageList').addEventListener('click', async e => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const { action, id } = btn.dataset;
    const site = [...S.publicSites, ...S.privateSites].find(s => s.id === id);
    if (!site) return;
    if (action === 'edit') {
      if (site.private && !S.isUnlocked) {
        Drawer._doUnlock(() => { S.editingId = id; Drawer.switchTab('form'); }); return;
      }
      S.editingId = id; Drawer.switchTab('form');
    } else if (action === 'del') {
      showDelModal(id, site.name);
    } else if (action === 'up' || action === 'down') {
      await Store.moveSite(id, action); Drawer.renderList(); render();
    }
  });
  document.getElementById('drawerSearch').addEventListener('input', () => Drawer.renderList());
  document.getElementById('formCancel').addEventListener('click', () => { S.editingId = null; Drawer.switchTab('list'); });

  // 站点表单提交
  document.getElementById('siteForm').addEventListener('submit', async e => {
    e.preventDefault();
    const name = document.getElementById('formName').value.trim();
    const url = document.getElementById('formUrl').value.trim();
    let cat = document.getElementById('formCat').value.trim();
    if (cat === '➕ 新建分类 (直接打字输入)') cat = '';
    if (!name || !url || !cat) { showToast('请填写必填字段', 'error'); return; }
    const isPriv = document.getElementById('formPrivate').checked;
    if (isPriv && !Store.hasPrivateData()) {
      showToast('请先在「私密设置」中设置密码', 'error'); return;
    }
    if (isPriv && !S.isUnlocked) {
      showToast('请先解锁私密内容', 'error'); return;
    }
    const data = {
      name, url, cat, private: isPriv,
      emoji: document.getElementById('formEmoji').value.trim(),
      icon: document.getElementById('formIcon').value.trim(),
      desc: document.getElementById('formDesc').value.trim(),
    };
    const id = document.getElementById('formId').value;
    const btn = document.getElementById('formSubmit');
    btn.disabled = true; btn.textContent = '保存中…';
    try {
      if (id) { await Store.updateSite(id, data); showToast('已更新 ✅'); }
      else { await Store.addSite({ ...data, id: genId(), order: Date.now() }); showToast('已添加 ✅'); }
      S.editingId = null; Drawer.switchTab('list'); render();
    } catch (err) { showToast('保存失败：' + err.message, 'error'); }
    finally { btn.disabled = false; btn.textContent = id ? '保存修改' : '添加'; }
  });

  // 密码弹窗
  document.getElementById('pwConfirm').addEventListener('click', () => PwModal.confirm());
  document.getElementById('pwCancel').addEventListener('click', () => PwModal.hide());
  document.getElementById('pwInput1').addEventListener('keydown', e => { if (e.key === 'Enter') PwModal.confirm(); });
  document.getElementById('pwInput2').addEventListener('keydown', e => { if (e.key === 'Enter') PwModal.confirm(); });

  // 删除确认弹窗
  document.getElementById('delConfirm').addEventListener('click', async () => {
    if (!S.pendingDelId) return;
    await Store.deleteSite(S.pendingDelId);
    showToast('已删除'); hideDelModal(); Drawer.renderList(); render();
  });
  document.getElementById('delCancel').addEventListener('click', hideDelModal);

  // 分类列表操作
  document.getElementById('catList').addEventListener('click', async e => {
    const btn = e.target.closest('[data-cat-action]');
    if (!btn) return;
    const { catAction } = btn.dataset; // e.target.dataset
    const action = btn.dataset.catAction;
    const cat = btn.dataset.cat;
    const isPriv = btn.dataset.priv === '1';

    if (action === 'up' || action === 'down') {
      Store.reorderCategory(cat, action); Drawer.renderCats(); render();
    } else if (action === 'rename') {
      if (isPriv && !S.isUnlocked) { showToast('请先解锁私密内容', 'error'); return; }
      const newName = prompt(`将「${cat}」重命名为：`, cat);
      if (!newName || newName === cat) return;
      const { pub, priv } = Store.getAllCats();
      if ([...pub, ...priv].includes(newName)) { showToast('已存在同名分类', 'error'); return; }
      await Store.renameCategory(cat, newName);
      showToast(`已重命名为「${newName}」✅`); Drawer.renderCats(); render();
    } else if (action === 'del') {
      if (isPriv && !S.isUnlocked) { showToast('请先解锁私密内容', 'error'); return; }
      showDelCatModal(cat);
    } else if (action === 'unlock-first') {
      Drawer._doUnlock(() => Drawer.renderCats());
    }
  });

  // 新建空分类（通过内联输入框，不弹 prompt）
  const doAddCat = () => {
    const input = document.getElementById('newCatInput');
    const name = input.value.trim();
    if (!name) { showToast('请输入分类名称', 'error'); input.focus(); return; }
    const { pub, priv } = Store.getAllCats();
    if ([...pub, ...priv].includes(name)) { showToast('已存在同名分类', 'error'); return; }
    Store.addEmptyCategory(name);
    input.value = '';
    showToast(`分类「${name}」已创建 ✅`); Drawer.renderCats();
  };
  document.getElementById('btnAddCat').addEventListener('click', doAddCat);
  document.getElementById('newCatInput').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); doAddCat(); } });

  // 删除分类弹窗
  document.getElementById('delCatCancel').addEventListener('click', hideDelCatModal);
  document.getElementById('delCatMove').addEventListener('click', async () => {
    if (!_pendingDelCat) return;
    const moveTo = document.getElementById('delCatMoveSelect').value;
    if (!moveTo) { document.getElementById('delCatError').textContent = '请选择目标分类'; return; }
    await Store.deleteCategory(_pendingDelCat, moveTo);
    showToast(`已迁移并删除「${_pendingDelCat}」✅`);
    hideDelCatModal(); Drawer.renderCats(); Drawer.renderList(); render();
  });
  document.getElementById('delCatAll').addEventListener('click', async () => {
    if (!_pendingDelCat) return;
    const confirmed = confirm(`确定要删除「${_pendingDelCat}」及其下所有站点吗？此操作不可撤销！`);
    if (!confirmed) return;
    await Store.deleteCategory(_pendingDelCat, null);
    showToast(`已删除分类「${_pendingDelCat}」及所有站点`);
    hideDelCatModal(); Drawer.renderCats(); Drawer.renderList(); render();
  });
}

// =============================================
//  初始化
// =============================================
document.addEventListener('DOMContentLoaded', () => {
  Store.init();
  applyTheme(localStorage.getItem(K_THEME) || 'dark');
  render();
  bindEvents();
});
