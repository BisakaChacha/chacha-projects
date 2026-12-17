(() => {
  let highlight;
  let timer;
  function showDestination() {
    if (highlight) highlight.classList.remove('destination-highlight');
    clearTimeout(timer);
    let id;
    try { id = decodeURIComponent(location.hash.slice(1)); } catch { return; }
    const target = id && document.getElementById(id);
    if (!target) return;
    if (!target.hasAttribute('tabindex')) target.tabIndex = -1;
    target.focus({ preventScroll: true });
    if (id === 'app') return;
    highlight = target.querySelector('h2') || target;
    highlight.classList.add('destination-highlight');
    timer = setTimeout(() => highlight.classList.remove('destination-highlight'), 2200);
  }
  window.addEventListener('hashchange', showDestination);
  if (location.hash) showDestination();

  const filter = document.querySelector('[data-question-filter]');
  if (filter) {
    const questions = [...document.querySelectorAll('.topic-tiles li')];
    const status = filter.parentElement.querySelector('[role=status]');
    filter.addEventListener('input', () => {
      const query = filter.value.toLowerCase().trim();
      let shown = 0;
      for (const question of questions) {
        const matches = question.textContent.toLowerCase().includes(query);
        question.hidden = !matches;
        if (matches) shown++;
      }
      status.textContent = shown ? shown + ' matching questions' : 'No matching questions';
    });
  }

  async function copy(text, status, emptyMessage) {
    if (!text) { status.textContent = emptyMessage; return; }
    try {
      await navigator.clipboard.writeText(text);
      status.textContent = 'Copied.';
    } catch {
      status.textContent = 'Clipboard access is unavailable. Select the text to copy it.';
    }
  }
  const reflection = document.querySelector('[data-reflection]');
  if (reflection) {
    const fields = [...reflection.querySelectorAll('textarea')];
    reflection.querySelector('[data-copy]').addEventListener('click', () => {
      const text = fields.filter(field => field.value.trim())
        .map(field => field.labels[0].textContent + '\n' + field.value.trim()).join('\n\n');
      copy(text, reflection.querySelector('[role=status]'), 'Write a reflection before copying.');
    });
    window.addEventListener('pagehide', () => {
      fields.forEach(field => { field.value = ''; });
    });
  }
  const starters = document.querySelector('[data-starter]');
  if (starters) {
    const selector = starters.querySelector('select');
    const status = starters.querySelector('[role=status]');
    const scenarios = [...starters.querySelectorAll('[data-scenario]')];
    selector.addEventListener('change', () => {
      scenarios.forEach((scenario,index) => { scenario.hidden = index !== selector.selectedIndex; });
      status.textContent = '';
    });
    starters.querySelector('[data-copy]').addEventListener('click', () => {
      copy(scenarios[selector.selectedIndex].querySelector('[data-suggestion]').textContent,status,'Choose an example first.');
    });
  }
})();
