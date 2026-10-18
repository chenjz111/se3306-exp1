// 实验一 CSR：HTML 初始只包含空容器，JavaScript 加载后才产生卡片。
const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, ch => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[ch]));

function renderCard(place) {
  return `
    <article class="place-card" data-testid="place-card" data-place="${escapeHtml(place.id)}">
      <div class="card-art art-${escapeHtml(place.tone)}" aria-hidden="true">
        <span class="art-orbit"></span><span class="art-icon">${escapeHtml(place.icon)}</span>
        <span class="art-label">SPOT ${escapeHtml(place.number)}</span>
      </div>
      <div class="card-body"><div class="card-topline"><span>${escapeHtml(place.district)} · ${escapeHtml(place.category)}</span><span class="tiny-arrow">↗</span></div>
        <h3>${escapeHtml(place.name)}</h3><p>${escapeHtml(place.description)}</p>
        <div class="card-footer"><span>${escapeHtml(place.highlight)}</span><span>${escapeHtml(place.duration)}</span></div>
      </div>
    </article>`;
}

async function loadPlaces() {
  const container = document.querySelector('#places');
  const counter = document.querySelector('#item-count');
  try {
    const response = await fetch('./data/content.json', {cache: 'no-store'});
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    if (!Array.isArray(data.places)) throw new Error('数据文件缺少 places 数组');
    container.innerHTML = data.places.map(renderCard).join('');
    counter.textContent = `${String(data.places.length).padStart(2,'0')} 个目的地`;
    container.dataset.rendered = 'client';
  } catch (error) {
    container.innerHTML = `<div class="error-state"><strong>数据加载失败</strong><p>${escapeHtml(error.message)}</p><button id="retry" type="button">重试加载</button></div>`;
    counter.textContent = '数据不可用';
    document.querySelector('#retry')?.addEventListener('click', loadPlaces);
  } finally {
    container.setAttribute('aria-busy', 'false');
  }
}

loadPlaces();
