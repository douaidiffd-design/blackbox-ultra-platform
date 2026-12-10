window.currentLang = window.currentLang || 'ar';
var currentLang = window.currentLang;
var lastData = window.lastData || null;
var activeSectionType = window.activeSectionType || null;

const APP_DICT = {
    ar: {
        title: 'منصة التشخيص الذكية لوحدات التحكم',
        backBtn: 'العودة إلى لوحة التحكم',
        closeReturn: 'إغلاق والعودة',
        sectionPrefix: 'قسم',
        sectionReadyDesc: 'هذا القسم مدمج بالكامل وجاهز للتشغيل والربط مع منظومة الفحص الذكي.',
        runAction: 'تنفيذ العملية',
        diagTitle: '🚗 فحص الأعطال (القلب النابض)',
        dtcLabel: 'كود العطل (DTC):',
        signalLabel: 'القيمة الكهربائية:',
        runDiagBtn: 'تشغيل الفحص الهندسي',
        aiTitle: '🤖 الذكاء الاصطناعي التنبئي للأعطال',
        aiSymptomsLabel: 'اختر الأعراض الظاهرة على المحرك:',
        aiOpt1: 'تقطيع عند التسارع المفاجئ',
        aiOpt2: 'صعوبة تشغيل المحرك صباحاً',
        aiOpt3: 'استهلاك زائد للوقود',
        aiBtn: 'تحليل الأعراض بالذكاء الاصطناعي',
        aiAlert: 'تحليل الذكاء الاصطناعي: احتمال تلف حساس الخانق (TPS) بنسبة 89%',
        scopeTitle: '📈 الأوسيلوسكوب الحي للحساسات',
        scopeDesc: 'مراقبة الإشارات الموجية لحساسات الكرنك والعمود المرفقي مباشرة.',
        scopeBtn: 'معايرة الإشارة',
        scopeAlert: 'تم إعادة ضبط معايرة الموجة بنجاح!',
        tableTitle: '🛠️ جدول الأعطال الشامل (DTC Database)',
        tableSearchPh: 'ابحث عن كود أو عطل...',
        thCode: 'الكود',
        thDesc: 'الوصف الفني',
        thStatus: 'الحالة',
        dtcP0335Desc: 'عطل حساس الكرنك',
        dtcP0171Desc: 'النظام فقير وقود',
        sevCritical: 'حرج',
        sevMedium: 'متوسط',
        storeTitle: '🛒 متجر قطع الفحص والتوصيل',
        storeDesc: 'استعرض أحدث كابلات الفحص (ELM327, VAG-COM, Thinkdiag) المتاحة للطلب الفوري.',
        storeBtn: 'طلب كابل فحص OBD2 الآن',
        storeAlert: 'تم إرسال طلب شراء الجهاز بنجاح!',
        vinPanelTitle: 'التشخيص الأوتوماتيكي حسب رقم الشاسيه (VIN) والشركة المصنّعة',
        btnSerial: 'اتصال وفحص تلقائي (USB / ELM327)',
        btnBackend: 'فحص عبر المنصة / Flask',
        btnDemo: 'تجربة فورية (VIN تجريبي)',
        vinLabel: 'رقم الشاسيه (VIN - 17 خانة):',
        btnAnalyze: 'تحليل وتشخيص الآن',
        lblMfg: 'الشركة المصنّعة:',
        lblYear: 'الفئة / سنة الطراز:',
        lblRegion: 'منطقة / بلد الصنع:',
        lblEcus: 'وحدات التحكم (ECU):',
        dtcTitle: 'الأعطال المشخصة حسب الشركة المصنّعة واللغة المختارة',
        thSystem: 'النظام / الفئة',
        thBrand: 'تخصيص الشركة المصنّعة'
    },
    fr: {
        title: 'Plateforme Intelligente de Diagnostic ECU',
        backBtn: 'Retour au tableau de bord',
        closeReturn: 'Fermer et retourner',
        sectionPrefix: 'Section',
        sectionReadyDesc: 'Cette section est intégrée et prête pour le diagnostic intelligent.',
        runAction: 'Exécuter l’opération',
        diagTitle: '🚗 Diagnostic des Défauts (Cœur)',
        dtcLabel: 'Code défaut (DTC) :',
        signalLabel: 'Valeur électrique :',
        runDiagBtn: 'Lancer le diagnostic',
        aiTitle: '🤖 IA Prédictive des Défauts',
        aiSymptomsLabel: 'Sélectionnez les symptômes observés :',
        aiOpt1: 'À-coups à l’accélération brusque',
        aiOpt2: 'Démarrage difficile à froid',
        aiOpt3: 'Surconsommation de carburant',
        aiBtn: 'Analyser les symptômes par IA',
        aiAlert: 'Analyse IA : probabilité de défaut capteur papillon (TPS) à 89 %',
        scopeTitle: '📈 Oscilloscope en Direct des Capteurs',
        scopeDesc: 'Surveillance en temps réel des signaux vilebrequin et arbre à cames.',
        scopeBtn: 'Calibrer le signal',
        scopeAlert: 'Calibration du signal effectuée avec succès !',
        tableTitle: '🛠️ Base Globale des Codes Défauts (DTC)',
        tableSearchPh: 'Rechercher un code ou un défaut...',
        thCode: 'Code',
        thDesc: 'Description technique',
        thStatus: 'État',
        dtcP0335Desc: 'Défaut capteur vilebrequin',
        dtcP0171Desc: 'Mélange trop pauvre',
        sevCritical: 'Critique',
        sevMedium: 'Moyen',
        storeTitle: '🛒 Boutique d’Outils de Diagnostic',
        storeDesc: 'Découvrez les câbles et interfaces (ELM327, VAG-COM, Thinkdiag) disponibles immédiatement.',
        storeBtn: 'Commander un câble OBD2',
        storeAlert: 'Votre commande a été envoyée avec succès !',
        vinPanelTitle: 'Diagnostic Automatique par VIN et Constructeur',
        btnSerial: 'Connexion & Scan Auto (USB / ELM327)',
        btnBackend: 'Scan via Plateforme / Flask',
        btnDemo: 'Test Instantané (VIN Démo)',
        vinLabel: 'Numéro VIN (17 caractères) :',
        btnAnalyze: 'Analyser et Diagnostiquer',
        lblMfg: 'Constructeur :',
        lblYear: 'Modèle / Année :',
        lblRegion: 'Région / Pays :',
        lblEcus: 'Calculateurs (ECU) :',
        dtcTitle: 'Codes Défauts Diagnostiqués selon le Constructeur',
        thSystem: 'Système / Catégorie',
        thBrand: 'Spécificité Constructeur'
    },
    en: {
        title: 'Smart ECU Diagnostic Platform',
        backBtn: 'Back to Dashboard',
        closeReturn: 'Close & Return',
        sectionPrefix: 'Section',
        sectionReadyDesc: 'This section is integrated and ready for smart diagnostic operation.',
        runAction: 'Execute Action',
        diagTitle: '🚗 Fault Diagnostics (Core)',
        dtcLabel: 'Fault Code (DTC):',
        signalLabel: 'Electrical Value:',
        runDiagBtn: 'Run Engineering Scan',
        aiTitle: '🤖 AI Fault Predictor',
        aiSymptomsLabel: 'Select observed engine symptoms:',
        aiOpt1: 'Hesitation under sudden acceleration',
        aiOpt2: 'Hard cold start',
        aiOpt3: 'Excessive fuel consumption',
        aiBtn: 'Analyze Symptoms with AI',
        aiAlert: 'AI Analysis: 89% probability of Throttle Position Sensor (TPS) issue',
        scopeTitle: '📈 Live Sensor Oscilloscope',
        scopeDesc: 'Real-time waveform monitoring for crank and cam sensors.',
        scopeBtn: 'Calibrate Signal',
        scopeAlert: 'Waveform calibration completed successfully!',
        tableTitle: '🛠️ Global DTC Fault Table',
        tableSearchPh: 'Search code or fault...',
        thCode: 'Code',
        thDesc: 'Technical Description',
        thStatus: 'Status',
        dtcP0335Desc: 'Crankshaft position sensor fault',
        dtcP0171Desc: 'System too lean',
        sevCritical: 'Critical',
        sevMedium: 'Medium',
        storeTitle: '🛒 Diagnostic Hardware Store',
        storeDesc: 'Browse diagnostic cables and adapters (ELM327, VAG-COM, Thinkdiag) ready to order.',
        storeBtn: 'Order OBD2 Cable Now',
        storeAlert: 'Your order has been submitted successfully!',
        vinPanelTitle: 'Automatic VIN & Manufacturer Diagnostics',
        btnSerial: 'Auto Connect & Scan (USB / ELM327)',
        btnBackend: 'Scan via Platform / Flask',
        btnDemo: 'Instant Test (Sample VIN)',
        vinLabel: 'VIN Number (17 characters):',
        btnAnalyze: 'Analyze & Diagnose',
        lblMfg: 'Manufacturer:',
        lblYear: 'Trim / Model Year:',
        lblRegion: 'Region / Country:',
        lblEcus: 'ECU Modules:',
        dtcTitle: 'Diagnosed DTCs by Manufacturer & Selected Language',
        thSystem: 'System / Category',
        thBrand: 'Manufacturer Context'
    }
};

