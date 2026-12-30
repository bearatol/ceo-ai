'use strict';
(() => {
  const panel = document.querySelector('.installer');
  const hosts = document.getElementById('host-choice');
  const installPrompt = document.getElementById('install-prompt');
  const updatePrompt = document.getElementById('update-prompt');
  const copyInstall = document.getElementById('copy');
  const copyUpdate = document.getElementById('copy-update');
  const preview = panel?.querySelector('.request-text');
  const status = document.getElementById('copy-status');
  const activation = document.getElementById('activation');
  const commands = new Map([
    ['Codex', ['ceo-ai:ceo-ai', '$ceo-ai']],
    ['Claude Code', ['/ceo-ai:ceo-ai', '/ceo-ai']],
    ['Cursor', [null, '/ceo-ai']]
  ]);
  const instructions = 'https://github.com/bearatol/ceo-ai/blob/main/INSTALL.md';
  if (!panel || !hosts || !installPrompt || !updatePrompt || !copyInstall ||
      !copyUpdate || !preview || !status || !activation) return;

  const command = (label, value) => {
    const code = document.createElement('code');
    code.textContent = value;
    const line = document.createElement('span');
    line.append(label + ' ', code);
    return line;
  };
  const selectHost = () => {
    const host = hosts.querySelector('input:checked')?.value;
    if (!commands.has(host)) return;
    const request = template => template.replace('{host}', host) + '\n' + instructions;
    installPrompt.value = request(panel.dataset.template);
    updatePrompt.value = request(panel.dataset.update);
    const [plugin, project] = commands.get(host);
    const label = host === 'Codex' ? panel.dataset.pluginSelect : panel.dataset.plugin;
    activation.replaceChildren(command(panel.dataset.project, project));
    if (plugin) activation.prepend(command(label, plugin));
    status.textContent = '';
  };
  const copyRequest = async (prompt, success) => {
    const message = prompt.value;
    try {
      await navigator.clipboard.writeText(message);
      if (message === prompt.value) status.textContent = success;
    } catch {
      if (message !== prompt.value) return;
      preview.open = true;
      prompt.focus();
      prompt.select();
      status.textContent = panel.dataset.fallback;
    }
  };
  hosts.addEventListener('change', selectHost);
  copyInstall.addEventListener('click', () => copyRequest(installPrompt, panel.dataset.copied));
  copyUpdate.addEventListener('click', () => copyRequest(updatePrompt, panel.dataset.updated));
  selectHost();
  hosts.hidden = false;
  copyInstall.hidden = false;
  copyUpdate.hidden = false;
})();

(() => {
  const question = document.getElementById('first-question');
  const copy = document.getElementById('copy-question');
  const status = document.getElementById('question-status');
  if (!question || !copy || !status) return;
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(question.textContent);
      status.textContent = copy.dataset.copied;
    } catch {
      const selection = window.getSelection();
      selection.selectAllChildren(question);
      status.textContent = copy.dataset.fallback;
    }
  });
  copy.hidden = false;
})();

