(() => {
  const products = window.NEOCART_PRODUCTS || [];
  const money = value => new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 0 }).format(value);
  const grid = document.getElementById('product-grid');
  const search = document.getElementById('product-search');
  const sort = document.getElementById('sort-products');
  const modal = document.getElementById('product-modal');
  const toast = document.getElementById('toast');
  const phone = '2349167807489';
  let activeFilter = 'All';
  let selectedProduct = null;
  let selectedColour = '';
  let selectedStorage = '';
  let selectedSize = '';
  let quantity = 1;
  let toastTimer;

  const escapeHTML = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const productCard = product => `
    <article class="product-card reveal" data-id="${escapeHTML(product.id)}">
      <button class="product-image-button" data-open="${escapeHTML(product.id)}" aria-label="View ${escapeHTML(product.name)}">
        <div class="product-image"><img loading="lazy" src="${escapeHTML(product.image)}" alt="${escapeHTML(product.name)}"/><span class="product-tag">${escapeHTML(product.tag || 'FEATURED')}</span><span class="image-arrow">↗</span></div>
      </button>
      <div class="product-info"><div class="product-meta"><span>${escapeHTML(product.brand)}</span><span class="product-colour-count">${product.colours.length} colours</span></div><h3>${escapeHTML(product.name)}</h3><div class="product-bottom"><div><small>Starting from</small><strong>${money(product.price)}</strong></div><button class="quick-add" data-open="${escapeHTML(product.id)}" aria-label="Choose ${escapeHTML(product.name)}">+</button></div></div>
    </article>`;

  function renderProducts() {
    let list = products.filter(p => (activeFilter === 'All' || p.category === activeFilter || (activeFilter === 'Samsung' && p.brand === 'Samsung')) && `${p.name} ${p.brand} ${p.category}`.toLowerCase().includes(search.value.toLowerCase().trim()));
    if (sort.value === 'price-low') list.sort((a,b) => a.price - b.price);
    if (sort.value === 'price-high') list.sort((a,b) => b.price - a.price);
    if (sort.value === 'featured') list.sort((a,b) => Number(b.featured) - Number(a.featured));
    grid.innerHTML = list.length ? list.map(productCard).join('') : '<div class="empty-state"><span>⌕</span><h3>No devices found</h3><p>Try another search or category.</p></div>';
    observeReveals();
  }
  function setFilter(filter) {
    activeFilter = filter;
    document.querySelectorAll('[data-filter]').forEach(button => { button.classList.toggle('selected', button.classList.contains('filter-pill') && button.dataset.filter === filter); button.classList.toggle('active', button.classList.contains('category-tile') && button.dataset.filter === filter); });
    renderProducts();
  }
  document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => {
    setFilter(button.dataset.filter);
    if (button.classList.contains('category-tile')) document.getElementById('shop').scrollIntoView({behavior:'smooth'});
  }));
  search.addEventListener('input', renderProducts);
  sort.addEventListener('change', renderProducts);

  function renderOptions(container, items, selected, type) {
    container.innerHTML = items.map(item => {
      const name = typeof item === 'string' ? item : item.name;
      const hex = typeof item === 'string' ? '' : item.hex;
      const isSelected = name === selected;
      if (type === 'colour') return `<button class="swatch ${isSelected?'chosen':''}" data-option="${escapeHTML(name)}" title="${escapeHTML(name)}" aria-label="${escapeHTML(name)}" aria-pressed="${isSelected}"><span style="--swatch:${escapeHTML(hex)}"></span></button>`;
      return `<button class="choice ${isSelected?'chosen':''}" data-option="${escapeHTML(name)}" aria-pressed="${isSelected}">${escapeHTML(name)}</button>`;
    }).join('');
    container.querySelectorAll('[data-option]').forEach(button => button.addEventListener('click', () => {
      if (type === 'colour') { selectedColour = button.dataset.option; document.getElementById('selected-colour-label').textContent = selectedColour; renderOptions(container, items, selectedColour, type); }
      if (type === 'storage') { selectedStorage = button.dataset.option; document.getElementById('selected-storage-label').textContent = selectedStorage; renderOptions(container, items, selectedStorage, type); }
      if (type === 'size') { selectedSize = button.dataset.option; document.getElementById('selected-size-label').textContent = selectedSize; renderOptions(container, items, selectedSize, type); }
    }));
  }
  function openProduct(id) {
    selectedProduct = products.find(p => p.id === id);
    if (!selectedProduct) return;
    selectedColour = selectedProduct.colours[0]?.name || '';
    selectedStorage = selectedProduct.storage[0] || '';
    selectedSize = selectedProduct.sizes[0] || '';
    quantity = 1;
    document.getElementById('modal-image').src = selectedProduct.image;
    document.getElementById('modal-image').alt = selectedProduct.name;
    document.getElementById('modal-brand').textContent = selectedProduct.brand;
    document.getElementById('modal-title').textContent = selectedProduct.name;
    document.getElementById('modal-description').textContent = selectedProduct.description;
    document.getElementById('modal-price').textContent = money(selectedProduct.price);
    document.getElementById('selected-colour-label').textContent = selectedColour || 'Not applicable';
    document.getElementById('selected-storage-label').textContent = selectedStorage || 'Not applicable';
    document.getElementById('selected-size-label').textContent = selectedSize || 'Not applicable';
    document.getElementById('storage-group').hidden = !selectedProduct.storage.length;
    document.getElementById('size-group').hidden = !selectedProduct.sizes.length;
    renderOptions(document.getElementById('colour-options'), selectedProduct.colours, selectedColour, 'colour');
    renderOptions(document.getElementById('storage-options'), selectedProduct.storage, selectedStorage, 'storage');
    renderOptions(document.getElementById('size-options'), selectedProduct.sizes, selectedSize, 'size');
    updateQuantity();
    modal.classList.add('open'); modal.setAttribute('aria-hidden','false'); document.body.classList.add('modal-open');
    document.getElementById('modal-close').focus();
  }
  function closeModal() { modal.classList.remove('open'); modal.setAttribute('aria-hidden','true'); document.body.classList.remove('modal-open'); }
  function updateQuantity() { document.getElementById('quantity').textContent = quantity; document.getElementById('modal-total').textContent = money(selectedProduct.price * quantity); }
  grid.addEventListener('click', event => { const button = event.target.closest('[data-open]'); if (button) openProduct(button.dataset.open); });
  document.getElementById('modal-close').addEventListener('click', closeModal);
  modal.addEventListener('click', event => { if (event.target === modal) closeModal(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && modal.classList.contains('open')) closeModal(); });
  document.getElementById('qty-minus').addEventListener('click', () => { quantity = Math.max(1, quantity - 1); updateQuantity(); });
  document.getElementById('qty-plus').addEventListener('click', () => { quantity = Math.min(10, quantity + 1); updateQuantity(); });
  document.getElementById('whatsapp-order').addEventListener('click', () => {
    const lines = [
      'Hello NeoCart Import! I would like to place a pre-order.', '',
      `Product: ${selectedProduct.name}`,
      selectedColour ? `Colour: ${selectedColour}` : null,
      selectedStorage ? `Storage: ${selectedStorage}` : null,
      selectedSize ? `Size / variant: ${selectedSize}` : null,
      `Quantity: ${quantity}`,
      `Displayed estimated total: ${money(selectedProduct.price * quantity)}`,
      '', 'Please confirm availability, final price and the next steps. Thank you!'
    ].filter(Boolean);
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener,noreferrer');
  });
  function showToast(message) { toast.textContent = message; toast.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('show'), 2600); }
  document.querySelector('.menu-toggle').addEventListener('click', event => {
    const button = event.currentTarget; const open = button.getAttribute('aria-expanded') === 'true';
    button.setAttribute('aria-expanded', String(!open)); document.querySelector('.desktop-nav').classList.toggle('nav-open', !open);
  });
  document.querySelectorAll('.desktop-nav a').forEach(link => link.addEventListener('click', () => { document.querySelector('.desktop-nav').classList.remove('nav-open'); document.querySelector('.menu-toggle').setAttribute('aria-expanded','false'); }));
  let revealObserver;
  function observeReveals() {
    if (!('IntersectionObserver' in window)) { document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible')); return; }
    if (revealObserver) revealObserver.disconnect();
    revealObserver = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); revealObserver.unobserve(entry.target); } }), {threshold:.12});
    document.querySelectorAll('.reveal:not(.visible)').forEach(el => revealObserver.observe(el));
  }
  document.getElementById('year').textContent = new Date().getFullYear();
  renderProducts(); observeReveals();
})();