const EXTRA_UI_TEXT = {
    ar: {
        themeBtn: 'الوضع النهاري ☀️',
        flaskBtn: 'Flask مزامنة',
        homeBtn: 'القائمة الرئيسية ↩️',
        feedbackBtn: 'تقييم المنصة والملاحظات'
    },
    fr: {
        themeBtn: 'Mode Jour ☀️',
        flaskBtn: 'Sync Flask',
        homeBtn: 'Menu Principal ↩️',
        feedbackBtn: 'Évaluer et Commentaires'
    },
    en: {
        themeBtn: 'Day Mode ☀️',
        flaskBtn: 'Flask Sync',
        homeBtn: 'Main Menu ↩️',
        feedbackBtn: 'Rate & Feedback'
    }
};

function getLangDict(lang) {
    const activeLang = ['ar', 'fr', 'en'].includes(lang) ? lang : (window.currentLang || 'ar');
    return {
        ...APP_DICT['ar'],
        ...APP_DICT[activeLang]
    };
}

function hideStandalonePanels() {
    ['clientModeSection', 'autoVinDiagnosticSection'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) {
            el.style.setProperty('display', 'none', 'important');
            el.hidden = true;
        }
    });
}

function syncStaticPanelsLanguage(lang) {
    const t = getLangDict(lang);
    const idsText = {
        vinPanelTitle: t.vinPanelTitle,
        btnConnectSerial: t.btnSerial,
        btnScanBackend: t.btnBackend,
        btnDemoScan: t.btnDemo,
        vinInputLabel: t.vinLabel,
        btnAnalyzeVin: t.btnAnalyze,
        lblManufacturer: t.lblMfg,
        lblModelYear: t.lblYear,
        lblRegion: t.lblRegion,
        lblEcus: t.lblEcus,
        dtcResultsTitle: t.dtcTitle,
        thCode: t.thCode,
        thSystem: t.thSystem,
        thBrand: t.thBrand,
        thDesc: t.thDesc,
        closeAutoVinBtn: t.closeReturn,
        closeClientModeBtn: t.closeReturn
    };

    Object.entries(idsText).forEach(([id, val]) => {
        const el = document.getElementById(id);
        if (el && val) el.textContent = val;
    });

    if (typeof window.applyAutoVinTranslations === 'function') {
        window.applyAutoVinTranslations();
    }
    if (typeof window.updateClientModeTexts === 'function') {
        window.updateClientModeTexts(lang);
    }
}

