(function (root) {
  'use strict';
  function escapeHtml(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (char) {
      return {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[char];
    });
  }
  function localImage(value) {
    var path = String(value == null ? '' : value);
    if (path.length <= 100000 && /^data:image\/(?:png|jpeg|gif|webp);base64,[A-Za-z0-9+/]+={0,2}$/i.test(path)) return path;
    return /^\/?img\/[A-Za-z0-9_./-]+\.(?:png|jpe?g|gif|webp)$/i.test(path) && path.indexOf('..') === -1 ? path : '';
  }
  function numericId(value) {
    var id = String(value == null ? '' : value);
    return /^\d{1,32}$/.test(id) ? id : '';
  }
  var api = {escapeHtml: escapeHtml, localImage: localImage, numericId: numericId};
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.AfiSecurity = api;
}(typeof window === 'undefined' ? globalThis : window));
