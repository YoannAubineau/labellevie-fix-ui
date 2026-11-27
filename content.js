(function () {
  if (window.__keepSearchPatched3) return;
  window.__keepSearchPatched3 = true;

  const strict = 'a, button, input, select, textarea, label, [role="tab"], [role="button"]';
  const isProductOpen = () => location.hash.startsWith('#/p/');

  const findLabel = (re) => {
    let best = null;
    for (const el of document.querySelectorAll('body *')) {
      if (re.test(el.textContent.trim().replace(/\s+/g, ' '))) {
        if (!best || best.contains(el)) best = el;
      }
    }
    return best;
  };

  const getTabBar = () => {
    const a = findLabel(/^Produits \(\d+\)$/);
    const b = findLabel(/^Kits recettes \(\d+\)$/);
    if (!a || !b) return null;
    let n = a;
    while (n && !n.contains(b)) n = n.parentElement;
    return n;
  };

  const isAllowed = (el) => {
    if (isProductOpen()) return true; // product modal: let everything through
    if (!(el instanceof Element)) return true;
    if (el.closest(strict)) return true;
    const bar = getTabBar();
    return !!(bar && bar.contains(el));
  };

  for (const type of ['mousedown', 'mouseup', 'click', 'touchstart']) {
    window.addEventListener(type, (e) => {
      if (!isAllowed(e.target)) e.stopImmediatePropagation();
    }, true);
  }

  // Escape: close only the product modal, keep the search results
  for (const type of ['keydown', 'keyup', 'keypress']) {
    window.addEventListener(type, (e) => {
      if (e.key !== 'Escape' || !isProductOpen()) return;
      e.stopImmediatePropagation();
      e.preventDefault();
      if (type === 'keydown') history.back();
    }, true);
  }
})();