function applyFullUiTranslation(lang) {
    const l = ['ar', 'fr', 'en'].includes(lang) ? lang : 'ar';
    const isRtl = l === 'ar';
    const t = getLangDict(l);
    const ex = EXTRA_UI_TEXT[l] || EXTRA_UI_TEXT.ar;

    document.documentElement.lang = l;
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';

    const mainContainer = document.getElementById('mainContainer');
    if (mainContainer) {
        mainContainer.setAttribute('dir', isRtl ? 'rtl' : 'ltr');
        mainContainer.style.direction = isRtl ? 'rtl' : 'ltr';
        mainContainer.style.textAlign = isRtl ? 'right' : 'left';
    }

    const uiTitle = document.getElementById('uiTitle');
    const pageTitle = document.getElementById('pageTitle');
    if (uiTitle && t.title) uiTitle.textContent = t.title;
    if (pageTitle && t.title) pageTitle.textContent = t.title;

    document.querySelectorAll('button').forEach((btn) => {
        const txt = btn.textContent.trim();
        if (/الوضع النهاري|Mode Jour|Day Mode/i.test(txt)) btn.textContent = ex.themeBtn;
        else if (/Flask مزامنة|Sync Flask|Flask Sync/i.test(txt)) btn.textContent = ex.flaskBtn;
        else if (/القائمة الرئيسية|Menu Principal|Main Menu/i.test(txt)) btn.textContent = ex.homeBtn;
        else if (/تقييم المنصة|Évaluer|Rate & Feedback/i.test(txt)) btn.textContent = ex.feedbackBtn;
        else if (/العودة إلى لوحة التحكم|Retour au tableau de bord|Back to Dashboard/i.test(txt) && t.backBtn) btn.textContent = t.backBtn;
        else if (/تحليل الأعراض بالذكاء الاصطناعي|Analyser les symptômes par IA|Analyze Symptoms with AI/i.test(txt) && t.aiBtn) btn.textContent = t.aiBtn;
    });

    const h3 = document.querySelector('#sectionContent h3');
    if (h3 && /الذكاء الاصطناعي التنبئي للأعطال|IA Prédictive des Défauts|AI Fault Predictor/i.test(h3.textContent) && t.aiTitle) {
        h3.textContent = t.aiTitle;
    }

    const label = document.querySelector('#sectionContent label');
    if (label && /اختر الأعراض|Sélectionnez les symptômes|Select observed/i.test(label.textContent) && t.aiSymptomsLabel) {
        label.textContent = t.aiSymptomsLabel;
    }

    const opts = document.querySelectorAll('#sectionContent select option');
    if (opts.length >= 3 && t.aiOpt1) {
        opts[0].textContent = t.aiOpt1;
        opts[1].textContent = t.aiOpt2;
        opts[2].textContent = t.aiOpt3;
    }

    document.querySelectorAll('.lang-btn').forEach((b) => b.classList.remove('active'));
    const activeBtn = document.getElementById('btn-' + l);
    if (activeBtn) activeBtn.classList.add('active');
}

