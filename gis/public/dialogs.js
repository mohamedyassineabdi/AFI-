(function (root) {
  'use strict';
  function modalId(target) {
    return /^#modal_\d{1,32}$/.test(String(target || '')) ? target.slice(1) : '';
  }
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = {modalId: modalId};
    return;
  }
  var active = null, previous = null, backdrop = null;
  function close() {
    if (!active) return;
    active.classList.remove('in');
    active.style.display = 'none';
    active.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    if (backdrop) backdrop.remove();
    active = null; backdrop = null;
    if (previous && previous.isConnected) previous.focus();
  }
  function show(element) {
    if (!element) return;
    if (active) close();
    previous = document.activeElement;
    active = element;
    backdrop = document.createElement('div');
    backdrop.className = 'modal-backdrop fade in';
    document.body.appendChild(backdrop);
    document.body.classList.add('modal-open');
    element.style.display = 'block';
    element.classList.add('in');
    element.setAttribute('aria-hidden', 'false');
    element.setAttribute('aria-modal', 'true');
    if (!element.hasAttribute('role')) element.setAttribute('role', 'dialog');
    (element.querySelector('button, a, input, select, textarea') || element).focus();
  }
  document.addEventListener('click', function (event) {
    var dismiss = event.target.closest('[data-dismiss="modal"]');
    if (dismiss && active && active.contains(dismiss)) { event.preventDefault(); close(); return; }
    var opener = event.target.closest('[data-toggle="modal"]');
    if (opener) {
      event.preventDefault();
      var id = modalId(opener.getAttribute('data-target'));
      if (id) show(document.getElementById(id));
      return;
    }
    var tab = event.target.closest('[data-toggle="tab"]');
    if (tab) {
      var href = tab.getAttribute('href');
      if (href !== '#tab_lots' && href !== '#tab_zones') return;
      event.preventDefault();
      var nav = tab.closest('.nav-tabs-custom');
      if (!nav) return;
      nav.querySelectorAll('.nav-tabs li').forEach(function (li) { li.classList.remove('active'); });
      nav.querySelectorAll('.tab-pane').forEach(function (pane) { pane.classList.remove('active'); });
      tab.parentElement.classList.add('active');
      var pane = document.getElementById(href.slice(1));
      if (pane && nav.contains(pane)) pane.classList.add('active');
    }
  });
  document.addEventListener('keydown', function (event) {
    if (!active) return;
    if (event.key === 'Escape') { event.preventDefault(); close(); return; }
    if (event.key !== 'Tab') return;
    var items = Array.prototype.slice.call(active.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')).filter(function (item) { return item.offsetParent !== null; });
    if (!items.length) { event.preventDefault(); active.focus(); return; }
    if (event.shiftKey && document.activeElement === items[0]) { event.preventDefault(); items[items.length - 1].focus(); }
    else if (!event.shiftKey && document.activeElement === items[items.length - 1]) { event.preventDefault(); items[0].focus(); }
  });
  root.AfiDialogs = {show: show, close: close};
}(typeof window === 'undefined' ? globalThis : window));
