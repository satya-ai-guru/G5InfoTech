/* ==========================================================================
   G5InfoTech — Interactive Executive Experience Engine
   ========================================================================== */

(function () {
  'use strict';

  document.documentElement.classList.add('js-ready');

  /* 1. Header Scroll Elevation & Mobile Drawer */
  const header = document.querySelector('.site-header');
  const toggleBtn = document.getElementById('nav-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');

  if (header) {
    const onScroll = () => {
      header.classList.toggle('scrolled', window.scrollY > 12);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  if (toggleBtn && mobileDrawer) {
    toggleBtn.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.toggle('open');
      toggleBtn.setAttribute('aria-expanded', String(isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('open');
        toggleBtn.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  /* 2. Scroll Reveal Observer */
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length > 0 && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('in-view'));
  }

  /* 3. Reusable Tab Groups */
  document.querySelectorAll('[data-tabs]').forEach((group) => {
    const buttons = group.querySelectorAll('[data-tab-target]');
    const panels = group.querySelectorAll('[data-tab-panel]');

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-tab-target');
        buttons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('active', active);
          b.setAttribute('aria-selected', String(active));
        });
        panels.forEach((p) => {
          p.classList.toggle('active', p.getAttribute('data-tab-panel') === target);
        });
      });
    });
  });

  /* 4. Reusable Accordions */
  document.querySelectorAll('[data-accordion]').forEach((acc) => {
    const items = acc.querySelectorAll('.acc-item');
    items.forEach((item) => {
      const trigger = item.querySelector('.acc-trigger');
      if (!trigger) return;
      trigger.addEventListener('click', () => {
        const wasOpen = item.classList.contains('open');
        const singleMode = acc.getAttribute('data-accordion') === 'single';
        if (singleMode) {
          items.forEach((other) => {
            other.classList.remove('open');
            const t = other.querySelector('.acc-trigger');
            if (t) t.setAttribute('aria-expanded', 'false');
          });
        }
        item.classList.toggle('open', !wasOpen);
        trigger.setAttribute('aria-expanded', String(!wasOpen));
      });
    });
  });

  /* 5. Interactive 7-Dimension AI Maturity Diagnostic (transformation.html) */
  const diagRoot = document.getElementById('maturity-diagnostic');
  if (diagRoot) {
    const scores = {
      strategy: 2,
      value: 2,
      organization: 2,
      people: 2,
      governance: 2,
      engineering: 2,
      data: 2
    };

    const dimLabels = {
      strategy: 'AI Strategy & Executive Alignment',
      value: 'Business Value Mapping & FinOps',
      organization: 'Operating Model & CoE Structure',
      people: 'People, Culture & AI Fluency (70% Lever)',
      governance: 'Responsible AI, Security & Compliance',
      engineering: 'Agentic Architecture & MLOps Platform',
      data: 'Data Quality, Grounding & Observability'
    };

    const dimAdvice = {
      strategy: 'Establish a board-aligned 90-day AI vision tied to 2–3 measurable commercial KPIs rather than ad-hoc tool adoption.',
      value: 'Run a Business Value Mapping sprint across Finance, Operations, and Support to prioritize low-risk, high-ROI pilots.',
      organization: 'Appoint an accountable AI program sponsor or Fractional AI Advisor and stand up a cross-functional Center of Excellence.',
      people: 'Rebalance investment toward the 70% people-and-process lever with role-specific upskilling and internal AI Champions.',
      governance: 'Define enterprise data-access policies, audit trails, and human-in-the-loop guardrails before scaling autonomous agents.',
      engineering: 'Standardize on reusable RAG pipelines, MCP tool integration, and automated evaluation benchmarks to prevent pilot sprawl.',
      data: 'Audit permission hygiene, document chunking quality, and source-of-truth lineage so LLMs and Copilot stay accurately grounded.'
    };

    const tiers = [
      { max: 1.7, level: 'Level 1 · Ad-Hoc Exploration', summary: 'AI usage is individual and informal. Focus first on executive alignment, safe usage guardrails, and 2 quick-win pilots.' },
      { max: 2.5, level: 'Level 2 · Opportunistic Pilots', summary: 'Isolated experiments show promise, but value is fragmented. Prioritize Business Value Mapping and data governance to escape pilot purgatory.' },
      { max: 3.4, level: 'Level 3 · Structured Foundation', summary: 'Clear momentum with repeatable use cases. Formalize your GenAI CoE, standardize MCP/RAG architecture, and launch an AI Champion network.' },
      { max: 4.3, level: 'Level 4 · Scaled Enterprise Adoption', summary: 'AI is embedded across core workflows. Expand into multi-agent orchestration, Spec-Driven Engineering, and disciplined AI FinOps.' },
      { max: 5.1, level: 'Level 5 · AI-Native Advantage', summary: 'AI compounds across people, operating models, and context-connected agents. Focus on continuous evaluation and autonomous workflow redesign.' }
    ];

    const scoreOut = document.getElementById('diag-score');
    const tierOut = document.getElementById('diag-tier');
    const summaryOut = document.getElementById('diag-summary');
    const fillOut = document.getElementById('diag-meter-fill');
    const focusOut = document.getElementById('diag-priority-focus');
    const adviceOut = document.getElementById('diag-priority-advice');

    const updateDiagnostic = () => {
      const keys = Object.keys(scores);
      const total = keys.reduce((acc, k) => acc + scores[k], 0);
      const avg = total / keys.length;
      const pct = ((avg - 1) / 4) * 100;

      const tier = tiers.find((t) => avg < t.max) || tiers[tiers.length - 1];
      let lowestKey = keys[0];
      keys.forEach((k) => {
        if (scores[k] < scores[lowestKey]) lowestKey = k;
      });

      if (scoreOut) scoreOut.textContent = avg.toFixed(1) + ' / 5.0';
      if (tierOut) tierOut.textContent = tier.level;
      if (summaryOut) summaryOut.textContent = tier.summary;
      if (fillOut) fillOut.style.width = Math.max(8, Math.round(pct)) + '%';
      if (focusOut) focusOut.textContent = dimLabels[lowestKey] + ' (Score: ' + scores[lowestKey] + '/5)';
      if (adviceOut) adviceOut.textContent = dimAdvice[lowestKey];
    };

    diagRoot.querySelectorAll('.score-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        const dim = pill.getAttribute('data-dim');
        const val = Number(pill.getAttribute('data-val'));
        if (!dim || !val) return;
        scores[dim] = val;
        diagRoot.querySelectorAll('.score-pill[data-dim="' + dim + '"]').forEach((p) => {
          p.classList.toggle('selected', Number(p.getAttribute('data-val')) === val);
        });
        updateDiagnostic();
      });
    });

    updateDiagnostic();
  }

  /* 6. Interactive Tree-of-Thoughts Reasoning Simulator (insights.html) */
  const totRoot = document.getElementById('tot-simulator');
  if (totRoot) {
    const steps = [
      {
        label: 'Step 0 · Objective Loaded',
        status: 'Executive Challenge: Cut enterprise support resolution time by 35% in 90 days without exposing PII or increasing hallucination risk.',
        states: ['idle', 'idle', 'idle']
      },
      {
        label: 'Step 1 · Branch Generation',
        status: 'The reasoning engine proposes three candidate architectures in parallel rather than committing to the first token path.',
        states: ['active', 'active', 'active']
      },
      {
        label: 'Step 2 · Critique & Scoring',
        status: 'Each path is evaluated against enterprise constraints (security, accuracy, time-to-value): Path A scores 0.41, Path B scores 0.92, Path C scores 0.64.',
        states: ['pruned', 'active', 'pruned']
      },
      {
        label: 'Step 3 · Optimal Path Synthesis',
        status: 'Low-scoring paths are pruned. Path B (Permission-Aware RAG + MCP Ticketing Agent with Human Escalation) is selected and expanded into a 90-day delivery plan.',
        states: ['pruned', 'selected-path', 'pruned']
      }
    ];

    let curStep = 0;
    const statusEl = document.getElementById('tot-status');
    const stepLabelEl = document.getElementById('tot-step-label');
    const nextBtn = document.getElementById('tot-next-btn');
    const resetBtn = document.getElementById('tot-reset-btn');
    const nodes = [
      document.getElementById('tot-node-1'),
      document.getElementById('tot-node-2'),
      document.getElementById('tot-node-3')
    ];

    const renderTot = () => {
      const s = steps[curStep];
      if (stepLabelEl) stepLabelEl.textContent = s.label;
      if (statusEl) statusEl.textContent = s.status;
      nodes.forEach((n, idx) => {
        if (!n) return;
        n.classList.remove('active', 'selected-path', 'pruned');
        const st = s.states[idx];
        if (st !== 'idle') n.classList.add(st);
      });
      if (nextBtn) {
        nextBtn.textContent = curStep >= steps.length - 1 ? 'Replay Reasoning' : 'Advance Reasoning Step →';
      }
    };

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        curStep = curStep >= steps.length - 1 ? 0 : curStep + 1;
        renderTot();
      });
    }
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        curStep = 0;
        renderTot();
      });
    }
    renderTot();
  }

  /* 7. Executive Inquiry Form (contact.html) */
  const inquiryForm = document.getElementById('executive-inquiry-form');
  if (inquiryForm) {
    const statusBox = document.getElementById('inquiry-status');
    const copyBtn = document.getElementById('copy-brief-btn');
    let lastFormattedBrief = '';

    const buildBrief = () => {
      const name = (document.getElementById('inq-name')?.value || '').trim();
      const email = (document.getElementById('inq-email')?.value || '').trim();
      const org = (document.getElementById('inq-org')?.value || '').trim();
      const role = (document.getElementById('inq-role')?.value || '').trim();
      const engagement = document.getElementById('inq-engagement')?.value || 'GenAI Executive Briefing (30 min)';
      const size = document.getElementById('inq-size')?.value || 'Mid-Sized Enterprise (100–1,000)';
      const message = (document.getElementById('inq-message')?.value || '').trim();

      return {
        name,
        email,
        org,
        role,
        engagement,
        size,
        message,
        subject: '[G5InfoTech Inquiry] ' + engagement + (org ? ' — ' + org : ''),
        body: [
          'Executive Inquiry via G5InfoTech',
          '----------------------------------------',
          'Name: ' + name,
          'Role / Title: ' + (role || 'Not specified'),
          'Organization: ' + (org || 'Not specified'),
          'Company Size: ' + size,
          'Work Email: ' + email,
          'Engagement Track: ' + engagement,
          '',
          'Business Objectives & Context:',
          message || '(No additional notes provided)'
        ].join('\n')
      };
    };

    // Pre-select engagement from URL query param (?track=...)
    const params = new URLSearchParams(window.location.search);
    const trackParam = params.get('track');
    const engagementSelect = document.getElementById('inq-engagement');
    if (trackParam && engagementSelect) {
      const map = {
        briefing: 'GenAI Executive Briefing (30-Min)',
        assessment: 'Complimentary AI Maturity Assessment',
        fractional: 'Fractional Chief AI Advisor (8–10 hrs/week)',
        coaching: 'Executive AI Coaching & Leadership Workshop',
        agents: 'Enterprise AI Agents, MCP & RAG Architecture',
        sdd: '12-Week Spec-Driven Development (SDD) Cohort',
        fellowship: 'GenAI Talent & Mentorship Fellowship'
      };
      if (map[trackParam]) {
        engagementSelect.value = map[trackParam];
      }
    }

    inquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const brief = buildBrief();
      if (!brief.name || !brief.email || !brief.email.includes('@')) {
        if (statusBox) {
          statusBox.className = 'form-status visible error';
          statusBox.textContent = 'Please provide your name and a valid work email address so Satya can respond within one business day.';
        }
        return;
      }

      lastFormattedBrief = 'To: Satya@G5InfoTech.com\nSubject: ' + brief.subject + '\n\n' + brief.body;
      const mailtoHref =
        'mailto:Satya@G5InfoTech.com?subject=' +
        encodeURIComponent(brief.subject) +
        '&body=' +
        encodeURIComponent(brief.body);

      if (statusBox) {
        statusBox.className = 'form-status visible success';
        statusBox.innerHTML =
          '<strong>Your executive brief is ready.</strong> Your default email client will open a pre-addressed message to <strong>Satya@G5InfoTech.com</strong>. If your browser blocks mail links, click <em>Copy Executive Brief</em> below or call <strong>469.278.3157</strong>.';
      }
      if (copyBtn) {
        copyBtn.style.display = 'inline-flex';
      }
      window.location.href = mailtoHref;
    });

    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        const textToCopy = lastFormattedBrief || buildBrief().body;
        try {
          await navigator.clipboard.writeText(textToCopy);
          copyBtn.textContent = 'Copied to Clipboard ✓';
          setTimeout(() => {
            copyBtn.textContent = 'Copy Executive Brief';
          }, 2500);
        } catch {
          copyBtn.textContent = 'Email Satya@G5InfoTech.com directly';
        }
      });
    }
  }
})();