function setLanguage(lang) {
    const validLang = ['ar', 'fr', 'en'].includes(lang) ? lang : 'ar';
    window.currentLang = validLang;
    currentLang = validLang;

    const isRtl = validLang === 'ar';
    const t = getLangDict(validLang);
    const root = document.getElementById('htmlRoot');
    const container = document.getElementById('mainContainer');

    if (root) {
        root.setAttribute('lang', validLang);
        root.setAttribute('dir', isRtl ? 'rtl' : 'ltr');
    }
    if (container) {
        container.setAttribute('dir', isRtl ? 'rtl' : 'ltr');
        container.style.direction = isRtl ? 'rtl' : 'ltr';
        container.style.textAlign = isRtl ? 'right' : 'left';
    }

    const pageTitleEl = document.getElementById('pageTitle');
    const uiTitleEl = document.getElementById('uiTitle');
    if (pageTitleEl && t.title) pageTitleEl.innerText = t.title;
    if (uiTitleEl && t.title) uiTitleEl.innerText = t.title;

    document.querySelectorAll('.lang-btn').forEach((btn) => btn.classList.remove('active'));
    const activeBtn = document.getElementById(`btn-${validLang}`);
    if (activeBtn) activeBtn.classList.add('active');

    syncStaticPanelsLanguage(validLang);
    applyFullUiTranslation(validLang);

    const vinSec = document.getElementById('autoVinDiagnosticSection');
    const clientSec = document.getElementById('clientModeSection');
    const vinVisible = vinSec && !vinSec.hidden && vinSec.style.display !== 'none';
    const clientVisible = clientSec && !clientSec.hidden && clientSec.style.display !== 'none';

    if (window.activeSectionType && !vinVisible && !clientVisible) {
        openSection(window.activeSectionType);
    }
}
window.setLanguage = setLanguage;
window.applyFullUiTranslation = applyFullUiTranslation;

function showDashboard() {
    window.activeSectionType = null;
    activeSectionType = null;

    hideStandalonePanels();

    const sectionContentEl = document.getElementById('sectionContent');
    if (sectionContentEl) {
        sectionContentEl.style.setProperty('display', 'none', 'important');
        sectionContentEl.innerHTML = '';
    }

    const dashboardMenuEl = document.getElementById('dashboardMenu');
    if (dashboardMenuEl) {
        dashboardMenuEl.style.display = 'grid';
        dashboardMenuEl.scrollTop = 0;
    }

    applyFullUiTranslation(window.currentLang || 'ar');
}
window.showDashboard = showDashboard;

