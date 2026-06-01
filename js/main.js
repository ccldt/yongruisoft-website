/* ============================================================
   西安永瑞信息科技有限公司 · 官网交互脚本
   ============================================================ */

(function () {
  'use strict';

  /* 1. 汉堡菜单 */
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', function () {
      hamburger.classList.toggle('open');
      mobileMenu.classList.toggle('open');
      document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
    });
    mobileMenu.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', function () {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  /* 2. Header 滚动阴影 */
  var header = document.querySelector('.header');
  if (header) {
    window.addEventListener('scroll', function () {
      header.style.boxShadow = window.scrollY > 20
        ? '0 4px 20px rgba(19,82,162,.15)'
        : '0 2px 8px rgba(19,82,162,.10)';
    }, { passive: true });
  }

  /* 3. 导航高亮（当前页） */
  var currentPage = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-menu a, .mobile-menu a').forEach(function (a) {
    var href = a.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });

  /* 4. Fade-up 进场动效 */
  function initFadeUp() {
    var els = document.querySelectorAll('.fade-up');
    if (!els.length) return;
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add('visible');
            io.unobserve(e.target);
          }
        });
      }, { threshold: 0.12 });
      els.forEach(function (el) { io.observe(el); });
    } else {
      els.forEach(function (el) { el.classList.add('visible'); });
    }
  }
  initFadeUp();

  /* 5. 数字滚动动画 */
  function animateCount(el) {
    var target = parseFloat(el.dataset.target) || 0;
    var suffix = el.dataset.suffix || '';
    var prefix = el.dataset.prefix || '';
    var duration = 1600;
    var start = performance.now();
    function step(now) {
      var progress = Math.min((now - start) / duration, 1);
      var ease = 1 - Math.pow(1 - progress, 3);
      var value = target * ease;
      el.textContent = prefix + (Number.isInteger(target) ? Math.floor(value) : value.toFixed(1)) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var countObserver;
  if ('IntersectionObserver' in window) {
    countObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          animateCount(e.target);
          countObserver.unobserve(e.target);
        }
      });
    }, { threshold: 0.5 });
  }
  document.querySelectorAll('[data-target]').forEach(function (el) {
    if (countObserver) countObserver.observe(el);
    else animateCount(el);
  });

  /* 6. 联系表单 */
  var form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var btn = form.querySelector('.form-submit');
      var name = form.querySelector('[name="name"]').value.trim();
      var phone = form.querySelector('[name="phone"]').value.trim();
      var message = form.querySelector('[name="message"]').value.trim();
      if (!name) { showToast('请填写您的姓名'); return; }
      if (!/^1[3-9]\d{9}$/.test(phone)) { showToast('请填写正确的手机号码'); return; }
      if (message.length < 10) { showToast('需求描述至少填写10个字'); return; }
      btn.disabled = true;
      btn.textContent = '提交中…';
      setTimeout(function () {
        showToast('✓ 提交成功！我们将在1个工作日内与您联系', 3500);
        form.reset();
        btn.disabled = false;
        btn.textContent = '提交留言';
      }, 1200);
    });
  }

  /* 7. Toast */
  function showToast(msg, duration) {
    var toast = document.querySelector('.toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(function () { toast.classList.remove('show'); }, duration || 2500);
  }

  /* 8. 产品/案例分类筛选 */
  var filterBtns = document.querySelectorAll('.filter-btn');
  if (filterBtns.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterBtns.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        var cat = btn.dataset.cat;
        document.querySelectorAll('[data-cat]').forEach(function (card) {
          card.style.display = (cat === 'all' || card.dataset.cat === cat) ? '' : 'none';
        });
      });
    });
  }

  /* 9. 平滑锚点 */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        var offset = document.querySelector('.header') ? document.querySelector('.header').offsetHeight : 0;
        window.scrollTo({ top: target.getBoundingClientRect().top + window.pageYOffset - offset - 16, behavior: 'smooth' });
      }
    });
  });

})();
