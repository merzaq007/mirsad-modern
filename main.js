import './style.css'

// البيانات التجريبية
const demoData = {
  topics: [
    { name: 'الحفظ الرقمي', count: 4, percentage: 27, color: '#b85c3e' },
    { name: 'الذكاء الاصطناعي', count: 4, percentage: 27, color: '#536447' },
    { name: 'معايير الميتاداتا', count: 4, percentage: 27, color: '#53768b' },
    { name: 'استمرارية وإتاحة', count: 3, percentage: 20, color: '#b67a32' }
  ],
  coverage: [
    { name: 'تطوير سياسة الحفظ الرقمي', value: 100 },
    { name: 'تقييم أدوات الوصف الآلي', value: 100 },
    { name: 'توحيد معايير الميتاداتا', value: 100 },
    { name: 'تحسين إتاحة المجموعات', value: 75 },
    { name: 'خطة استمرارية المستودع', value: 100 }
  ],
  kpis: {
    materials: 15,
    sources: 12,
    pending: 5,
    alerts: 3,
    needs: 5,
    coverageRate: 95
  },
  alerts: [
    { id: 1, title: 'تحديث معيار OAIS', priority: 'high', read: false },
    { id: 2, title: 'أداة ذكاء اصطناعي جديدة للفهرسة', priority: 'medium', read: false },
    { id: 3, title: 'ورشة عمل حول الحفظ الرقمي', priority: 'low', read: true }
  ]
};

// حفظ وتحميل البيانات من localStorage
function saveData(key, data) {
  localStorage.setItem(`mirsad_${key}`, JSON.stringify(data));
}

function loadData(key, defaultValue) {
  const stored = localStorage.getItem(`mirsad_${key}`);
  return stored ? JSON.parse(stored) : defaultValue;
}

// تهيئة البيانات
let appData = {
  ...demoData,
  alerts: loadData('alerts', demoData.alerts)
};

// إدارة الصفحات
const pages = {
  dashboard: renderDashboard,
  cycle: renderCycle,
  needs: renderNeeds,
  domains: renderDomains,
  sources: renderSources,
  'sources-health': renderSourcesHealth,
  materials: renderMaterials,
  review: renderReview,
  analysis: renderAnalysis,
  alerts: renderAlerts,
  reports: renderReports,
  distribution: renderDistribution,
  evaluation: renderEvaluation
};

// تهيئة التطبيق
function initApp() {
  // التنقل
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
      const page = e.currentTarget.dataset.page;
      navigateTo(page);
    });
  });

  // القائمة على الموبايل
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const sidebar = document.getElementById('sidebar');
  const mobileOverlay = document.getElementById('mobileOverlay');

  mobileMenuBtn?.addEventListener('click', () => {
    sidebar.classList.toggle('active');
    mobileOverlay.classList.toggle('active');
  });

  mobileOverlay?.addEventListener('click', () => {
    sidebar.classList.remove('active');
    mobileOverlay.classList.remove('active');
  });

  // الأزرار في الشريط العلوي
  document.getElementById('demoBtn')?.addEventListener('click', () => {
    showToast('تم بدء العرض التجريبي');
  });

  document.getElementById('resetBtn')?.addEventListener('click', () => {
    if (confirm('هل تريد إعادة ضبط جميع البيانات؟')) {
      localStorage.clear();
      appData = { ...demoData };
      showToast('تم إعادة ضبط البيانات');
      navigateTo('dashboard');
    }
  });

  document.getElementById('notificationsBtn')?.addEventListener('click', () => {
    navigateTo('alerts');
  });

  // تحديث عداد التنبيهات
  updateNotificationCount();

  // عرض الصفحة الرئيسية
  navigateTo('dashboard');
}