function openSection(type) {
    window.activeSectionType = type;
    activeSectionType = type;

    hideStandalonePanels();

    const dashboardMenuEl = document.getElementById('dashboardMenu');
    const contentDiv = document.getElementById('sectionContent');
    if (dashboardMenuEl) dashboardMenuEl.style.display = 'none';
    if (!contentDiv) return;

    const lang = ['ar', 'fr', 'en'].includes(window.currentLang) ? window.currentLang : 'ar';
    const isRtl = lang === 'ar';
    const t = getLangDict(lang);

    contentDiv.setAttribute('dir', isRtl ? 'rtl' : 'ltr');
    contentDiv.style.direction = isRtl ? 'rtl' : 'ltr';
    contentDiv.style.textAlign = isRtl ? 'right' : 'left';
    contentDiv.hidden = false;
    contentDiv.style.setProperty('display', 'block', 'important');

    let htmlContent = `<button type="button" class="back-menu-btn" onclick="showDashboard()">${t.backBtn}</button>`;

    switch (type) {
        case 'diagnosis':
            htmlContent += `
                <div class="tool-card">
                    <h3>${t.diagTitle}</h3>
                    <label>${t.dtcLabel}</label>
                    <input type="text" id="dtcCode" value="P0335">
                    <label>${t.signalLabel}</label>
                    <input type="number" id="signalInputVal" value="365">
                    <button type="button" class="action-btn" onclick="if (typeof runDiagnosis === 'function') runDiagnosis();">${t.runDiagBtn}</button>
                    <div id="resultBox" style="margin-top:15px;"></div>
                </div>`;
            break;

        case 'ai_predictor':
            htmlContent += `
                <div class="tool-card">
                    <h3>${t.aiTitle}</h3>
                    <label>${t.aiSymptomsLabel}</label>
                    <select>
                        <option>${t.aiOpt1}</option>
                        <option>${t.aiOpt2}</option>
                        <option>${t.aiOpt3}</option>
                    </select>
                    <button type="button" class="action-btn" onclick="alert('${t.aiAlert}')">${t.aiBtn}</button>
                </div>`;
            break;

        case 'scope':
            htmlContent += `
                <div class="tool-card">
                    <h3>${t.scopeTitle}</h3>
                    <p>${t.scopeDesc}</p>
                    <div style="background:#000; color:#00ff66; padding:20px; font-family:monospace; border-radius:6px; margin-top:10px; direction:ltr; text-align:left;">
                        [live-waveform] ~~~~~_/\\_/\\_/\\_/\\~~~~~ (Signal Stable: 5V)
                    </div>
                    <button type="button" class="action-btn" onclick="alert('${t.scopeAlert}')">${t.scopeBtn}</button>
                </div>`;
            break;

        case 'table':
            htmlContent += `
                <div class="tool-card">
                    <h3>${t.tableTitle}</h3>
                    <input type="text" placeholder="${t.tableSearchPh}" style="margin-bottom:10px;">
                    <table class="result-table">
                        <tr><th>${t.thCode}</th><th>${t.thDesc}</th><th>${t.thStatus}</th></tr>
                        <tr><td>P0335</td><td>${t.dtcP0335Desc}</td><td><span class="badge-new">${t.sevCritical}</span></td></tr>
                        <tr><td>P0171</td><td>${t.dtcP0171Desc}</td><td><span class="badge-new">${t.sevMedium}</span></td></tr>
                    </table>
                </div>`;
            break;

        case 'store':
            htmlContent += `
                <div class="tool-card" dir="${isRtl ? 'rtl' : 'ltr'}" style="direction:${isRtl ? 'rtl' : 'ltr'}; text-align:${isRtl ? 'right' : 'left'};">
                    <h3>${t.storeTitle}</h3>
                    <p><bdi>${t.storeDesc}</bdi></p>
                    <button type="button" class="action-btn" onclick="alert('${t.storeAlert}')">${t.storeBtn}</button>
                </div>`;
            break;

        default:
            htmlContent += `
                <div class="tool-card" dir="${isRtl ? 'rtl' : 'ltr'}" style="direction:${isRtl ? 'rtl' : 'ltr'}; text-align:${isRtl ? 'right' : 'left'};">
                    <h3>📌 ${t.sectionPrefix}: ${String(type)}</h3>
                    <p>${t.sectionReadyDesc}</p>
                    <button type="button" class="action-btn" onclick="showDashboard()">${t.runAction}</button>
                </div>`;
            break;
    }

    contentDiv.innerHTML = htmlContent;
    applyFullUiTranslation(lang);
    contentDiv.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
window.openSection = openSection;

function openAutoVinSection() {
    window.activeSectionType = null;
    activeSectionType = null;
    hideStandalonePanels();

    const sectionContentEl = document.getElementById('sectionContent');
    if (sectionContentEl) {
        sectionContentEl.style.setProperty('display', 'none', 'important');
        sectionContentEl.innerHTML = '';
    }

    const menu = document.getElementById('dashboardMenu');
    const vinSec = document.getElementById('autoVinDiagnosticSection');
    if (menu) menu.style.display = 'none';
    if (vinSec) {
        vinSec.hidden = false;
        vinSec.style.setProperty('display', 'block', 'important');
        vinSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    syncStaticPanelsLanguage(window.currentLang || 'ar');
    applyFullUiTranslation(window.currentLang || 'ar');
}
window.openAutoVinSection = openAutoVinSection;

function openClientModeSection() {
    window.activeSectionType = null;
    activeSectionType = null;
    hideStandalonePanels();

    const sectionContentEl = document.getElementById('sectionContent');
    if (sectionContentEl) {
        sectionContentEl.style.setProperty('display', 'none', 'important');
        sectionContentEl.innerHTML = '';
    }

    const menu = document.getElementById('dashboardMenu');
    const clientSec = document.getElementById('clientModeSection');
    if (menu) menu.style.display = 'none';
    if (clientSec) {
        clientSec.hidden = false;
        clientSec.style.setProperty('display', 'block', 'important');
        clientSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    syncStaticPanelsLanguage(window.currentLang || 'ar');
    applyFullUiTranslation(window.currentLang || 'ar');
}
window.openClientModeSection = openClientModeSection;

function toggleTheme() {
    const root = document.getElementById('htmlRoot');
    if (!root) return;
    const nextTheme = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', nextTheme);
}

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js')
            .then(() => console.log('PWA Registered'))
            .catch((err) => console.log('PWA Error', err));
    });
}

