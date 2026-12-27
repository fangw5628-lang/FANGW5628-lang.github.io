/* 首页动态背景：给 #page-header.full_page 注入极光层 */
(function () {
  function initAurora() {
    var header = document.querySelector('#page-header.full_page');
    if (!header) return;
    if (header.querySelector(':scope > .aurora-layer')) return;

    var layer = document.createElement('div');
    layer.className = 'aurora-layer';
    layer.setAttribute('aria-hidden', 'true');
    header.appendChild(layer);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAurora);
  } else {
    initAurora();
  }

  // 兼容 pjax / swup 等局部刷新场景
  if (window.hexo && typeof window.hexo.on === 'function') {
    window.hexo.on('ready', initAurora);
  }
})();
