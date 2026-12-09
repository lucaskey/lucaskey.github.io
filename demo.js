(() => {
  for (const button of document.querySelectorAll('[data-copy-email]')) {
    button.addEventListener('click', async () => {
      const status = document.querySelector('[data-contact-status]');
      const english = document.documentElement.lang.startsWith('en');
      try {
        await navigator.clipboard.writeText(button.dataset.copyEmail);
        status.textContent = english ? 'Email address copied.' : 'E-mail copiado.';
      } catch {
        status.textContent = english
          ? 'Select and copy the email address shown above.'
          : 'Selecione e copie o endereço de e-mail exibido acima.';
      }
    });
  }
  for (const demo of document.querySelectorAll('[data-demo]')) {
    const buttons = demo.querySelectorAll('[data-view]');
    const panels = demo.querySelectorAll('[data-view-panel]');

    for (const button of buttons) {
      button.addEventListener('click', () => {
        for (const candidate of buttons) {
          candidate.setAttribute('aria-pressed', String(candidate === button));
        }
        for (const panel of panels) {
          panel.hidden = panel.id !== button.getAttribute('aria-controls');
        }
      });
    }
  }

  const caseData = window.portfolioCases;
  const caseButtons = document.querySelectorAll('[data-case-key]');
  const language = document.documentElement.lang.startsWith('en') ? 'en' : 'pt';
  let selectedCase = 'saude';

  function getCaseFromUrl() {
    const key = new URL(window.location.href).searchParams.get('case');
    return Object.hasOwn(caseData, key) ? key : 'saude';
  }

  function renderCase(key) {
    const record = caseData[key];
    selectedCase = key;

    for (const field of document.querySelectorAll('[data-case-field]')) {
      field.textContent = record[field.dataset.caseField];
    }
    for (const type of document.querySelectorAll('[data-case-type]')) {
      type.textContent = record.type[language];
    }
    for (const note of document.querySelectorAll('[data-case-note]')) {
      note.textContent = record.note[language];
    }
    for (const container of document.querySelectorAll('[data-case-parent-context]')) {
      container.hidden = !record.parentContext;
    }
    for (const container of document.querySelectorAll('[data-case-complement]')) {
      container.hidden = !record.complement;
    }
    for (const list of document.querySelectorAll('[data-case-hierarchy]')) {
      list.replaceChildren(...record.hierarchy.map(value => {
        const item = document.createElement('li');
        item.lang = 'pt-BR';
        item.textContent = value;
        return item;
      }));
    }
    for (const button of caseButtons) {
      button.setAttribute('aria-pressed', String(button.dataset.caseKey === key));
    }
    for (const link of document.querySelectorAll('[data-related-case]')) {
      const destination = new URL(link.href);
      destination.searchParams.set('case', key);
      link.href = destination.href;
    }
  }

  if (caseData && caseButtons.length) {
    renderCase(getCaseFromUrl());
    for (const button of caseButtons) {
      button.addEventListener('click', () => {
        const key = button.dataset.caseKey;
        if (key === selectedCase) return;
        renderCase(key);
        const url = new URL(window.location.href);
        url.searchParams.set('case', key);
        url.hash = 'demonstracao';
        window.history.pushState(null, '', url);
      });
    }
    window.addEventListener('popstate', () => renderCase(getCaseFromUrl()));
  }

  for (const link of document.querySelectorAll('.language-switch a')) {
    link.addEventListener('click', () => {
      const destination = new URL(link.href);
      destination.hash = window.location.hash;
      if (caseData && caseButtons.length) {
        destination.searchParams.set('case', selectedCase);
      }
      link.href = destination.href;
    });
  }
})();