const VIN_COUNTRY_BY_FIRST_CHAR = {
    "1": "الولايات المتحدة",
    "2": "كندا",
    "3": "المكسيك",
    "4": "الولايات المتحدة",
    "5": "الولايات المتحدة",
    "6": "أستراليا",
    "9": "البرازيل",
    "J": "اليابان",
    "K": "كوريا الجنوبية",
    "L": "الصين",
    "S": "المملكة المتحدة",
    "V": "فرنسا / إسبانيا",
    "W": "ألمانيا",
    "Y": "السويد / فنلندا",
    "Z": "إيطاليا"
};

const VIN_WMI_TABLE = {
    "WVW": { manufacturer: "فولكس فاجن (Volkswagen)", country: "ألمانيا" },
    "WAU": { manufacturer: "أودي (Audi)", country: "ألمانيا" },
    "WBA": { manufacturer: "بي إم دبليو (BMW)", country: "ألمانيا" },
    "WDB": { manufacturer: "مرسيدس بنز (Mercedes-Benz)", country: "ألمانيا" },
    "JTD": { manufacturer: "تويوتا (Toyota)", country: "اليابان" },
    "JHM": { manufacturer: "هوندا (Honda)", country: "اليابان" },
    "JN1": { manufacturer: "نيسان (Nissan)", country: "اليابان" },
    "KMH": { manufacturer: "هيونداي (Hyundai)", country: "كوريا الجنوبية" },
    "KNA": { manufacturer: "كيا (Kia)", country: "كوريا الجنوبية" },
    "VF1": { manufacturer: "رينو (Renault)", country: "فرنسا" },
    "VF3": { manufacturer: "بيجو (Peugeot)", country: "فرنسا" },
    "1HG": { manufacturer: "هوندا (Honda)", country: "الولايات المتحدة" },
    "5YJ": { manufacturer: "تسلا (Tesla)", country: "الولايات المتحدة" },
    "LSV": { manufacturer: "فولكس فاجن - SAIC", country: "الصين" }
};

function decodeVinInfo(rawVin) {
    const vin = String(rawVin || "").trim().toUpperCase().replace(/\s+/g, "");
    if (!vin) {
        return { manufacturer: "-", country: "-" };
    }

    const wmi3 = vin.slice(0, 3);
    const wmi2 = vin.slice(0, 2);
    const firstChar = vin[0];

    let country = VIN_COUNTRY_BY_FIRST_CHAR[firstChar] || "غير معروف";
    if (wmi2 === "VS") country = "إسبانيا";
    if (wmi2 === "VF") country = "فرنسا";

    if (VIN_WMI_TABLE[wmi3]) {
        return {
            manufacturer: VIN_WMI_TABLE[wmi3].manufacturer,
            country: VIN_WMI_TABLE[wmi3].country || country
        };
    }

    return {
        manufacturer: `شركة غير مسجلة (${wmi3})`,
        country
    };
}

function updateVinDisplayFields(rawVin) {
    const info = decodeVinInfo(rawVin);

    const manufacturerEl = document.getElementById("vinManufacturer") || document.getElementById("manufacturerName");
    const countryEl = document.getElementById("vinCountry") || document.getElementById("countryName");

    if (manufacturerEl) manufacturerEl.textContent = info.manufacturer;
    if (countryEl) countryEl.textContent = info.country;
}