// التنقل بين الصفحات
function navigateTo(pageName) {
  // تحديث الشريط الجانبي
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active');
    if (link.dataset.page === pageName) {
      link.classList.add('active');
    }
  });

  // تحديث Breadcrumb
  const breadcrumb = document.getElementById('breadcrumb');
  const pageNames = {
    dashboard: 'لوحة القيادة',
    cycle: 'دورة اليقظة',
    needs: 'الاحتياجات',
    domains: 'مجالات المتابعة',
    sources: 'المصادر',
    'sources-health': 'صحة المصادر',
    materials: 'المواد المرصودة',
    review: 'الانتقاء والتحقق',
    analysis: 'التحليل والتلخيص',
    alerts: 'المستجدات والتنبيهات',
    reports: 'التقارير',
    distribution: 'التوزيع',
    evaluation: 'التقييم'
  };
  if (breadcrumb) {
    breadcrumb.textContent = pageNames[pageName] || pageName;
  }

  // إغلاق القائمة على الموبايل
  document.getElementById('sidebar')?.classList.remove('active');
  document.getElementById('mobileOverlay')?.classList.remove('active');

  // عرض الصفحة
  const renderFunc = pages[pageName];
  if (renderFunc) {
    renderFunc();
  } else {
    renderPlaceholder(pageName);
  }
}

// لوحة القيادة
function renderDashboard() {
  const pageContent = document.getElementById('pageContent');
  pageContent.innerHTML = `
    <div class="demo-notice">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="12" cy="12" r="10"/>
        <path d="M12 16v-4M12 8h.01"/>
      </svg>
      <div class="demo-notice-text">
        <strong>نموذج تجريبي محلي</strong> — جميع البيانات محفوظة في متصفحك ولا تُرسل إلى أي خادم خارجي.
      </div>
    </div>

    <div class="kpi-grid">
      <div class="kpi-card">
        <div class="kpi-header">
          <div class="kpi-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M4 7h16M4 12h16M4 17h10"/>
            </svg>
          </div>
        </div>
        <div class="kpi-value">${appData.kpis.materials}</div>
        <div class="kpi-label">المواد المرصودة</div>
        <div class="kpi-description">إجمالي المواد في النظام</div>
      </div>

      <div class="kpi-card">
        <div class="kpi-header">
          <div class="kpi-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>
            </svg>
          </div>
        </div>
        <div class="kpi-value">${appData.kpis.sources}</div>
        <div class="kpi-label">المصادر النشطة</div>
        <div class="kpi-description">مصادر قيد المتابعة</div>
      </div>

      <div class="kpi-card">
        <div class="kpi-header">
          <div class="kpi-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M12 8v8M8 12h8"/>
            </svg>
          </div>
        </div>
        <div class="kpi-value">${appData.kpis.pending}</div>
        <div class="kpi-label">بانتظار التحليل</div>
        <div class="kpi-description">مواد تحتاج إلى مراجعة</div>
      </div>

      <div class="kpi-card">
        <div class="kpi-header">
          <div class="kpi-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/>
            </svg>
          </div>
        </div>
        <div class="kpi-value">${appData.kpis.alerts}</div>
        <div class="kpi-label">التنبيهات الجديدة</div>
        <div class="kpi-description">تنبيهات غير مقروءة</div>
      </div>

      <div class="kpi-card">
        <div class="kpi-header">
          <div class="kpi-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"/>
              <path d="M12 8v8M8 12h8"/>
            </svg>
          </div>
        </div>
        <div class="kpi-value">${appData.kpis.needs}</div>
        <div class="kpi-label">الاحتياجات المسجلة</div>
        <div class="kpi-description">احتياجات معلوماتية محددة</div>
      </div>

      <div class="kpi-card">
        <div class="kpi-header">
          <div class="kpi-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
            </svg>
          </div>
        </div>
        <div class="kpi-value">${appData.kpis.coverageRate}%</div>
        <div class="kpi-label">معدل التغطية</div>
        <div class="kpi-description">نسبة تغطية الاحتياجات</div>
      </div>
    </div>

    <div class="charts-grid">
      <div class="chart-card">
        <h3 class="chart-title">توزيع المواد حسب الموضوع</h3>
        <div id="pieChart"></div>
      </div>

      <div class="chart-card">
        <h3 class="chart-title">تغطية الاحتياجات المعلوماتية</h3>
        <div id="radarChart"></div>
      </div>
    </div>
  `;

  // رسم المخططات
  renderPieChart();
  renderRadarChart();
}

