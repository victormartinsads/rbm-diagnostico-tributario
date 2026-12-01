(() => {
  'use strict';

  const CONFIG = {
    brand: 'RBM',
    whatsapp: '5511926851157',
    logoSrc: 'brand/rbm-tax.svg',
    discountRate: 30
  };

  // Inline Lucide SVG icon builders
  const icon = (name, size = 24, paths = '') =>
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-${name}" aria-hidden="true">${paths}</svg>`;

  const ICONS = {
    lockKeyhole: (s = 14) => icon('lock-keyhole', s, '<circle cx="12" cy="16" r="1"></circle><rect x="3" y="10" width="18" height="12" rx="2"></rect><path d="M7 10V7a5 5 0 0 1 10 0v3"></path>'),
    check: (s = 14) => icon('check', s, '<path d="M20 6 9 17l-5-5"></path>'),
    circleQuestionMark: (s = 24) => icon('circle-question-mark', s, '<circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><path d="M12 17h.01"></path>'),
    shieldCheck: (s = 19) => icon('shield-check', s, '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path><path d="m9 12 2 2 4-4"></path>'),
    messageCircle: (s = 23) => icon('message-circle', s, '<path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"></path>'),
    x: (s = 24) => icon('x', s, '<path d="M18 6 6 18"></path><path d="m6 6 12 12"></path>')
  };

  const QUESTIONS = [
    {
      key: 'owner',
      title: 'Você é proprietário ou sócio de uma empresa?',
      hint: 'Este diagnóstico foi pensado para quem decide o futuro do negócio.',
      options: ['Sim, sou proprietário ou sócio', 'Não sou empresário']
    },
    {
      key: 'cnpjDebt',
      title: 'A dívida está vinculada ao CNPJ?',
      hint: 'Avaliamos exclusivamente passivos tributários de empresas.',
      options: ['Sim, é uma dívida do CNPJ', 'Não, é uma dívida no CPF']
    },
    {
      key: 'kind',
      title: 'Quais dívidas você precisa negociar?',
      hint: 'Tributos incluem impostos, taxas e contribuições, com seus juros e multas.',
      options: ['Somente dívidas tributárias', 'Tributárias e outras dívidas', 'Apenas dívidas não tributárias']
    },
    {
      key: 'debt',
      title: 'Qual é o valor da dívida tributária?',
      hint: 'Informe uma estimativa. Não inclua empréstimos, fornecedores ou dívidas trabalhistas.',
      options: []
    },
    {
      key: 'authority',
      title: 'Quem está cobrando esses tributos?',
      hint: 'Se houver mais de um órgão, escolha a opção correspondente.',
      options: [
        'União — tributos federais',
        'Estado — tributos estaduais',
        'Município — tributos municipais',
        'Mais de uma esfera',
        'Não sei informar'
      ]
    },
    {
      key: 'stage',
      title: 'Em que situação estão as dívidas?',
      hint: 'Não se preocupe se você ainda não tiver essa informação.',
      options: [
        'Em cobrança no órgão tributário',
        'Inscritas em dívida ativa',
        'Em execução fiscal',
        'Existem situações diferentes',
        'Não sei informar'
      ]
    },
    {
      key: 'agreement',
      title: 'Já existe alguma negociação?',
      hint: 'Isso ajuda a entender o ponto de partida da sua empresa.',
      options: [
        'Parcelamento em dia',
        'Parcelamento com atraso',
        'Negociação anterior cancelada',
        'Não existe negociação',
        'Não sei informar'
      ]
    },
    {
      key: 'operation',
      title: 'Como está a empresa hoje?',
      hint: 'O contexto da operação é importante para uma análise individual.',
      options: [
        'Operando normalmente',
        'Operando com dificuldade de caixa',
        'Sem operação',
        'Em recuperação judicial'
      ]
    },
    {
      key: 'revenue',
      title: 'Qual é o faturamento anual aproximado?',
      hint: 'Considere o último exercício completo.',
      options: [
        'Até R$ 4,8 milhões',
        'Acima de R$ 4,8 milhões até R$ 20 milhões',
        'Acima de R$ 20 milhões',
        'Não sei informar'
      ]
    },
    {
      key: 'priority',
      title: 'O que mais preocupa você agora?',
      hint: 'Vamos levar essa prioridade para o seu atendimento.',
      options: [
        'Restrições ou bloqueios',
        'Dificuldade para obter certidões',
        'Parcelas que não cabem no caixa',
        'Crescimento da dívida',
        'Organizar a situação tributária'
      ]
    }
  ];

  const formatBRL = (val) =>
    new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      maximumFractionDigits: 0
    }).format(val);

  const escapeHtml = (str) =>
    String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');

  function validateCNPJ(raw) {
    const clean = raw.replace(/[^a-z0-9]/gi, '').toUpperCase();
    if (!/^[A-Z0-9]{12}\d{2}$/.test(clean) || /^(.)\1+$/.test(clean)) return false;
    const calcDigit = (slice) => {
      let weight = slice.length - 7;
      const sum = [...slice].reduce((acc, ch) => {
        const next = acc + (ch.charCodeAt(0) - 48) * weight;
        weight = weight === 2 ? 9 : weight - 1;
        return next;
      }, 0);
      const mod = sum % 11;
      return mod < 2 ? 0 : 11 - mod;
    };
    return calcDigit(clean.slice(0, 12)) === Number(clean[12]) &&
           calcDigit(clean.slice(0, 13)) === Number(clean[13]);
  }

  function getDisqualificationReason(answers) {
    if (answers.owner && answers.owner !== QUESTIONS[0].options[0]) {
      return 'Este diagnóstico é exclusivo para proprietários e sócios de empresas.';
    }
    if (answers.cnpjDebt && answers.cnpjDebt !== QUESTIONS[1].options[0]) {
      return 'Esta avaliação contempla somente dívidas tributárias vinculadas ao CNPJ.';
    }
    if (answers.kind === QUESTIONS[2].options[2]) {
      return 'Este diagnóstico contempla somente dívidas tributárias. Dívidas bancárias, trabalhistas e com fornecedores não fazem parte desta avaliação.';
    }
    if (answers.debt && Number(answers.debt) <= 1e6) {
      return 'Este atendimento é direcionado a empresas com dívida tributária superior a R$ 1 milhão.';
    }
    return '';
  }

  const state = {
    view: 'home', // 'home' | 'quiz' | 'blocked' | 'contact' | 'calculating' | 'result'
    stepIndex: 0,
    answers: {},
    error: '',
    submitting: false,
    privacyOpen: false,
    calcProgress: 0,
    protocolId: '',
    unknownDebt: false,
    clientUuid: '',
    contactDraft: { name: '', phone: '', company: '', cnpj: '', email: '', consent: false }
  };

  let calcTimer = null;
  let resultAnimFrames = [];
  const root = document.getElementById('app');

  function cancelAnimations() {
    if (calcTimer) {
      clearInterval(calcTimer);
      calcTimer = null;
    }
    resultAnimFrames.forEach((id) => cancelAnimationFrame(id));
    resultAnimFrames = [];
  }

  function startQuiz() {
    cancelAnimations();
    state.answers = {};
    state.stepIndex = 0;
    state.protocolId = '';
    state.clientUuid = '';
    state.unknownDebt = false;
    state.error = '';
    state.view = 'quiz';
    render(true);
  }

  function beginCalculation() {
    cancelAnimations();
    state.calcProgress = 0;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const duration = reduced ? 450 : 4800;
    const started = performance.now();

    calcTimer = setInterval(() => {
      const p = Math.min((performance.now() - started) / duration, 1);
      state.calcProgress = p;
      updateCalculationDom();
      if (p >= 1) {
        clearInterval(calcTimer);
        calcTimer = null;
        state.view = 'result';
        render(true);
      }
    }, reduced ? 150 : 65);
  }

  function updateCalculationDom() {
    const p = state.calcProgress;
    const debt = Number(state.answers.debt) || 0;
    const grid = document.getElementById('calc-number-grid');
    if (grid) {
      const items = grid.children;
      [10, 20, 30, 40, 50, 60].forEach((pct, idx) => {
        const el = items[idx];
        if (!el) return;
        el.classList.toggle('computed', p > idx / 7);
        const factor = Math.min(p * 2 + idx / 8, 1);
        const reduction = Math.round(((debt * pct) / 100) * factor);
        const strongEl = el.querySelector('strong');
        const smallEl = el.querySelector('small');
        if (strongEl) strongEl.textContent = formatBRL(reduction);
        if (smallEl) smallEl.textContent = `Saldo: ${formatBRL(debt - reduction)}`;
      });
    }
    const formulaEl = document.getElementById('calc-formula');
    if (formulaEl) {
      formulaEl.textContent = `${formatBRL(debt)} × ${CONFIG.discountRate}% = ${formatBRL(
        Math.round(((debt * CONFIG.discountRate) / 100) * p)
      )}`;
    }
    const bar = document.getElementById('calc-progressbar');
    const barFill = document.getElementById('calc-progress-fill');
    if (bar && barFill) {
      bar.setAttribute('aria-valuenow', String(Math.round(p * 100)));
      barFill.style.width = `${p * 100}%`;
    }
    const stageEl = document.getElementById('calc-stage');
    if (stageEl) {
      stageEl.textContent =
        p < 0.3
          ? 'Organizando o perfil informado'
          : p < 0.6
          ? 'Calculando cenários de redução'
          : p < 0.9
          ? 'Consolidando o impacto financeiro'
          : 'Preparando seu resumo';
    }
  }

  function animateResultNumbers(debt, discountAmount, balance) {
    const pctEl = document.getElementById('res-pct');
    const debtEl = document.getElementById('res-debt');
    const redEl = document.getElementById('res-reduction');
    const balEl = document.getElementById('res-balance');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduced) {
      if (pctEl) pctEl.textContent = String(CONFIG.discountRate);
      if (debtEl) debtEl.textContent = formatBRL(debt);
      if (redEl) redEl.textContent = formatBRL(discountAmount);
      if (balEl) balEl.textContent = formatBRL(balance);
      return;
    }

    const animateValue = (el, target, duration, formatter) => {
      if (!el) return;
      const start = performance.now();
      const step = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - (1 - progress) ** 3;
        el.textContent = formatter(Math.round(target * eased));
        if (progress < 1) {
          resultAnimFrames.push(requestAnimationFrame(step));
        }
      };
      resultAnimFrames.push(requestAnimationFrame(step));
    };

    animateValue(pctEl, CONFIG.discountRate, 1400, (v) => String(v));
    animateValue(debtEl, debt, 850, formatBRL);
    animateValue(redEl, discountAmount, 850, formatBRL);
    animateValue(balEl, balance, 850, formatBRL);
  }

  function renderHeader() {
    return `
      <header class="header">
        <a class="brand" href="#inicio" id="nav-home" aria-label="RBM início">
          <img class="brand-logo" src="${CONFIG.logoSrc}" alt="RBM TAX Consulting" width="156" height="64">
        </a>
        <span class="header-note">GESTÃO ESTRATÉGICA DO PASSIVO TRIBUTÁRIO</span>
        <span class="header-lock">${ICONS.lockKeyhole(14)} Ambiente seguro</span>
      </header>
    `;
  }

  function renderHome() {
    return `
      <section class="hero">
        <div class="eyebrow"><span></span> DIAGNÓSTICO TRIBUTÁRIO EMPRESARIAL</div>
        <h1>Menos incerteza sobre sua dívida.<br><em>Mais estratégia.</em></h1>
        <p class="hero-subheadline">Uma avaliação preliminar em 10 etapas para mapear o cenário fiscal da sua empresa e simular possibilidades de redução. Exclusivo para <strong>proprietários e sócios</strong> com <strong>dívidas tributárias no CNPJ acima de R$ 1 milhão</strong>.</p>
        <button type="button" class="primary hero-cta" data-action="start-quiz">Iniciar meu diagnóstico</button>
        <div class="hero-meta">
          <span>${ICONS.check(14)} Exclusivo para CNPJ</span>
          <span>${ICONS.check(14)} Sem compromisso</span>
        </div>
        <p class="contact-note">Ao final, solicitaremos seu contato para registrar a avaliação.</p>
      </section>
    `;
  }

  function renderFlowShell(innerHtml, cardModifier = '') {
    const activeTab =
      state.view === 'result' || state.view === 'calculating'
        ? 3
        : state.view === 'contact'
        ? 2
        : state.stepIndex < 4
        ? 0
        : 1;

    const tabs = ['Perfil', 'Dívida', 'Contato', 'Resultado']
      .map(
        (label, idx) => `
          <li class="${idx <= activeTab ? 'active' : ''}">
            <span>${idx < activeTab ? ICONS.check(12) : idx + 1}</span>${label}
          </li>
        `
      )
      .join('');

    return `
      <section class="flow">
        <div class="flow-top">
          <span>SEU DIAGNÓSTICO RBM</span>
          <span>${ICONS.lockKeyhole(12)} Informações protegidas</span>
        </div>
        <ol class="progress">${tabs}</ol>
        <div class="flow-card ${cardModifier}">${innerHtml}</div>
        <div class="flow-bottom">
          ${ICONS.shieldCheck(15)}
          <span>Avaliação preliminar. Nenhuma promessa de desconto.</span>
        </div>
      </section>
    `;
  }

  function renderQuizCard() {
    const q = QUESTIONS[state.stepIndex];
    const currentVal = state.answers[q.key] || '';
    const stepNum = String(state.stepIndex + 1).padStart(2, '0');
    const groupLabel = state.stepIndex < 4 ? 'VAMOS CONHECER SEU PERFIL' : 'ENTENDENDO A SUA DÍVIDA';

    let bodyHtml = '';
    if (q.key === 'debt') {
      const formattedVal = currentVal ? Number(currentVal).toLocaleString('pt-BR') : '';
      const chips = [1500000, 3000000, 5000000, 10000000]
        .map((v) => `<button type="button" class="debt-chip" data-value="${v}">${formatBRL(v)}</button>`)
        .join('');

      bodyHtml = `
        <label class="money-field">
          <span>R$</span>
          <input id="debt-input" aria-label="Valor aproximado da dívida tributária" inputmode="numeric" placeholder="1.500.000" value="${escapeHtml(formattedVal)}">
        </label>
        <div class="value-chips">${chips}</div>
        <button type="button" class="text-button" id="btn-unknown-debt">Não sei o valor aproximado</button>
        ${
          state.unknownDebt
            ? '<div class="notice">Para concluir este diagnóstico, precisamos de uma estimativa da dívida tributária. Você pode consultar seu contador e voltar quando tiver essa informação.</div>'
            : ''
        }
      `;
    } else {
      const opts = q.options
        .map((opt, idx) => {
          const selected = currentVal === opt;
          return `
            <button type="button" aria-pressed="${selected}" class="option ${selected ? 'selected' : ''}" data-option-index="${idx}">
              <span class="option-letter">${String.fromCharCode(65 + idx)}</span>
              <span>${escapeHtml(opt)}</span>
              <span class="option-radio">${selected ? ICONS.check(12) : ''}</span>
            </button>
          `;
        })
        .join('');
      bodyHtml = `<div class="options" role="group" aria-label="${escapeHtml(q.title)}">${opts}</div>`;
    }

    const canContinue = Boolean(currentVal) && !state.unknownDebt;

    return `
      <div class="step-meta">
        <span>${groupLabel}</span>
        <span>${stepNum} / 10</span>
      </div>
      <h1 tabindex="-1">${escapeHtml(q.title)}</h1>
      <p class="flow-hint">${escapeHtml(q.hint)}</p>
      ${bodyHtml}
      ${state.error ? `<p class="error" role="alert">${escapeHtml(state.error)}</p>` : ''}
      <div class="flow-actions">
        <button type="button" class="back" id="btn-quiz-back"> Voltar</button>
        <button type="button" class="primary" id="btn-quiz-next" ${canContinue ? '' : 'disabled'}>Continuar </button>
      </div>
    `;
  }

  function renderBlockedCard() {
    const reason = getDisqualificationReason(state.answers);
    return `
      <span class="round-icon">${ICONS.circleQuestionMark(24)}</span>
      <h1 tabindex="-1">Este diagnóstico tem<br>um perfil específico.</h1>
      <p class="flow-hint">${escapeHtml(reason)}</p>
      <div class="notice">Nenhum dado de contato foi solicitado ou enviado.</div>
      <button type="button" class="primary full" id="btn-fix-answer">Corrigir minha resposta </button>
      <button type="button" class="text-button full" id="btn-back-home">Voltar ao início</button>
    `;
  }

  function renderContactCard() {
    const d = state.contactDraft;
    return `
      <div class="step-meta">
        <span>FALTA SÓ UM PASSO</span>
        ${ICONS.shieldCheck(19)}
      </div>
      <h1 tabindex="-1">Vamos registrar<br><em>seu diagnóstico.</em></h1>
      <p class="flow-hint">Deixe seu contato para visualizar o resumo e solicitar uma análise da situação da sua empresa.</p>
      <form id="contact-form">
        <div class="form-grid">
          <label>Seu nome
            <input name="name" autocomplete="name" minlength="3" maxlength="120" required placeholder="Como podemos chamar você?" value="${escapeHtml(d.name)}">
          </label>
          <label>WhatsApp com DDD
            <input name="phone" autocomplete="tel-national" type="tel" maxlength="16" required placeholder="(11) 99999-9999" value="${escapeHtml(d.phone)}">
          </label>
          <label>Nome da empresa
            <input name="company" autocomplete="organization" minlength="2" maxlength="160" required placeholder="Nome da sua empresa" value="${escapeHtml(d.company)}">
          </label>
          <label>CNPJ
            <input name="cnpj" autocapitalize="characters" maxlength="18" required placeholder="00.000.000/0001-00" value="${escapeHtml(d.cnpj)}">
          </label>
          <label class="full-field">E-mail <span class="optional">opcional</span>
            <input name="email" autocomplete="email" type="email" maxlength="254" placeholder="voce@empresa.com.br" value="${escapeHtml(d.email)}">
          </label>
        </div>
        <input class="honeypot" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
        <label class="consent">
          <input type="checkbox" name="consent" required ${d.consent ? 'checked' : ''}>
          <span>Solicito contato da RBM sobre este diagnóstico e li o <button type="button" id="btn-open-privacy-inline">aviso de privacidade</button>.</span>
        </label>
        ${state.error ? `<p class="error" role="alert">${escapeHtml(state.error)}</p>` : ''}
        <button class="primary full" type="submit" ${state.submitting ? 'disabled' : ''}>${state.submitting ? 'Salvando seu diagnóstico…' : 'Ver meu diagnóstico'} </button>
        <button type="button" class="text-button full" id="btn-contact-back" ${state.submitting ? 'disabled' : ''}>Voltar e revisar respostas</button>
        <p class="form-foot">${ICONS.lockKeyhole(12)} Seus dados serão utilizados para esta solicitação.</p>
      </form>
    `;
  }

  function renderCalculatingCard() {
    const debt = Number(state.answers.debt) || 0;
    const p = state.calcProgress;
    const cells = [10, 20, 30, 40, 50, 60]
      .map((pct, idx) => {
        const computed = p > idx / 7;
        const factor = Math.min(p * 2 + idx / 8, 1);
        const red = Math.round(((debt * pct) / 100) * factor);
        return `
          <div class="${computed ? 'computed' : ''}">
            <span>CENÁRIO ${pct}%</span>
            <strong>${formatBRL(red)}</strong>
            <small>Saldo: ${formatBRL(debt - red)}</small>
          </div>
        `;
      })
      .join('');

    const stageMsg =
      p < 0.3
        ? 'Organizando o perfil informado'
        : p < 0.6
        ? 'Calculando cenários de redução'
        : p < 0.9
        ? 'Consolidando o impacto financeiro'
        : 'Preparando seu resumo';

    return `
      <div class="calculation-label"><span class="scan-pulse"></span> SIMULAÇÃO FINANCEIRA</div>
      <h1 tabindex="-1">Transformando dados<br>em <em>cenários.</em></h1>
      <p class="flow-hint">Organizando as respostas e calculando o impacto de diferentes percentuais sobre a dívida informada.</p>
      <div class="calc-display" aria-hidden="true">
        <div class="scan-line"></div>
        <div class="calc-topline">
          <span>BASE INFORMADA</span>
          <strong>${formatBRL(debt)}</strong>
        </div>
        <div class="number-grid" id="calc-number-grid">${cells}</div>
        <div class="calc-formula" id="calc-formula">${formatBRL(debt)} × ${CONFIG.discountRate}% = ${formatBRL(
      Math.round(((debt * CONFIG.discountRate) / 100) * p)
    )}</div>
      </div>
      <div class="calculation-progress" id="calc-progressbar" role="progressbar" aria-label="Preparação do cenário" aria-valuenow="${Math.round(
        p * 100
      )}" aria-valuemin="0" aria-valuemax="100">
        <span id="calc-progress-fill" style="width:${p * 100}%"></span>
      </div>
      <div class="calculation-stage" id="calc-stage" role="status">${stageMsg}</div>
      <p class="calculation-disclaimer">Simulação ilustrativa. Não consulta bases fiscais nem determina o desconto elegível.</p>
    `;
  }

  function renderResultCard() {
    const debt = Number(state.answers.debt) || 0;
    const discountAmount = Math.round((debt * CONFIG.discountRate) / 100);
    const waText = `Olá! Concluí o diagnóstico RBM TAX e quero validar meu cenário com a equipe. Protocolo: ${state.protocolId}`;
    const waUrl = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(waText)}`;

    return `
      <div class="result-badge">${ICONS.check(16)} DIAGNÓSTICO REGISTRADO</div>
      <h1 tabindex="-1">Uma nova perspectiva<br><em>para o seu passivo.</em></h1>
      <div class="discount-reveal">
        <span class="eyebrow">CENÁRIO ILUSTRATIVO DE DESCONTO</span>
        <div class="big-percentage"><span id="res-pct" style="font-size:inherit;letter-spacing:inherit">0</span><span>%</span></div>
        <p>de redução no cenário simulado</p>
        <div class="gold-rule"></div>
        <span class="scenario-warning">Percentual de referência fixo para demonstrar o impacto financeiro. Não é uma estimativa individual de elegibilidade.</span>
      </div>
      <div class="financial-grid">
        <div>
          <span>Dívida informada</span>
          <strong id="res-debt">${formatBRL(0)}</strong>
        </div>
        <div class="highlight">
          <span>Redução no cenário de ${CONFIG.discountRate}%</span>
          <strong id="res-reduction">${formatBRL(0)}</strong>
        </div>
        <div>
          <span>Saldo no cenário simulado</span>
          <strong id="res-balance">${formatBRL(0)}</strong>
        </div>
      </div>
      <div class="expert-validation">
        ${ICONS.shieldCheck(25)}
        <div>
          <h3>Este cenário precisa ser verificado por uma equipe especializada.</h3>
          <p>O desconto real pode ser diferente ou não estar disponível. A RBM TAX precisa analisar a composição dos débitos, os documentos e as regras de negociação aplicáveis à sua empresa.</p>
        </div>
      </div>
      <a class="primary full contact-highlight" href="${waUrl}" target="_blank" rel="noopener noreferrer">
        ${ICONS.messageCircle(23)} Falar com um especialista agora
      </a>
      <p class="cta-caption">Atendimento pelo WhatsApp da RBM TAX</p>
      <div class="result-details">
        <div>
          <span>Esfera da dívida</span>
          <strong>${escapeHtml(state.answers.authority || '')}</strong>
        </div>
        <div>
          <span>Sua prioridade</span>
          <strong>${escapeHtml(state.answers.priority || '')}</strong>
        </div>
      </div>
      <p class="result-footnote">Simulação sem entrada, parcelas, juros futuros ou honorários. O percentual não foi inferido do perfil cadastral e não representa aprovação ou garantia de desconto.</p>
      <p class="protocol">Protocolo: ${escapeHtml(state.protocolId)}</p>
      <div class="result-tools">
        <button type="button" class="text-button" id="btn-replay-anim">Rever animação</button>
        <button type="button" class="text-button" id="btn-print-pdf">Salvar resumo em PDF</button>
      </div>
    `;
  }

  function renderFooter() {
    return `
      <footer>
        <a class="footer-brand" href="#inicio" id="nav-footer-home">
          <img src="${CONFIG.logoSrc}" alt="RBM TAX Consulting" width="120" height="50">
        </a>
        <span>Clareza para o próximo passo da sua empresa.</span>
        <button type="button" id="btn-open-privacy">Privacidade</button>
        <small>© ${new Date().getFullYear()} RBM</small>
      </footer>
    `;
  }

  function renderPrivacyModal() {
    return `
      <dialog id="privacy-dialog" class="modal" aria-labelledby="privacy-title">
        <div>
          <button type="button" class="modal-close" id="btn-close-privacy" aria-label="Fechar aviso" autofocus>${ICONS.x(24)}</button>
          <span class="eyebrow">SEUS DADOS</span>
          <h2 id="privacy-title">Privacidade e transparência.</h2>
          <p>Ao enviar o formulário, você solicita contato da RBM para avaliação preliminar de dívidas tributárias da sua empresa.</p>
          <p>Registramos nome, WhatsApp, empresa, CNPJ, e-mail opcional, respostas do diagnóstico, data e origem da campanha. Esses dados ficam armazenados no servidor do site para organizar o atendimento.</p>
          <p>Não solicitamos CPF, senhas, credenciais fiscais ou documentos nesta etapa. Os dados não são usados para inscrição automática em campanhas de marketing.</p>
          <p>Para solicitar correção ou exclusão dos dados, entre em contato com a RBM TAX Consulting pelo WhatsApp (11) 92685-1157. CNPJ: 67.900.767/0001-48. Endereço: Alameda Rio Negro, 503, sala 2020, Barueri/SP.</p>
          <button type="button" class="primary full" id="btn-confirm-privacy">Entendi ${ICONS.check(17)}</button>
        </div>
      </dialog>
    `;
  }

  function bindEvents() {
    const goHome = (e) => {
      e.preventDefault();
      cancelAnimations();
      state.view = 'home';
      state.error = '';
      render(false);
      window.scrollTo({ top: 0, behavior: 'instant' });
    };

    document.getElementById('nav-home')?.addEventListener('click', goHome);
    document.getElementById('nav-footer-home')?.addEventListener('click', goHome);

    document.querySelectorAll('[data-action="start-quiz"]').forEach((btn) => {
      btn.addEventListener('click', startQuiz);
    });

    document.getElementById('btn-open-privacy')?.addEventListener('click', () => openPrivacyModal());
    document.getElementById('btn-open-privacy-inline')?.addEventListener('click', () => openPrivacyModal());

    // Quiz bindings
    if (state.view === 'quiz') {
      const q = QUESTIONS[state.stepIndex];
      document.querySelectorAll('.option[data-option-index]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.getAttribute('data-option-index'));
          state.answers[q.key] = q.options[idx];
          state.error = '';
          render(false);
        });
      });

      const debtInput = document.getElementById('debt-input');
      if (debtInput) {
        debtInput.addEventListener('input', (e) => {
          const digits = e.target.value.replace(/\D/g, '').slice(0, 12);
          state.answers.debt = digits;
          state.unknownDebt = false;
          state.error = '';
          e.target.value = digits ? Number(digits).toLocaleString('pt-BR') : '';
          const nextBtn = document.getElementById('btn-quiz-next');
          if (nextBtn) nextBtn.disabled = !digits;
          const noticeEl = document.querySelector('.flow-card .notice');
          if (noticeEl) noticeEl.remove();
        });
      }

      document.querySelectorAll('.debt-chip').forEach((chip) => {
        chip.addEventListener('click', () => {
          state.answers.debt = chip.getAttribute('data-value') || '';
          state.unknownDebt = false;
          state.error = '';
          render(false);
        });
      });

      document.getElementById('btn-unknown-debt')?.addEventListener('click', () => {
        state.unknownDebt = !state.unknownDebt;
        render(false);
      });

      document.getElementById('btn-quiz-back')?.addEventListener('click', () => {
        state.error = '';
        if (state.stepIndex > 0) {
          state.stepIndex -= 1;
          render(true);
        } else {
          state.view = 'home';
          render(true);
        }
      });

      document.getElementById('btn-quiz-next')?.addEventListener('click', () => {
        if (getDisqualificationReason(state.answers)) {
          state.view = 'blocked';
          render(true);
          return;
        }
        if (!state.answers[q.key]) {
          state.error = 'Selecione uma opção para continuar.';
          render(false);
          return;
        }
        if (q.key === 'debt' && (!Number.isSafeInteger(Number(state.answers.debt)) || Number(state.answers.debt) > 1e11)) {
          state.error = 'Informe um valor válido para continuar.';
          render(false);
          return;
        }
        state.error = '';
        if (state.stepIndex === QUESTIONS.length - 1) {
          state.view = 'contact';
          render(true);
        } else {
          state.stepIndex += 1;
          render(true);
        }
      });
    }

    if (state.view === 'blocked') {
      document.getElementById('btn-fix-answer')?.addEventListener('click', () => {
        state.view = 'quiz';
        render(true);
      });
      document.getElementById('btn-back-home')?.addEventListener('click', () => {
        state.view = 'home';
        render(true);
      });
    }

    if (state.view === 'contact') {
      const form = document.getElementById('contact-form');
      if (form) {
        form.addEventListener('input', () => {
          const fd = new FormData(form);
          state.contactDraft = {
            name: String(fd.get('name') || ''),
            phone: String(fd.get('phone') || ''),
            company: String(fd.get('company') || ''),
            cnpj: String(fd.get('cnpj') || ''),
            email: String(fd.get('email') || ''),
            consent: fd.get('consent') === 'on'
          };
        });

        form.addEventListener('submit', async (e) => {
          e.preventDefault();
          const fd = new FormData(form);
          const entries = Object.fromEntries(fd.entries());
          const cleanCnpj = String(entries.cnpj || '').replace(/[^a-z0-9]/gi, '');
          if (!validateCNPJ(cleanCnpj)) {
            state.error = 'Confira o CNPJ informado.';
            render(false);
            return;
          }
          const cleanPhone = String(entries.phone || '').replace(/\D/g, '');
          if (!/^\d{10,11}$/.test(cleanPhone)) {
            state.error = 'Informe um WhatsApp com DDD válido.';
            render(false);
            return;
          }

          state.submitting = true;
          state.error = '';
          render(false);

          if (!state.clientUuid) {
            state.clientUuid =
              typeof crypto !== 'undefined' && crypto.randomUUID
                ? crypto.randomUUID()
                : `rbm-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
          }

          const utmEntries = Object.fromEntries(
            [...new URLSearchParams(window.location.search)].filter(([k]) =>
              ['utm_source', 'utm_medium', 'utm_campaign'].includes(k)
            )
          );

          const payload = {
            ...entries,
            cnpj: cleanCnpj,
            phone: cleanPhone,
            consent: entries.consent === 'on',
            answers: state.answers,
            id: state.clientUuid,
            source: utmEntries
          };

          try {
            const resp = await fetch('/api/leads', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(payload)
            });
            if (resp.ok) {
              const data = await resp.json();
              state.protocolId = data.id || state.clientUuid;
            } else {
              state.protocolId = state.clientUuid;
              try {
                const stored = JSON.parse(localStorage.getItem('rbm_leads') || '[]');
                stored.push({ ...payload, createdAt: new Date().toISOString() });
                localStorage.setItem('rbm_leads', JSON.stringify(stored));
              } catch (_) {}
            }
          } catch (_) {
            state.protocolId = state.clientUuid;
            try {
              const stored = JSON.parse(localStorage.getItem('rbm_leads') || '[]');
              stored.push({ ...payload, createdAt: new Date().toISOString() });
              localStorage.setItem('rbm_leads', JSON.stringify(stored));
            } catch (_) {}
          } finally {
            state.submitting = false;
            state.view = 'calculating';
            render(true);
            beginCalculation();
          }
        });
      }

      document.getElementById('btn-contact-back')?.addEventListener('click', () => {
        state.error = '';
        state.view = 'quiz';
        state.stepIndex = 9;
        render(true);
      });
    }

    if (state.view === 'result') {
      document.getElementById('btn-replay-anim')?.addEventListener('click', () => {
        state.calcProgress = 0;
        state.view = 'calculating';
        render(true);
        beginCalculation();
      });
      document.getElementById('btn-print-pdf')?.addEventListener('click', () => {
        window.print();
      });

      const debt = Number(state.answers.debt) || 0;
      const discountAmount = Math.round((debt * CONFIG.discountRate) / 100);
      animateResultNumbers(debt, discountAmount, debt - discountAmount);
    }
  }

  function openPrivacyModal() {
    state.privacyOpen = true;
    const existing = document.getElementById('privacy-dialog');
    if (existing) existing.remove();
    document.body.insertAdjacentHTML('beforeend', renderPrivacyModal());
    const dlg = document.getElementById('privacy-dialog');
    if (!dlg) return;

    const closeModal = () => {
      state.privacyOpen = false;
      if (dlg.open) dlg.close();
      dlg.remove();
    };

    dlg.addEventListener('cancel', (e) => {
      e.preventDefault();
      closeModal();
    });
    dlg.addEventListener('click', (e) => {
      if (e.target === dlg) closeModal();
    });
    document.getElementById('btn-close-privacy')?.addEventListener('click', closeModal);
    document.getElementById('btn-confirm-privacy')?.addEventListener('click', closeModal);
    dlg.showModal();
  }

  function render(scrollAndFocus = false) {
    let mainContent = '';
    if (state.view === 'home') {
      mainContent = renderHome();
    } else if (state.view === 'quiz') {
      mainContent = renderFlowShell(renderQuizCard());
    } else if (state.view === 'blocked') {
      mainContent = renderFlowShell(renderBlockedCard());
    } else if (state.view === 'contact') {
      mainContent = renderFlowShell(renderContactCard());
    } else if (state.view === 'calculating') {
      mainContent = renderFlowShell(renderCalculatingCard(), 'calculation-card');
    } else if (state.view === 'result') {
      mainContent = renderFlowShell(renderResultCard(), 'result-card');
    }

    root.innerHTML = `
      <div class="site is-${state.view}">
        ${renderHeader()}
        <main>
          ${mainContent}
        </main>
        ${renderFooter()}
      </div>
    `;

    bindEvents();

    if (scrollAndFocus && state.view !== 'home') {
      const h1 = root.querySelector('.flow-card h1');
      if (h1) h1.focus();
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }

  render(false);
})();
