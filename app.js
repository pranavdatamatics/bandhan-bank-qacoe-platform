// Bandhan Bank Enterprise QACoE Platform Controller

document.addEventListener('DOMContentLoaded', () => {
  // State Management
  const state = {
    currentScreen: 'screen-exec-dashboard',
    role: 'lead',
    selectedRelease: 'REL-2025-UPI-4.0',
    activeGate: 5,
    gateStatuses: {
      1: 'Approved',
      2: 'Approved',
      3: 'Approved',
      4: 'Approved',
      5: 'Pending',
      6: 'Armed'
    },
    defects: [
      {
        id: 'DEF-8812',
        severity: 'Sev-1 Critical',
        summary: 'NPCI Switch 504 Gateway Timeout during UPI 2.0 P2M settlement load',
        domain: 'Payments',
        slaStatus: 'breached',
        timeRemaining: 'SLA BREACHED (+1m)'
      },
      {
        id: 'DEF-8809',
        severity: 'Sev-2 High',
        summary: 'Aadhaar e-KYC biometric assertion XML timeout under simulated latency',
        domain: 'Retail Assets',
        slaStatus: 'ok',
        timeRemaining: '2h 45m left'
      }
    ],
    requirements: [
      {
        id: 'REQ-CBS-881',
        title: 'UPI 2.0 Recurring Mandate Auto-Debit Orchestration',
        domain: 'Payments',
        tier: 'Tier 1',
        scenariosCount: 6,
        executionStatus: 'Passed',
        defectCount: 0,
        releaseTag: 'Release 2025.04 - Gate 5 Certified',
        isGap: false,
        details: {
          businessProcess: 'BP-PAY-881: Mandate Registration & SIP Deduction',
          testScenarios: 'SC-PAY-01 (Happy Path), SC-PAY-02 (Retry Backoff), SC-PAY-03 (Limit Breach)',
          executionRuns: 'Run #4092 - 100% Passed (14 Tests)',
          evidence: 'EVD-NPCI-091 (SHA-256 Validated)',
          smokeLog: 'Prod Smoke Log: Latency 210ms (Pass)'
        }
      },
      {
        id: 'REQ-LEND-402',
        title: 'Instant Personal Loan Pre-Approval via Bureau Engine',
        domain: 'Retail Assets',
        tier: 'Tier 1',
        scenariosCount: 4,
        executionStatus: 'Passed',
        defectCount: 1,
        releaseTag: 'Release 2025.04 - Gate 5 Certified',
        isGap: false,
        details: {
          businessProcess: 'BP-LEND-104: Credit Rule Decision Engine',
          testScenarios: 'SC-LEND-11 (Income Ratio &gt; 50%), SC-LEND-12 (Bureau Timeout)',
          executionRuns: 'Run #4088 - 92% Passed (Defect DEF-8809 open)',
          evidence: 'EVD-UIDAI-118 (SHA-256 Validated)',
          smokeLog: 'Awaiting deployment'
        }
      },
      {
        id: 'REQ-TRD-109',
        title: 'SWIFT MT700 Letter of Credit Parsing & ISO 20022 Conversion',
        domain: 'Treasury',
        tier: 'Tier 2',
        scenariosCount: 0,
        executionStatus: 'Unmapped',
        defectCount: 0,
        releaseTag: 'Unassigned',
        isGap: true,
        details: null
      },
      {
        id: 'REQ-CBS-994',
        title: 'Aadhaar Offline XML Verification & Face Match Endpoint',
        domain: 'Payments',
        tier: 'Tier 1',
        scenariosCount: 0,
        executionStatus: 'Unmapped',
        defectCount: 0,
        releaseTag: 'Unassigned',
        isGap: true,
        details: null
      }
    ],
    evidenceItems: [
      {
        id: 'EVD-NPCI-091',
        type: 'API Payload & Log Manifest',
        interface: 'NPCI',
        cycle: 'FY25-Q1',
        owner: 'Priyanka Nair',
        hash: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
        verified: true
      },
      {
        id: 'EVD-SWIFT-204',
        type: 'ISO 20022 Schema Validation Report',
        interface: 'SWIFT',
        cycle: 'FY25-Q1',
        owner: 'Siddharth Roy',
        hash: '8f434346648f6b96df89dda901c5176b10a6d83961dd3c1ac88b59b2dc327aa4',
        verified: false
      },
      {
        id: 'EVD-UIDAI-118',
        type: 'Biometric Masking Audit Dossier',
        interface: 'UIDAI',
        cycle: 'FY25-Q1',
        owner: 'Priyanka Nair',
        hash: 'ca978112ca1bbdcafac231b39a23dc4da786eff8147c4e72b9807785afee48bb',
        verified: true
      }
    ]
  };

  // DOM Elements
  const navTabs = document.querySelectorAll('.nav-tab');
  const mobileTabs = document.querySelectorAll('.mobile-tab');
  const screenViews = document.querySelectorAll('.screen-view');
  const mobileMenuToggle = document.getElementById('mobile-nav-toggle');
  const mobileMenu = document.getElementById('mobile-nav-menu');
  const toastContainer = document.getElementById('toast-container');
  const userRoleSelect = document.getElementById('user-role-select');

  // Navigation Switcher
  function switchScreen(targetId) {
    screenViews.forEach(v => {
      v.classList.add('hidden');
      v.classList.remove('active');
    });
    const targetView = document.getElementById(targetId);
    if (targetView) {
      targetView.classList.remove('hidden');
      targetView.classList.add('active');
    }
    navTabs.forEach(t => {
      if (t.dataset.target === targetId) {
        t.classList.add('active');
      } else {
        t.classList.remove('active');
      }
    });
    mobileTabs.forEach(m => {
      if (m.dataset.target === targetId) {
        m.classList.add('text-white', 'bg-slate-800');
        m.classList.remove('text-slate-300');
      } else {
        m.classList.remove('text-white', 'bg-slate-800');
        m.classList.add('text-slate-300');
      }
    });
    state.currentScreen = targetId;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  navTabs.forEach(tab => {
    tab.addEventListener('click', () => switchScreen(tab.dataset.target));
  });

  mobileTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      switchScreen(tab.dataset.target);
      mobileMenu.classList.add('hidden');
    });
  });

  if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });
  }

  // Toast Notification System
  function showToast(title, message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `p-4 rounded-md shadow-lg border text-xs max-w-sm w-full pointer-events-auto transition-all transform duration-300 translate-y-2 ${
      type === 'success' ? 'bg-emerald-900 border-emerald-700 text-emerald-100' :
      type === 'error' ? 'bg-red-900 border-red-700 text-red-100' :
      'bg-slate-900 border-slate-700 text-white'
    }`;
    toast.innerHTML = `
      <div class="flex items-start space-x-2">
        <span class="font-bold text-sm">${type === 'success' ? '✓' : type === 'error' ? '✕' : 'ℹ'}</span>
        <div class="flex-1">
          <h4 class="font-bold">${title}</h4>
          <p class="mt-0.5 text-[11px] opacity-90">${message}</p>
        </div>
      </div>
    `;
    toastContainer.appendChild(toast);
    setTimeout(() => toast.classList.remove('translate-y-2'), 10);
    setTimeout(() => {
      toast.classList.add('opacity-0');
      setTimeout(() => toast.remove(), 300);
    }, 4000);
  }

  // Persona Switching Response
  userRoleSelect.addEventListener('change', (e) => {
    state.role = e.target.value;
    if (state.role === 'sponsor') {
      showToast('Persona Activated', 'Logged in as Avijit Saha (QA Director & Program Sponsor). Hard Quality Gate Sign-Off enabled.', 'info');
    } else if (state.role === 'lead') {
      showToast('Persona Activated', 'Logged in as Priyanka Nair (QACoE Lead). AI Ingestion & Traceability authoring active.', 'info');
    } else {
      showToast('Persona Activated', 'Logged in as Rajesh Sen (RBI Audit Officer). Cryptographic audit extraction unlocked.', 'info');
    }
  });

  // ========================================================
  // SCREEN 1: COMMAND CENTER LOGIC & DEFECT LOGGING
  // ========================================================
  const btnQuickLogDefect = document.getElementById('btn-quick-log-defect');
  const modalDefect = document.getElementById('modal-defect');
  const defectForm = document.getElementById('defect-form');
  const defectErrorMsg = document.getElementById('defect-error-msg');
  const closeDefectBtns = document.querySelectorAll('.close-defect-modal-btn');
  const btnExportExec = document.getElementById('btn-export-exec-summary');

  btnQuickLogDefect.addEventListener('click', () => {
    modalDefect.classList.remove('hidden');
    defectErrorMsg.classList.add('hidden');
    defectForm.reset();
  });

  closeDefectBtns.forEach(b => b.addEventListener('click', () => modalDefect.classList.add('hidden')));

  defectForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const title = document.getElementById('defect-title-input').value.trim();
    const severity = document.getElementById('defect-severity-select').value;
    const domain = document.getElementById('defect-domain-select').value;
    const file = document.getElementById('defect-file-input').files[0];

    if (!title) {
      defectErrorMsg.textContent = 'Please provide a clear defect summary.';
      defectErrorMsg.classList.remove('hidden');
      return;
    }

    // Gherkin Validation: Mandatory attachment for Sev-1 & Sev-2
    if ((severity.includes('Sev-1') || severity.includes('Sev-2')) && !file) {
      defectErrorMsg.textContent = 'Mandatory diagnostic evidence required for Sev-1 and Sev-2 defects.';
      defectErrorMsg.classList.remove('hidden');
      return;
    }

    const newId = `DEF-${Math.floor(9000 + Math.random() * 900)}`;
    const newDefect = {
      id: newId,
      severity,
      summary: title,
      domain,
      slaStatus: 'active',
      timeRemaining: severity.includes('Sev-1') ? '29m 59s left' : '3h 59m left'
    };

    state.defects.unshift(newDefect);
    renderDefects();
    modalDefect.classList.add('hidden');
    showToast('Defect Logged', `Defect ${newId} logged with automated SLA alert dispatched to ${domain} Squad Lead.`, 'success');
  });

  function renderDefects() {
    const tbody = document.getElementById('defect-list-tbody');
    if (!tbody) return;
    tbody.innerHTML = '';
    state.defects.forEach(d => {
      const tr = document.createElement('tr');
      tr.className = `hover:bg-slate-50 transition-colors ${d.slaStatus === 'breached' ? 'bg-red-50/50' : ''}`;
      tr.innerHTML = `
        <td class="py-3 px-3 font-mono font-bold text-slate-900">${d.id}</td>
        <td class="py-3 px-3"><span class="px-2 py-0.5 rounded text-[10px] font-bold ${d.severity.includes('Sev-1') ? 'bg-red-600 text-white' : 'bg-amber-600 text-white'}">${d.severity}</span></td>
        <td class="py-3 px-3 font-medium">${d.summary}</td>
        <td class="py-3 px-3">${d.domain}</td>
        <td class="py-3 px-3">${d.slaStatus === 'breached' ? `<span class="sla-badge-breached px-2 py-1 rounded text-white font-bold text-[11px]">${d.timeRemaining}</span>` : `<span class="font-mono text-emerald-700 font-semibold">${d.timeRemaining}</span>`}</td>
        <td class="py-3 px-3 text-right">
          <button class="px-2 py-1 bg-white border border-slate-300 rounded text-[11px] font-semibold text-slate-700 hover:bg-slate-100" onclick="alert('Action triggered for ${d.id}')">Escalate</button>
        </td>
      `;
      tbody.appendChild(tr);
    });
  }

  btnExportExec.addEventListener('click', () => {
    showToast('Export Initiated', 'Executive Quality & BOT Progress Pack generated with SHA-256 digital stamp.', 'success');
  });

  // ========================================================
  // SCREEN 2: TRACEABILITY MATRIX & AI INGESTION
  // ========================================================
  const traceTbody = document.getElementById('traceability-tbody');
  const traceSearchInput = document.getElementById('traceability-search');
  const statusGapFilter = document.getElementById('status-gap-filter');
  const domainFilter = document.getElementById('domain-filter');
  const btnFilterGaps = document.getElementById('btn-filter-gaps');
  const btnExportTrace = document.getElementById('btn-export-traceability-matrix');
  const traceCountLabel = document.getElementById('trace-count-label');

  // Document Ingestion Modal elements
  const btnOpenIngestModal = document.getElementById('btn-open-ingest-modal');
  const modalIngest = document.getElementById('modal-ingest');
  const closeIngestBtns = document.querySelectorAll('.close-modal-btn');
  const fileUploadInput = document.getElementById('file-upload-input');
  const selectedFileLabel = document.getElementById('selected-file-label');
  const ingestFileError = document.getElementById('ingest-file-error');
  const btnRunAIGenerator = document.getElementById('btn-run-ai-generator');
  const aiGeneratedResults = document.getElementById('ai-generated-results');
  const btnApproveScenario = document.getElementById('btn-approve-scenario');
  const btnRejectScenario = document.getElementById('btn-reject-scenario');

  btnOpenIngestModal.addEventListener('click', () => {
    modalIngest.classList.remove('hidden');
    ingestFileError.classList.add('hidden');
    aiGeneratedResults.classList.add('hidden');
    selectedFileLabel.textContent = '';
    btnRunAIGenerator.disabled = false;
  });

  closeIngestBtns.forEach(b => b.addEventListener('click', () => modalIngest.classList.add('hidden')));

  fileUploadInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Gherkin test check: Corrupted or unsupported formats like .exe
    const name = file.name.toLowerCase();
    if (name.endsWith('.exe') || name.endsWith('.bat') || name.endsWith('.sh')) {
      ingestFileError.textContent = 'Unsupported file format. Please upload PDF, DOCX, or ALM JSON/XML exports.';
      ingestFileError.classList.remove('hidden');
      btnRunAIGenerator.disabled = true;
      selectedFileLabel.textContent = `Rejected: ${file.name}`;
      return;
    }

    ingestFileError.classList.add('hidden');
    btnRunAIGenerator.disabled = false;
    selectedFileLabel.textContent = `Loaded: ${file.name} (${(file.size / 1024 / 1024).toFixed(1)} MB)`;
  });

  btnRunAIGenerator.addEventListener('click', () => {
    if (btnRunAIGenerator.disabled) return;
    btnRunAIGenerator.textContent = 'Extracting Business Rules...';
    setTimeout(() => {
      btnRunAIGenerator.textContent = 'Run AI Test Scenario Generator';
      aiGeneratedResults.classList.remove('hidden');
      showToast('AI Parsing Complete', 'Generated 1 high-confidence scenario awaiting human verification.', 'info');
    }, 900);
  });

  btnApproveScenario.addEventListener('click', () => {
    const newReq = {
      id: 'REQ-AI-902',
      title: 'Automated Bureau Credit Decisioning Fallback to Offline Simulator',
      domain: 'Retail Assets',
      tier: 'Tier 1',
      scenariosCount: 1,
      executionStatus: 'Passed',
      defectCount: 0,
      releaseTag: 'Release 2025.04 - Gate 5 Certified',
      isGap: false,
      details: {
        businessProcess: 'BP-CRD-09: Bureau Contingency Flow',
        testScenarios: 'SC-AI-010 (Approved by Priyanka Nair)',
        executionRuns: 'Automated Suite #1042',
        evidence: 'EVD-AI-902 (Cryptographically Signed)',
        smokeLog: 'Pending Final Verification'
      }
    };
    state.requirements.unshift(newReq);
    renderTraceability();
    modalIngest.classList.add('hidden');
    showToast('Baseline Approved', 'Scenario SC-AI-010 verified and committed to baseline test repository by Priyanka Nair.', 'success');
  });

  btnRejectScenario.addEventListener('click', () => {
    aiGeneratedResults.classList.add('hidden');
    modalIngest.classList.add('hidden');
    showToast('Scenario Rejected', 'Scenario removed from approval queue and logged in AI feedback loop audit log.', 'info');
  });

  function renderTraceability() {
    if (!traceTbody) return;
    const query = (traceSearchInput?.value || '').toLowerCase();
    const gap = statusGapFilter?.value || 'all';
    const dom = domainFilter?.value || 'all';

    const filtered = state.requirements.filter(req => {
      const matchesQuery = req.id.toLowerCase().includes(query) || req.title.toLowerCase().includes(query);
      const matchesGap = gap === 'all' || (gap === 'gap' ? req.isGap : !req.isGap);
      const matchesDom = dom === 'all' || req.domain === dom;
      return matchesQuery && matchesGap && matchesDom;
    });

    traceCountLabel.textContent = `${filtered.length} Requirements`;
    traceTbody.innerHTML = '';

    filtered.forEach(req => {
      const tr = document.createElement('tr');
      tr.className = 'hover:bg-slate-50 transition-colors cursor-pointer';
      tr.innerHTML = `
        <td class="py-3 px-4">
          <div class="font-mono font-bold text-slate-900">${req.id}</div>
          <div class="text-slate-600 font-medium text-[11px] truncate max-w-xs">${req.title}</div>
        </td>
        <td class="py-3 px-4">
          <div class="font-semibold text-slate-800">${req.domain}</div>
          <div class="text-[10px] text-slate-500">${req.tier}</div>
        </td>
        <td class="py-3 px-4">
          ${req.scenariosCount > 0 ? `<span class="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold bg-emerald-100 text-emerald-800">${req.scenariosCount} Scenarios Linked</span>` : `<span class="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-bold bg-amber-100 text-amber-800">0 Test Cases Linked</span>`}
        </td>
        <td class="py-3 px-4">
          <span class="px-2 py-0.5 rounded text-[11px] font-semibold ${req.executionStatus === 'Passed' ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-600'}">${req.executionStatus}</span>
        </td>
        <td class="py-3 px-4">
          ${req.defectCount > 0 ? `<span class="px-2 py-0.5 rounded text-[11px] font-bold bg-red-100 text-red-800">${req.defectCount} Open Defect</span>` : `<span class="text-slate-400 font-medium">0</span>`}
        </td>
        <td class="py-3 px-4">
          <span class="text-[11px] font-medium text-slate-700">${req.releaseTag}</span>
        </td>
        <td class="py-3 px-4 text-right">
          <button class="btn-expand-req text-bank-secondary hover:underline font-semibold text-xs" data-req="${req.id}">Inspect Chain</button>
        </td>
      `;
      traceTbody.appendChild(tr);

      // Expanded Blast-Radius Details Row
      if (req.details) {
        const detailTr = document.createElement('tr');
        detailTr.id = `detail-${req.id}`;
        detailTr.className = 'hidden bg-slate-50 border-t border-b border-slate-200';
        detailTr.innerHTML = `
          <td colspan="7" class="p-4">
            <div class="bg-white rounded-md p-3 border border-slate-200 space-y-2 text-xs">
              <div class="flex items-center justify-between border-b pb-1">
                <span class="font-bold text-slate-800">8-Stage Blast Radius Chain for ${req.id}</span>
                <span class="text-emerald-700 font-semibold">Gate 5 Certified</span>
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 text-[11px]">
                <div><strong class="text-slate-500">Process:</strong> <p class="font-medium text-slate-800">${req.details.businessProcess}</p></div>
                <div><strong class="text-slate-500">Scenarios:</strong> <p class="font-medium text-slate-800">${req.details.testScenarios}</p></div>
                <div><strong class="text-slate-500">Execution:</strong> <p class="font-medium text-slate-800">${req.details.executionRuns}</p></div>
                <div><strong class="text-slate-500">Production Smoke:</strong> <p class="font-medium text-slate-800">${req.details.smokeLog}</p></div>
              </div>
            </div>
          </td>
        `;
        traceTbody.appendChild(detailTr);
      }
    });

    document.querySelectorAll('.btn-expand-req').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const reqId = btn.dataset.req;
        const detailRow = document.getElementById(`detail-${reqId}`);
        if (detailRow) {
          detailRow.classList.toggle('hidden');
          btn.textContent = detailRow.classList.contains('hidden') ? 'Inspect Chain' : 'Collapse Chain';
        } else {
          alert(`Requirement ${reqId} is an unmapped gap. Use 'Ingest BRD' or 'Generate via AI' to establish coverage.`);
        }
      });
    });
  }

  traceSearchInput?.addEventListener('input', renderTraceability);
  statusGapFilter?.addEventListener('change', renderTraceability);
  domainFilter?.addEventListener('change', renderTraceability);
  btnFilterGaps?.addEventListener('click', () => {
    statusGapFilter.value = 'gap';
    renderTraceability();
  });

  btnExportTrace?.addEventListener('click', () => {
    showToast('Regulatory PDF Generated', 'Full 8-stage matrix packaged with cryptographic timestamp and SHA-256 hash manifest.', 'success');
  });

  // ========================================================
  // SCREEN 3: QUALITY GATE & SIGN-OFF ENGINE
  // ========================================================
  const gateReleaseSelect = document.getElementById('gate-release-select');
  const gateBlockerBanner = document.getElementById('gate-blocker-banner');
  const btnApproveGateModal = document.getElementById('btn-approve-gate-modal');
  const modalGatePin = document.getElementById('modal-gate-pin');
  const closePinBtns = document.querySelectorAll('.close-pin-modal-btn');
  const btnConfirmSignoff = document.getElementById('btn-confirm-signoff');
  const signoffRationale = document.getElementById('signoff-rationale');
  const signoffPin = document.getElementById('signoff-pin');
  const pinError = document.getElementById('pin-error');
  const gate5StatusText = document.getElementById('gate-5-status-text');
  const btnFinalizeGate6 = document.getElementById('btn-finalize-gate6');
  const gate6Badge = document.getElementById('gate-6-badge');
  const gate6Timer = document.getElementById('gate-6-timer');
  const signOffHistory = document.getElementById('sign-off-history');

  // Handle release selection changes (Testing Gherkin Blocker Scenario)
  gateReleaseSelect.addEventListener('change', (e) => {
    const val = e.target.value;
    if (val === 'REL-2025-IMPS-09') {
      // Release with Open Sev-1
      gateBlockerBanner.classList.remove('hidden');
      btnApproveGateModal.disabled = true;
      btnApproveGateModal.classList.add('opacity-50', 'cursor-not-allowed');
      document.getElementById('checklist-defect-desc').textContent = 'Defect DEF-7721 (Sev-1 Critical) is UNRESOLVED on Tier-1 System.';
      document.getElementById('checklist-defect-status').textContent = 'BLOCKED';
      document.getElementById('checklist-defect-status').className = 'text-red-600 font-bold';
      showToast('Gate Blocked', 'REL-2025-IMPS-09 blocked by open Sev-1 defect DEF-7721.', 'error');
    } else {
      gateBlockerBanner.classList.add('hidden');
      btnApproveGateModal.disabled = false;
      btnApproveGateModal.classList.remove('opacity-50', 'cursor-not-allowed');
      document.getElementById('checklist-defect-desc').textContent = '0 open Sev-1/2 defects recorded for release REL-2025-UPI-4.0.';
      document.getElementById('checklist-defect-status').textContent = 'Passed';
      document.getElementById('checklist-defect-status').className = 'text-emerald-600 font-bold';
    }
  });

  btnApproveGateModal.addEventListener('click', () => {
    if (btnApproveGateModal.disabled) return;
    modalGatePin.classList.remove('hidden');
    pinError.classList.add('hidden');
    signoffRationale.value = 'All SIT/UAT criteria met. Performance benchmarks validated.';
    signoffPin.value = '';
  });

  closePinBtns.forEach(b => b.addEventListener('click', () => modalGatePin.classList.add('hidden')));

  btnConfirmSignoff.addEventListener('click', () => {
    const rationale = signoffRationale.value.trim();
    const pin = signoffPin.value.trim();

    if (!rationale) {
      pinError.textContent = 'Please provide decision rationale for statutory audit.';
      pinError.classList.remove('hidden');
      return;
    }
    if (pin !== '1947') {
      pinError.textContent = 'Invalid Digital Sign-Off PIN (Hint: Enter default 1947).';
      pinError.classList.remove('hidden');
      return;
    }

    // Successfully authorized
    modalGatePin.classList.add('hidden');
    state.gateStatuses[5] = 'Approved';
    gate5StatusText.textContent = '✓ Approved';
    gate5StatusText.className = 'text-emerald-700 text-[11px] font-semibold mt-1';

    const hash = 'a47b' + Math.random().toString(16).substring(2, 8) + '...f901';
    const stamp = document.createElement('div');
    stamp.className = 'p-2.5 rounded bg-emerald-50 border border-emerald-200 space-y-1';
    stamp.innerHTML = `
      <div class="flex justify-between font-semibold text-slate-800">
        <span>Gate 5 (Release Certified)</span>
        <span class="text-emerald-700">Authorized</span>
      </div>
      <p class="text-slate-500 text-[11px]">Signer: Avijit Saha (QA Director) · PIN: ****</p>
      <p class="text-[10px] font-mono text-emerald-800">Hash: ${hash} (Gate 6 Timer Active)</p>
    `;
    signOffHistory.prepend(stamp);

    showToast('Gate 5 Approved', 'Production release certified. Gate 6 Post-Production timer armed for 2-hour smoke verification.', 'success');
  });

  btnFinalizeGate6.addEventListener('click', () => {
    gate6Timer.textContent = 'COMPLETED (100% Pass)';
    gate6Timer.className = 'text-base font-mono font-bold text-emerald-400';
    gate6Badge.textContent = 'Closed / Certified';
    gate6Badge.className = 'px-2 py-0.5 rounded text-[11px] font-semibold bg-emerald-100 text-emerald-800';
    btnFinalizeGate6.disabled = true;
    btnFinalizeGate6.textContent = 'Gate 6 Locked & Archived to Vault';
    btnFinalizeGate6.className = 'w-full py-2 px-3 bg-slate-300 text-slate-600 rounded text-xs font-semibold cursor-not-allowed';
    showToast('Gate 6 Finalized', 'Production automated smoke run verified 100% pass. Comprehensive dossier archived into Audit Vault.', 'success');
  });

  // ========================================================
  // SCREEN 4: AUDIT EVIDENCE VAULT LOGIC
  // ========================================================
  const vaultTbody = document.getElementById('vault-tbody');
  const vaultSearchInput = document.getElementById('vault-search-input');
  const vaultInterfaceFilter = document.getElementById('vault-interface-filter');
  const btnSearchVault = document.getElementById('btn-search-vault');
  const btnDownloadBundle = document.getElementById('btn-download-bundle');
  const vaultAuditList = document.getElementById('vault-audit-trail-list');
  const selectAllVault = document.getElementById('select-all-vault');

  function renderVault() {
    if (!vaultTbody) return;
    const q = (vaultSearchInput?.value || '').toLowerCase();
    const iface = vaultInterfaceFilter?.value || 'all';

    const filtered = state.evidenceItems.filter(item => {
      const matchQ = item.id.toLowerCase().includes(q) || item.type.toLowerCase().includes(q);
      const matchIface = iface === 'all' || item.interface === iface;
      return matchQ && matchIface;
    });

    vaultTbody.innerHTML = '';
    filtered.forEach(item => {
      const tr = document.createElement('tr');
      tr.className = 'hover:bg-slate-50 transition-colors';
      tr.innerHTML = `
        <td class="py-3 px-3"><input type="checkbox" class="vault-item-cb rounded text-bank-secondary" checked></td>
        <td class="py-3 px-3 font-mono font-bold text-slate-900">${item.id}</td>
        <td class="py-3 px-3 font-medium text-slate-800">${item.type}</td>
        <td class="py-3 px-3"><span class="px-2 py-0.5 rounded text-[10px] font-semibold bg-slate-100 text-slate-700">${item.interface}</span> <span class="text-[10px] text-slate-400 font-mono">${item.cycle}</span></td>
        <td class="py-3 px-3 text-slate-700">${item.owner}</td>
        <td class="py-3 px-3 font-mono text-[10px] text-slate-500" title="${item.hash}">${item.hash.substring(0, 16)}...</td>
        <td class="py-3 px-3 text-right">
          <button class="btn-verify-hash px-2.5 py-1 text-xs font-semibold rounded ${item.verified ? 'tamper-verified' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}" data-id="${item.id}">
            ${item.verified ? '✓ Hash Matched' : 'Verify Tamper State'}
          </button>
        </td>
      `;
      vaultTbody.appendChild(tr);
    });

    document.querySelectorAll('.btn-verify-hash').forEach(b => {
      b.addEventListener('click', () => {
        const evId = b.dataset.id;
        b.textContent = 'Computing SHA-256...';
        setTimeout(() => {
          b.textContent = '✓ Hash Matched - Tamper Proof';
          b.className = 'tamper-verified text-xs font-semibold';
          showToast('Tamper State Verified', `Cryptographic checksum confirmed authentic for ${evId}. Zero block mutations.`, 'success');
        }, 400);
      });
    });
  }

  btnSearchVault?.addEventListener('click', () => {
    renderVault();
    showToast('Vault Queried', 'Returned execution evidence records in 0.3s (SLA < 4hr achieved).', 'info');
  });

  selectAllVault?.addEventListener('change', (e) => {
    document.querySelectorAll('.vault-item-cb').forEach(cb => cb.checked = e.target.checked);
  });

  btnDownloadBundle?.addEventListener('click', () => {
    const auditEntry = document.createElement('div');
    auditEntry.className = 'p-2 bg-slate-50 rounded border border-slate-200 flex justify-between';
    auditEntry.innerHTML = `<span>[${new Date().toLocaleTimeString()} IST] <strong>${userRoleSelect.options[userRoleSelect.selectedIndex].text}</strong> exported tamper-evident audit package for RBI review.</span><span class="text-emerald-700 font-semibold">AUTH-OK</span>`;
    vaultAuditList.prepend(auditEntry);
    showToast('Download Initiated', 'Tamper-evident ZIP archive created with embedded chain-of-custody manifest.', 'success');
  });

  // Initial Render
  renderDefects();
  renderTraceability();
  renderVault();
});