// المخطط الدائري
function renderPieChart() {
  const container = document.getElementById('pieChart');
  if (!container) return;

  const total = appData.topics.reduce((sum, t) => sum + t.count, 0);
  const size = 300;
  const center = size / 2;
  const radius = 100;
  const innerRadius = 60;

  let currentAngle = -90;
  const paths = appData.topics.map(topic => {
    const angle = (topic.percentage / 100) * 360;
    const startAngle = (currentAngle * Math.PI) / 180;
    const endAngle = ((currentAngle + angle) * Math.PI) / 180;

    const x1 = center + radius * Math.cos(startAngle);
    const y1 = center + radius * Math.sin(startAngle);
    const x2 = center + radius * Math.cos(endAngle);
    const y2 = center + radius * Math.sin(endAngle);

    const ix1 = center + innerRadius * Math.cos(startAngle);
    const iy1 = center + innerRadius * Math.sin(startAngle);
    const ix2 = center + innerRadius * Math.cos(endAngle);
    const iy2 = center + innerRadius * Math.sin(endAngle);

    const largeArc = angle > 180 ? 1 : 0;

    const path = `
      M ${x1} ${y1}
      A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2}
      L ${ix2} ${iy2}
      A ${innerRadius} ${innerRadius} 0 ${largeArc} 0 ${ix1} ${iy1}
      Z
    `;

    currentAngle += angle;

    return `
      <path d="${path}" fill="${topic.color}" opacity="0.9" stroke="#fff" stroke-width="2">
        <title>${topic.name}: ${topic.count} (${topic.percentage}%)</title>
      </path>
    `;
  }).join('');

  const legend = appData.topics.map(topic => `
    <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px;">
      <div style="width: 16px; height: 16px; background: ${topic.color}; border-radius: 4px;"></div>
      <span style="font-size: 0.9rem; color: var(--color-text);">${topic.name}</span>
      <span style="margin-right: auto; font-weight: 600; color: var(--color-text-muted);">${topic.percentage}%</span>
    </div>
  `).join('');

  container.innerHTML = `
    <div style="display: flex; gap: 2rem; align-items: center; justify-content: center; flex-wrap: wrap;">
      <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
        ${paths}
        <text x="${center}" y="${center}" text-anchor="middle" dominant-baseline="middle" 
              style="font-size: 2rem; font-weight: 800; fill: var(--color-text);">${total}</text>
        <text x="${center}" y="${center + 25}" text-anchor="middle" dominant-baseline="middle"
              style="font-size: 0.9rem; fill: var(--color-text-muted);">إجمالي المواد</text>
      </svg>
      <div style="flex: 1; min-width: 200px;">
        ${legend}
      </div>
    </div>
  `;
}