document.addEventListener("DOMContentLoaded", () => {
    hideStandalonePanels();
    syncStaticPanelsLanguage(window.currentLang || 'ar');
    applyFullUiTranslation(window.currentLang || 'ar');

    const vinInput = document.getElementById("vinInput") || document.querySelector('input[placeholder*="WVW"], input[id*="vin" i]');
    if (!vinInput) return;

    const handleVinUpdate = () => {
        const cleaned = vinInput.value.trim().toUpperCase().replace(/\s+/g, "");
        if (cleaned.length === 17 || cleaned.length === 0) {
            updateVinDisplayFields(cleaned);
        }
    };

    vinInput.addEventListener("input", handleVinUpdate);
    vinInput.addEventListener("change", handleVinUpdate);
});
(function () {
    const MENU_CARDS_DICT = {
        ar: {
            'الذكاء الاصطناعي التنبئي للأعطال': 'الذكاء الاصطناعي التنبئي للأعطال',
            'مجتمع الحلول التشاركي العالمي': 'مجتمع الحلول التشاركي العالمي',
            'التوجيه الصوتي للورشات': 'التوجيه الصوتي للورشات',
            'إصلاح الخرائط التلقائي (DTC Off)': 'إصلاح الخرائط التلقائي (DTC Off)',
            'تقارير QR Code التفاعلية للعملاء': 'تقارير QR Code التفاعلية للعملاء',
            'ماركات السيارات وأنظمة التحكم': 'ماركات السيارات وأنظمة التحكم',
            'متجر قطع الفحص والتوصيل': 'متجر قطع الفحص والتوصيل',
            'وضع التجربة ومحاكاة الإشارات': 'وضع التجربة ومحاكاة الإشارات',
            'إدارة الحسابات والباقات': 'إدارة الحسابات والباقات',
            'فحص الأعطال (القلب النابض)': 'فحص الأعطال (القلب النابض)',
            'الإضاءة والسجل اليومي': 'الإضاءة والسجل اليومي'
        },
        fr: {
            'الذكاء الاصطناعي التنبئي للأعطال': 'IA Prédictive des Défauts',
            'مجتمع الحلول التشاركي العالمي': 'Communauté Mondiale de Solutions',
            'التوجيه الصوتي للورشات': 'Guidage Vocal pour Ateliers',
            'إصلاح الخرائط التلقائي (DTC Off)': 'Correction Auto Cartographie (DTC Off)',
            'تقارير QR Code التفاعلية للعملاء': 'Rapports Clients Interactifs QR Code',
            'ماركات السيارات وأنظمة التحكم': 'Marques Auto et Systèmes ECU',
            'متجر قطع الفحص والتوصيل': 'Boutique Outils et Câbles',
            'وضع التجربة ومحاكاة الإشارات': 'Mode Test et Simulation Signaux',
            'إدارة الحسابات والباقات': 'Gestion Comptes et Offres',
            'فحص الأعطال (القلب النابض)': 'Diagnostic des Défauts (Cœur)',
            'الإضاءة والسجل اليومي': 'Éclairage et Journal Quotidien'
        },
        en: {
            'الذكاء الاصطناعي التنبئي للأعطال': 'AI Fault Predictor',
            'مجتمع الحلول التشاركي العالمي': 'Global Collaborative Solutions',
            'التوجيه الصوتي للورشات': 'Voice Guidance for Workshops',
            'إصلاح الخرائط التلقائي (DTC Off)': 'Auto Map Fix (DTC Off)',
            'تقارير QR Code التفاعلية للعملاء': 'Interactive Customer QR Reports',
            'ماركات السيارات وأنظمة التحكم': 'Car Brands & Control Systems',
            'متجر قطع الفحص والتوصيل': 'Diagnostic Tools & Cables Store',
            'وضع التجربة ومحاكاة الإشارات': 'Test Mode & Signal Simulation',
            'إدارة الحسابات والباقات': 'Accounts & Plans Management',
            'فحص الأعطال (القلب النابض)': 'Fault Diagnostics (Core)',
            'الإضاءة والسجل اليومي': 'Lighting & Daily Log'
        }
    };

    function translateDashboardCards(lang) {
        const l = ['ar', 'fr', 'en'].includes(lang) ? lang : 'ar';
        const dict = MENU_CARDS_DICT[l] || MENU_CARDS_DICT.ar;
        const reverseMap = {};

        Object.keys(MENU_CARDS_DICT.ar).forEach((arKey) => {
            reverseMap[arKey] = arKey;
            if (MENU_CARDS_DICT.fr[arKey]) reverseMap[MENU_CARDS_DICT.fr[arKey]] = arKey;
            if (MENU_CARDS_DICT.en[arKey]) reverseMap[MENU_CARDS_DICT.en[arKey]] = arKey;
        });

        document.querySelectorAll('#dashboardMenu button, #dashboardMenu .card, #dashboardMenu [class*="card"]').forEach((el) => {
            el.childNodes.forEach((node) => {
                if (node.nodeType === Node.TEXT_NODE) {
                    const clean = node.textContent.trim();
                    const arKey = reverseMap[clean];
                    if (arKey && dict[arKey]) {
                        node.textContent = node.textContent.replace(clean, dict[arKey]);
                    }
                }
            });
        });
    }

    const prevApply = window.applyFullUiTranslation;
    window.applyFullUiTranslation = function (lang) {
        if (typeof prevApply === 'function') prevApply(lang);
        translateDashboardCards(lang);
    };

    document.addEventListener('DOMContentLoaded', () => {
        translateDashboardCards(window.currentLang || 'ar');
    });
})();
(function () {
    const CARD_MAP = {
        ar: {
            'الذكاء الاصطناعي التنبئي للأعطال': 'الذكاء الاصطناعي التنبئي للأعطال',
            'مجتمع الحلول التشاركي العالمي': 'مجتمع الحلول التشاركي العالمي',
            'التوجيه الصوتي للورشات': 'التوجيه الصوتي للورشات',
            'إصلاح الخرائط التلقائي (DTC Off)': 'إصلاح الخرائط التلقائي (DTC Off)',
            'تقارير QR Code التفاعلية للعملاء': 'تقارير QR Code التفاعلية للعملاء',
            'ماركات السيارات وأنظمة التحكم': 'ماركات السيارات وأنظمة التحكم',
            'متجر قطع الفحص والتوصيل': 'متجر قطع الفحص والتوصيل',
            'وضع التجربة ومحاكاة الإشارات': 'وضع التجربة ومحاكاة الإشارات',
            'إدارة الحسابات والباقات': 'إدارة الحسابات والباقات',
            'فحص الأعطال (القلب النابض)': 'فحص الأعطال (القلب النابض)',
            'الإضاءة والسجل اليومي': 'الإضاءة والسجل اليومي'
        },
        fr: {
            'الذكاء الاصطناعي التنبئي للأعطال': 'IA Prédictive des Défauts',
            'مجتمع الحلول التشاركي العالمي': 'Communauté Mondiale de Solutions',
            'التوجيه الصوتي للورشات': 'Guidage Vocal pour Ateliers',
            'إصلاح الخرائط التلقائي (DTC Off)': 'Correction Auto Cartographie (DTC Off)',
            'تقارير QR Code التفاعلية للعملاء': 'Rapports Clients Interactifs QR Code',
            'ماركات السيارات وأنظمة التحكم': 'Marques Auto et Systèmes ECU',
            'متجر قطع الفحص والتوصيل': 'Boutique Outils et Câbles',
            'وضع التجربة ومحاكاة الإشارات': 'Mode Test et Simulation Signaux',
            'إدارة الحسابات والباقات': 'Gestion Comptes et Offres',
            'فحص الأعطال (القلب النابض)': 'Diagnostic des Défauts (Cœur)',
            'الإضاءة والسجل اليومي': 'Éclairage et Journal Quotidien'
        },
        en: {
            'الذكاء الاصطناعي التنبئي للأعطال': 'AI Fault Predictor',
            'مجتمع الحلول التشاركي العالمي': 'Global Collaborative Solutions',
            'التوجيه الصوتي للورشات': 'Voice Guidance for Workshops',
            'إصلاح الخرائط التلقائي (DTC Off)': 'Auto Map Fix (DTC Off)',
            'تقارير QR Code التفاعلية للعملاء': 'Interactive Customer QR Reports',
            'ماركات السيارات وأنظمة التحكم': 'Car Brands & Control Systems',
            'متجر قطع الفحص والتوصيل': 'Diagnostic Tools & Cables Store',
            'وضع التجربة ومحاكاة الإشارات': 'Test Mode & Signal Simulation',
            'إدارة الحسابات والباقات': 'Accounts & Plans Management',
            'فحص الأعطال (القلب النابض)': 'Fault Diagnostics (Core)',
            'الإضاءة والسجل اليومي': 'Lighting & Daily Log'
        }
    };

    const REVERSE_LOOKUP = {};
    Object.keys(CARD_MAP.ar).forEach((arText) => {
        REVERSE_LOOKUP[arText] = arText;
        REVERSE_LOOKUP[CARD_MAP.fr[arText]] = arText;
        REVERSE_LOOKUP[CARD_MAP.en[arText]] = arText;
    });

    function applyCardsTranslation(lang) {
        const targetLang = ['ar', 'fr', 'en'].includes(lang) ? lang : 'ar';
        const dict = CARD_MAP[targetLang];
        const menu = document.getElementById('dashboardMenu');
        if (!menu) return;

        const walker = document.createTreeWalker(menu, NodeFilter.SHOW_TEXT);
        let node;
        while ((node = walker.nextNode())) {
            const trimmed = node.nodeValue.trim();
            const baseAr = REVERSE_LOOKUP[trimmed];
            if (baseAr && dict[baseAr]) {
                node.nodeValue = node.nodeValue.replace(trimmed, dict[baseAr]);
            }
        }
    }

    const prevApply = window.applyFullUiTranslation;
    window.applyFullUiTranslation = function (lang) {
        if (typeof prevApply === 'function') prevApply(lang);
        applyCardsTranslation(lang);
    };

    const prevSetLang = window.setLanguage;
    window.setLanguage = function (lang) {
        if (typeof prevSetLang === 'function') prevSetLang(lang);
        applyCardsTranslation(lang);
    };

    document.addEventListener('DOMContentLoaded', () => {
        applyCardsTranslation(window.currentLang || 'ar');
    });
})();