(() => {
  const visual = document.querySelector('.command-visual');
  const button = visual?.querySelector('.motion-toggle');
  const stage = visual?.querySelector('.flow-stage');
  if (!visual || !button || !stage) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const pointer = window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 801px)');
  const scene = visual.querySelector('.core-scene');
  let paused = false, visible = false, phase = 0;
  let frame = 0;
  const resetTilt = () => {
    window.cancelAnimationFrame(frame);
    frame = 0;
    scene?.style.removeProperty('--tilt-x');
    scene?.style.removeProperty('--tilt-y');
  };
  const sync = () => {
    const active = !paused && !reduced.matches && visible && !document.hidden;
    visual.classList.toggle('motion-active', active);
    button.hidden = reduced.matches;
    const label = paused ? visual.dataset.play : visual.dataset.pause;
    button.setAttribute('aria-label', label);
    button.title = label;
    button.dataset.paused = String(paused);
    if (!active || !pointer.matches) resetTilt();
  };
  visual.addEventListener('animationiteration', event => {
    if (event.animationName !== 'task-flow' || !event.target.classList.contains('route-0') ||
        !visual.classList.contains('motion-active')) return;
    phase = (phase + 1) % 3;
    visual.dataset.phase = String(phase);
    stage.textContent = visual.getAttribute('data-stage-' + phase);
  });
  button.addEventListener('click', () => { paused = !paused; sync(); });
  visual.addEventListener('pointermove', event => {
    if (!scene || event.pointerType !== 'mouse' || !pointer.matches ||
        !visual.classList.contains('motion-active')) return;
    window.cancelAnimationFrame(frame);
    frame = window.requestAnimationFrame(() => {
      const bounds = visual.getBoundingClientRect();
      const x = Math.max(-1, Math.min(1, (event.clientX - bounds.left) / bounds.width * 2 - 1));
      const y = Math.max(-1, Math.min(1, (event.clientY - bounds.top) / bounds.height * 2 - 1));
      scene.style.setProperty('--tilt-x', (-y * 4).toFixed(2) + 'deg');
      scene.style.setProperty('--tilt-y', (x * 4).toFixed(2) + 'deg');
      frame = 0;
    });
  });
  visual.addEventListener('pointerleave', resetTilt);
  visual.addEventListener('pointercancel', resetTilt);
  pointer.addEventListener('change', sync);
  reduced.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);
  if ('IntersectionObserver' in window) new IntersectionObserver(entries => {
    visible = entries[0].isIntersecting && entries[0].intersectionRatio >= .12;
    sync();
  }, { threshold: .12 }).observe(visual);
  else visible = true;
  sync();
})();

// Reveal only small illustrations and cards. Content is visible before JS runs.
(() => {
  if (!('IntersectionObserver' in window)) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      if (!reduced.matches && !entry.target.contains(document.activeElement)) {
        entry.target.classList.add('reveal-in');
      }
      observer.unobserve(entry.target);
    }
  }, { threshold: .12, rootMargin: '0px 0px -32px 0px' });
  document.querySelectorAll('.method-grid article, .scan-preview, .pattern-preview, .module-options article')
    .forEach(element => observer.observe(element));
})();

// Without JavaScript the links stay visible below the compact header.
(() => {
  const header = document.querySelector('.header');
  const toggle = header?.querySelector('.menu-toggle');
  const menu = document.getElementById('site-menu');
  if (!toggle || !menu) return;

  const compact = window.matchMedia('(max-width: 960px)');
  const setOpen = open => {
    toggle.setAttribute('aria-expanded', String(open));
    menu.hidden = compact.matches && !open;
  };
  const sync = () => {
    const focus = document.activeElement;
    toggle.hidden = !compact.matches;
    setOpen(false);
    if (compact.matches && menu.contains(focus)) toggle.focus();
    if (!compact.matches && focus === toggle) menu.querySelector('a')?.focus();
  };
  toggle.addEventListener('click', () => setOpen(menu.hidden));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && compact.matches && !menu.hidden) {
      setOpen(false);
      toggle.focus();
    }
  });
  document.addEventListener('click', event => {
    if (!toggle.contains(event.target) && compact.matches) setOpen(false);
  });
  document.addEventListener('focusin', event => {
    if (compact.matches && !toggle.contains(event.target) && !menu.contains(event.target)) setOpen(false);
  });
  compact.addEventListener('change', sync);
  sync();
})();

// The setup prompt is static text; copying does not start setup or grant access.
(() => {
  const prompt = document.getElementById('deep-scan-prompt');
  const button = document.getElementById('copy-deep-scan');
  const status = document.getElementById('deep-scan-status');
  if (!prompt || !button || !status) return;
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(prompt.value);
      status.textContent = button.dataset.copied;
    } catch {
      prompt.focus();
      prompt.select();
      status.textContent = button.dataset.fallback;
    }
  });
  button.hidden = false;
})();

// Shared skill links reveal their example on arrival and during navigation.
(() => {
  const revealSkill = () => {
    const target = document.getElementById(window.location.hash.slice(1));
    if (!target?.matches('details.skill-example')) return;
    target.open = true;
    target.scrollIntoView({ block: 'start', behavior: 'instant' });
  };
  window.addEventListener('hashchange', revealSkill);
  revealSkill();
})();