// المخطط الراداري
function renderRadarChart() {
  const container = document.getElementById('radarChart');
  if (!container) return;

  const size = 300;
  const center = size / 2;
  const maxRadius = 120;
  const levels = 5;
  const angleStep = (2 * Math.PI) / appData.coverage.length;

  // رسم الشبكة
  const gridCircles = Array.from({ length: levels }, (_, i) => {
    const r = ((i + 1) / levels) * maxRadius;
    return `<circle cx="${center}" cy="${center}" r="${r}" fill="none" stroke="#e8dcc8" stroke-width="1"/>`;
  }).join('');

  // رسم المحاور
  const axes = appData.coverage.map((item, i) => {
    const angle = i * angleStep - Math.PI / 2;
    const x = center + maxRadius * Math.cos(angle);
    const y = center + maxRadius * Math.sin(angle);
    return `<line x1="${center}" y1="${center}" x2="${x}" y2="${y}" stroke="#e8dcc8" stroke-width="1"/>`;
  }).join('');

  // رسم البيانات
  const dataPoints = appData.coverage.map((item, i) => {
    const angle = i * angleStep - Math.PI / 2;
    const r = (item.value / 100) * maxRadius;
    const x = center + r * Math.cos(angle);
    const y = center + r * Math.sin(angle);
    return { x, y };
  });

  const dataPath = `M ${dataPoints.map(p => `${p.x} ${p.y}`).join(' L ')} Z`;
  const dataCircles = dataPoints.map((p, i) => `
    <circle cx="${p.x}" cy="${p.y}" r="4" fill="#b85c3e" stroke="#fff" stroke-width="2">
      <title>${appData.coverage[i].name}: ${appData.coverage[i].value}%</title>
    </circle>
  `).join('');

  // القائمة الجانبية
  const list = appData.coverage.map(item => `
    <div style="margin-bottom: 8px;">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
        <span style="font-size: 0.85rem; color: var(--color-text);">${item.name}</span>
        <span style="font-weight: 600; color: var(--color-copper);">${item.value}%</span>
      </div>
      <div style="height: 4px; background: #e8dcc8; border-radius: 2px; overflow: hidden;">
        <div style="height: 100%; background: var(--color-copper); width: ${item.value}%;"></div>
      </div>
    </div>
  `).join('');

  container.innerHTML = `
    <div style="display: flex; gap: 2rem; align-items: center; justify-content: center; flex-wrap: wrap;">
      <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
        ${gridCircles}
        ${axes}
        <path d="${dataPath}" fill="rgba(184, 92, 62, 0.2)" stroke="#b85c3e" stroke-width="2"/>
        ${dataCircles}
      </svg>
      <div style="flex: 1; min-width: 250px;">
        ${list}
      </div>
    </div>
  `;
}

// صفحة التقييم
function renderEvaluation() {
  const pageContent = document.getElementById('pageContent');
  pageContent.innerHTML = `
    <div class="card">
      <h2 style="margin-bottom: 1rem; color: var(--color-text);">التقييم</h2>
      <p style="color: var(--color-text-muted); line-height: 1.8;">
        هذه الصفحة تعرض مؤشرات الأداء وتقييم فعالية منظومة اليقظة المعلوماتية.
      </p>
      
      <div class="kpi-grid" style="margin-top: 2rem;">
        <div class="kpi-card">
          <div class="kpi-value">${appData.kpis.coverageRate}%</div>
          <div class="kpi-label">معدل التغطية الإجمالي</div>
        </div>
        
        <div class="kpi-card">
          <div class="kpi-value">${appData.kpis.materials}</div>
          <div class="kpi-label">إجمالي المواد المعالجة</div>
        </div>
        
        <div class="kpi-card">
          <div class="kpi-value">${appData.kpis.sources}</div>
          <div class="kpi-label">عدد المصادر النشطة</div>
        </div>
      </div>
    </div>
  `;
}

// صفحات بسيطة أخرى
function renderPlaceholder(pageName) {
  const pageContent = document.getElementById('pageContent');
  const titles = {
    cycle: 'دورة اليقظة',
    needs: 'الاحتياجات',
    domains: 'مجالات المتابعة',
    sources: 'المصادر',
    'sources-health': 'صحة المصادر',
    materials: 'المواد المرصودة',
    review: 'الانتقاء والتحقق',
    analysis: 'التحليل والتلخيص',
    alerts: 'المستجدات والتنبيهات',
    reports: 'التقارير',
    distribution: 'التوزيع'
  };

  pageContent.innerHTML = `
    <div class="card">
      <h2 style="margin-bottom: 1rem; color: var(--color-text);">${titles[pageName]}</h2>
      <p style="color: var(--color-text-muted); line-height: 1.8;">
        هذه الصفحة قيد التطوير. سيتم إضافة المحتوى قريباً.
      </p>
    </div>
  `;
}

// تعريف الصفحات البسيطة المتبقية
const renderDomains = () => renderPlaceholder('domains');
const renderSourcesHealth = () => renderPlaceholder('sources-health');
const renderMaterials = () => renderPlaceholder('materials');
const renderReview = () => renderPlaceholder('review');
const renderAnalysis = () => renderPlaceholder('analysis');
const renderReports = () => renderPlaceholder('reports');
const renderDistribution = () => renderPlaceholder('distribution');

// تحديث عداد التنبيهات
function updateNotificationCount() {
  const unreadCount = appData.alerts.filter(a => !a.read).length;
  const dot = document.getElementById('notificationDot');
  if (dot) {
    if (unreadCount > 0) {
      dot.classList.add('active');
    } else {
      dot.classList.remove('active');
    }
  }
}

// إظهار Toast
function showToast(message) {
  const toast = document.getElementById('toast');
  if (toast) {
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 3000);
  }
}

// بدء التطبيق
initApp();


// صفحة التنبيهات الكاملة
function renderAlerts() {
  const pageContent = document.getElementById('pageContent');
  
  const alertsHtml = appData.alerts.map(alert => {
    const priorityColors = {
      high: '#c5534a',
      medium: '#b67a32',
      low: '#7a8c6e'
    };
    const priorityLabels = {
      high: 'عالية',
      medium: 'متوسطة',
      low: 'منخفضة'
    };
    
    return `
      <div class="card" style="
        border-right: 4px solid ${priorityColors[alert.priority]};
        opacity: ${alert.read ? 0.6 : 1};
        margin-bottom: 1rem;
      ">
        <div style="display: flex; align-items: start; gap: 1rem;">
          <div style="
            width: 48px;
            height: 48px;
            background: ${priorityColors[alert.priority]}20;
            border-radius: var(--radius-md);
            display: flex;
            align-items: center;
            justify-content: center;
            color: ${priorityColors[alert.priority]};
            flex-shrink: 0;
          ">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="24" height="24">
              <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/>
            </svg>
          </div>
          <div style="flex: 1;">
            <h3 style="margin: 0 0 0.5rem; color: var(--color-text); font-size: 1rem;">
              ${alert.title}
            </h3>
            <div style="display: flex; align-items: center; gap: 1rem; font-size: 0.85rem; color: var(--color-text-muted);">
              <span style="
                background: ${priorityColors[alert.priority]}20;
                color: ${priorityColors[alert.priority]};
                padding: 2px 8px;
                border-radius: 4px;
                font-weight: 600;
              ">
                ${priorityLabels[alert.priority]}
              </span>
              <span>${alert.read ? 'مقروء' : 'غير مقروء'}</span>
            </div>
          </div>
          ${!alert.read ? `
            <button class="topbar-btn" onclick="markAlertAsRead(${alert.id})" title="تعليم كمقروء">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M9 11l3 3L22 4"/>
              </svg>
            </button>
          ` : ''}
        </div>
      </div>
    `;
  }).join('');
  
  pageContent.innerHTML = `
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
      <h2 style="margin: 0; color: var(--color-text);">المستجدات والتنبيهات</h2>
      <button class="topbar-btn" onclick="markAllAlertsAsRead()" style="padding: 0.5rem 1rem;">
        تعليم الكل كمقروء
      </button>
    </div>
    
    ${alertsHtml}
  `;
}

// تعليم تنبيه كمقروء
window.markAlertAsRead = function(alertId) {
  const alert = appData.alerts.find(a => a.id === alertId);
  if (alert) {
    alert.read = true;
    saveData('alerts', appData.alerts);
    updateNotificationCount();
    renderAlerts();
    showToast('تم تعليم التنبيه كمقروء');
  }
}

// تعليم جميع التنبيهات كمقروءة
window.markAllAlertsAsRead = function() {
  appData.alerts.forEach(alert => alert.read = true);
  saveData('alerts', appData.alerts);
  updateNotificationCount();
  renderAlerts();
  showToast('تم تعليم جميع التنبيهات كمقروءة');
}

// صفحة دورة اليقظة الكاملة
function renderCycle() {
  const pageContent = document.getElementById('pageContent');
  const steps = [
    { title: 'تحديد الاحتياجات', icon: 'M12 8v8M8 12h8', color: '#b85c3e', desc: 'تحديد الاحتياجات المعلوماتية المؤسسية' },
    { title: 'جمع المعلومات', icon: 'M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z', color: '#536447', desc: 'رصد المصادر وجمع المواد' },
    { title: 'المعالجة والتحليل', icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z', color: '#53768b', desc: 'تحليل المعلومات واستخلاص الرؤى' },
    { title: 'النشر والتوزيع', icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z', color: '#b67a32', desc: 'إنتاج التقارير وتوزيع المعلومات' },
    { title: 'التقييم والتحسين', icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2z', color: '#7d8f62', desc: 'قياس الأثر والتحسين المستمر' }
  ];
  
  const stepsHtml = steps.map((step, index) => `
    <div class="card" style="text-align: center; transition: all 0.3s ease;" onmouseover="this.style.transform='translateY(-4px)'" onmouseout="this.style.transform=''">
      <div style="
        width: 80px;
        height: 80px;
        background: ${step.color};
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        margin: 0 auto 1rem;
        color: #fff;
        box-shadow: 0 4px 16px ${step.color}40;
      ">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="40" height="40">
          <path d="${step.icon}"/>
        </svg>
      </div>
      <div style="
        width: 48px;
        height: 48px;
        background: ${step.color}20;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        margin: 0 auto 1rem;
        font-size: 1.5rem;
        font-weight: 800;
        color: ${step.color};
      ">
        ${index + 1}
      </div>
      <h3 style="margin: 0 0 0.5rem; color: var(--color-text); font-size: 1.1rem;">${step.title}</h3>
      <p style="margin: 0; color: var(--color-text-muted); font-size: 0.85rem; line-height: 1.6;">${step.desc}</p>
    </div>
  `).join('');
  
  pageContent.innerHTML = `
    <h2 style="margin-bottom: 1rem; color: var(--color-text);">دورة اليقظة المعلوماتية</h2>
    <p style="color: var(--color-text-muted); line-height: 1.8; margin-bottom: 2rem; max-width: 800px;">
      تمر منظومة اليقظة المعلوماتية بخمس مراحل أساسية متكاملة، تبدأ بتحديد الاحتياجات المعلوماتية وتنتهي بالتقييم والتحسين المستمر.
    </p>
    
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 1.5rem;">
      ${stepsHtml}
    </div>
  `;
}

// تحديث الصفحات الأخرى
function renderNeeds() {
  const pageContent = document.getElementById('pageContent');
  pageContent.innerHTML = `
    <h2 style="margin-bottom: 1.5rem; color: var(--color-text);">الاحتياجات المعلوماتية</h2>
    <div class="card">
      <p style="color: var(--color-text-muted); line-height: 1.8;">
        قائمة بجميع الاحتياجات المعلوماتية المؤسسية مع مستوى التغطية لكل احتياج.
      </p>
    </div>
  `;
}

function renderSources() {
  const pageContent = document.getElementById('pageContent');
  pageContent.innerHTML = `
    <h2 style="margin-bottom: 1.5rem; color: var(--color-text);">مصادر المعلومات</h2>
    <div class="card">
      <p style="color: var(--color-text-muted); line-height: 1.8;">
        قائمة بجميع مصادر المعلومات المتابعة مع حالة كل مصدر وعدد المواد المرصودة.
      </p>
    </div>
  `;
}
