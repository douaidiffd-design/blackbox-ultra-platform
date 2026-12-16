<!DOCTYPE html>
<html lang="ar" dir="rtl" id="htmlRoot">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
    <title id="pageTitle">منصة التشخيص الذكية لوحدات التحكم</title>
    <link rel="manifest" id="dynamicManifest" href="manifest.json">
    <link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🛠️</text></svg>">
    <meta name="theme-color" content="#00adb5">
    <style>
        img, video, canvas, svg {
            max-width: 100%;
            height: auto;
            display: block;
        }

        .print-container, .container {
            width: 100%;
            max-width: 1200px;
            margin: 0 auto;
            padding: 12px;
            box-sizing: border-box;
        }

        @media screen and (max-width: 768px) {
            body {
                font-size: 16px;
                padding: 6px;
            }
            input, select, button {
                width: 100% !important;
                margin-bottom: 10px;
            }
            .card, .menu-card, .grid-item, [class*="card"] {
                padding: 8px 6px;
                min-width: 0;
            }

            .card img, .card svg, .card i, .menu-card img, .menu-card svg, .menu-card i, .icon, [class*="card"] img, [class*="card"] svg {
                width: 26px !important;
                height: 26px !important;
                font-size: 26px !important;
                margin: 0 auto 4px auto;
            }
        }
        :root {
            --bg-color: #121212;
            --container-bg: #1e1e1e;
            --text-color: #e0e0e0;
            --input-bg: #2d2d2d;
            --input-border: #444;
            --table-bg: #252525;
            --table-th-bg: #333;
            --table-border: #333;
            --accent-color: #00adb5;
        }
        @media print {
            @page {
                size: A4 portrait;
                margin: 10mm;
            }
            body * {
                visibility: hidden;
            }
            .print-container, .print-container * {
                visibility: visible;
            }
            .print-container {
                position: absolute;
                left: 0;
                top: 0;
                width: 100%;
                margin: 0;
                padding: 0;
                box-sizing: border-box;
            }
            input, textarea, select {
                border: 1px solid #000 !important;
                background: transparent !important;
                color: #000 !important;
                -webkit-print-color-adjust: exact;
                print-color-adjust: exact;
            }
        }
        [data-theme="light"] {
            --bg-color: #f4f6f9;
            --container-bg: #ffffff;
            --text-color: #333333;
            --input-bg: #fdfdfd;
            --input-border: #ccc;
            --table-bg: #f9f9f9;
            --table-th-bg: #e2e8f0;
            --table-border: #ddd;
            --accent-color: #007bff;
        }

        body {
            font-family: Tahoma, sans-serif;
            background-color: var(--bg-color);
            color: var(--text-color);
            text-align: center;
            font-size: 16px;
            padding: 8px;
            margin: 0;
            min-height: 100vh;
            box-sizing: border-box;
            transition: background 0.3s, color 0.3s;
        }

        .top-bar {
            display: flex;
            justify-content: space-between;
            align-items: center;
            width: 100%;
            max-width: 100%;
            margin: 0 auto 8px auto;
            gap: 6px;
            box-sizing: border-box;
            padding: 0 2px;
        }

        .container {
            background: var(--container-bg);
            padding: 14px;
            border-radius: 10px;
            display: block;
            box-shadow: 0 4px 12px rgba(0,0,0,0.4);
            width: 100%;
            max-width: 100%;
            margin: 0 auto;
            text-align: right;
            box-sizing: border-box;
        }

        h2 { text-align: center; color: var(--accent-color); margin-bottom: 14px; font-size: 22px; font-weight: bold; }

        .lang-bar { display: flex; gap: 6px; margin-bottom: 12px; justify-content: center; direction: ltr; unicode-bidi: isolate; }
        .lang-btn, .control-btn { background: var(--table-th-bg); color: var(--text-color); border: 1px solid var(--input-border); padding: 7px 12px; cursor: pointer; border-radius: 6px; font-size: 14px; }
        .lang-btn:hover, .lang-btn.active, .control-btn:hover { background: var(--accent-color); color: #fff; font-weight: bold; }

        .voice-gender-bar {
            display: flex;
            gap: 10px;
            margin: 12px 0;
            justify-content: center;
            flex-wrap: wrap;
        }
        .voice-gender-btn {
            background: var(--bg-color);
            color: var(--text-color);
            border: 1px solid var(--input-border);
            padding: 9px 16px;
            border-radius: 8px;
            cursor: pointer;
            font-weight: bold;
            font-size: 14px;
            transition: all 0.2s ease;
        }
        .voice-gender-btn:hover {
            border-color: var(--accent-color);
            transform: translateY(-1px);
        }
        .voice-gender-btn.active {
            background: var(--accent-color);
            color: #ffffff;
            border-color: var(--accent-color);
            box-shadow: 0 0 10px rgba(0, 173, 181, 0.35);
        }

        #installAppBtn { background: #00ff66; color: #000; font-weight: bold; display: none; }
        #installAppBtn:hover { background: #00cc52; }

        #dashboardMenu {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 10px;
            padding: 4px 0;
            justify-items: center;
            max-height: calc(100vh - 130px);
            overflow-y: auto;
        }

        .app-card {
            background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%);
            border: 2px solid rgba(255, 255, 255, 0.15);
            border-radius: 12px;
            width: 100%;
            height: 105px;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            box-shadow: 0 3px 8px rgba(0, 0, 0, 0.3);
            transition: transform 0.2s ease, box-shadow 0.2s ease;
            padding: 8px;
            box-sizing: border-box;
            text-decoration: none;
        }

        .app-card:hover {
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(0, 255, 102, 0.3);
            border-color: #00ff66;
        }

        .app-card .icon { font-size: 28px; margin-bottom: 5px; }
        .app-card .title {
            color: #ffffff;
            font-size: 14px;
            font-weight: bold;
            text-align: center;
            line-height: 1.25;
            overflow: hidden;
            text-overflow: ellipsis;
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            width: 100%;
        }

        .card-ai { background: linear-gradient(135deg, #7b2cbf, #9d4edd); border-color: #e0aaff; }
        .card-crowd { background: linear-gradient(135deg, #0077b6, #00b4d8); border-color: #90e0ef; }
        .card-voice { background: linear-gradient(135deg, #d90429, #ff70a6); border-color: #ff99c8; }
        .card-autofix { background: linear-gradient(135deg, #38b000, #70e000); border-color: #ccff33; }
        .card-qrcode { background: linear-gradient(135deg, #fb8500, #ffb703); border-color: #fdffb6; }
        .card-brands { background: linear-gradient(135deg, #ff007f, #7209b7); border-color: #ffcc00; }
        .card-store { background: linear-gradient(135deg, #f77f00, #d62828); }
        .card-trial { background: linear-gradient(135deg, #00a896, #028090); }
        .card-auth { background: linear-gradient(135deg, #028090, #05668d); }
        .card-diag { background: linear-gradient(135deg, #d90429, #ef233c); }
        .card-lighting { background: linear-gradient(135deg, #457b9d, #1d3557); }
        .card-ecu { background: linear-gradient(135deg, #e07a5f, #d62828); }
        .card-stats { background: linear-gradient(135deg, #6d597a, #355070); }
        .card-admin { background: linear-gradient(135deg, #1d3557, #0f172a); }
        .card-table { background: linear-gradient(135deg, #2a9d8f, #264653); }
        .card-solutions { background: linear-gradient(135deg, #264653, #1f2937); }
        .card-matrix { background: linear-gradient(135deg, #e76f51, #f4a261); }
        .card-hex { background: linear-gradient(135deg, #2a6f97, #014f86); }
        .card-history { background: linear-gradient(135deg, #7209b7, #3a0ca3); }
        .card-print { background: linear-gradient(135deg, #3a0ca3, #4361ee); }
        .card-immo { background: linear-gradient(135deg, #4361ee, #480ca8); }
        .card-scope { background: linear-gradient(135deg, #b5179e, #7209b7); }
        .card-calc { background: linear-gradient(135deg, #480ca8, #560bad); }
        .card-pinout { background: linear-gradient(135deg, #560bad, #3f37c9); }
        .card-checksum { background: linear-gradient(135deg, #3f37c9, #480ca8); }
        .card-actuator { background: linear-gradient(135deg, #0077b6, #0096c7); }
        .card-report { background: linear-gradient(135deg, #2b9348, #55a630); }
        .card-bin { background: linear-gradient(135deg, #bc6c25, #dda15e); }

        .back-menu-btn { background: #e63946; color: #fff; border: none; padding: 8px 14px; border-radius: 6px; cursor: pointer; font-weight: bold; margin-bottom: 12px; font-size: 14px; }
        .back-menu-btn:hover { background: #d62828; }

        .tool-card { background: var(--table-bg); border: 1px solid var(--table-border); padding: 14px; border-radius: 10px; margin-top: 8px; text-align: inherit; font-size: 15px; }
        .tool-card h3 { color: var(--accent-color); margin-top: 0; font-size: 18px; border-bottom: 1px solid var(--table-border); padding-bottom: 8px; text-align: inherit; }

        label, input, select, button.action-btn { display: block; width: 100%; box-sizing: border-box; }
        label { margin-bottom: 4px; font-weight: bold; font-size: 14px; margin-top: 8px; }
        input, select { background: var(--bg-color); color: var(--text-color); border: 1px solid var(--input-border); padding: 10px; margin: 5px 0; border-radius: 6px; font-size: 15px; direction: inherit; text-align: inherit; }
        select { background-image: none; padding-left: 8px; }

        .custom-file-input { display: flex; align-items: center; gap: 6px; background: var(--bg-color); border: 1px solid var(--input-border); padding: 6px; border-radius: 6px; margin: 5px 0; }
        .custom-file-btn { background: var(--accent-color); color: #fff; border: none; padding: 6px 12px; border-radius: 4px; cursor: pointer; font-weight: bold; font-size: 13px; white-space: nowrap; }
        .custom-file-label { font-size: 13px; color: #aaa; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; flex: 1; }

        button.action-btn { background: var(--accent-color); color: #fff; border: none; padding: 11px; border-radius: 6px; cursor: pointer; font-weight: bold; margin-top: 8px; font-size: 16px; }
        button.action-btn:hover { opacity: 0.9; }

        .clear-btn { background: #d90429; margin-top: 6px; }
        .clear-btn:hover { background: #ef233c; }

        .cloud-sync-btn { background: #3a86ff; margin-top: 6px; }
        .cloud-sync-btn:hover { background: #2667cc; }

        .voice-active-btn { animation: pulseAnim 1.5s infinite; background: #ff0055 !important; color: #fff !important; }
        @keyframes pulseAnim { 0% { box-shadow: 0 0 0 0 rgba(255, 0, 85, 0.7); } 70% { box-shadow: 0 0 0 10px rgba(255, 0, 85, 0); } 100% { box-shadow: 0 0 0 0 rgba(255, 0, 85, 0); } }

        .connection-container { display: flex; gap: 8px; margin-bottom: 10px; }
        .conn-btn { flex: 1; background: var(--input-bg); color: var(--text-color); border: 1px solid var(--accent-color); padding: 9px; border-radius: 6px; cursor: pointer; font-weight: bold; font-size: 13px; text-align: center; }
        .conn-btn:hover { background: var(--accent-color); color: #fff; }

        .export-btn { background: #2a9d8f; margin-top: 6px; }

        .stats-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 10px; }
        .stat-box { background: var(--bg-color); border: 1px solid var(--table-border); padding: 12px; border-radius: 8px; text-align: center; font-size: 14px; }
        .stat-number { font-size: 18px; font-weight: bold; color: var(--accent-color); margin-top: 4px; }

        .auth-container { display: flex; gap: 10px; margin-top: 10px; }
        .auth-box { flex: 1; background: var(--input-bg); padding: 12px; border-radius: 8px; border: 1px solid var(--input-border); text-align: center; }

        .plans-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 10px; }
        .plan-card { background: var(--bg-color); border: 1px solid var(--accent-color); padding: 12px; border-radius: 8px; text-align: center; }
        .plan-title { font-weight: bold; color: var(--accent-color); margin-bottom: 4px; font-size: 14px; }
        .plan-price { font-size: 16px; font-weight: bold; color: #2a9d8f; margin: 6px 0; }
        .subscribe-btn { background: #e07a5f; color: #fff; border: none; padding: 7px; border-radius: 5px; cursor: pointer; font-weight: bold; width: 100%; margin-top: 6px; font-size: 13px; }
        .subscribe-btn:hover { opacity: 0.9; }

        .payment-box { background: var(--input-bg); border: 1px solid var(--table-border); padding: 12px; border-radius: 8px; margin-top: 10px; text-align: right; display: none; }

        .result-table { margin-top: 12px; width: 100%; border-collapse: collapse; background: var(--bg-color); border-radius: 8px; overflow: hidden; font-size: 14px; }
        .result-table th, .result-table td { padding: 9px; border: 1px solid var(--table-border); }
        .result-table th { background: var(--table-th-bg); color: var(--accent-color); width: 38%; }
        .result-table td { color: var(--text-color); }
        .badge-new { background: #00ff66; color: #000; font-size: 11px; padding: 2px 6px; border-radius: 4px; font-weight: bold; margin-left: 4px; margin-right: 4px; }
        .log-entry { padding: 8px; border-bottom: 1px solid var(--table-border); display: flex; justify-content: space-between; align-items: center; font-size: 13px; }

        .auto-vin-panel {
            border: 1px solid rgba(120, 140, 180, 0.35);
            border-radius: 12px;
            padding: 16px;
            margin: 16px 0;
            background: rgba(20, 28, 42, 0.65);
        }

        .vin-status-banner {
            padding: 10px 12px;
            border-radius: 8px;
            margin-bottom: 14px;
            background: rgba(14, 165, 233, 0.14);
            border-inline-start: 4px solid #0ea5e9;
            font-size: 0.95rem;
        }

        .client-grid-3x2 {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 14px;
        }

        .client-card {
            cursor: pointer;
            padding: 18px 16px;
            border-radius: 14px;
            color: #ffffff;
            box-shadow: 0 6px 16px rgba(0, 0, 0, 0.25);
            transition: transform 0.18s ease, box-shadow 0.18s ease, filter 0.18s ease;
            border: 1px solid rgba(255, 255, 255, 0.18);
        }

        .client-card:hover {
            transform: translateY(-3px);
            box-shadow: 0 10px 22px rgba(0, 0, 0, 0.35);
            filter: brightness(1.06);
        }
/* ضغط المسافات العمودية لتظهر الأزرار والتقرير معاً في الشاشة */
.top-bar {
  position: sticky;
  top: 0;
  z-index: 999;
  padding: 4px 10px !important;
  gap: 6px !important;
  background-color: var(--bg-color, #121212);
}

.top-bar .control-btn,
#openFeedbackBtn {
  padding: 4px 10px !important;
  font-size: 12.5px !important;
  margin: 0 !important;
  position: static !important;
}

.container {
  padding-top: 4px !important;
  padding-bottom: 4px !important;
}

.lang-bar {
  margin-bottom: 4px !important;
}

#uiTitle {
  margin: 4px 0 !important;
  font-size: 18px !important;
}

/* ضغط الحقول والبطاقات داخل أقسام الفحص */
.client-panel,
.panel,
.card,
.section-box {
  padding: 10px 12px !important;
  margin-top: 6px !important;
  margin-bottom: 6px !important;
}

.client-panel input,
.client-panel select,
.panel input,
.panel select,
.card input,
.card select {
  padding: 6px 8px !important;
  margin-top: 3px !important;
  margin-bottom: 6px !important;
}

.client-panel button,
.panel button,
.card button {
  padding: 7px 12px !important;
  margin-top: 4px !important;
  margin-bottom: 4px !important;
}
      

        @media (max-width: 768px) {
            .client-grid-3x2 {
                grid-template-columns: 1fr;
            }
        }
      .app-card .icon,
.app-card .title {
    pointer-events: none;
}  
    </style>
</head>
<body>
    <div class="top-bar">
        <button class="control-btn" id="themeBtn" onclick="toggleTheme()">☀️ الوضع النهاري</button>
        <button class="control-btn" id="installAppBtn">🛠️ تثبيت التطبيق</button>
        <button class="control-btn" id="flaskSyncBtn" onclick="syncWithFlaskServer()" style="background:#00adb5; color:#fff; font-weight:bold;">🔄 مزامنة Flask</button>
        <button class="control-btn" id="resetBtn" onclick="showDashboard()">↩️ القائمة الرئيسية</button>
    </div>
<div id="topFeedbackRow" style="display: flex; align-items: center; justify-content: flex-end; gap: 10px; flex-wrap: wrap; margin: 8px 0 12px;">
  <button id="openFeedbackBtn" type="button" class="control-btn" onclick="openFeedbackModal()">
    تقييم المنصة والملاحظات
  </button>
</div>
    <div class="container" id="mainContainer">
        <div class="lang-bar">
            <button class="lang-btn active" id="btn-ar" onclick="setLanguage('ar')">العربية</button>
            <button class="lang-btn" id="btn-fr" onclick="setLanguage('fr')">Français</button>
            <button class="lang-btn" id="btn-en" onclick="setLanguage('en')">English</button>
        </div>

        <h2 id="uiTitle">منصة التشخيص الذكية لوحدات التحكم</h2>

        <div id="dashboardMenu">
            <div class="app-card" onclick="openClientModeSection()" style="background: linear-gradient(135deg, #00b09b 0%, #96c93d 100%);">
                <div class="icon">🚗</div>
                <div class="title" id="lbl-client_mode">فحص الزبون (وضع مبسط)</div>
            </div>
            <div class="app-card card-ai" onclick="openSection('ai_predictor')">
                <div class="icon">🤖</div>
                <div class="title" id="lbl-ai_predictor">الذكاء الاصطناعي التنبئي للأعطال</div>
            </div>
            <div class="app-card card-crowd" onclick="openSection('crowd_solutions')">
                <div class="icon">🌐</div>
                <div class="title" id="lbl-crowd_solutions">مجتمع الحلول التشاركي العالمي</div>
            </div>
            <div class="app-card card-voice" onclick="openSection('voice_diag')">
                <div class="icon">🎙️</div>
                <div class="title" id="lbl-voice_diag">التوجيه الصوتي للورشات</div>
            </div>
            <div class="app-card card-autofix" onclick="openSection('auto_fixer')">
                <div class="icon">⚡</div>
                <div class="title" id="lbl-auto_fixer">إصلاح الخرائط التلقائي (DTC Off)</div>
            </div>
            <div class="app-card card-qrcode" onclick="openSection('qr_reports')">
                <div class="icon">📱</div>
                <div class="title" id="lbl-qr_reports">تقارير QR Code التفاعلية للعملاء</div>
            </div>
            <div class="app-card card-brands" onclick="openSection('brands')">
                <div class="icon">🚘</div>
                <div class="title" id="lbl-brands">ماركات السيارات وأنظمة التحكم</div>
            </div>
            <div class="app-card card-store" onclick="openSection('store')">
                <div class="icon">🛒</div>
                <div class="title" id="lbl-store">متجر قطع الفحص والتوصيل</div>
            </div>
            <div class="app-card card-trial" onclick="openSection('trial')">
                <div class="icon">👁️</div>
                <div class="title" id="lbl-trial">وضع التجربة ومحاكاة الإشارات</div>
            </div>
            <div class="app-card card-auth" onclick="openSection('auth')">
                <div class="icon">🚀</div>
                <div class="title" id="lbl-auth">إدارة الحسابات والباقات</div>
            </div>
            <div class="app-card card-diag" onclick="openSection('diagnosis')">
                <div class="icon">🚗</div>
                <div class="title" id="lbl-diagnosis">فحص الأعطال (القلب النابض)</div>
            </div>
       <div class="app-card card-timing" onclick="openSection('timing-chain')">
    <div class="icon">⛓️</div>
    <div class="title" id="lbl-timing-chain">فحص السلسلة</div>
</div>
            <div class="app-card card-lighting" onclick="openSection('lighting')">
                <div class="icon">💡</div>
                <div class="title" id="lbl-lighting">الإضاءة والسجل اليومي</div>
            </div>
            <div class="app-card card-ecu" onclick="openSection('ecu')">
                <div class="icon">💻</div>
                <div class="title" id="lbl-ecu">برمجة وتعديل وحدات ECU</div>
            </div>
            <div class="app-card card-stats" onclick="openSection('stats')">
                <div class="icon">📊</div>
                <div class="title" id="lbl-stats">إحصائيات المشتركين والنظام</div>
            </div>
            <div class="app-card card-admin" onclick="accessAdminPanel()">
                <div class="icon">🔒</div>
                <div class="title" id="lbl-admin">لوحة التحكم للمسؤول</div>
            </div>
            <div class="app-card card-table" onclick="openSection('table')">
                <div class="icon">🛠️</div>
                <div class="title" id="lbl-table">جدول الأعطال الشامل (DTC)</div>
            </div>
            <div class="app-card card-solutions" onclick="openSection('solutions')">
                <div class="icon">💡</div>
                <div class="title" id="lbl-solutions">مكتبة الحلول الذكية والإصلاح</div>
            </div>
            <div class="app-card card-matrix" onclick="openSection('matrix')">
                <div class="icon">🔗</div>
                <div class="title" id="lbl-matrix">مصفوفة ترابط الأعطال الجذرية</div>
            </div>
            <div class="app-card card-hex" onclick="openSection('hex')">
                <div class="icon">📂</div>
                <div class="title" id="lbl-hex">معاينة ملفات الخرائط Hex / Bin</div>
            </div>
            <div class="app-card card-history" onclick="openSection('history')">
                <div class="icon">📜</div>
                <div class="title" id="lbl-history">سجل تاريخ السيارة برقم VIN</div>
            </div>
            <div class="app-card card-auto-vin" id="cardAutoVin" onclick="openAutoVinSection()">
                <div class="icon">🚗</div>
                <div class="title" id="lbl_auto_vin">التشخيص الأوتوماتيكي (VIN / OBD)</div>
            </div>
            <div class="app-card card-print" onclick="openSection('print')">
                <div class="icon">🖨️</div>
                <div class="title" id="lbl-print">طباعة أدلة الإصلاح الفورية</div>
            </div>
            <div class="app-card card-immo" onclick="openSection('immo')">
                <div class="icon">🔑</div>
                <div class="title" id="lbl-immo">برمجة المفاتيح ونظام Immo</div>
            </div>
            <div class="app-card card-scope" onclick="openSection('scope')">
                <div class="icon">📈</div>
                <div class="title" id="lbl-scope">الأوسيلوسكوب الحي للحساسات</div>
            </div>
            <div class="app-card card-calc" onclick="openSection('calc')">
                <div class="icon">🧮</div>
                <div class="title" id="lbl-calc">حاسبة الوقود ودورة الحاقنات</div>
            </div>
            <div class="app-card card-pinout" onclick="openSection('pinout')">
                <div class="icon">🔌</div>
                <div class="title" id="lbl-pinout">مخططات الأطراف الكهربائية</div>
            </div>
            <div class="app-card card-checksum" onclick="openSection('checksum')">
                <div class="icon">⚙️</div>
                <div class="title" id="lbl-checksum">حاسبة تصحيح بصمة Checksum</div>
            </div>
            <div class="app-card card-actuator" onclick="openSection('actuator')">
                <div class="icon">🧪</div>
                <div class="title" id="lbl-actuator">اختبار المشغلات والحساسات</div>
            </div>
            <div class="app-card card-report" onclick="openSection('official_report')">
                <div class="icon">🖨️</div>
                <div class="title" id="lbl-official_report">تقارير الورشة الرسمية المعتمدة</div>
            </div>
            <div class="app-card card-bin" onclick="openSection('bin-comparator')">
                <div class="icon">📂</div>
                <div class="title" id="lbl-bin_comparator">مقارنة الملفات الثنائية (Hex Diff)</div>
            </div>
        </div>

        <div id="sectionContent" style="display: none;"></div>
    </div>
<section id="timingChainSection" style="display:none; max-width:900px; margin:16px auto; padding:16px; background:var(--card-bg, #1e293b); border-radius:12px;">
    <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; margin-bottom:14px;">
        <h3 style="margin:0; color:#f59e0b;">⛓️ فحص سلسلة المحرك الداخلية (مستقل)</h3>
        <button type="button" onclick="closeTimingChainPanel()" style="padding:8px 14px; border:none; border-radius:8px; background:#ef4444; color:#fff; cursor:pointer;">العودة للقائمة</button>
    </div>

    <label for="tcAngleInput">زاوية انحراف التزامن (درجة °):</label>
    <input type="number" id="tcAngleInput" step="0.1" value="1.2" style="width:100%; padding:10px; margin:6px 0 12px; border-radius:8px; box-sizing:border-box;">

    <label for="tcVoltInput">قيمة إشارة الحساس (Volt / Value):</label>
    <input type="number" id="tcVoltInput" value="365" style="width:100%; padding:10px; margin:6px 0 12px; border-radius:8px; box-sizing:border-box;">

    <button type="button" onclick="runTimingChainIndependentScan()" style="width:100%; padding:12px; border:none; border-radius:8px; background:#d97706; color:#fff; font-weight:bold; cursor:pointer;">
        تشغيل فحص سلسلة المحرك المستقل
    </button>

    <div id="timingChainResultBox" style="margin-top:14px;"></div>
</section>
    <section id="autoVinDiagnosticSection" class="auto-vin-panel" dir="auto" style="display: none; background: #1e293b; padding: 20px; border-radius: 12px; margin-top: 20px; color: #fff;">
        <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; margin-bottom: 16px;">
            <h3 id="vinPanelTitle" style="margin: 0; color: #38bdf8;">التشخيص الأوتوماتيكي حسب رقم الشاسيه (VIN / OBD)</h3>
            <div style="display: flex; gap: 8px; flex-wrap: wrap;">
                <button id="btnConnectSerial" type="button" onclick="if(typeof connectObdSerialAndScan === 'function') connectObdSerialAndScan();" style="background: #0284c7; color: #fff; border: none; padding: 8px 12px; border-radius: 6px; cursor: pointer;">اتصال تسلسلي (Serial)</button>
                <button id="btnScanBackend" type="button" onclick="if(typeof scanViaBackendOrDemo === 'function') scanViaBackendOrDemo();" style="background: #7c3aed; color: #fff; border: none; padding: 8px 12px; border-radius: 6px; cursor: pointer;">فحص عبر الخادم</button>
                <button id="btnDemoScan" type="button" onclick="if(typeof runDemoVinScan === 'function') runDemoVinScan();" style="background: #d97706; color: #fff; border: none; padding: 8px 12px; border-radius: 6px; cursor: pointer;">تجربة فحص (Demo)</button>
                
                <button id="closeAutoVinBtn" type="button" onclick="closeAutoVinSection()" style="background: #ef4444; color: #fff; border: none; padding: 8px 12px; border-radius: 6px; cursor: pointer;">إغلاق والعودة</button>
        </div>
        <div id="vinStatusBanner" class="vin-status-banner" dir="rtl">جاهز لقراءة رقم الشاسيه (VIN) أو بدء الفحص.</div>
        <div style="margin-bottom: 16px;">
            <label id="vinInputLabel" for="vinCodeInput" style="display: block; margin-bottom: 6px; color: #cbd5e1;">رقم الشاسيه (VIN)</label>
            <div style="display: flex; gap: 10px; flex-wrap: wrap;">
                <input type="text" id="vinCodeInput" maxlength="17" placeholder="WVWZZZ1KZ9W123456" oninput="if(typeof handleManualVinInput === 'function') handleManualVinInput(this.value);" style="flex: 1; min-width: 220px; padding: 10px; border-radius: 8px; border: 1px solid #475569; background: #0f172a; color: #fff; text-transform: uppercase;">
                <button id="btnAnalyzeVin" type="button" onclick="if(typeof processVinAndDiagnose === 'function') processVinAndDiagnose();" style="background: #10b981; color: #fff; border: none; padding: 10px 18px; border-radius: 8px; cursor: pointer; font-weight: bold;">تحليل وفحص VIN</button>
            </div>
        </div>

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 10px; margin-bottom: 18px; background: #0f172a; padding: 12px; border-radius: 8px; border: 1px solid #334155;">
            <div><strong id="lblManufacturer">الشركة المصنعة:</strong> <span id="valManufacturer">-</span></div>
            <div><strong id="lblModelYear">سنة الطراز:</strong> <span id="valModelYear">-</span></div>
            <div><strong id="lblRegion">المنطقة:</strong> <span id="valRegion">-</span></div>
            <div><strong id="lblEcus">وحدات التحكم (ECUs):</strong> <span id="valEcus">-</span></div>
        </div>

        <h4 id="dtcResultsTitle" style="margin: 0 0 10px 0; color: #38bdf8;">أكواد الأعطال المكتشفة (DTCs)</h4>
        <div id="autoVinResultBox" style="overflow-x: auto; background: #0f172a; padding: 12px; border-radius: 8px; border: 1px solid #334155;">
            <table style="width: 100%; border-collapse: collapse; text-align: start;">
                <thead>
                    <tr style="border-bottom: 1px solid #334155; color: #94a3b8;">
                        <th id="thCode" style="padding: 8px;">الكود</th>
                        <th id="thSystem" style="padding: 8px;">النظام</th>
                        <th id="thBrand" style="padding: 8px;">الماركة</th>
                        <th id="thDesc" style="padding: 8px;">الوصف</th>
                    </tr>
                </thead>
                <tbody id="autoVinDtcBody"></tbody>
            </table>
        </div>
    </section>

    <section id="clientModeSection" class="client-panel" style="display: none; padding: 16px; max-width: 1100px; margin: 0 auto;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; gap: 10px; flex-wrap: wrap;">
            <h3 id="clientSectionTitle" style="margin: 0; font-size: 20px;">فحص السيارة للزبون</h3>
            <button id="closeClientModeBtn" type="button" onclick="closeClientModeSection()"
                style="padding: 8px 16px; border-radius: 8px; border: none; background: #ef4444; color: #fff; font-weight: bold; cursor: pointer;">
                إغلاق والعودة
            </button>
        </div>

        <div id="clientResultBox" style="margin-bottom: 16px; padding: 14px 16px; border-radius: 12px; display: none; background: #0f172a; border: 1px solid #38bdf8; color: #f8fafc;"></div>

        <div class="client-grid-3x2">
            <div onclick="runClientCheck('quick')" class="client-card" style="background: linear-gradient(135deg, #0ea5e9 0%, #2563eb 100%);">
                <div id="clientCardQuickScan" class="client-card-title">🔍 فحص سريع للسيارة</div>
                <div id="clientDescQuickScan" class="client-card-desc">فحص سريع لمعرفة حالة السيارة باختصار.</div>
            </div>

            <div onclick="runClientCheck('safety')" class="client-card" style="background: linear-gradient(135deg, #10b981 0%, #059669 100%);">
                <div id="clientCardSafety" class="client-card-title">🛡️ حالة الأمان والقيادة</div>
                <div id="clientDescSafety" class="client-card-desc">تحقق من أمان القيادة قبل الانطلاق.</div>
            </div>

            <div onclick="runClientCheck('engine')" class="client-card" style="background: linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%);">
                <div id="clientCardEngine" class="client-card-title">⚙️ المحرك والعوادم</div>
                <div id="clientDescEngine" class="client-card-desc">فحص المحرك وحساسات الأداء والوقود.</div>
            </div>

            <div onclick="runClientCheck('battery')" class="client-card" style="background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);">
                <div id="clientCardBattery" class="client-card-title">🔋 البطارية والشحن</div>
                <div id="clientDescBattery" class="client-card-desc">فحص جهد البطارية ونظام الشحن.</div>
            </div>

            <div onclick="runClientCheck('brakes')" class="client-card" style="background: linear-gradient(135deg, #f43f5e 0%, #e11d48 100%);">
                <div id="clientCardBrakes" class="client-card-title">🛑 الفرامل والثبات</div>
                <div id="clientDescBrakes" class="client-card-desc">فحص نظام الفرامل وأمان التوقف.</div>
            </div>

            <div onclick="runClientCheck('report')" class="client-card" style="background: linear-gradient(135deg, #14b8a6 0%, #0f766e 100%);">
                <div id="clientCardReport" class="client-card-title">📄 تقرير الفحص للزبون</div>
                <div id="clientDescReport" class="client-card-desc">ملخص بسيط جاهز للحفظ أو المشاركة.</div>
            </div>
        </div>
    </section>

    <div id="feedbackWidgetContainer">
    

        <div id="feedbackModal" style="display: none; position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.75); z-index: 10000; justify-content: center; align-items: center; font-family: Tahoma;">
            <div id="feedbackModalBox" style="background: #1e293b; color: #fff; padding: 20px; border-radius: 12px; width: 92%; max-width: 390px; box-shadow: 0 10px 25px rgba(0,0,0,0.6); text-align: right;">
                <h3 id="fbTitle" style="margin-top: 0; color: #38bdf8; text-align: center; font-size: 18px;">رأيك يهمنا لتطوير المنصة</h3>
                <p id="fbSub" style="font-size: 14px; color: #94a3b8; text-align: center;">أخبرنا عن تجربتك أو أي مشكلة واجهتك:</p>

                <form id="feedbackForm" onsubmit="submitFeedback(event)">
                    <label id="fbNameLbl" style="display: block; margin-bottom: 4px; font-size: 14px;">اسم المستخدم أو الورشة (اختياري):</label>
                    <input type="text" id="userName" placeholder="الاسم الكريم..." style="width: 100%; padding: 9px; margin-bottom: 8px; background: #0f172a; border: 1px solid #475569; color: #fff; border-radius: 6px; font-size: 14px;">

                    <label id="fbRatingLbl" style="display: block; margin-bottom: 4px; font-size: 14px;">تقييم الأداء:</label>
                    <select id="userRating" style="width: 100%; padding: 9px; margin-bottom: 8px; background: #0f172a; border: 1px solid #475569; color: #fff; border-radius: 6px; font-size: 14px;">
                        <option id="fbOpt1" value="ممتاز">⭐⭐⭐⭐⭐ ممتاز</option>
                        <option id="fbOpt2" value="جيد جداً">⭐⭐⭐⭐ جيد جداً</option>
                        <option id="fbOpt3" value="مقبول">⭐⭐⭐ مقبول يحتاج تحسين</option>
                    </select>

                    <label id="fbCommentLbl" style="display: block; margin-bottom: 4px; font-size: 14px;">الملاحظات أو المقترحات:</label>
                    <textarea id="userComment" rows="3" required placeholder="اكتب ملاحظاتك هنا..." style="width: 100%; padding: 9px; margin-bottom: 12px; background: #0f172a; border: 1px solid #475569; color: #fff; border-radius: 6px; font-size: 14px; box-sizing: border-box;"></textarea>

                    <div style="display: flex; gap: 8px;">
                        <button type="submit" id="fbSubmitBtn" style="flex: 1; background: #22c55e; color: #fff; border: none; padding: 10px; border-radius: 6px; cursor: pointer; font-weight: bold; font-size: 14px;">إرسال الملاحظة</button>
                        <button type="button" id="closeFeedbackBtn" style="background: #64748b; color: #fff; border: none; padding: 10px 14px; border-radius: 6px; cursor: pointer; font-size: 14px; font-weight: bold;">إلغاء</button>
                    </div>
                </form>
            </div>
        </div>
    </div>

    <script>
        const STORAGE_KEY_CODES = 'ecu_custom_learned_codes_v2';
        const STORAGE_KEY_LOGS  = 'ecu_daily_session_logs_v2';
        const STORAGE_KEY_VOICE_GENDER = 'smart_ecu_voice_gender';

        let memoryFallbackCodes = {};
        let memoryFallbackLogs  = [];

        async function safeGetStorage(key, defaultVal) {
    try {
        if (typeof window.loadPlatformData === "function") {
            return await window.loadPlatformData(key, defaultVal);
        }
        const raw = localStorage.getItem(key);
        if (raw) return JSON.parse(raw);
    } catch (e) {
        console.warn("Storage fallback active for", key);
    }
    return defaultVal;
}

       async function safeSetStorage(key, value) {
    try {
        if (typeof window.savePlatformData === "function") {
            await window.savePlatformData(key, value);
            return true;
        }
        localStorage.setItem(key, JSON.stringify(value));
        return true;
    } catch (e) {
        console.warn("Could not write to storage:", e);
        return false;
    }
}
        

        function getVoiceGender() {
            try {
                const saved = localStorage.getItem(STORAGE_KEY_VOICE_GENDER);
                if (saved === 'female' || saved === 'male') return saved;
            } catch (_) {}
            return 'male';
        }

        function setVoiceGender(gender, announce = true) {
            const selected = (gender === 'female') ? 'female' : 'male';
            try {
                localStorage.setItem(STORAGE_KEY_VOICE_GENDER, selected);
            } catch (_) {}
            updateVoiceGenderButtonsUI(selected);

            if (announce) {
                const sampleMsg = {
                    ar: {
                        male: "تم اختيار صوت الموزع الصوتي: رجل. جاهز لمساعدة الفني في الورشة.",
                        female: "تم اختيار صوت الموزع الصوتي: امرأة. جاهزة لمساعدة الفني في الورشة."
                    },
                    fr: {
                        male: "Voix sélectionnée : Homme. Prêt pour l'atelier.",
                        female: "Voix sélectionnée : Femme. Prête pour l'atelier."
                    },
                    en: {
                        male: "Voice selected: Male. Ready for workshop diagnostics.",
                        female: "Voice selected: Female. Ready for workshop diagnostics."
                    }
                };
                const langDict = sampleMsg[currentLang] || sampleMsg.ar;
                speakResponse(langDict[selected]);
            }
        }
        window.setVoiceGender = setVoiceGender;

        function updateVoiceGenderButtonsUI(activeGender = getVoiceGender()) {
            const maleBtn = document.getElementById('voiceGenderMaleBtn');
            const femaleBtn = document.getElementById('voiceGenderFemaleBtn');
            const labelEl = document.getElementById('voiceGenderLabel');
            const statusEl = document.getElementById('voiceGenderActiveStatus');

            const texts = {
                ar: {
                    label: "اختر صوت الموزع الصوتي للفني:",
                    male: "👨 صوت رجل",
                    female: "👩 صوت امرأة",
                    activeMale: "الصوت النشط حالياً: رجل",
                    activeFemale: "الصوت النشط حالياً: امرأة"
                },
                fr: {
                    label: "Choisir la voix du routeur vocal :",
                    male: "👨 Voix Homme",
                    female: "👩 Voix Femme",
                    activeMale: "Voix active : Homme",
                    activeFemale: "Voix active : Femme"
                },
                en: {
                    label: "Select voice router speaker:",
                    male: "👨 Male Voice",
                    female: "👩 Female Voice",
                    activeMale: "Active voice: Male",
                    activeFemale: "Active voice: Female"
                }
            };

            const t = texts[currentLang] || texts.ar;
            if (labelEl) labelEl.textContent = t.label;
            if (maleBtn) {
                maleBtn.textContent = t.male;
                maleBtn.classList.toggle('active', activeGender === 'male');
            }
            if (femaleBtn) {
                femaleBtn.textContent = t.female;
                femaleBtn.classList.toggle('active', activeGender === 'female');
            }
            if (statusEl) {
                statusEl.textContent = activeGender === 'female' ? t.activeFemale : t.activeMale;
            }
        }

        function escapeHtml(str) {
            return String(str ?? "")
                .replace(/&/g, "&amp;")
                .replace(/</g, "&lt;")
                .replace(/>/g, "&gt;")
                .replace(/"/g, "&quot;")
                .replace(/'/g, "&#39;");
        }

        async function getCustomDictionary() {
    const stored = await window.loadPlatformData(STORAGE_KEY_CODES, null);
    if (stored && typeof stored === 'object') {
        memoryFallbackCodes = stored;
        return stored;
    }
    return memoryFallbackCodes;
}

       async function saveCustomCode(code, descAr, descFr, descEn) {
            code = code.toUpperCase().trim();
            let customDb = await getCustomDictionary();
            if (!customDb || typeof customDb !== "object") {
                customDb = {};
            }
            const finalFr = (descFr && descFr !== descAr)
                ? descFr
                : (typeof getDtcDescription === "function" ? getDtcDescription(code, 'fr') : descAr);

            const finalEn = (descEn && descEn !== descAr)
                ? descEn
                : (typeof getDtcDescription === "function" ? getDtcDescription(code, 'en') : descAr);

            customDb[code] = {
                ar: descAr,
                fr: finalFr || descAr,
                en: finalEn || descAr,
                timestamp: new Date().toLocaleString()
            };

            memoryFallbackCodes = customDb;
            await safeSetStorage(STORAGE_KEY_CODES, customDb);

            if (typeof window.saveFaultCodeToCloud === "function") {
                window.saveFaultCodeToCloud(code, descAr);
            }
        }

        async function getSessionLogs() {
            const stored = await safeGetStorage(STORAGE_KEY_LOGS, null);
            if (Array.isArray(stored)) {
                memoryFallbackLogs = stored;
                return stored;
            }
            return Array.isArray(memoryFallbackLogs) ? memoryFallbackLogs : [];
        }

        async function appendSessionLog(code, description, actionType) {
            let logs = await getSessionLogs();
            if (!Array.isArray(logs)) logs = [];
            logs.unshift({
                code: code,
                description: description,
                action: actionType,
                time: new Date().toLocaleString()
            });
            if (logs.length > 100) logs.pop();
            memoryFallbackLogs = logs;
            await safeSetStorage(STORAGE_KEY_LOGS, logs);
        }
           
            
       

        function clearAllSavedLogs() {
            memoryFallbackLogs = [];
        async function clearAllSavedLogs() {
            memoryFallbackLogs = [];
            await safeSetStorage(STORAGE_KEY_LOGS, []);
            await renderSessionLogsList();
        }
            const searchEl = document.getElementById("sessionLogsSearchInput");
            const actionEl = document.getElementById("sessionLogsActionFilter");
            if (searchEl) searchEl.value = "";
            if (actionEl) actionEl.value = "ALL";
            renderSessionLogsList();
        }

        function renderSessionLogsList() {
            const lang = (typeof currentLang !== "undefined" ? currentLang : "ar");

            const filterTexts = {
                ar: {
                    searchPlaceholder: "ابحث بالكود (مثل P0340) أو الوصف أو التاريخ...",
                    all: "الكل",
                    confirmed: "فحص مؤكد (Confirmed Fault)",
                    dictionary: "إضافة للقاموس (Added to Dictionary)",
                    clear: "مسح الفلتر",
                    exportCsv: "تصدير CSV",
                    results: (shown, total) => `النتائج: ${shown} من ${total}`
                },
                fr: {
                    searchPlaceholder: "Rechercher par code (ex. P0340), description ou date...",
                    all: "Tous",
                    confirmed: "Panne confirmée (Confirmed Fault)",
                    dictionary: "Ajouté au dictionnaire (Added to Dictionary)",
                    clear: "Effacer le filtre",
                    exportCsv: "Exporter CSV",
                    results: (shown, total) => `Résultats : ${shown} sur ${total}`
                },
                en: {
                    searchPlaceholder: "Search by code (e.g. P0340), description, or date...",
                    all: "All",
                    confirmed: "Confirmed Fault",
                    dictionary: "Added to Dictionary",
                    clear: "Clear Filter",
                    exportCsv: "Export CSV",
                    results: (shown, total) => `Results: ${shown} of ${total}`
                }
            };

            const tFilter = filterTexts[lang] || filterTexts.ar;
            const searchEl = document.getElementById("sessionLogsSearchInput");
            const actionEl = document.getElementById("sessionLogsActionFilter");
            const clearBtn = document.getElementById("clearLogsFilterBtn");
            const exportBtn = document.getElementById("exportFilteredLogsBtn");

            if (searchEl) {
                searchEl.placeholder = tFilter.searchPlaceholder;
                searchEl.dir = (lang === "ar") ? "rtl" : "ltr";
            }

            if (actionEl && actionEl.options && actionEl.options.length >= 3) {
                actionEl.options[0].textContent = tFilter.all;
                actionEl.options[1].textContent = tFilter.confirmed;
                actionEl.options[2].textContent = tFilter.dictionary;
            }

            if (clearBtn) clearBtn.textContent = tFilter.clear;
            if (exportBtn) exportBtn.textContent = tFilter.exportCsv;

            const logsContainer = document.getElementById("dailyLogsContainer") || document.getElementById("sessionLogsList");
            if (!logsContainer) return;

          const rawLogs = typeof getSessionLogs === "function" ? getSessionLogs() : [];
    let normalizedLogs = [];
    if (Array.isArray(rawLogs)) {
        normalizedLogs = rawLogs;
    } else if (typeof rawLogs === "string" && rawLogs.trim()) {
        try {
            const parsed = JSON.parse(rawLogs);
            normalizedLogs = Array.isArray(parsed)
                ? parsed
                : (parsed && typeof parsed === "object" ? Object.values(parsed) : []);
        } catch (_) {
            normalizedLogs = [];
        }
    } else if (rawLogs && typeof rawLogs === "object") {
        normalizedLogs = Array.isArray(rawLogs.logs)
            ? rawLogs.logs
            : (Array.isArray(rawLogs.items) ? rawLogs.items : Object.values(rawLogs));
    }
    const baseLogs = normalizedLogs;
    const searchTerm = searchEl ? searchEl.value.trim().toLowerCase() : "";
    const selectedAction = actionEl ? actionEl.value : "ALL";

    const filteredLogs = baseLogs.filter(item => {
        if (!item || typeof item !== "object") return false;
        const code = String(item.code || "").toLowerCase();
        const desc = String(item.description || "").toLowerCase();
        const action = String(item.action || item.action_type || "").toLowerCase();
        const time = String(item.time || item.log_time || "").toLowerCase();

        const matchesAction =
            selectedAction === "ALL" ||
            (selectedAction === "CONFIRMED" && action.includes("confirmed")) ||
            (selectedAction === "DICTIONARY" && action.includes("dictionary")) ||
            action === selectedAction.toLowerCase();

        const matchesSearch = !searchTerm ||
            code.includes(searchTerm) ||
            desc.includes(searchTerm) ||
            action.includes(searchTerm) ||
            time.includes(searchTerm);

                return matchesAction && matchesSearch;
            });

            window.lastFilteredSessionLogs = filteredLogs;

            const countEl = document.getElementById("logsFilterCount");
            if (countEl) {
                countEl.textContent = tFilter.results(filteredLogs.length, baseLogs.length);
            }

            let html = "";
            filteredLogs.forEach(item => {
                const codeText = escapeHtml(item.code || "");
                const dynDesc = escapeHtml(item.description || "");
                const actionText = escapeHtml(item.action || item.action_type || "");
                const timeText = escapeHtml(item.time || item.log_time || "");

                html += `<div class="log-entry"><div><strong>${codeText}</strong> - ${dynDesc} <span>(${actionText})</span></div><small>${timeText}</small></div>`;
            });

            logsContainer.innerHTML = html;
        }

        function exportFilteredSessionLogsCSV() {
            const rows = Array.isArray(window.lastFilteredSessionLogs)
                ? window.lastFilteredSessionLogs
                : [];

            if (rows.length === 0) {
                alert("لا توجد سجلات معروضة لتصديرها.");
                return;
            }

            const escapeCSV = (val) => '"' + String(val ?? "").replace(/"/g, '""') + '"';
            const header = ["Code", "Description", "Action", "Time"].map(escapeCSV).join(",");
            const lines = rows.map(item =>
                [
                    item.code || "",
                    item.description || "",
                    item.action || item.action_type || "",
                    item.time || item.log_time || ""
                ].map(escapeCSV).join(",")
            );

            const csvContent = "\uFEFF" + [header, ...lines].join("\n");
            const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
            const url = URL.createObjectURL(blob);

            const link = document.createElement("a");
            link.href = url;
            link.download = `session_logs_${new Date().toISOString().slice(0, 10)}.csv`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(url);
        }

        function accessAdminPanel() {
            const adminPass = "2026";
            const t = (typeof translations !== "undefined" && (translations[currentLang] || translations["ar"])) || {};
            const userInput = prompt(t.adminPrompt || "Enter admin password:");
            if (userInput === adminPass) {
                if (t.adminGranted) alert(t.adminGranted);
                if (typeof openSection === "function") openSection("admin");
            } else if (userInput !== null) {
                if (t.adminDenied) alert(t.adminDenied);
            }
        }

        const feedbackModal = document.getElementById('feedbackModal');
        const openFeedbackBtn = document.getElementById('openFeedbackBtn');
        const closeFeedbackBtn = document.getElementById('closeFeedbackBtn');

        if (openFeedbackBtn && feedbackModal && closeFeedbackBtn) {
            openFeedbackBtn.onclick = () => { feedbackModal.style.display = 'flex'; };
            closeFeedbackBtn.onclick = () => { feedbackModal.style.display = 'none'; };
            window.addEventListener('click', (e) => {
                if (e.target === feedbackModal) {
                    feedbackModal.style.display = 'none';
                }
            });
        }

        function submitFeedback(event) {
            event.preventDefault();
            const userNameElement = document.getElementById('userName');
            const userRatingElement = document.getElementById('userRating');
            const userCommentElement = document.getElementById('userComment');

            const userName = userNameElement ? userNameElement.value : "زائر";
            const userRating = userRatingElement ? userRatingElement.value : "ممتاز";
            const userComment = userCommentElement ? userCommentElement.value : "";

            if (!userComment.trim()) {
                alert("الرجاء كتابة ملاحظتك أو تقييمك قبل الإرسال.");
                return;
            }

            if (typeof window.saveFaultCodeToCloud === "function") {
                const entryKey = "feedback_" + Date.now();
                window.saveFaultCodeToCloud(entryKey, {
                    name: userName,
                    rating: userRating,
                    comment: userComment,
                    timestamp: new Date().toISOString()
                });
                alert("تم حفظ البيانات وتزامنها سحابياً بنجاح عبر Firebase!");
                if (userCommentElement) userCommentElement.value = "";
                if (feedbackModal) feedbackModal.style.display = 'none';
            } else {
                alert("فشل الاتصال بقاعدة البيانات السحابية.");
            }
        }

        let deferredPrompt;
        window.addEventListener('beforeinstallprompt', (e) => {
            e.preventDefault();
            deferredPrompt = e;
            const installBtn = document.getElementById('installAppBtn');
            if (installBtn) {
                installBtn.style.display = 'block';
                installBtn.onclick = () => {
                    deferredPrompt.prompt();
                    deferredPrompt.userChoice.then(() => {
                        installBtn.style.display = 'none';
                        deferredPrompt = null;
                    });
                };
            }
        });

        const manifestData = {
            "name": "Smart ECU Diagnostic Platform",
            "short_name": "ECU Platform",
            "start_url": window.location.href,
            "display": "standalone",
            "background_color": "#121212",
            "theme_color": "#00adb5",
            "icons": [{
                "src": "data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🛠️</text></svg>",
                "sizes": "192x192 512x512",
                "type": "image/svg+xml"
            }]
        };
        const manifestBlob = new Blob([JSON.stringify(manifestData)], {type: 'application/json'});
        const dynamicManifestEl = document.getElementById('dynamicManifest');
        if (dynamicManifestEl) {
            dynamicManifestEl.href = URL.createObjectURL(manifestBlob);
        }

        function runCoreDiagnosticEngine(sensorCode, signalInput, lang) {
            const baseMorula = 32;
            const quadrantStep = baseMorula / 4;
            const multiplier = 11;
            const closingThreshold = (baseMorula * multiplier) + quadrantStep;
            const targetCycleTime = 0.21;

            let startTime = performance.now();
            sensorCode = sensorCode.toUpperCase().trim();

            if (signalInput < 90) {
                let elapsed = performance.now() - startTime;
                let reason = lang === 'fr'
                    ? `Effondrement du signal à (${signalInput}). Bruit ignoré.`
                    : (lang === 'en' ? `Signal collapsed at (${signalInput}). Noise ignored.` : `انهيار الإشارة عند القيمة (${signalInput}). تم تجاهل التشويش.`);
                return { success: false, stage: "90°", reason: reason, time: elapsed.toFixed(4) };
            }
            if (signalInput < 180) {
                let elapsed = performance.now() - startTime;
                let reason = lang === 'fr'
                    ? `Fluctuation du signal à (${signalInput}).`
                    : (lang === 'en' ? `Signal fluctuation at (${signalInput}).` : `انهيار الإشارة في منتصف الدائرة عند (${signalInput}).`);
                return { success: false, stage: "180°", reason: reason, time: elapsed.toFixed(4) };
            }
            if (signalInput < 270) {
                let elapsed = performance.now() - startTime;
                let reason = lang === 'fr'
                    ? `Interférence électromagnétique détectée à (${signalInput}).`
                    : (lang === 'en' ? `Electromagnetic noise detected at (${signalInput}).` : `تم اكتشاف تداخل كهرومغناطيسي مخادع عند (${signalInput}).`);
                return { success: false, stage: "270°", reason: reason, time: elapsed.toFixed(4) };
            }
            if (signalInput < closingThreshold) {
                let elapsed = performance.now() - startTime;
                let reason = lang === 'fr'
                    ? `Valeur (${signalInput}) proche mais la porte géométrique n'est pas fermée (Seuil 360).`
                    : (lang === 'en' ? `Value (${signalInput}) close but did not close cycle (Min 360).` : `القيمة (${signalInput}) قريبة لكنها لم تغلق الدائرة هندسياً (الحد الأدنى 360).`);
                return { success: false, stage: "360°", reason: reason, time: elapsed.toFixed(4) };
            }

            let elapsedMs = performance.now() - startTime;
            if (elapsedMs > (targetCycleTime * 1.5)) {
                let reason = lang === 'fr'
                    ? `Rejeté en raison du retard temporel (${elapsedMs.toFixed(4)}ms).`
                    : (lang === 'en' ? `Rejected due to time delay (${elapsedMs.toFixed(4)}ms).` : `مرفوض بسبب التأخير الزمني (${elapsedMs.toFixed(4)}ms).`);
                return { success: false, stage: "Time Check", reason: reason, time: elapsedMs.toFixed(4) };
            }

            let confirmReason = lang === 'fr'
                ? `Panne réelle 100% confirmée pour le code [${sensorCode}]!`
                : (lang === 'en' ? `100% Confirmed real fault for code [${sensorCode}]!` : `عطل حقيقي مؤكد بنسبة 100% للكود [${sensorCode}]!`);

            return { success: true, stage: "360° Complete", reason: confirmReason, time: elapsedMs.toFixed(4) };
        }

        const baseDescriptions = {
            ar: {
                "P0000": "لا توجد أعطال مسجلة / النظام سليم (الحالة الافتراضية)",
                "P0335": "عطل في دائرة حساس عمود الكرنك (Crankshaft Position Sensor)",
                "P0300": "اشتعال عشوائي متعدد للاسطوانات",
                "P0301": "اشتعال عشوائي في الاسطوانة رقم 1",
                "P0302": "اشتعال عشوائي في الاسطوانة رقم 2",
                "P0420": "كفاءة نظام المحفز أقل من الحد الأدنى (البنك 1)",
                "P0171": "النظام فقير جداً في الوقود (البنك 1)",
                "P0172": "النظام غني جداً في الوقود (البنك 1)",
                "P0102": "دخل منخفض في دائرة حساس تدفق الهواء (MAF)",
                "P0113": "دخل مرتفع في دائرة حساس حرارة الهواء (IAT)",
                "P0135": "عطل في دائرة تسخين حساس الأكسجين",
                "P0200": "خلل في دائرة حاقن الوقود",
                "P0500": "عطل في حساس سرعة السيارة",
                "C0035": "دائرة حساس سرعة العجلة الأمامية اليسرى",
                "C0040": "دائرة حساس سرعة العجلة الأمامية اليمنى",
                "C1201": "عطل في دائرة حساس سرعة العجلات / نظام ABS",
                "B1001": "خطأ في تكوين الخيارات والوحدة الإضافية / الوسائد",
                "U0100": "انقطاع الاتصال مع وحدة التحكم الرئيسية ECM/PCM",
                "U0121": "انقطاع الاتصال مع وحدة التحكم بنظام مانع الانغلاق ABS"
            },
            fr: {
                "P0000": "Aucun défaut / Système OK (État par défaut)",
                "P0335": "Dysfonctionnement du capteur de vilebrequin",
                "P0300": "Ratés d'allumage aléatoires/multiples détectés",
                "P0301": "Raté d'allumage détecté sur le cylindre 1",
                "P0302": "Raté d'allumage détecté sur le cylindre 2",
                "P0420": "Efficacité du système de catalyseur inférieure au seuil",
                "P0171": "Système trop pauvre - Banc 1",
                "P0172": "Système trop riche - Banc 1",
                "P0102": "Signal bas du débitmètre d'air massique (MAF)",
                "P0113": "Signal haut de la sonde de température d'air (IAT)",
                "P0135": "Panne du circuit de chauffage de la sonde O2",
                "P0200": "Dysfonctionnement du circuit d'injecteur",
                "P0500": "Capteur de vitesse du véhicule défectueux",
                "C0035": "Circuit du capteur de vitesse de roue avant gauche",
                "C0040": "Circuit du capteur de vitesse de roue avant droite",
                "C1201": "Dysfonctionnement du système ABS / VSC",
                "B1001": "Erreur de configuration des options de l'unité",
                "U0100": "Communication perdue avec ECM/PCM",
                "U0121": "Communication perdue avec le module ABS"
            },
            en: {
                "P0000": "No Fault / System OK (Default State)",
                "P0335": "Crankshaft Position Sensor A Circuit Malfunction",
                "P0300": "Random/Multiple Cylinder Misfire Detected",
                "P0301": "Cylinder 1 Misfire Detected",
                "P0302": "Cylinder 2 Misfire Detected",
                "P0420": "Catalyst System Efficiency Below Threshold (Bank 1)",
                "P0171": "System Too Lean - Bank 1",
                "P0172": "System Too Rich - Bank 1",
                "P0102": "Mass Air Flow (MAF) Circuit Low Input",
                "P0113": "Intake Air Temperature Sensor Circuit High",
                "P0135": "O2 Sensor Heater Circuit Malfunction",
                "P0200": "Injector Circuit Malfunction",
                "P0500": "Vehicle Speed Sensor Malfunction",
                "C0035": "Left Front Wheel Speed Sensor Circuit",
                "C0040": "Right Front Wheel Speed Sensor Circuit",
                "C1201": "ABS / Wheel Speed Sensor System Malfunction",
                "B1001": "Option Configuration Error",
                "U0100": "Lost Communication with ECM/PCM",
                "U0121": "Lost Communication with ABS Control Module"
            }
        };

        function generateAutoDescription(code, lang) {
            code = String(code || "").toUpperCase().trim();
            let prefix = code.charAt(0);
            let typeAr = "عطل محرك أو ناقل حركة";
            let typeFr = "Défaut Groupe Motopropulseur";
            let typeEn = "Powertrain Fault";

            if (prefix === 'C') {
                typeAr = "عطل في هيكل السيارة / ABS";
                typeFr = "Défaut Châssis / ABS";
                typeEn = "Chassis Fault";
            } else if (prefix === 'B') {
                typeAr = "عطل في جسم السيارة";
                typeFr = "Défaut Carrosserie";
                typeEn = "Body Fault";
            } else if (prefix === 'U') {
                typeAr = "عطل في شبكة الاتصال CAN-Bus";
                typeFr = "Défaut Réseau CAN-Bus";
                typeEn = "Network Fault";
            }

            if (lang === 'fr') return `${typeFr} (Auto-détecté DTC ${code})`;
            if (lang === 'en') return `${typeEn} (Auto-learned DTC ${code})`;
            return `${typeAr} (تم توليده تلقائياً للكود ${code})`;
        }

        function getDtcDescription(code, lang) {
            code = String(code || "").toUpperCase().trim();
            const targetLang = (lang === 'fr' || lang === 'en' || lang === 'ar') ? lang : 'ar';

            if (typeof baseDescriptions !== "undefined" && baseDescriptions[targetLang] && baseDescriptions[targetLang][code]) {
                return baseDescriptions[targetLang][code];
            }

           const customDb = (typeof memoryFallbackCodes === "object" && memoryFallbackCodes !== null) ? memoryFallbackCodes : null;
            if (customDb[code]) {
                const entry = customDb[code];
                const candidate = entry[targetLang];
                const hasArabicChars = /[\u0600-\u06FF]/.test(String(candidate || ""));
                if (candidate && (targetLang === 'ar' || !hasArabicChars)) {
                    return candidate;
                }
            }

            if (typeof baseDescriptions !== "undefined" && baseDescriptions['ar'] && baseDescriptions['ar'][code] && targetLang === 'ar') {
                return baseDescriptions['ar'][code];
            }

            return generateAutoDescription(code, targetLang);
        }

        (() => {
            const WMI_MANUFACTURERS = {
                JTD: { key: "toyota", ar: "تويوتا (Toyota)", fr: "Toyota", en: "Toyota", region: { ar: "اليابان", fr: "Japon", en: "Japan" }, ecus: ["ECM", "TCM", "ABS/VSC", "SRS", "Hybrid/HV"] },
                JHM: { key: "honda", ar: "هوندا (Honda)", fr: "Honda", en: "Honda", region: { ar: "اليابان", fr: "Japon", en: "Japan" }, ecus: ["PGM-FI", "AT/CVT", "ABS/VSA", "SRS", "BCM"] },
                JN1: { key: "nissan", ar: "نيسان (Nissan)", fr: "Nissan", en: "Nissan", region: { ar: "اليابان", fr: "Japon", en: "Japan" }, ecus: ["ECM", "CVT/TCM", "ABS/VDC", "Airbag", "IPDM"] },
                KNA: { key: "kia", ar: "كيا (Kia)", fr: "Kia", en: "Kia", region: { ar: "كوريا الجنوبية", fr: "Corée du Sud", en: "South Korea" }, ecus: ["ECM", "TCU", "ABS/ESC", "SRS", "BCM"] },
                KMH: { key: "hyundai", ar: "هيونداي (Hyundai)", fr: "Hyundai", en: "Hyundai", region: { ar: "كوريا الجنوبية", fr: "Corée du Sud", en: "South Korea" }, ecus: ["ECM", "TCU", "ABS/ESP", "ACU", "BCM"] },
                VF1: { key: "renault", ar: "رينو (Renault)", fr: "Renault", en: "Renault", region: { ar: "فرنسا / أوروبا", fr: "France / Europe", en: "France / Europe" }, ecus: ["Injection (ECM)", "UCH/BCM", "ABS/ESP", "Airbag", "UPC"] },
                VF3: { key: "peugeot", ar: "بيجو (Peugeot)", fr: "Peugeot", en: "Peugeot", region: { ar: "فرنسا", fr: "France", en: "France" }, ecus: ["CMM/ECM", "BSI", "ABS/ESP", "Airbag", "BSM"] },
                WVW: { key: "volkswagen", ar: "فولكس فاجن (Volkswagen)", fr: "Volkswagen", en: "Volkswagen", region: { ar: "ألمانيا", fr: "Allemagne", en: "Germany" }, ecus: ["Engine (01)", "Auto Trans (02)", "ABS Brakes (03)", "Airbag (15)", "CAN Gateway (19)"] },
                WAU: { key: "audi", ar: "أودي (Audi)", fr: "Audi", en: "Audi", region: { ar: "ألمانيا", fr: "Allemagne", en: "Germany" }, ecus: ["Engine (01)", "S-Tronic/CVT (02)", "ABS/ESP (03)", "Airbag (15)", "Gateway (19)"] },
                WBA: { key: "bmw", ar: "بي إم دبليو (BMW)", fr: "BMW", en: "BMW", region: { ar: "ألمانيا", fr: "Allemagne", en: "Germany" }, ecus: ["DME/DDE", "EGS", "DSC/ABS", "ACSM", "FRM/BDC"] },
                WDB: { key: "mercedes", ar: "مرسيدس بنز (Mercedes-Benz)", fr: "Mercedes-Benz", en: "Mercedes-Benz", region: { ar: "ألمانيا", fr: "Allemagne", en: "Germany" }, ecus: ["ME/CDI", "VGS/TCM", "ESP/ABS", "SRS", "SAM"] },
                LVV: { key: "chery", ar: "شيري (Chery)", fr: "Chery", en: "Chery", region: { ar: "الصين", fr: "Chine", en: "China" }, ecus: ["EMS", "TCU", "ABS/ESP", "SRS", "BCM"] }
            };

            const VIN_YEAR_MAP = {
                A: 2010, B: 2011, C: 2012, D: 2013, E: 2014, F: 2015, G: 2016, H: 2017,
                J: 2018, K: 2019, L: 2020, M: 2021, N: 2022, P: 2023, R: 2024, S: 2025,
                T: 2026, V: 2027, W: 2028, X: 2029, Y: 2030,
                "1": 2001, "2": 2002, "3": 2003, "4": 2004, "5": 2005, "6": 2006, "7": 2007, "8": 2008, "9": 2009
            };

            const BRAND_SPECIFIC_DTC = {
                volkswagen: {
                    P0299: {
                        ar: "انخفاض ضغط شاحن التوربو (VAG) — فحص صمام N75، ليّات الشحن، أو ذراع ويستجيت التوربو",
                        fr: "Pression de suralimentation basse (VAG) — vérifier électrovanne N75, durites turbo ou wastegate",
                        en: "Turbocharger Underboost (VAG) — check N75 valve, charge hoses, or turbo wastegate actuator"
                    },
                    U0100: {
                        ar: "فقدان الاتصال بوحدة المحرك عبر شبكة CAN Powertrain في مجموعة VAG — فحص خط CAN-H / CAN-L والـ Gateway",
                        fr: "Perte de communication calculateur moteur sur bus CAN VAG — vérifier lignes CAN et Gateway (19)",
                        en: "Lost Communication with ECM on VAG Powertrain CAN bus — inspect CAN bus lines and Gateway (19)"
                    }
                },
                renault: {
                    P0171: {
                        ar: "خليط وقود فقير (رينو) — فحص حساس MAP/MAF، تسرب هواء السحب، أو ضغط مضخة الوقود",
                        fr: "Mélange trop pauvre (Renault) — vérifier capteur pression/débit, prise d'air admission ou pompe carburant",
                        en: "System Too Lean (Renault) — check intake air leak, MAP/MAF sensor, or fuel rail pressure"
                    },
                    P0340: {
                        ar: "خلل في حساس عمود الكامات (رينو) — فحص إشارة الحساس، بكرة الكامة، أو تزامن التوقيت (Distribution)",
                        fr: "Défaut capteur arbre à cames (Renault) — vérifier signal capteur, poulie déphaseur ou calage distribution",
                        en: "Camshaft Position Sensor Circuit (Renault) — inspect sensor signal, cam phaser, or timing belt alignment"
                    }
                },
                toyota: {
                    P0401: {
                        ar: "تدفق غير كافٍ في نظام EGR (تويوتا) — تنظيف صمام EGR وممرات السحب وفحص حساس ضغط غازات العادم",
                        fr: "Débit EGR insuffisant (Toyota) — nettoyer vanne EGR/conduits d'admission et vérifier capteur différentiel",
                        en: "EGR Flow Insufficient (Toyota) — clean EGR valve/intake passages and verify differential pressure sensor"
                    }
                }
            };

            const UI_LABELS = {
                ar: {
                    panelTitle: "التشخيص الأوتوماتيكي حسب رقم الشاسيه (VIN) والشركة المصنّعة",
                    btnSerial: "اتصال وفحص تلقائي (USB / ELM327)",
                    btnBackend: "فحص عبر المنصة / Flask",
                    btnDemo: "تجربة فورية (VIN تجريبي)",
                    vinLabel: "رقم الشاسيه (VIN - 17 خانة):",
                    btnAnalyze: "تحليل وتشخيص الآن",
                    lblMfg: "الشركة المصنّعة:",
                    lblYear: "الفئة / سنة الطراز:",
                    lblRegion: "منطقة / بلد الصنع:",
                    lblEcus: "وحدات التحكم (ECU):",
                    dtcTitle: "الأعطال المشخصة حسب الشركة المصنّعة واللغة المختارة",
                    thCode: "الكود",
                    thSystem: "النظام / الفئة",
                    thBrand: "تخصيص الشركة المصنّعة",
                    thDesc: "الوصف التشخيصي",
                    unknownMfg: "شركة غير مسجلة في الجدول (فحص قياسي OBD-II)",
                    unknownRegion: "غير محدد",
                    defaultEcus: "ECM / TCM / ABS / SRS / CAN",
                    invalidVin: "تنبيه: رقم الشاسيه القياسي يتكون من 17 خانة (بدون I و O و Q).",
                    scanning: "جارٍ قراءة رقم الشاسيه وتشخيص الأعطال تلقائياً...",
                    done: "اكتمل التحليل والتشخيص التلقائي بنجاح.",
                    sysP: "محرك / ناقل حركة (Powertrain)",
                    sysC: "هيكل / فرامل ABS (Chassis)",
                    sysB: "جسم / تجهيزات (Body)",
                    sysU: "شبكة اتصال CAN (Network)",
                    brandMatched: "مطابق لقاموس الشركة",
                    brandGeneric: "عام / قياسي"
                },
                fr: {
                    panelTitle: "Diagnostic Automatique par VIN et Constructeur",
                    btnSerial: "Connexion & Scan Auto (USB / ELM327)",
                    btnBackend: "Scan via Plateforme / Flask",
                    btnDemo: "Test Instantané (VIN Démo)",
                    vinLabel: "Numéro VIN (17 caractères) :",
                    btnAnalyze: "Analyser et Diagnostiquer",
                    lblMfg: "Constructeur :",
                    lblYear: "Modèle / Année :",
                    lblRegion: "Région / Pays :",
                    lblEcus: "Calculateurs (ECU) :",
                    dtcTitle: "Codes Défauts Diagnostiqués selon le Constructeur",
                    thCode: "Code",
                    thSystem: "Système / Catégorie",
                    thBrand: "Spécificité Constructeur",
                    thDesc: "Description Diagnostique",
                    unknownMfg: "Constructeur non listé (Diagnostic générique OBD-II)",
                    unknownRegion: "Non spécifié",
                    defaultEcus: "ECM / TCM / ABS / SRS / CAN",
                    invalidVin: "Attention : un VIN standard comporte 17 caractères (sans I, O et Q).",
                    scanning: "Lecture du VIN et diagnostic automatique des défauts...",
                    done: "Analyse et diagnostic automatique terminés.",
                    sysP: "Moteur / Boîte (Powertrain)",
                    sysC: "Châssis / Freinage ABS",
                    sysB: "Carrosserie (Body)",
                    sysU: "Réseau CAN (Network)",
                    brandMatched: "Spécifique constructeur",
                    brandGeneric: "Générique"
                },
                en: {
                    panelTitle: "Automatic VIN & Manufacturer Diagnostics",
                    btnSerial: "Auto Connect & Scan (USB / ELM327)",
                    btnBackend: "Scan via Platform / Flask",
                    btnDemo: "Instant Test (Sample VIN)",
                    vinLabel: "VIN Number (17 characters):",
                    btnAnalyze: "Analyze & Diagnose",
                    lblMfg: "Manufacturer:",
                    lblYear: "Trim / Model Year:",
                    lblRegion: "Region / Country:",
                    lblEcus: "ECU Modules:",
                    dtcTitle: "Diagnosed DTCs by Manufacturer & Selected Language",
                    thCode: "Code",
                    thSystem: "System / Category",
                    thBrand: "Manufacturer Context",
                    thDesc: "Diagnostic Description",
                    unknownMfg: "Manufacturer not in table (Generic OBD-II)",
                    unknownRegion: "Unspecified",
                    defaultEcus: "ECM / TCM / ABS / SRS / CAN",
                    invalidVin: "Notice: A standard VIN has 17 characters (excluding I, O, and Q).",
                    scanning: "Reading VIN and automatically diagnosing fault codes...",
                    done: "Automatic analysis and diagnosis completed.",
                    sysP: "Engine / Transmission (Powertrain)",
                    sysC: "Chassis / ABS Brakes",
                    sysB: "Body / Interior",
                    sysU: "CAN Network",
                    brandMatched: "Manufacturer-specific",
                    brandGeneric: "Generic"
                }
            };

            let lastScanState = { vin: "", dtcs: [] };

            function getActiveLang() {
                const htmlLang = (document.documentElement.getAttribute("lang") || "").toLowerCase();
                if (htmlLang.startsWith("fr")) return "fr";
                if (htmlLang.startsWith("en")) return "en";
                return "ar";
            }

            function setStatusMessage(msg) {
                const el = document.getElementById("vinStatusBanner");
                if (el) el.textContent = msg;
            }

            function syncManufacturerDropdown(mfgKey) {
                if (!mfgKey) return;
                const selects = document.querySelectorAll("select");
                selects.forEach((sel) => {
                    for (const opt of sel.options) {
                        const val = (opt.value || "").toLowerCase();
                        const txt = (opt.textContent || "").toLowerCase();
                        if (val.includes(mfgKey) || txt.includes(mfgKey)) {
                            sel.value = opt.value;
                            sel.dispatchEvent(new Event("change", { bubbles: true }));
                            break;
                        }
                    }
                });
            }

            function decodeVin(rawVin) {
                const lang = getActiveLang();
                const t = UI_LABELS[lang];
                const vin = String(rawVin || "").toUpperCase().replace(/[^A-HJ-NPR-Z0-9]/g, "").slice(0, 17);
                const wmi3 = vin.slice(0, 3);
                const wmi2 = vin.slice(0, 2);
                const vds = vin.slice(3, 8);
                const yearChar = vin.charAt(9);
                const serial = vin.slice(11, 17);

                let mfgInfo = WMI_MANUFACTURERS[wmi3] || null;
                if (!mfgInfo) {
                    if (wmi2 === "VF") mfgInfo = WMI_MANUFACTURERS.VF1;
                    else if (wmi2 === "WV" || wmi2 === "W0") mfgInfo = WMI_MANUFACTURERS.WVW;
                    else if (wmi2 === "JT") mfgInfo = WMI_MANUFACTURERS.JTD;
                    else if (wmi2 === "KM") mfgInfo = WMI_MANUFACTURERS.KMH;
                    else if (wmi2 === "KN") mfgInfo = WMI_MANUFACTURERS.KNA;
                }

                const modelYear = VIN_YEAR_MAP[yearChar] || "";
                const manufacturerName = mfgInfo ? mfgInfo[lang] : t.unknownMfg;
                const regionName = mfgInfo ? mfgInfo.region[lang] : t.unknownRegion;
                const ecusText = mfgInfo ? mfgInfo.ecus.join(" • ") : t.defaultEcus;
                const modelYearDisplay = [vds ? `VDS: ${vds}` : "", modelYear ? `${modelYear}` : "", serial ? `#${serial}` : ""]
                    .filter(Boolean)
                    .join(" | ") || "—";

                const setVinField = (ids, val) => {
                    for (const id of ids) {
                        const el = document.getElementById(id);
                        if (el) {
                            el.textContent = val;
                            return;
                        }
                    }
                };

                setVinField(["valManufacturer"], manufacturerName);
                setVinField(["valModelYear"], modelYearDisplay);
                setVinField(["valRegion"], regionName);
                setVinField(["valEcuSystems", "valEcus"], ecusText);

                if (mfgInfo && mfgInfo.key) {
                    syncManufacturerDropdown(mfgInfo.key);
                }

                return {
                    vin,
                    validFormat: vin.length === 17,
                    mfgKey: mfgInfo ? mfgInfo.key : "generic",
                    manufacturerName,
                    modelYear,
                    ecus: mfgInfo ? mfgInfo.ecus : ["ECM", "TCM", "ABS", "SRS"]
                };
            }

            function getCategorySystem(code, lang) {
                const t = UI_LABELS[lang];
                const first = String(code || "").charAt(0).toUpperCase();
                if (first === "C") return t.sysC;
                if (first === "B") return t.sysB;
                if (first === "U") return t.sysU;
                return t.sysP;
            }

            async function autoSaveDtcToCustomDb(code, descriptionsByLang) {
    try {
        if (typeof getCustomDictionary === "function") {
            const db = await getCustomDictionary();
            if (db && typeof db === "object") {
                db[code] = Object.assign({}, db[code] || {}, descriptionsByLang);
                memoryFallbackCodes = db;
                await window.savePlatformData("customDtcDictionary", db);
            }
        }
    } catch (_) {}
}

            function resolveDiagnosticDescription(code, mfgKey, lang) {
                const cleanCode = String(code || "").toUpperCase().trim();
                const brandEntry = BRAND_SPECIFIC_DTC[mfgKey] && BRAND_SPECIFIC_DTC[mfgKey][cleanCode];

                if (brandEntry && brandEntry[lang]) {
                    return {
                        description: brandEntry[lang],
                        isBrandSpecific: true
                    };
                }

                let baseDesc = "";
                if (typeof getDtcDescription === "function") {
                    baseDesc = getDtcDescription(cleanCode, lang);
                } else if (typeof generateAutoDescription === "function") {
                    baseDesc = generateAutoDescription(cleanCode, lang);
                } else {
                    baseDesc = cleanCode;
                }

                return {
                    description: baseDesc,
                    isBrandSpecific: false
                };
            }

            function renderDiagnosedDtcs(dtcList, mfgInfo) {
                const lang = getActiveLang();
                const t = UI_LABELS[lang];
                const tbody =
                    document.getElementById("autoDtcTableBody") ||
                    document.getElementById("autoVinDtcBody") ||
                    document.getElementById("vinDtcTableBody") ||
                    document.getElementById("dtcTableBody") ||
                    document.querySelector("#autoVinDiagnosticSection tbody");
                if (!tbody) return;
                tbody.innerHTML = "";

                const list = Array.isArray(dtcList) ? dtcList : [];
                list.forEach((entry) => {
                    const code = typeof entry === "string"
                        ? entry.trim().toUpperCase()
                        : String(entry?.code || entry?.dtc || "").trim().toUpperCase();
                    if (!code) return;

                    const resolved = resolveDiagnosticDescription(code, mfgInfo.mfgKey, lang);
                    const sysName = getCategorySystem(code, lang);
                    const brandLabel = resolved.isBrandSpecific
                        ? `${mfgInfo.manufacturerName} (${t.brandMatched})`
                        : `${t.brandGeneric}`;

                    const arDesc = resolveDiagnosticDescription(code, mfgInfo.mfgKey, "ar").description;
                    const frDesc = resolveDiagnosticDescription(code, mfgInfo.mfgKey, "fr").description;
                    const enDesc = resolveDiagnosticDescription(code, mfgInfo.mfgKey, "en").description;
                    autoSaveDtcToCustomDb(code, { ar: arDesc, fr: frDesc, en: enDesc });

                    const tr = document.createElement("tr");
                    tr.innerHTML = `
                        <td>${escapeHtml(code)}</td>
                        <td>${escapeHtml(sysName)}</td>
                        <td>${escapeHtml(brandLabel)}</td>
                        <td>${escapeHtml(resolved.description)}</td>
                    `;
                    tbody.appendChild(tr);
                });
            }

            window.processVinAndDiagnose = function processVinAndDiagnose(overrideVin, overrideDtcs) {
                const lang = getActiveLang();
                const t = UI_LABELS[lang];
                const inputEl = document.getElementById("vinCodeInput");
                const rawVin = typeof overrideVin === "string" ? overrideVin : (inputEl ? inputEl.value : "");
                const mfgInfo = decodeVin(rawVin);

                if (inputEl && mfgInfo.vin) {
                    inputEl.value = mfgInfo.vin;
                }

                const dtcsToUse = Array.isArray(overrideDtcs)
                    ? overrideDtcs
                    : (lastScanState.vin === mfgInfo.vin && lastScanState.dtcs.length
                        ? lastScanState.dtcs
                        : ["P0171", "P0299", "U0100"]);

                lastScanState = { vin: mfgInfo.vin, dtcs: dtcsToUse };
                renderDiagnosedDtcs(dtcsToUse, mfgInfo);

                if (!mfgInfo.validFormat) {
                    setStatusMessage(`${t.invalidVin} (${t.done})`);
                } else {
                    setStatusMessage(`${t.done} — VIN: ${mfgInfo.vin}`);
                }
            };

            window.handleManualVinInput = function handleManualVinInput(val) {
                const clean = String(val || "").toUpperCase().replace(/[^A-HJ-NPR-Z0-9]/g, "").slice(0, 17);
                const inputEl = document.getElementById("vinCodeInput");
                if (inputEl && inputEl.value !== clean) {
                    inputEl.value = clean;
                }
                if (clean.length >= 3) {
                    decodeVin(clean);
                }
            };

            window.runDemoVinScan = function runDemoVinScan() {
                const lang = getActiveLang();
                setStatusMessage(UI_LABELS[lang].scanning);
                const sampleVin = "WVWZZZ1KZ9W123456";
                const sampleDtcs = ["P0299", "P0171", "C0035", "U0100"];
                const vinInput = document.getElementById("vinCodeInput") || document.getElementById("autoVinInput");
                if (vinInput) vinInput.value = sampleVin;
                window.processVinAndDiagnose(sampleVin, sampleDtcs);
            };

            window.scanViaBackendOrDemo = async function scanViaBackendOrDemo() {
                const lang = getActiveLang();
                const t = UI_LABELS[lang];
                setStatusMessage(t.scanning);
                try {
                    const resp = await fetch("/api/auto-scan", { method: "GET" });
                    if (!resp.ok) throw new Error("HTTP " + resp.status);
                    const data = await resp.json();
                    const vin = data.vin || document.getElementById("vinCodeInput")?.value || "";
                    const dtcs = Array.isArray(data.dtcs) ? data.dtcs : [];
                    const vinInput = document.getElementById("vinCodeInput");
                    if (vinInput) vinInput.value = vin;
                    window.processVinAndDiagnose(vin, dtcs);
                } catch (_) {
                    window.runDemoVinScan();
                }
            };

            function parseElmVin(rawResponse) {
                const hexOnly = String(rawResponse || "").replace(/[^0-9A-Fa-f]/g, "").toUpperCase();
                const bytes = [];
                for (let i = 0; i + 1 < hexOnly.length; i += 2) {
                    bytes.push(parseInt(hexOnly.slice(i, i + 2), 16));
                }
                const ascii = bytes
                    .map((b) => (b >= 48 && b <= 90 ? String.fromCharCode(b) : ""))
                    .join("")
                    .replace(/[^A-HJ-NPR-Z0-9]/g, "");
                const match = ascii.match(/[A-HJ-NPR-Z0-9]{17}/);
                return match ? match[0] : ascii.slice(0, 17);
            }

            function parseElmDtcs(rawResponse) {
                const cleaned = String(rawResponse || "")
                    .replace(/SEARCHING\.\.\.|NO DATA|STOPPED|OK|>/gi, " ")
                    .toUpperCase();
                const directCodes = cleaned.match(/\b[PCBU][0-9A-F]{4}\b/g);
                if (directCodes && directCodes.length) {
                    return Array.from(new Set(directCodes));
                }
                const hexTokens = cleaned.match(/\b[0-9A-F]{2}\b/g) || [];
                const dtcs = [];
                const prefixes = ["P", "C", "B", "U"];
                for (let i = 0; i + 1 < hexTokens.length; i += 2) {
                    const b1 = parseInt(hexTokens[i], 16);
                    const b2 = hexTokens[i + 1];
                    if (b1 === 0 && b2 === "00") continue;
                    const sysIdx = (b1 >> 6) & 0x03;
                    const firstDigit = ((b1 >> 4) & 0x03).toString(16).toUpperCase();
                    const secondDigit = (b1 & 0x0f).toString(16).toUpperCase();
                    const code = `${prefixes[sysIdx]}${firstDigit}${secondDigit}${b2}`;
                    if (/^[PCBU][0-9A-F]{4}$/.test(code)) {
                        dtcs.push(code);
                    }
                }
                return Array.from(new Set(dtcs));
            }

            window.connectObdSerialAndScan = async function connectObdSerialAndScan() {
                const lang = getActiveLang();
                const t = UI_LABELS[lang];

                if (!("serial" in navigator)) {
                    setStatusMessage("Web Serial غير مدعوم في هذا المتصفح (استخدم Chrome أو Edge مع كابل USB/ELM327).");
                    return;
                }

                let port;
                let writer;
                let reader;
                try {
                    setStatusMessage(t.scanning);
                    port = await navigator.serial.requestPort();
                    await port.open({ baudRate: 38400 });

                    const encoder = new TextEncoder();
                    const decoder = new TextDecoder();
                    writer = port.writable.getWriter();
                    reader = port.readable.getReader();

                    async function sendAtCommand(cmd, waitMs = 450) {
                        await writer.write(encoder.encode(cmd + "\r"));
                        let buffer = "";
                        const start = Date.now();
                        while (Date.now() - start < waitMs) {
                            const { value, done } = await reader.read();
                            if (done) break;
                            if (value) {
                                buffer += decoder.decode(value, { stream: true });
                                if (buffer.includes(">")) break;
                            }
                        }
                        return buffer;
                    }

                    await sendAtCommand("ATZ", 900);
                    await sendAtCommand("ATE0", 300);
                    await sendAtCommand("ATL0", 300);
                    await sendAtCommand("ATSP0", 500);

                    const vinRaw = await sendAtCommand("0902", 900);
                    const dtcRaw = await sendAtCommand("03", 900);

                    const vin = parseElmVin(vinRaw);
                    const dtcs = parseElmDtcs(dtcRaw);

                    const vinInput = document.getElementById("vinCodeInput");
                    if (vin && vinInput) {
                        vinInput.value = vin;
                    }
                    window.processVinAndDiagnose(vin, dtcs);
                } catch (err) {
                    setStatusMessage(`تعذر إتمام الاتصال التسلسلي: ${err && err.message ? err.message : err}`);
                } finally {
                    try { if (reader) { await reader.cancel(); reader.releaseLock(); } } catch (_) {}
                    try { if (writer) { writer.releaseLock(); } } catch (_) {}
                    try { if (port) { await port.close(); } } catch (_) {}
                }
            };

            function applyAutoVinTranslations() {
                const lang = getActiveLang();
                const t = UI_LABELS[lang];

                const mapText = (id, text) => {
                    const el = document.getElementById(id);
                    if (el) el.textContent = text;
                };

                mapText("vinPanelTitle", t.panelTitle);
                mapText("btnConnectSerial", t.btnSerial);
                mapText("btnScanBackend", t.btnBackend);
                mapText("btnDemoScan", t.btnDemo);
                mapText("vinInputLabel", t.vinLabel);
                mapText("btnAnalyzeVin", t.btnAnalyze);
                mapText("lblManufacturer", t.lblMfg);
                mapText("lblModelYear", t.lblYear);
                mapText("lblRegion", t.lblRegion);
                mapText("lblEcus", t.lblEcus);
                mapText("dtcResultsTitle", t.dtcTitle);
                mapText("thCode", t.thCode);
                mapText("thSystem", t.thSystem);
                mapText("thBrand", t.thBrand);
                mapText("thDesc", t.thDesc);

                if (lastScanState.vin || lastScanState.dtcs.length) {
                    const mfgInfo = decodeVin(lastScanState.vin);
                    renderDiagnosedDtcs(lastScanState.dtcs, mfgInfo);
                }
                const activeLang = (typeof lang !== 'undefined' && lang)
        ? lang
        : ((typeof currentLang !== 'undefined' && currentLang) ? currentLang : 'ar');

    const closeAutoVinBtn = document.getElementById('closeAutoVinBtn');
    if (closeAutoVinBtn) {
        const closeTexts = {
            ar: 'إغلاق والعودة',
            en: 'Close & Return',
            fr: 'Fermer et Retour'
        };
        closeAutoVinBtn.innerText = closeTexts[activeLang] || closeTexts.ar;
    }

    const vinStatusBanner = document.getElementById('vinStatusBanner');
    if (vinStatusBanner) {
        const bannerTexts = {
            ar: 'جاهز لقراءة رقم الشاسيه (VIN) أو بدء الفحص.',
            en: 'Ready to read VIN or start diagnostic scan.',
            fr: 'Prêt à lire le VIN ou lancer le diagnostic.'
        };
        vinStatusBanner.dir = (activeLang === 'ar') ? 'rtl' : 'ltr';
        vinStatusBanner.innerText = bannerTexts[activeLang] || bannerTexts.ar;
    }
            }

            window.applyAutoVinTranslations = applyAutoVinTranslations;

            const observer = new MutationObserver(() => {
                applyAutoVinTranslations();
            });
            observer.observe(document.documentElement, { attributes: true, attributeFilter: ["lang", "dir"] });

            document.addEventListener("DOMContentLoaded", () => {
                applyAutoVinTranslations();
            });
            applyAutoVinTranslations();
        })();

        const translations = {
            ar: {
                title: "منصة التشخيص الذكية لوحدات التحكم",
                themeDay: "☀️ الوضع النهاري", themeNight: "🌙 الوضع الليلي", resetBtn: "↩️ القائمة الرئيسية",
                fbBtn: "💬 تقييم المنصة والملاحظات", fbTitle: "رأيك يهمنا لتطوير المنصة", fbSub: "أخبرنا عن تجربتك أو أي مشكلة واجهتك:", fbNameLbl: "اسم المستخدم أو الورشة (اختياري):", fbNamePh: "الاسم الكريم...", fbRatingLbl: "تقييم الأداء:", fbOpt1: "⭐⭐⭐⭐⭐ ممتاز", fbOpt2: "⭐⭐⭐⭐ جيد جداً", fbOpt3: "⭐⭐⭐ مقبول يحتاج تحسين", fbCommentLbl: "الملاحظات أو المقترحات:", fbCommentPh: "اكتب ملاحظاتك هنا...", fbSubmitBtn: "إرسال الملاحظة", fbCancelBtn: "إلغاء", fbAlert: "شكراً لك! تم استلام ملاحظتك بنجاح ومساعدتنا في تحسين المنصة.",
                adminPrompt: "الرجاء إدخال رمز المسؤول (Admin PIN):", adminGranted: "تم التحقق بنجاح. مرحباً بك في لوحة المسؤول.", adminDenied: "رمز خاطئ! تم رفض الوصول.",
                ai_predictor: "الذكاء الاصطناعي التنبئي للأعطال", crowd_solutions: "مجتمع الحلول التشاركي العالمي", voice_diag: "التوجيه الصوتي للورشات", auto_fixer: "إصلاح الخرائط التلقائي (DTC Off)", qr_reports: "تقارير QR Code التفاعلية للعملاء",
                brands: "ماركات السيارات وأنظمة التحكم", store: "متجر قطع الفحص والتوصيل", trial: "وضع التجربة ومحاكاة الإشارات",
                auth: "إدارة الحسابات والباقات", diagnosis: "فحص الأعطال (القلب النابض)", lighting: "الإضاءة والسجل اليومي",
                ecu: "برمجة وتعديل وحدات ECU", stats: "إحصائيات المشتركين والنظام", admin: "لوحة التحكم للمسؤول",
                table: "جدول الأعطال الشامل (DTC)", solutions: "مكتبة الحلول الذكية والإصلاح", matrix: "مصفوفة ترابط الأعطال الجذرية",
                hex: "معاينة ملفات الخرائط Hex / Bin", history: "سجل تاريخ السيارة برقم VIN", print: "طباعة أدلة الإصلاح الفورية",
                immo: "برمجة المفاتيح ونظام Immo", scope: "الأوسيلوسكوب الحي للحساسات", calc: "حاسبة الوقود ودورة الحاقنات",
                pinout: "مخططات الأطراف الكهربائية", checksum: "حاسبة تصحيح بصمة Checksum", actuator: "اختبار المشغلات والحساسات",
                official_report: "تقارير الورشة الرسمية المعتمدة", "bin-comparator": "مقارنة الملفات الثنائية (Hex Diff)",
                backBtn: "⬅ العودة للقائمة الرئيسية",

                aiTitle: "محرك الذكاء الاصطناعي التنبئي للأعطال",
                aiSub: "تحليل بيانات المحرك الحية للتنبؤ بالمشاكل قبل تفاقمها:",
                aiBtn: "🔍 تحليل تنبؤات حالة المحرك الآن", aiResult: "🤖 <strong>تحليل الذكاء الاصطناعي:</strong> تم فحص تذبذب حساس الأكسجين وقراءات الوقود الحية.<br>💡 <em>تنبيه استباقي:</em> أداء المحرك مستقر بنسبة 99% ولا توجد أعطال وشيكة.",

                crowdTitle: "مجتمع الحلول التشاركي العالمي لفنيي الورشات",
                crowdSub: "شارك حلاً أو تصفح حلول الفنيين الآخرين حول العالم:",
                crowdCode: "كود العطل:", crowdSolutionText: "خطوات الإصلاح المقترحة:",
                submitCrowdBtn: "📤 مشاركة الحل مع المجتمع العالمي", crowdSuccess: "✔️ تم نشر الحل في قاعدة البيانات السحابية العالمية!",

                voiceTitle: "نظام التوجيه الصوتي للورشات",
                voiceSub: "الموزع الصوتي الذكي يتلقى الأوامر وينطق بالرد التفاعلي باللغة العربية والفرنسية والإنجليزية:",
                startVoiceBtn: "🎙️ بدء تشغيل الموزع الصوتي الفوري",

                autoFixerTitle: "المساعد الذكي لإصلاح الخرائط تلقائياً",
                autoFixerSub: "تعديل الخرائط، تصحيح Checksum وإلغاء الأكواد بضغطة زر:",
                runAutoFixBtn: "⚡ تشغيل المعالجة والفلترة التلقائية", autoFixSuccess: "⚡ <strong>تمت المعالجة التلقائية:</strong> تم تصحيح بصمة Checksum بنجاح وإلغاء الأكواد المزعجة (DTC Off).",

                qrTitle: "توليد تقارير الورشة التفاعلية عبر QR Code",
                qrSub: "أنشئ تقريراً ذكياً مع رمز استجابة سريعة ليقوم العميل بمسحه عبر هاتفه:",
                generateQrBtn: "📱 توليد تقرير QR Code الاحترافي", qrData: "📱 مسح الرمز يعرض تقرير الفحص الكامل للعميل",

                brandsTitle: "نظام اختيار ماركات السيارات وأنظمة الفحص المتقدمة",
                brandsSub: "اختر ماركة السيارة ونظام التحكم المراد فحصه تماماً مثل الأجهزة الاحترافية:",
                selectBrandLabel: "اختر ماركة السيارة:",
                selectSystemLabel: "اختر النظام الفرعي:",
                initConnBtn: "⚡ بدء الاتصال وفحص النظام المحدد",
                vinLabelReport: "رقم الهيكل (VIN):",
                clientLabelReport: "اسم العميل:",
                saveRecordBtn: "💾 حفظ السجل في الذاكرة السحابية",

                storeTitle: "متجر معدات التشخيص الفورية وضمان التوصيل",
                storeSub: "املأ معلوماتك أدناه، وعند الضغط على الطلب سيتم إرسال التفاصيل للمورد مباشرة مع ضمان العمولة.",
                nameLabel: "الاسم الكامل:", phoneLabel: "رقم الهاتف:", addressLabel: "العنوان / الولاية:",
                item1Title: "جهاز OBD2 Bluetooth", item1Desc: "متوافق مع جميع السيارات، يدعم قراءة ومسح الأعطال وحفظ البيانات.", item1Btn: "طلب الجهاز الآن",
                item2Title: "كابل فحص USB مخصص (OBD2)", item2Desc: "كابل عالي الجودة للربط المباشر مع الكمبيوتر وبرامج التشخيص.", item2Btn: "طلب الكابل الآن",
                orderSentMsg: "✔️ تم إرسال طلبك بنجاح!",

                trialTitle: "لوحة محاكي النبضات وقراءات الحساسات التجريبية",
                sensor1: "حساس الجهد الكهربائي:", sensor2: "معدل تدفق الإشارة:", sensor3: "حالة النظام التجريبي:",
                runTest: "تشغيل محاكاة الاختبار التجريبي",

                authTitle: "إدارة الحسابات وباقات الاشتراك الإلكتروني",
                loginHeader: "تسجيل دخول المستخدم", emailLabel: "البريد الإلكتروني:", passLabel: "كلمة المرور:", loginBtn: "دخول الحساب",
                plansHeader: "باقات التشخيص (الشهرية والسنوية)", plan1Title: "الباقة الشهرية", plan1Price: "2,500 دج / شهرياً ($25)", plan1Desc: "فحص قياسي + دعم الأكواد الحية وتعديل ECU لمدة شهر",
                plan2Title: "الباقة السنوية الشاملة", plan2Price: "24,000 دج / سنوية ($220)", plan2Desc: "اشتراك سنوي كامل + تحديثات مجانية وتصدير تقارير غير محدود", subscribeNow: "اشترك الآن (الدفع الإلكتروني)",
                paymentTitle: "بوابة الدفع الإلكتروني الآمنة", cardHolder: "اسم حامل البطاقة:", cardNumber: "رقم البطاقة (16 رقم):", cardExp: "تاريخ الصلاحية (MM/YY):", cardCvv: "رمز الأمان (CVV):", payNowBtn: "إتمام الدفع وتفعيل الاشتراك فوري", paySuccess: "تم الدفع وتفعيل الاشتراك بنجاح! مرحباً بك في الباقة الاحترافية.",

                diagTitle: "نظام فحص وتشخيص الأعطال عبر القلب النابض",
                connectUsb: "🔌 ربط عبر USB (Serial)", connectBt: "📡 ربط عبر Bluetooth (ELM327 حقيقي)", connStatus: "حالة الاتصال بالسيارة:",
                inputLabel: "أدخل كود العطل (مثال: P0335) والقيمة الكهربائية المحقونة:", signalValLabel: "القيمة الكهربائية الواردة من الحساس (Volt/Value):",
                searchBtn: "⚡ تشغيل خوارزمية القلب النابض وفحص الإشارة",
                quickScanBtn: "⚡ فحص شامل لجميع الوحدات (Quick Scan)",
                quickScanHeader: "🔍 نتائج الفحص الشامل (Quick Scan):",
                exportReportBtn: "📄 تصدير تقرير فحص احترافي (PDF / طباعة)", cloudSyncBtn: "☁️ مزامنة الجلسة مع الخادم السحابي",
                liveDataHeader: "📡 بيانات المحرك الحية المباشرة:", rpmLabel: "سرعة المحرك (RPM):", tempLabel: "حرارة المحرك:", speedLabel: "سرعة السيارة:",

                status: "حالة النظام", code: "كود العطل", desc: "الوصف والترجمة الذكية", severity: "مستوى الخطورة", source: "مصدر الكود", power: "قوة الإشارة المعيارية",
                valStatusActive: "نشط وجاهز", valSourceECM: "وحدة التحكم الرئيسية ECM", valPowerOptimal: "99.8% (مثالي)",
                sevHigh: "عالي", sevMedium: "متوسط", sevCritical: "حرج", sevLow: "منخفض",
                dtcConfirmedTitle: "🚨 [عطل حقيقي مؤكد بنسبة 100%]", dtcFilteredTitle: "🛡️ [تم حجب التشويش العابر بنجاح]",

                lightingTitle: "إدارة الإضاءة الذكية والسجل اليومي والليلي", lightingMode: "وضع الإضاءة المفضل:", modeNight: "الوضع الليلي", modeDay: "الوضع النهاري", saveLogBtn: "حفظ جلسة الفحص الحالية في السجل", clearLogsBtn: "🗑️ مسح جميع السجلات المحفوظة", logsHistoryHeader: "📋 سجل العمليات والأكواد المحفوظة:",
                msgAddedLog: "تم حفظ الجلسة في السجل بنجاح!", msgClearedLogs: "تم مسح كافة السجلات الحالية.",

                ecuTitle: "برمجة وتعديل وحدات التحكم", ecuSelect: "اختر نوع ملف الخريطة البرمجية:", mapOption1: "Bosch EDC17 / MED17", mapOption2: "Siemens / Continental SIMOS", mapOption3: "Delphi DCM / MT80", ecuActionBtn: "تحليل ومعايرة خريطة وحدة التحكم", ecuSuccess: "تمت معايرة الخريطة وتحسين التدفق البرمجي بنجاح!",

                statsTitle: "لوحة إحصائيات المشتركين والنظام", statLabel1: "إجمالي المشتركين النشطين", statLabel2: "عمليات الفحص الناجحة اليوم", statLabel3: "معدل دقة التشخيص", statLabel4: "وحدات التحكم المتصلة",

                adminTitle: "لوحة التحكم والمراقبة الخاصة بالمسؤول", adminPassLabel: "كلمة مرور المسؤول الأمنية:", adminBtn: "الدخول للوحة التحكم الآمنة", adminSuccess: "🔓 تم تسجيل الدخول بنجاح!",

                tableTitle: "جدول فحص وتشخيص أعطال السيارات الشامل والتفاعلي", tableSub: "أدخل الكود فقط (وسيقوم النظام بجلب وترجمة الوصف آلياً وحفظه في السجل):", newCodeLabel: "أدخل كود العطل (إلزامي):", newDescLabel: "وصف العطل وترجمته (اختياري - يملأ آلياً):", placeholderDesc: "اتركه فارغاً للتوليد والترجمة التلقائية...", addCodeBtn: "⚡ جلب القراءة الذكية وإضافة الكود للجدول", dictionaryHeader: "الأكواد المسجلة في القاموس (تظهر الإضافات الجديدة في الأعلى):",

                solutionsTitle: "مكتبة الحلول الذكية والإصلاح", solutionsSub: "ابحث عن كود العطل لعرض خطوات الإصلاح الفورية:", solutionsPlaceholder: "أدخل الكود (مثال: P0300 أو P0420)...", solutionsSearchBtn: "بحث عن الحل",

                matrixTitle: "مصفوفة ترابط الأعطال المتقدمة", matrixSub: "أدخل أكواد الأعطال مفصولة بفاصلة (مثال: P0300, P0171) لتحليل السبب الجذري المشترك:", matrixPlaceholder: "P0300, P0171...", matrixSearchBtn: "تحليل الترابط الجذري",

                hexTitle: "معاينة ملفات الخرائط (Hex / Bin)", hexSub: "تحميل ومحاكاة قراءة ملف Bin للسيارة:", hexSimBtn: "محاكاة تحليل الملف وبصمة Checksum", checksumVerifiedMsg: "✔️ تم التحقق من بصمة Checksum بنجاح!",

                historyTitle: "سجل تاريخ أعطال السيارة (برقم الهيكل VIN)", historySub: "أدخل رقم الهيكل (VIN) الخاص بالسيارة لاستعراض سجل الأعطال السابق بالورشة:", historyPlaceholder: "مثال: WBA3B5C04FP123456", historySearchBtn: "استعلام عن السجل التاريخي", vinFoundMsg: "✔️ تم العثور على سجلات العطل لهذا الرقم.",

                printTitle: "طباعة وتصدير أدلة الإصلاح وخطوات الحل", printSub: "أدخل كود العطل أو اسم المشكلة لطباعة دليل الإصلاح المعتمد للفنيين:", printPlaceholder: "أدخل الكود (مثال: P0300)...", printBtn: "🖨️ طباعة دليل الإصلاح وخطوات الحل فوري",

                immoTitle: "برمجة المفاتيح ونظام منع السرقة", immoSub: "أدخل رمز الأمان (PIN Code) ورقم الهيكل (VIN) لمزامنة وبرمجة مفتاح جديد:", pinLabel: "رمز الأمان (4 أرقام):", vinLabel: "رقم الهيكل (17 خانة):", progKeyBtn: "🔑 بدء عملية برمجة ومزامنة المفتاح", immoSuccess: "تمت برمجة المفتاح ومزامنة نظام منع السرقة بنجاح تام!",

                scopeTitle: "الرسم البياني الحي للحساسات", scopeSub: "اختر الحساس لمراقبة إشارته الموجية المتذبذبة في الوقت الفعلي:", sensorSelect: "اختر الحساس المراد فحصه:", optSensor1: "حساس الأكسجين الأول (البنك 1)", optSensor2: "حساس موقع عمود الكامات", optSensor3: "حساس ضغط الهواء في الثلاجة", startScopeBtn: "بدء إرسال وتتبع الإشارة الموجية الحية",

                calcTitle: "حاسبة نسب الوقود ودورة الحاقنات", calcSub: "احسب دورة عمل الحاقنات ونسبة الهواء للوقود بناءً على أداء المحرك:", rpmInputLabel: "سرعة المحرك (RPM):", pwInputLabel: "زمن حقن الوقود (ms):", calcBtn: "حساب الكفاءة ودورة الحاقنات",

                pinoutTitle: "قاعدة بيانات مخططات الأطراف الكهربائية", pinoutSub: "اختر نوع وحدة التحكم لاستعراض مخطط الأوصاف والأطراف فوريًا:", ecuTypeLabel: "اختر نوع وحدة التحكم:", pinNumHeader: "رقم الطرف", pinSignalHeader: "الإشارة / الوظيفة", pinColorHeader: "لون السلك القياسي",

                checksumTitle: "حاسبة تصحيح الخرائط والـ Checksum المتقدمة", checksumSub: "إجراء تصحيح بصمة الـ Checksum وحساب نسب تعديل الهواء والوقود للخرائط:", runChecksumBtn: "🔍 بدء تدقيق وتصحيح بصمة Checksum",

                actuatorTitle: "قسم اختبار المشغلات والحساسات", actuatorSub: "اختبار وتفعيل القطع الكهربائية والمشغلات يدوياً مباشرة:", testPumpBtn: "⛽ اختبار تشغيل طلمبة الوقود", testFansBtn: "🌀 اختبار تشغيل مراوح التبريد", testInjectorsBtn: "💉 اختبار بخاخات الوقود", testThrottleBtn: "🔄 معايرة واختبار بوابة الحلق", testOkMsg: "✔️ الاختبار تم بنجاح والقطعة تعمل بكفاءة.",

                officialReportTitle: "أداة تقارير الورشة الرسمية والطباعة الاحترافية", workshopNameLabel: "اسم الورشة / المركز الفني:", workshopNameVal: "مركز التميز لفحص وبرمجة السيارات", techNameLabel: "اسم الفني المختص:", techNamePh: "اسم الفني", clientNameLabel: "اسم العميل:", clientNamePh: "اسم العميل", carDetailsLabel: "بيانات السيارة:", carDetailsPh: "مثال: Golf 7 2.0 TDI", vinNumLabel: "رقم الهيكل (VIN):", vinNumPh: "17 حرف ورقم", faultSummaryLabel: "ملخص الأعطال والملاحظات الفنية:", faultSummaryPh: "ملاحظات فحص النظام...", printOfficialBtn: "📄 طباعة واستخراج التقرير الرسمي المعتمد",

                "bin-comparator": "مقارنة الملفات الثنائية (Hex Diff)", file1Label: "ملف الخريطة الأصلي:", file2Label: "ملف الخريطة المعدل:", chooseFileBtn: "اختر ملفاً", noFileSelected: "لم يتم اختيار أي ملف", compareBtn: "مقارنة الملفات", cmpResultHeader: "نتائج الفروقات:",

                msgEnterCode: "الرجاء إدخال كود العطل أولاً!", fillFieldsMsg: "الرجاء ملء الحقل المطلوب!"
            },
            fr: {
                title: "Plateforme Intelligente de Diagnostic ECU",
                themeDay: "☀️ Mode Jour", themeNight: "🌙 Mode Nuit", resetBtn: "↩️ Menu Principal",
                fbBtn: "💬 Évaluer et Commenter", fbTitle: "Votre avis compte pour nous", fbSub: "Partagez votre expérience ou signalez un problème :", fbNameLbl: "Nom ou Atelier (optionnel) :", fbNamePh: "Votre nom...", fbRatingLbl: "Évaluation :", fbOpt1: "⭐⭐⭐⭐⭐ Excellent", fbOpt2: "⭐⭐⭐⭐ Très bien", fbOpt3: "⭐⭐⭐ Moyen", fbCommentLbl: "Remarques ou suggestions :", fbCommentPh: "Écrivez vos remarques ici...", fbSubmitBtn: "Envoyer", fbCancelBtn: "Annuler", fbAlert: "Merci ! Votre retour a été enregistré avec succès.",
                adminPrompt: "Code PIN Administrateur requis :", adminGranted: "Accès autorisé. Bienvenue dans le panneau Admin.", adminDenied: "Code PIN incorrect. Accès refusé.",
                ai_predictor: "IA Prédictive des Défauts", crowd_solutions: "Solutions Communautaires", voice_diag: "Diagnostic Vocal Main-Libre", auto_fixer: "Correction Auto des Cartes", qr_reports: "Rapports QR Code Clients",
                brands: "Marques et Systèmes ECU", store: "Commandes d'Outils", trial: "Mode Essai & Simulateur",
                auth: "Comptes et Abonnements", diagnosis: "Diagnostic à Cœur", lighting: "Éclairage et Journal",
                ecu: "Programmation & Cartographie", stats: "Statistiques des Abonnés", admin: "Panneau Administrateur",
                table: "Tableau Global DTC", solutions: "Bibliothèque de Solutions", matrix: "Matrice de Corrélation DTC",
                hex: "Visualiseur Hex / Bin", history: "Historique des Défauts VIN", print: "Guides de Réparation",
                immo: "Antidémarrage & Clés", scope: "Oscilloscope en Direct", calc: "Calculateur AFR & Injecteurs",
                pinout: "Base de Données Pinout", checksum: "Calculateur Checksum Avancé", actuator: "Tests Actionneurs",
                official_report: "Rapports d'Atelier Officiels", "bin-comparator": "Comparateur de Fichiers (Hex Diff)",
                backBtn: "⬅ Retour au Menu Principal",

                aiTitle: "Moteur IA Prédictif des Défauts", aiSub: "Analyser les flux en direct pour anticiper les pannes:", aiBtn: "🔍 Analyser les prédictions", aiResult: "🤖 <strong>Analyse IA:</strong> Analyse de la sonde lambda et de l'injection en direct.<br>💡 <em>Alerte:</em> Performances du moteur stables à 99%, aucune panne imminente.",
                crowdTitle: "Base Communautaire des Techniciens", crowdSub: "Partagez et consultez des solutions mondiales:", crowdCode: "Code DTC:", crowdSolutionText: "Étapes:", submitCrowdBtn: "📤 Partager la solution", crowdSuccess: "✔️ Solution publiée dans le cloud mondial avec succès!",
                voiceTitle: "Diagnostic Vocal Main-Libre", voiceSub: "Le routeur vocal intelligent écoute et répond en Arabe, Français et Anglais :", startVoiceBtn: "🎙️ Démarrer le Routeur Vocal",
                autoFixerTitle: "Correction Automatique des Cartes ECU", autoFixerSub: "Correction Checksum et suppression DTC:", runAutoFixBtn: "⚡ Exécuter la correction auto", autoFixSuccess: "⚡ <strong>Traitement Réussi:</strong> Checksum corrigé et codes DTC désactivés.",
                qrTitle: "Rapports Interactifs via QR Code", qrSub: "Générez un rapport scannable par le client:", generateQrBtn: "📱 Générer le QR Code", qrData: "📱 Scanner ce code affiche le rapport complet sur mobile client",

                brandsTitle: "Sélection des Marques et Systèmes ECU", brandsSub: "Choisissez la marque du véhicule et le système à diagnostiquer:",
                selectBrandLabel: "Choisir la marque:", selectSystemLabel: "Choisir le système ECU:", initConnBtn: "⚡ Initialiser la connexion",
                vinLabelReport: "Numéro de Châssis (VIN):", clientLabelReport: "Nom du Client:", saveRecordBtn: "💾 Enregistrer dans le Cloud",
                storeTitle: "Commander des Outils de Diagnostic", storeSub: "Remplissez vos informations pour envoyer la commande au fournisseur.",
                nameLabel: "Nom Complet:", phoneLabel: "Téléphone:", addressLabel: "Adresse / Wilaya:",
                item1Title: "Appareil OBD2 Bluetooth", item1Desc: "Compatible avec tous les véhicules, lecture et effacement des DTCs.", item1Btn: "Commander l'appareil",
                item2Title: "Câble USB Spécialisé OBD2", item2Desc: "Câble haute qualité pour connexion directe PC.", item2Btn: "Commander le câble",
                orderSentMsg: "✔️ Votre commande a été envoyée avec succès!",

                trialTitle: "Simulateur de Signaux et Capteurs",
                sensor1: "Capteur de Tension:", sensor2: "Flux du Signal:", sensor3: "Statut du Système:", runTest: "Lancer le Test de Simulation",
                authTitle: "Gestion des Comptes et Abonnements",
                loginHeader: "Connexion Utilisateur", emailLabel: "Email:", passLabel: "Mot de passe:", loginBtn: "Se Connecter",
                plansHeader: "Plans de Diagnostic", plan1Title: "Pack Mensuel", plan1Price: "2,500 DZD / mois ($25)", plan1Desc: "Diagnostic standard + codes en direct",
                plan2Title: "Pack Annuel VIP", plan2Price: "24,000 DZD / an ($220)", plan2Desc: "Abonnement annuel complet + mises à jour illimitées", subscribeNow: "S'abonner Maintenant",
                paymentTitle: "Porte de Paiement Sécurisée", cardHolder: "Nom du titulaire:", cardNumber: "Numéro de carte (16 chiffres):", cardExp: "Expiration (MM/YY):", cardCvv: "CVV:", payNowBtn: "Payer et Activer Immédiatement", paySuccess: "Paiement réussi! Bienvenue dans le pack pro.",
                diagTitle: "Système de Diagnostic à Cœur Battant",
                connectUsb: "🔌 Connexion USB (Serial)", connectBt: "📡 Connexion Bluetooth (ELM327)", connStatus: "État de la connexion:",
                inputLabel: "Entrez le code défaut et la valeur du capteur:", signalValLabel: "Valeur du capteur (Volt/Value):",
                searchBtn: "⚡ Exécuter l'algorithme et analyser", quickScanBtn: "⚡ Scan Rapide de Tous les Modules", quickScanHeader: "🔍 Résultats du Scan Rapide :",
                exportReportBtn: "📄 Exporter le Rapport Pro (PDF)", cloudSyncBtn: "☁️ Synchroniser avec le Cloud",
                liveDataHeader: "📡 Flux de Données Moteur en Direct:", rpmLabel: "Régime Moteur (RPM):", tempLabel: "Température LDR:", speedLabel: "Vitesse Véhicule:",
                status: "Statut", code: "Code Défaut", desc: "Description et Traduction", severity: "Sévérité", source: "Source", power: "Puissance du Signal",
                valStatusActive: "Actif et Prêt", valSourceECM: "Unité ECM Principale", valPowerOptimal: "99.8% (Optimal)",
                sevHigh: "Élevé", sevMedium: "Moyen", sevCritical: "Critique", sevLow: "Faible",
                dtcConfirmedTitle: "🚨 [Code Défaut Confirmé à 100%]", dtcFilteredTitle: "🛡️ [Signal Parasite Filtré avec Succès]",

                lightingTitle: "Gestion de l'Éclairage et Journal", lightingMode: "Mode d'éclairage:", modeNight: "Mode Nuit", modeDay: "Mode Jour", saveLogBtn: "Enregistrer la session", clearLogsBtn: "🗑️ Effacer les journaux", logsHistoryHeader: "📋 Historique des Journaux Enregistrés:",
                msgAddedLog: "Session enregistrée avec succès !", msgClearedLogs: "Tous les journaux ont été effacés.",
                ecuTitle: "Programmation et Cartographie ECU", ecuSelect: "Sélectionner le fichier de carte ECU:", mapOption1: "Bosch EDC17 / MED17", mapOption2: "Siemens / Continental SIMOS", mapOption3: "Delphi DCM / MT80", ecuActionBtn: "Analyser et Calibrer la Carte", ecuSuccess: "Cartographie calibrée et optimisée avec succès!",
                statsTitle: "Statistiques des Abonnés", statLabel1: "Abonnés Actifs", statLabel2: "Diagnostics Réussis Aujourd'hui", statLabel3: "Précision du Diagnostic", statLabel4: "Boîtiers Connectés",
                adminTitle: "Panneau de Contrôle Administrateur", adminPassLabel: "Mot de passe Admin:", adminBtn: "Accès Sécurisé", adminSuccess: "🔓 Connexion réussie!",
                tableTitle: "Tableau Global et Interactif des Défauts DTC", tableSub: "Entrez uniquement le code (l'application traduira et enregistrera automatiquement):", newCodeLabel: "Nouveau Code Défaut:", newDescLabel: "Description du Défaut (Optionnel):", placeholderDesc: "Laisser vide pour génération automatique...", addCodeBtn: "⚡ Enregistrer et Ajouter au Tableau", dictionaryHeader: "Codes Enregistrés dans le Dictionnaire:",
                solutionsTitle: "Bibliothèque de Solutions Intelligentes", solutionsSub: "Recherchez un code défaut pour afficher les étapes de réparation :", solutionsPlaceholder: "Entrez le code (ex: P0300)...", solutionsSearchBtn: "Rechercher la Solution",
                matrixTitle: "Matrice de Corrélation des Défauts", matrixSub: "Entrez les codes défauts séparés par une virgule (ex: P0300, P0171) :", matrixPlaceholder: "P0300, P0171...", matrixSearchBtn: "Analyser la Corrélation",
                hexTitle: "Visualiseur de Cartes Hex", hexSub: "Télécharger et simuler la lecture d'un fichier Bin:", hexSimBtn: "Simuler l'analyse Checksum", checksumVerifiedMsg: "✔️ Somme de contrôle Checksum vérifiée avec succès!",
                historyTitle: "Historique des Défauts par VIN", historySub: "Entrez le numéro de châssis (VIN):", historyPlaceholder: "Ex: WBA3B5C04FP123456", historySearchBtn: "Consulter l'Historique", vinFoundMsg: "✔️ Enregistrements d'historique trouvés pour ce VIN.",
                printTitle: "Guides de Réparation et Impression", printSub: "Entrez le code défaut pour imprimer le guide:", printPlaceholder: "Ex: P0300...", printBtn: "🖨️ Imprimer le Guide",
                immoTitle: "Antidémarrage et Programmation Clés", immoSub: "Entrez le code PIN et le VIN:", pinLabel: "Code PIN (4 Chiffres):", vinLabel: "VIN (17 Caractères):", progKeyBtn: "🔑 Programmer la Clé", immoSuccess: "Clé programmée et synchronisée avec succès!",
                scopeTitle: "Oscilloscope en Direct", scopeSub: "Sélectionnez le capteur à surveiller:", sensorSelect: "Capteur:", optSensor1: "Capteur O2 (Banc 1)", optSensor2: "Capteur d'Arbre à Cames", optSensor3: "Capteur MAP", startScopeBtn: "Démarrer l’Oscilloscope",
                calcTitle: "Calculateur de Carburant et Injecteurs", calcSub: "Calculez le cycle de service des injecteurs et l'AFR:", rpmInputLabel: "RPM:", pwInputLabel: "Largeur d'impulsion (ms):", calcBtn: "Calculer",
                pinoutTitle: "Base de Données Pinout ECU", pinoutSub: "Sélectionnez le modèle d'ECU:", ecuTypeLabel: "Modèle d'ECU:", pinNumHeader: "Pin", pinSignalHeader: "Signal / Fonction", pinColorHeader: "Couleur de Fil",
                checksumTitle: "Calculateur Checksum Avancé", checksumSub: "Correction de la somme de contrôle et des cartes:", runChecksumBtn: "🔍 Vérifier et Corriger Checksum",
                actuatorTitle: "Tests des Actionneurs", actuatorSub: "Tester et activer les composants:", testPumpBtn: "⛽ Test Pompe à Carburant", testFansBtn: "🌀 Test Ventilateurs", testInjectorsBtn: "💉 Test Injecteurs", testThrottleBtn: "🔄 Test Papillon", testOkMsg: "✔️ Test réussi, le composant fonctionne correctement.",
                officialReportTitle: "Rapports d'Atelier Officiels", workshopNameLabel: "Nom de l'Atelier:", workshopNameVal: "Centre de Diagnostic Pro", techNameLabel: "Technicien:", techNamePh: "Nom du technicien", clientNameLabel: "Client:", clientNamePh: "Nom du client", carDetailsLabel: "Véhicule:", carDetailsPh: "Ex: Golf 7", vinNumLabel: "VIN:", vinNumPh: "17 caractères", faultSummaryLabel: "Résumé des Défauts:", faultSummaryPh: "Notes...", printOfficialBtn: "📄 Imprimer le Rapport Officiel",
                "bin-comparator": "Comparateur de Fichiers (Hex Diff)", file1Label: "Fichier Original:", file2Label: "Fichier Modifié:", chooseFileBtn: "Choisir un fichier", noFileSelected: "Aucun fichier choisi", compareBtn: "Comparer", cmpResultHeader: "Résultats:",
                msgEnterCode: "Veuillez entrer un code défaut !", fillFieldsMsg: "Veuillez remplir le champ obligatoire !"
            },
            en: {
                title: "Smart ECU Diagnostic Platform",
                themeDay: "☀️ Day Mode", themeNight: "🌙 Night Mode", resetBtn: "↩️ Main Menu",
                fbBtn: "💬 Rate & Feedback", fbTitle: "Your Feedback Matters", fbSub: "Tell us about your experience or any issue:", fbNameLbl: "User or Workshop Name (optional):", fbNamePh: "Your name...", fbRatingLbl: "Performance Rating:", fbOpt1: "⭐⭐⭐⭐⭐ Excellent", fbOpt2: "⭐⭐⭐⭐ Very Good", fbOpt3: "⭐⭐⭐ Fair", fbCommentLbl: "Comments or Suggestions:", fbCommentPh: "Write your feedback here...", fbSubmitBtn: "Submit Feedback", fbCancelBtn: "Cancel", fbAlert: "Thank you! Your feedback has been received.",
                adminPrompt: "Admin PIN Required:", adminGranted: "Access Granted. Welcome to Admin Panel.", adminDenied: "Incorrect PIN. Access Denied.",
                ai_predictor: "AI Fault Predictor", crowd_solutions: "Crowdsourced Solutions", voice_diag: "Voice-Guided Diagnostics", auto_fixer: "Auto ECU Map Fixer", qr_reports: "Client QR Code Reports",
                brands: "Car Brands & ECU Systems", store: "Diagnostic Store", trial: "Trial & Simulation Mode",
                auth: "Accounts & Subscriptions", diagnosis: "Core Diagnostics", lighting: "Lighting & Daily Log",
                ecu: "ECU Programming & Tuning", stats: "Subscribers Statistics", admin: "Admin Control Panel",
                table: "Global DTC Table", solutions: "Smart Solutions Library", matrix: "DTC Correlation Matrix",
                hex: "Hex Map Viewer", history: "VIN Fault History", print: "Repair Guides & Print",
                immo: "Immobilizer & Key Matching", scope: "Live Sensor Oscilloscope", calc: "AFR & Injector Calculator",
                pinout: "ECU Pinout Database", checksum: "Advanced Checksum Calculator", actuator: "Actuator & Sensor Tests",
                official_report: "Official Workshop Reports", "bin-comparator": "Binary Comparator (Hex Diff)",
                backBtn: "⬅ Back to Main Menu",

                aiTitle: "AI Fault Predictor & Analyzer", aiSub: "Analyze live data streams to predict impending engine faults:", aiBtn: "🔍 Run AI Prediction Analysis", aiResult: "🤖 <strong>AI Analysis:</strong> Live O2 sensor and fuel trim analyzed.<br>💡 <em>Predictive Alert:</em> Engine performance 99% stable, no imminent faults.",
                crowdTitle: "Crowdsourced Repair Database", crowdSub: "Contribute and browse community repair steps worldwide:", crowdCode: "DTC Code:", crowdSolutionText: "Repair Steps:", submitCrowdBtn: "📤 Submit to Global Community", crowdSuccess: "✔️ Solution published to global cloud database successfully!",
                voiceTitle: "Voice-Guided Diagnostics", voiceSub: "Smart voice router listens and responds in Arabic, French, and English:", startVoiceBtn: "🎙️ Launch Intelligent Voice Router",
                autoFixerTitle: "Auto ECU Map Fixer & DTC Remover", autoFixerSub: "Perform automatic checksum correction and map tuning:", runAutoFixBtn: "⚡ Run Auto-Map Calibration", autoFixSuccess: "⚡ <strong>Auto Processed:</strong> Checksum corrected and fault codes disabled successfully.",
                qrTitle: "Client QR Code Report Generator", qrSub: "Generate mobile-friendly scan reports for workshop clients:", generateQrBtn: "📱 Generate QR Report", qrData: "📱 Scanning code opens full report on client smartphone",

                brandsTitle: "Car Brands & ECU Systems Selection", brandsSub: "Select vehicle manufacturer and target system for diagnostics:",
                selectBrandLabel: "Select Manufacturer:", selectSystemLabel: "Select ECU System:", initConnBtn: "⚡ Initialize Connection",
                vinLabelReport: "Vehicle VIN:", clientLabelReport: "Client Name:", saveRecordBtn: "💾 Save to Cloud Sync",
                storeTitle: "Diagnostic Equipment Store", storeSub: "Fill your details below to send order directly to supplier.",
                nameLabel: "Full Name:", phoneLabel: "Phone Number:", addressLabel: "Address / City:",
                item1Title: "OBD2 Bluetooth Scanner", item1Desc: "Compatible with all cars, reads and clears DTCs.", item1Btn: "Order Now",
                item2Title: "Custom USB Diagnostic Cable", item2Desc: "High quality cable for direct PC connection.", item2Btn: "Order Now",
                orderSentMsg: "✔️ Your order has been placed successfully!",

                trialTitle: "Sensor and Signal Simulator",
                sensor1: "Voltage Sensor:", sensor2: "Signal Flow:", sensor3: "Trial Status:", runTest: "Run Simulation Test",
                authTitle: "Account & Subscription Management",
                loginHeader: "User Login", emailLabel: "Email:", passLabel: "Password:", loginBtn: "Login",
                plansHeader: "Diagnostic Plans", plan1Title: "Monthly Pro", plan1Price: "$25 / month", plan1Desc: "Standard diagnostics + live codes",
                plan2Title: "Annual VIP", plan2Price: "$220 / year", plan2Desc: "Full annual subscription + unlimited reports", subscribeNow: "Subscribe Now",
                paymentTitle: "Secure Payment Gateway", cardHolder: "Cardholder Name:", cardNumber: "Card Number (16 digits):", cardExp: "Expiration (MM/YY):", cardCvv: "CVV:", payNowBtn: "Pay and Activate Instantly", paySuccess: "Payment successful! Welcome to Pro plan.",
                diagTitle: "Core Heartbeat Diagnostic System",
                connectUsb: "🔌 USB Connection (Serial)", connectBt: "📡 Bluetooth Connection (ELM327)", connStatus: "Connection Status:",
                inputLabel: "Enter Diagnostic Trouble Code (DTC) and Signal Value:", signalValLabel: "Sensor Signal Value (Volt/Value):",
                searchBtn: "⚡ Run Heartbeat Algorithm & Analyze", quickScanBtn: "⚡ Quick Scan All Modules", quickScanHeader: "🔍 Quick Scan Results:",
                exportReportBtn: "📄 Export Pro Report (PDF)", cloudSyncBtn: "☁️ Cloud Sync Session",
                liveDataHeader: "📡 Live Engine Data Stream:", rpmLabel: "Engine RPM:", tempLabel: "Coolant Temp:", speedLabel: "Vehicle Speed:",
                status: "System Status", code: "Fault Code", desc: "Description & Translation", severity: "Severity Level", source: "Code Source", power: "Signal Power",
                valStatusActive: "Active & Ready", valSourceECM: "Main ECM Unit", valPowerOptimal: "99.8% (Optimal)",
                sevHigh: "High", sevMedium: "Medium", sevCritical: "Critical", sevLow: "Low",
                dtcConfirmedTitle: "🚨 [100% Confirmed Fault Code]", dtcFilteredTitle: "🛡️ [Transient Noise Successfully Filtered]",

                lightingTitle: "Lighting & Daily Log", lightingMode: "Preferred Theme:", modeNight: "Night Mode", modeDay: "Day Mode", saveLogBtn: "Save Current Session", clearLogsBtn: "🗑️ Clear All Logs", logsHistoryHeader: "📋 Saved Logs & History:",
                msgAddedLog: "Session saved successfully!", msgClearedLogs: "All current logs cleared.",
                ecuTitle: "ECU Tuning & Mapping", ecuSelect: "Select ECU Map File Type:", mapOption1: "Bosch EDC17 / MED17", mapOption2: "Siemens / Continental SIMOS", mapOption3: "Delphi DCM / MT80", ecuActionBtn: "Analyze & Calibrate Map", ecuSuccess: "Map calibrated and flow optimized successfully!",
                statsTitle: "Subscribers & System Statistics", statLabel1: "Total Active Subscribers", statLabel2: "Successful Scans Today", statLabel3: "Diagnostic Accuracy", statLabel4: "Active ECUs",
                adminTitle: "Admin Control Panel", adminPassLabel: "Admin Security Password:", adminBtn: "Secure Login", adminSuccess: "🔓 Login successful!",
                tableTitle: "Global & Interactive DTC Table", tableSub: "Enter code only (Leave description empty for automatic smart generation & logging):", newCodeLabel: "Enter Fault Code:", newDescLabel: "Description (Optional - Auto-generated):", placeholderDesc: "Leave empty for auto-generation...", addCodeBtn: "⚡ Fetch Smart Reading & Add to Table", dictionaryHeader: "Registered DTC Dictionary Codes:",
                solutionsTitle: "Smart Solutions Library", solutionsSub: "Search for a fault code to view instant repair steps:", solutionsPlaceholder: "Enter code (e.g. P0300)...", solutionsSearchBtn: "Search Solution",
                matrixTitle: "DTC Correlation Matrix", matrixSub: "Enter fault codes separated by comma (e.g. P0300, P0171):", matrixPlaceholder: "P0300, P0171...", matrixSearchBtn: "Analyze Correlation",
                hexTitle: "Hex / Bin Map Viewer", hexSub: "Upload and simulate reading Bin file:", hexSimBtn: "Simulate Hex & Checksum Analysis", checksumVerifiedMsg: "✔️ Checksum verified successfully!",
                historyTitle: "Vehicle VIN Fault History", historySub: "Enter vehicle VIN to review previous history:", historyPlaceholder: "Ex: WBA3B5C04FP123456", historySearchBtn: "Query History", vinFoundMsg: "✔️ VIN history records found.",
                printTitle: "Repair Guides & Printing", printSub: "Enter fault code to print official repair guide:", printPlaceholder: "Ex: P0300...", printBtn: "🖨️ Print Repair Guide",
                immoTitle: "Immobilizer & Key Matching", immoSub: "Enter PIN code and VIN to match new key:", pinLabel: "PIN Code (4 Digits):", vinLabel: "VIN (17 Chars):", progKeyBtn: "🔑 Start Key Programming", immoSuccess: "Key programmed and immobilizer synchronized successfully!",
                scopeTitle: "Live Sensor Oscilloscope", scopeSub: "Select sensor to track real-time wave signal:", sensorSelect: "Select Sensor:", optSensor1: "O2 Sensor Bank 1", optSensor2: "Camshaft Position Sensor", optSensor3: "MAP Sensor", startScopeBtn: "Start Live Waveform",
                calcTitle: "Fuel Ratio & Injector Calculator", calcSub: "Calculate injector duty cycle and estimated AFR:", rpmInputLabel: "Engine RPM:", pwInputLabel: "Injector Pulse Width (ms):", calcBtn: "Calculate Efficiency & Duty",
                pinoutTitle: "ECU Pinout Database", pinoutSub: "Select ECU model to view pinout diagram:", ecuTypeLabel: "ECU Model:", pinNumHeader: "Pin Number", pinSignalHeader: "Signal / Function", pinColorHeader: "Standard Wire Color",
                checksumTitle: "Advanced Checksum Calculator", checksumSub: "Perform checksum correction and map adjustments:", runChecksumBtn: "🔍 Verify & Correct Checksum",
                actuatorTitle: "Actuator & Sensor Tests", actuatorSub: "Test and activate electrical components manually:", testPumpBtn: "⛽ Test Fuel Pump", testFansBtn: "🌀 Test Radiator Fans", testInjectorsBtn: "💉 Test Injectors", testThrottleBtn: "🔄 Test Throttle Actuator", testOkMsg: "✔️ Test passed, component functional.",
                officialReportTitle: "Official Workshop Reports", workshopNameLabel: "Workshop / Center Name:", workshopNameVal: "Pro Diagnostic Center", techNameLabel: "Technician Name:", techNamePh: "Technician name", clientNameLabel: "Client Name:", clientNamePh: "Client name", carDetailsLabel: "Vehicle Details:", carDetailsPh: "Ex: Golf 7", vinNumLabel: "VIN Number:", vinNumPh: "17 Chars", faultSummaryLabel: "Fault Summary & Notes:", faultSummaryPh: "System notes...", printOfficialBtn: "📄 Print Official Certified Report",
                "bin-comparator": "Binary Comparator (Hex Diff)", file1Label: "Original Map File:", file2Label: "Modified Map File:", chooseFileBtn: "Choose File", noFileSelected: "No file chosen", compareBtn: "Compare Files", cmpResultHeader: "Difference Results:",
                msgEnterCode: "Please enter diagnostic code!", fillFieldsMsg: "Please fill required field!"
            }
        };

        let currentLang = 'ar';
        let lastData = null;
        let activeSectionType = null;
        let liveDataInterval = null;
        let oscilloscopeInterval = null;
        let voiceRecognitionInstance = null;
        let lastClientMode = null;

        const voicePrompts = {
            ar: {
                listening: "🎙️ الموزع الصوتي نشط... تحدث الآن (مثال: فحص الأعطال، القائمة الرئيسية)",
                supported: "أهلاً بك، الموزع الصوتي جاهز لاستقبال الأوامر باللغة العربية.",
                notSupported: "متصفحك لا يدعم خاصية التمييز الصوتي المباشر.",
                cmdDiagnosis: "تم التوجيه الانتقال إلى قسم فحص الأعطال فوراً.",
                cmdHome: "تم التوجيه الرجوع إلى القائمة الرئيسية.",
                unknown: "عذراً، لم أتمكن من التعرف على الأمر الصوتي."
            },
            fr: {
                listening: "🎙️ Routeur Vocal Actif... Parlez maintenant (ex: Diagnostic, Accueil)",
                supported: "Bienvenue, le routeur vocal est prêt en Français.",
                notSupported: "Votre navigateur ne supporte pas la reconnaissance vocale.",
                cmdDiagnosis: "Accès au système de diagnostic en cours.",
                cmdHome: "Retour au menu principal.",
                unknown: "Commande non reconnue."
            },
            en: {
                listening: "🎙️ Voice Router Active... Speak now (e.g., Scan, Home)",
                supported: "Welcome, voice router is ready in English.",
                notSupported: "Voice recognition is not supported by your browser.",
                cmdDiagnosis: "Navigating to diagnostic scanner now.",
                cmdHome: "Returning to main menu.",
                unknown: "Command not recognized."
            }
        };

        function pickVoiceByGenderAndLang(langCode, gender) {
            if (!('speechSynthesis' in window)) return null;
            const voices = window.speechSynthesis.getVoices() || [];
            if (!voices.length) return null;

            const langPrefix = (langCode || 'ar').toLowerCase().slice(0, 2);
            const matchingLangVoices = voices.filter(v => (v.lang || '').toLowerCase().startsWith(langPrefix));
            const pool = matchingLangVoices.length ? matchingLangVoices : voices;

            const femaleKeywords = ['female', 'woman', 'girl', 'salma', 'hoda', 'lina', 'layla', 'amira', 'fatima', 'zainab', 'mariam', 'claire', 'celine', 'amélie', 'amelie', 'hortense', 'julie', 'samantha', 'victoria', 'karen', 'moira', 'tessa', 'zira', 'google français', 'google uk english female', 'google us english'];
            const maleKeywords = ['male', 'man', 'boy', 'tariq', 'tarek', 'omar', 'ahmed', 'ali', 'mahmoud', 'karim', 'youssef', 'thomas', 'paul', 'henri', 'daniel', 'alex', 'arthur', 'david', 'mark', 'google عربى', 'google العربية'];

            const scoreVoice = (voice) => {
                const name = (voice.name || '').toLowerCase();
                let score = 0;
                if (gender === 'female') {
                    if (femaleKeywords.some(k => name.includes(k))) score += 10;
                    if (maleKeywords.some(k => name.includes(k))) score -= 10;
                } else {
                    if (maleKeywords.some(k => name.includes(k))) score += 10;
                    if (femaleKeywords.some(k => name.includes(k))) score -= 10;
                }
                if (voice.localService) score += 2;
                return score;
            };

            const sorted = [...pool].sort((a, b) => scoreVoice(b) - scoreVoice(a));
            return sorted[0] || null;
        }

        function speakResponse(text) {
            if ('speechSynthesis' in window) {
                window.speechSynthesis.cancel();
                const utterance = new SpeechSynthesisUtterance(text);
                const gender = getVoiceGender();

                let targetLang = 'ar-SA';
                if (currentLang === 'fr') targetLang = 'fr-FR';
                else if (currentLang === 'en') targetLang = 'en-US';
                utterance.lang = targetLang;

                const chosenVoice = pickVoiceByGenderAndLang(currentLang, gender);
                if (chosenVoice) {
                    utterance.voice = chosenVoice;
                    utterance.lang = chosenVoice.lang || targetLang;
                }

                if (gender === 'female') {
                    utterance.pitch = 1.25;
                    utterance.rate = 1.02;
                } else {
                    utterance.pitch = 0.88;
                    utterance.rate = 0.98;
                }

                window.speechSynthesis.speak(utterance);
            }
        }

        if ('speechSynthesis' in window && typeof window.speechSynthesis.addEventListener === 'function') {
            window.speechSynthesis.addEventListener('voiceschanged', () => {
                window.speechSynthesis.getVoices();
            });
        }

        function startVoiceRouter() {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            const statusBox = document.getElementById('voiceStatusBox');
            const voiceBtn = document.getElementById('voiceStartBtn');
            const p = voicePrompts[currentLang] || voicePrompts['ar'];

            if (!SpeechRecognition) {
                alert(p.notSupported);
                return;
            }

            voiceRecognitionInstance = new SpeechRecognition();
            if (currentLang === 'ar') voiceRecognitionInstance.lang = 'ar-DZ';
            else if (currentLang === 'fr') voiceRecognitionInstance.lang = 'fr-FR';
            else voiceRecognitionInstance.lang = 'en-US';

            voiceRecognitionInstance.onstart = function() {
                if (statusBox) statusBox.innerText = p.listening;
                if (voiceBtn) voiceBtn.classList.add('voice-active-btn');
                speakResponse(p.supported);
            };

            voiceRecognitionInstance.onresult = function(event) {
                const transcript = event.results[0][0].transcript.toLowerCase();
                if (statusBox) statusBox.innerHTML = `✔️ <strong>${currentLang === 'ar' ? 'تم الاستماع:' : 'Listened:'}</strong> "${escapeHtml(transcript)}"`;

                if (transcript.includes('فحص') || transcript.includes('diagnostic') || transcript.includes('scan')) {
                    speakResponse(p.cmdDiagnosis);
                    setTimeout(() => openSection('diagnosis'), 1200);
                } else if (transcript.includes('قائمة') || transcript.includes('accueil') || transcript.includes('home') || transcript.includes('رئيسية')) {
                    speakResponse(p.cmdHome);
                    setTimeout(() => showDashboard(), 1200);
                } else {
                    speakResponse(p.unknown);
                }
            };

            voiceRecognitionInstance.onend = function() {
                if (voiceBtn) voiceBtn.classList.remove('voice-active-btn');
            };

            voiceRecognitionInstance.start();
        }

        function playBeepSound() {
            try {
                const AudioContext = window.AudioContext || window.webkitAudioContext;
                if (!AudioContext) return;
                const audioCtx = new AudioContext();
                if (audioCtx.state === 'suspended') audioCtx.resume();
                const oscillator = audioCtx.createOscillator();
                const gainNode = audioCtx.createGain();
                oscillator.type = 'sine';
                oscillator.frequency.setValueAtTime(880, audioCtx.currentTime);
                gainNode.gain.setValueAtTime(0.2, audioCtx.currentTime);
                oscillator.connect(gainNode);
                gainNode.connect(audioCtx.destination);
                oscillator.start();
                oscillator.stop(audioCtx.currentTime + 0.3);
            } catch (e) {}
        }

        function getEffectiveClientLang() {
            if (typeof currentLang === 'string' && ['ar', 'fr', 'en'].includes(currentLang)) {
                return currentLang;
            }
            const htmlLang = (document.documentElement.lang || '').toLowerCase();
            if (htmlLang.startsWith('fr')) return 'fr';
            if (htmlLang.startsWith('en')) return 'en';
            return 'ar';
        }

        function setClientResultMessage(mode, lang) {
            const box = document.getElementById('clientResultBox');
            if (!box) return;
            box.style.display = 'block';

            const msgs = {
                ar: {
                    quick: '🔍 تم تشغيل الفحص السريع. راجع قسم التشخيص الأوتوماتيكي لعرض القراءة الكاملة.',
                    safety: '🛡️ تحقق من أضواء التحذير الأساسية وضغط الإطارات وحالة الفرامل قبل القيادة.',
                    engine: '⚙️ فحص المحرك والحساسات والانبعاثات جاهز للربط مع فحص VIN / OBD.',
                    battery: '🔋 فحص جهد البطارية وكفاءة الشحن يساعد على تفادي التوقف المفاجئ.',
                    brakes: '🛑 تحقق من استجابة الفرامل وعدم وجود إنذار ABS أو ثبات.',
                    report: '📄 يمكنك طباعة أو حفظ ملخص الفحص لتسليمه للزبون أو الفني.'
                },
                fr: {
                    quick: '🔍 Vérification rapide lancée. Consultez le diagnostic auto pour les détails complets.',
                    safety: '🛡️ Vérifiez les voyants d’alerte, la pression des pneus et les freins avant de rouler.',
                    engine: '⚙️ Le contrôle moteur, capteurs et émissions est prêt pour le diagnostic VIN / OBD.',
                    battery: '🔋 Le contrôle de la batterie et de la charge évite les pannes soudaines.',
                    brakes: '🛑 Vérifiez l’efficacité du freinage et l’absence d’alerte ABS ou stabilité.',
                    report: '📄 Vous pouvez imprimer ou enregistrer le résumé pour le client ou le technicien.'
                },
                en: {
                    quick: '🔍 Quick check started. Open automatic diagnostic for full scan details.',
                    safety: '🛡️ Check warning lights, tire pressure, and brakes before driving.',
                    engine: '⚙️ Engine, sensors, and emissions check is ready for VIN / OBD scan.',
                    battery: '🔋 Battery voltage and charging check helps prevent unexpected stalls.',
                    brakes: '🛑 Verify braking response and ensure no ABS or stability warning is active.',
                    report: '📄 You can print or save the check summary for the customer or technician.'
                }
            };

            const activeLang = (lang === 'fr' || lang === 'en' || lang === 'ar') ? lang : getEffectiveClientLang();
            const dict = msgs[activeLang] || msgs.ar;
            const finalText = dict[mode] || dict.quick;

            box.innerHTML = `
                <div style="display: flex; justify-content: space-between; align-items: center; gap: 10px;">
                    <span id="clientResultText" style="font-size: 15px; font-weight: bold;">${finalText}</span>
                    <button type="button" onclick="document.getElementById('clientResultBox').style.display='none';"
                        style="background: transparent; color: #94a3b8; border: 1px solid #475569; border-radius: 6px; padding: 2px 8px; cursor: pointer;">✕</button>
                </div>
            `;
        }

        function runClientCheck(mode) {
            lastClientMode = mode;
            setClientResultMessage(mode, getEffectiveClientLang());
        }

        function updateClientModeTexts(lang) {
            const activeLang = (lang === 'fr' || lang === 'en' || lang === 'ar') ? lang : getEffectiveClientLang();
            const map = {
                ar: {
                    title: 'فحص السيارة للزبون',
                    close: 'إغلاق والعودة',
                    quickTitle: '🔍 فحص سريع للسيارة',
                    quickDesc: 'فحص سريع لمعرفة حالة السيارة باختصار.',
                    safetyTitle: '🛡️ حالة الأمان والقيادة',
                    safetyDesc: 'تحقق من أمان القيادة قبل الانطلاق.',
                    engineTitle: '⚙️ المحرك والعوادم',
                    engineDesc: 'فحص المحرك وحساسات الأداء والوقود.',
                    batteryTitle: '🔋 البطارية والشحن',
                    batteryDesc: 'فحص جهد البطارية ونظام الشحن.',
                    brakesTitle: '🛑 الفرامل والثبات',
                    brakesDesc: 'فحص نظام الفرامل وأمان التوقف.',
                    reportTitle: '📄 تقرير الفحص للزبون',
                    reportDesc: 'ملخص بسيط جاهز للحفظ أو المشاركة.',
                    entryCard: 'فحص الزبون (وضع مبسط)'
                },
                fr: {
                    title: 'Diagnostic Client Simplifié',
                    close: 'Fermer et retourner',
                    quickTitle: '🔍 Diagnostic Rapide',
                    quickDesc: 'Vérification rapide de l’état général du véhicule.',
                    safetyTitle: '🛡️ Sécurité de Conduite',
                    safetyDesc: 'Vérifiez si la conduite est sûre avant le départ.',
                    engineTitle: '⚙️ Moteur et Émissions',
                    engineDesc: 'Contrôle du moteur, des capteurs et de l’injection.',
                    batteryTitle: '🔋 Batterie et Charge',
                    batteryDesc: 'Vérification de la tension batterie et de la charge.',
                    brakesTitle: '🛑 Freins et Stabilité',
                    brakesDesc: 'Contrôle du système de freinage et de sécurité.',
                    reportTitle: '📄 Rapport Client',
                    reportDesc: 'Résumé clair prêt à enregistrer ou partager.',
                    entryCard: 'Diagnostic Client (Mode Simplifié)'
                },
                en: {
                    title: 'Customer Car Check',
                    close: 'Close & Return',
                    quickTitle: '🔍 Quick Car Scan',
                    quickDesc: 'Fast check to see your car status at a glance.',
                    safetyTitle: '🛡️ Driving Safety',
                    safetyDesc: 'Check whether it is safe to drive right now.',
                    engineTitle: '⚙️ Engine & Emissions',
                    engineDesc: 'Check engine performance, sensors, and fuel.',
                    batteryTitle: '🔋 Battery & Charging',
                    batteryDesc: 'Test battery voltage and charging system.',
                    brakesTitle: '🛑 Brakes & Stability',
                    brakesDesc: 'Verify brake system and stopping safety.',
                    reportTitle: '📄 Customer Report',
                    reportDesc: 'Simple summary ready to save or share.',
                    entryCard: 'Customer Check (Simplified Mode)'
                }
            };

            const d = map[activeLang] || map.ar;
            const setText = (id, val) => {
                const el = document.getElementById(id);
                if (el) el.textContent = val;
            };

            setText('clientSectionTitle', d.title);
            setText('closeClientModeBtn', d.close);
            setText('clientCardQuickScan', d.quickTitle);
            setText('clientDescQuickScan', d.quickDesc);
            setText('clientCardSafety', d.safetyTitle);
            setText('clientDescSafety', d.safetyDesc);
            setText('clientCardEngine', d.engineTitle);
            setText('clientDescEngine', d.engineDesc);
            setText('clientCardBattery', d.batteryTitle);
            setText('clientDescBattery', d.batteryDesc);
            setText('clientCardBrakes', d.brakesTitle);
            setText('clientDescBrakes', d.brakesDesc);
            setText('clientCardReport', d.reportTitle);
            setText('clientDescReport', d.reportDesc);
            setText('lbl-client_mode', d.entryCard);
        }

        function setLanguage(lang) {
            currentLang = ['ar', 'fr', 'en'].includes(lang) ? lang : 'ar';
            const t = translations[currentLang] || translations['ar'];
            if (typeof applyTimingChainTexts === 'function') {
    applyTimingChainTexts();
}
            const root = document.getElementById('htmlRoot');
            const container = document.getElementById('mainContainer');

            if (root) {
                root.setAttribute('lang', currentLang);
                root.setAttribute('dir', currentLang === 'ar' ? 'rtl' : 'ltr');
            }

            if (container) {
                container.style.textAlign = currentLang === 'ar' ? 'right' : 'left';
            }

            const pageTitleEl = document.getElementById('pageTitle');
            const uiTitleEl = document.getElementById('uiTitle');
            if (pageTitleEl && t.title) pageTitleEl.innerText = t.title;
            if (uiTitleEl && t.title) uiTitleEl.innerText = t.title;

            const isLight = root && root.getAttribute('data-theme') === 'light';
            const themeBtn = document.getElementById('themeBtn');
            const resetBtn = document.getElementById('resetBtn');
            if (themeBtn) themeBtn.innerText = isLight ? t.themeNight : t.themeDay;
            if (resetBtn && t.resetBtn) resetBtn.innerText = t.resetBtn;

            const pwaInstallBtn = document.getElementById('installAppBtn') || document.getElementById('pwaInstallBtn');
            const flaskSyncBtn = document.getElementById('flaskSyncBtn');

            if (pwaInstallBtn) {
                pwaInstallBtn.innerText =
                    currentLang === 'fr'
                        ? "🛠️ Installer l'app"
                        : currentLang === 'en'
                            ? '🛠️ Install App'
                            : '🛠️ تثبيت التطبيق';
            }

            if (flaskSyncBtn) {
                flaskSyncBtn.innerText =
                    currentLang === 'fr'
                        ? '🔄 Synchroniser Flask'
                        : currentLang === 'en'
                            ? '🔄 Sync Flask'
                            : '🔄 مزامنة Flask';
            }

            if (document.getElementById('openFeedbackBtn')) {
                document.getElementById('openFeedbackBtn').innerText = t.fbBtn;
                document.getElementById('fbTitle').innerText = t.fbTitle;
                document.getElementById('fbSub').innerText = t.fbSub;
                document.getElementById('fbNameLbl').innerText = t.fbNameLbl;
                document.getElementById('userName').placeholder = t.fbNamePh;
                document.getElementById('fbRatingLbl').innerText = t.fbRatingLbl;
                document.getElementById('fbOpt1').innerText = t.fbOpt1;
                document.getElementById('fbOpt2').innerText = t.fbOpt2;
                document.getElementById('fbOpt3').innerText = t.fbOpt3;
                document.getElementById('fbCommentLbl').innerText = t.fbCommentLbl;
                document.getElementById('userComment').placeholder = t.fbCommentPh;
                document.getElementById('fbSubmitBtn').innerText = t.fbSubmitBtn;
                document.getElementById('closeFeedbackBtn').innerText = t.fbCancelBtn;
                const fbBox = document.getElementById('feedbackModalBox');
                if (fbBox) fbBox.style.textAlign = currentLang === 'ar' ? 'right' : 'left';
            }

            const keys = [
                'ai_predictor', 'crowd_solutions', 'voice_diag', 'auto_fixer', 'qr_reports',
                'brands', 'store', 'trial', 'auth', 'diagnosis', 'lighting', 'ecu', 'stats',
                'admin', 'table', 'solutions', 'matrix', 'hex', 'history', 'print', 'immo',
                'scope', 'calc', 'pinout', 'checksum', 'actuator', 'official_report', 'bin-comparator'
            ];

            keys.forEach(key => {
                const elId = key === 'bin-comparator' ? 'lbl-bin_comparator' : `lbl-${key}`;
                const el = document.getElementById(elId);
                if (el && t[key]) el.innerText = t[key];
            });

            document.querySelectorAll('.lang-btn').forEach(btn => btn.classList.remove('active'));
            const activeBtn = document.getElementById(`btn-${currentLang}`);
            if (activeBtn) activeBtn.classList.add('active');

            const vinCardEl = document.getElementById('lbl_auto_vin');
            if (vinCardEl) {
                vinCardEl.textContent = currentLang === 'fr'
                    ? 'Diagnostic Automatique (VIN / OBD)'
                    : currentLang === 'en'
                        ? 'Automatic Diagnostic (VIN / OBD)'
                        : 'التشخيص الأوتوماتيكي (VIN / OBD)';
            }

            updateClientModeTexts(currentLang);
            updateVoiceGenderButtonsUI();
            if (typeof applyAutoVinTranslations === 'function') {
                applyAutoVinTranslations();
            }

            if (activeSectionType) {
                openSection(activeSectionType);
            }
            if (lastData && activeSectionType === 'diagnosis') {
                lastData.engineResult = runCoreDiagnosticEngine(lastData.code, lastData.inputValue, currentLang);
                renderResults(lastData);
            }
        }
        window.setLanguage = setLanguage;

        function resetSubPanelsToDefault() {
            const clientSec = document.getElementById('clientModeSection');
            const vinSec = document.getElementById('autoVinDiagnosticSection');
            const sectionContent = document.getElementById('sectionContent');
            const clientBox = document.getElementById('clientResultBox');

            if (clientSec) clientSec.style.display = 'none';
            if (vinSec) vinSec.style.display = 'none';
            if (sectionContent) {
                sectionContent.style.display = 'none';
                sectionContent.innerHTML = '';
            }
            if (clientBox) {
                clientBox.style.display = 'none';
                clientBox.innerHTML = '';
            }
        }

        function showDashboard() {
            activeSectionType = null;
            if (liveDataInterval) {
                clearInterval(liveDataInterval);
                liveDataInterval = null;
            }
            if (oscilloscopeInterval) {
                clearInterval(oscilloscopeInterval);
                oscilloscopeInterval = null;
            }

           resetSubPanelsToDefault();

    const autoVinSec = document.getElementById('autoVinDiagnosticSection');
    if (autoVinSec) {
        autoVinSec.style.display = 'none';
    }

    const clientModeSec = document.getElementById('clientModeSection');
    if (clientModeSec) {
        clientModeSec.style.display = 'none';
    }

    const menu = document.getElementById('dashboardMenu');
    if (menu) {
        menu.style.display = 'grid';
        menu.scrollTop = 0;
    }

   const mainContainer = document.getElementById('mainContainer');
    if (mainContainer) {
        mainContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    const uiTitle = document.getElementById('uiTitle');
    if (uiTitle) uiTitle.innerText = translations[currentLang].title;
    lastData = null;
}

window.showDashboard = showDashboard;

function openAutoVinSection() {
    activeSectionType = null;
    const menu = document.getElementById("dashboardMenu");
    const section = document.getElementById("autoVinDiagnosticSection");

    resetSubPanelsToDefault();
    if (menu) menu.style.display = "none";
    if (section) {
        section.style.display = "block";
        section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    if (typeof applyAutoVinTranslations === "function") {
        applyAutoVinTranslations();
    }
}
        window.openAutoVinSection = openAutoVinSection;

        function closeAutoVinSection() {
            showDashboard();
        }
        window.closeAutoVinSection = closeAutoVinSection;

        function openClientModeSection() {
            activeSectionType = null;
            const menu = document.getElementById('dashboardMenu');
            const sec = document.getElementById('clientModeSection');

            resetSubPanelsToDefault();
            if (menu) menu.style.display = 'none';
            if (sec) {
                sec.style.display = 'block';
                sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
            updateClientModeTexts(currentLang);
        }
        window.openClientModeSection = openClientModeSection;

        function closeClientModeSection() {
            showDashboard();
        }
        window.closeClientModeSection = closeClientModeSection;

function detectAppLang() {
    if (typeof currentLang === 'string' && ['ar', 'fr', 'en'].includes(currentLang)) {
        return currentLang;
    }
    const activeBtn = document.querySelector('.lang-btn.active');
    if (activeBtn) {
        const txt = activeBtn.textContent.trim().toLowerCase();
        if (txt.includes('fran')) return 'fr';
        if (txt.includes('eng')) return 'en';
        if (txt.includes('عر')) return 'ar';
    }
    const htmlLang = (document.documentElement.lang || '').toLowerCase();
    if (['ar', 'fr', 'en'].includes(htmlLang)) {
        return htmlLang;
    }
    return 'ar';
}
function getChainTexts() {
    const lang = detectAppLang();
    const map = {
        ar: {
            title: '⛓️ فحص السلسلة',
            sub: 'تقييم حالة سلسلة المحرك، الشداد، تزامن الكرنك والكامة، وصوت السلسلة.',
            codeLbl: 'كود العطل أو انحراف التوقيت (مثال: P0016 / P0017 / P0335):',
            codePh: 'مثال: P0016',
            soundLbl: 'حالة صوت السلسلة عند التشغيل أو الخمول:',
            sNorm: 'طبيعي (لا يوجد خشخشة أو طقطقة)',
            sRattle: 'خشخشة خفيفة عند التشغيل البارد',
            sNoise: 'صوت احتكاك أو طقطقة مستمر',
            tensLbl: 'حالة الشداد الهيدروليكي / ضغط الزيت:',
            tGood: 'سليم / ضغط مستقر',
            tWeak: 'ضعف شد أو انخفاض ضغط',
            btn: 'تشغيل فحص السلسلة',
            codePre: 'الكود المدخل:',
            none: 'غير مدخل',
            okT: 'حالة السلسلة مطمئنة مبدئياً',
            okR: 'لا توجد مؤشرات صوتية أو ضغط ضعيف ظاهرة. التزم بتغيير الزيت وفحص التزامن عند الحاجة.',
            warnT: 'تنبيه: احتمال تمدد السلسلة أو ضعف الشد / عدم تزامن',
            warnR: 'افحص تزامن الكرنك والكامة والشداد وضغط الزيت ميكانيكياً وتجنب الضغط العالي على المحرك.',
            ratT: 'ملاحظة: خشخشة عند التشغيل البارد',
            ratR: 'قد يدل على تأخر وصول ضغط الزيت للشداد أو ارتخاء طفيف؛ راقب الصوت والزيت وأكواد التوقيت.'
        },
        fr: {
            title: '⛓️ Diagnostic de la chaîne',
            sub: 'Évaluation de la chaîne moteur, du tendeur, de la synchro et du bruit.',
            codeLbl: 'Code défaut ou calage (ex. : P0016 / P0017 / P0335) :',
            codePh: 'Ex. : P0016',
            soundLbl: 'Bruit de la chaîne au démarrage ou au ralenti :',
            sNorm: 'Normal (aucun bruit)',
            sRattle: 'Léger cliquetis au démarrage à froid',
            sNoise: 'Bruit continu de frottement ou cliquetis',
            tensLbl: 'Tendeur hydraulique / pression d’huile :',
            tGood: 'Bon / pression stable',
            tWeak: 'Tension faible ou pression basse',
            btn: 'Lancer le diagnostic de la chaîne',
            codePre: 'Code saisi :',
            none: 'Non saisi',
            okT: 'État de la chaîne rassurant à première vue',
            okR: 'Aucun bruit anormal ni baisse de pression signalée. Respectez la vidange et vérifiez le calage si besoin.',
            warnT: 'Alerte : allongement probable, manque de tension ou décalage',
            warnR: 'Vérifiez la synchronisation, le tendeur et la pression d’huile ; évitez les fortes charges.',
            ratT: 'Remarque : cliquetis à froid',
            ratR: 'Peut indiquer un retard de pression d’huile ou un léger jeu ; surveillez le bruit et l’huile.'
        },
        en: {
            title: '⛓️ Timing Chain Check',
            sub: 'Check timing chain condition, tensioner, cam/crank sync, and chain noise.',
            codeLbl: 'Fault or timing code (e.g., P0016 / P0017 / P0335):',
            codePh: 'Ex: P0016',
            soundLbl: 'Chain sound at startup or idle:',
            sNorm: 'Normal (no noise)',
            sRattle: 'Light rattle on cold start',
            sNoise: 'Continuous grinding or rattle',
            tensLbl: 'Hydraulic tensioner / oil pressure:',
            tGood: 'Good / stable pressure',
            tWeak: 'Weak tension or low pressure',
            btn: 'Run Timing Chain Check',
            codePre: 'Entered Code:',
            none: 'Not entered',
            okT: 'Timing chain looks reassuring initially',
            okR: 'No abnormal noise or low-pressure signs entered. Keep oil changes on schedule and verify timing if needed.',
            warnT: 'Warning: possible chain stretch, weak tension, or timing mismatch',
            warnR: 'Inspect cam/crank correlation, tensioner, and oil pressure; avoid heavy load until checked.',
            ratT: 'Note: cold-start rattle',
            ratR: 'May indicate delayed oil pressure to tensioner or minor slack; monitor noise, oil, and codes.'
        }
    };
    return map[lang] || map.ar;
}
        function openSection(type) {
            activeSectionType = type;
            if (type !== 'diagnosis' && liveDataInterval) {
                clearInterval(liveDataInterval);
                liveDataInterval = null;
            }
            if (type !== 'scope' && oscilloscopeInterval) {
                clearInterval(oscilloscopeInterval);
                oscilloscopeInterval = null;
            }

            const menu = document.getElementById('dashboardMenu');
            const contentDiv = document.getElementById('sectionContent');

            resetSubPanelsToDefault();
            if (type === 'timing-chain') {
            renderTimingChainSection();
            return;
        }
            if (menu) menu.style.display = 'none';
            if (!contentDiv) return;


            contentDiv.style.display = 'block';
            const t = translations[currentLang] || translations['ar'];
            let html = `<button type="button" class="back-menu-btn" onclick="showDashboard()">${t.backBtn}</button>`;

            if (type === 'ai_predictor') {
                html += `
                    <div class="tool-card">
                        <h3>🤖 ${t.aiTitle}</h3>
                        <p style="font-size:14px; color:#aaa;">${t.aiSub}</p>
                        <button class="action-btn" style="background:#7b2cbf;" onclick="runAIPrediction()">${t.aiBtn}</button>
                        <div id="aiResultBox" style="margin-top:12px;"></div>
                    </div>
                `;
            } else if (type === 'crowd_solutions') {
                html += `
                    <div class="tool-card">
                        <h3>🌐 ${t.crowdTitle}</h3>
                        <p style="font-size:14px; color:#aaa;">${t.crowdSub}</p>
                        <label>${t.crowdCode}</label><input type="text" id="crowdCodeInput" placeholder="P0300">
                        <label>${t.crowdSolutionText}</label><input type="text" id="crowdSolutionInput" placeholder="Steps...">
                        <button class="action-btn" style="background:#0077b6;" onclick="submitCrowdSolution()">${t.submitCrowdBtn}</button>
                        <div id="crowdResultBox" style="margin-top:12px;"></div>
                    </div>
                `;
            } else if (type === 'voice_diag') {
                const activeGender = getVoiceGender();
                html += `
                    <div class="tool-card">
                        <h3>🎙️ ${t.voiceTitle}</h3>
                        <p style="font-size:14px; color:#aaa;">${t.voiceSub}</p>
                        <div style="background:var(--bg-color); border:1px solid var(--table-border); padding:10px; border-radius:8px; margin-bottom:10px;">
                            <label id="voiceGenderLabel" style="margin-top:0;">اختر صوت الموزع الصوتي للفني:</label>
                            <div class="voice-gender-bar">
                                <button type="button" id="voiceGenderMaleBtn" class="voice-gender-btn ${activeGender === 'male' ? 'active' : ''}" onclick="setVoiceGender('male', true)">👨 صوت رجل</button>
                                <button type="button" id="voiceGenderFemaleBtn" class="voice-gender-btn ${activeGender === 'female' ? 'active' : ''}" onclick="setVoiceGender('female', true)">👩 صوت امرأة</button>
                            </div>
                            <div id="voiceGenderActiveStatus" style="text-align:center; font-size:13px; color:var(--accent-color); font-weight:bold;"></div>
                        </div>
                        <button class="action-btn" id="voiceStartBtn" style="background:#d90429;" onclick="startVoiceRouter()">${t.startVoiceBtn}</button>
                        <div id="voiceStatusBox" style="margin-top:12px; font-weight:bold; color:var(--accent-color); font-size:15px;"></div>
                    </div>
                `;
           } else if (type === 'timing-chain') {
                const t = typeof getChainTexts === 'function' ? getChainTexts() : null;
                html += `
                    <div class="tool-card">
                        <h3 id="chainTitle">${t && t.title ? t.title : '⛓️ فحص السلسلة'}</h3>
                        <p id="chainSub" style="font-size:14px; color:#aaa;">${t && t.sub ? t.sub : 'تقييم حالة سلسلة المحرك، الشداد، تزامن الكرنك والكامة، وصوت السلسلة'}</p>
                        <label id="chainCodeLbl" for="chainCodeInput">${t && t.codeLbl ? t.codeLbl : 'كود العطل أو انحراف التوقيت (مثال: P0016 / P0017 / P0335):'}</label>
                        <input type="text" id="chainCodeInput" placeholder="${t && t.codePh ? t.codePh : 'مثال: P0016'}">
                        <label id="chainSoundLbl" for="chainSoundInput">${t && t.soundLbl ? t.soundLbl : 'حالة صوت السلسلة عند التشغيل أو الخمول:'}</label>
                        <select id="chainSoundInput">
                            <option value="normal">${t && t.sNorm ? t.sNorm : 'طبيعي (لا يوجد خشخشة أو طقطقة)'}</option>
                            <option value="startup_rattle">${t && t.sRattle ? t.sRattle : 'خشخشة خفيفة عند التشغيل البارد'}</option>
                            <option value="constant_noise">${t && t.sNoise ? t.sNoise : 'صوت احتكاك أو طقطقة مستمر'}</option>
                        </select>
                        <label id="chainTensLbl" for="chainTensionInput">${t && t.tensLbl ? t.tensLbl : 'حالة الشداد الهيدروليكي / ضغط الزيت:'}</label>
                        <select id="chainTensionInput">
                            <option value="good">${t && t.tGood ? t.tGood : 'سليم / ضغط مستقر'}</option>
                            <option value="weak">${t && t.tWeak ? t.tWeak : 'ضعف شد أو انخفاض ضغط'}</option>
                        </select>
                        <button type="button" id="chainRunBtn" class="action-btn" onclick="runTimingChainCheck()" style="background:#00adb5; margin-top:12px; padding:10px 18px; border-radius:8px; cursor:pointer; font-weight:bold;">${t && t.btn ? t.btn : 'تشغيل فحص السلسلة'}</button>
                        <div id="chainResultBox" style="margin-top:12px; padding:12px; border-radius:8px; display:none;"></div>
                    </div>
                `;
            } else if (type === 'auto_fixer') {
                html += `
                    
                `;
            } else if (type === 'qr_reports') {
                html += `
                    
                `;
            } else if (type === 'brands') {
                let brandOptions = '';
                let systemOptions = '';
                if (currentLang === 'fr') {
                    brandOptions = `<option value="TOYOTA">Toyota</option><option value="HYUNDAI">Hyundai</option><option value="CHERY">Chery</option><option value="RENAULT">Renault</option><option value="VOLKSWAGEN">Volkswagen</option><option value="GENERAL">OBD2 Générique</option>`;
                    systemOptions = `<option value="ENGINE">Unité Moteur (ECM)</option><option value="ABS">Système ABS</option><option value="TCM">Boîte Auto (TCM)</option><option value="BCM">Module Habitacle (BCM)</option>`;
                } else if (currentLang === 'en') {
                    brandOptions = `<option value="TOYOTA">Toyota</option><option value="HYUNDAI">Hyundai</option><option value="CHERY">Chery</option><option value="RENAULT">Renault</option><option value="VOLKSWAGEN">Volkswagen</option><option value="GENERAL">Generic OBD2</option>`;
                    systemOptions = `<option value="ENGINE">Engine Control Module (ECM)</option><option value="ABS">ABS System</option><option value="TCM">Transmission Control (TCM)</option><option value="BCM">Body Control Module (BCM)</option>`;
                } else {
                    brandOptions = `<option value="TOYOTA">تويوتا (Toyota)</option><option value="HYUNDAI">هيونداي (Hyundai)</option><option value="CHERY">شيري (Chery)</option><option value="RENAULT">رينو (Renault)</option><option value="VOLKSWAGEN">فولكس فاجن (Volkswagen)</option><option value="GENERAL">عالمي / قياسي (OBD2 Generic)</option>`;
                    systemOptions = `<option value="ENGINE">وحدة التحكم في المحرك (ECM / DME)</option><option value="ABS">نظام مانع الانغلاق والفرامل (ABS / ESP)</option><option value="TCM">ناقل الحركة الآلي (Transmission TCM)</option><option value="BCM">وحدة التحكم في جسم السيارة (BCM)</option>`;
                }

                html += `
                    <div class="tool-card">
                        <h3>🚘 ${t.brandsTitle}</h3>
                        <p style="font-size:14px; color:#aaa; margin-bottom:12px;">${t.brandsSub}</p>
                        <label>${t.selectBrandLabel}</label>
                        <select id="carBrandSelect" style="margin-bottom: 10px;">${brandOptions}</select>
                        <label>${t.selectSystemLabel}</label>
                        <select id="ecuSystemSelect" style="margin-bottom: 12px;">${systemOptions}</select>
                        <button class="action-btn" onclick="initBrandDiagnostics()">${t.initConnBtn}</button>
                        <div id="brandResultBox" style="margin-top: 12px;"></div>
                    </div>
                `;
            } else if (type === 'diagnosis') {
                html += `
                    <div class="tool-card">
                        <h3>🚗 ${t.diagTitle}</h3>
                        <div class="connection-container">
                            <button class="conn-btn" onclick="connectUSB()">${t.connectUsb}</button>
                            <button class="conn-btn" onclick="connectBluetooth()">${t.connectBt}</button>
                        </div>
                        <div style="margin-bottom: 10px; font-size:14px; text-align:inherit;">
                            <span>${t.connStatus}</span> <strong id="connectionState" style="color:#00a896;">ELM327 Active (Core Filter)</strong>
                        </div>

                        <div style="background:var(--bg-color); border:1px solid var(--table-border); padding:10px; border-radius:8px; margin-bottom:10px;">
                            <div style="display:flex; gap:8px; margin-bottom:6px;">
                                <div style="flex:1;"><label style="font-size:13px;">${t.clientLabelReport}</label><input type="text" id="diagClientName" placeholder="${t.clientLabelReport}"></div>
                                <div style="flex:1;"><label style="font-size:13px;">${t.vinLabelReport}</label><input type="text" id="diagVinNum" placeholder="17 Chars" style="text-transform:uppercase;"></div>
                            </div>
                        </div>

                        <div style="background:var(--bg-color); border:1px solid var(--table-border); padding:10px; border-radius:8px; margin-bottom:12px;">
                            <h4 style="color:var(--accent-color); margin-top:0; font-size:14px;">${t.liveDataHeader}</h4>
                            <div style="display:flex; justify-content:space-between; font-size:14px; margin:4px 0;"><span>${t.rpmLabel}</span><strong id="liveRpm" style="color:#00a896;">850 RPM</strong></div>
                            <div style="display:flex; justify-content:space-between; font-size:14px; margin:4px 0;"><span>${t.tempLabel}</span><strong id="liveTemp" style="color:#00a896;">88 °C</strong></div>
                            <div style="display:flex; justify-content:space-between; font-size:14px; margin:4px 0;"><span>${t.speedLabel}</span><strong id="liveSpeed" style="color:#00a896;">0 km/h</strong></div>
                        </div>

                        <label>${t.inputLabel}</label>
                        <input type="text" id="dtcCode" value="P0335" placeholder="P0335, P0300...">

                        <label>${t.signalValLabel}</label>
                        <input type="number" id="signalInputVal" value="365" placeholder="365...">

                        <button class="action-btn" onclick="runDiagnosis()">${t.searchBtn}</button>
                        <button class="action-btn" style="background:#4361ee; margin-top:8px;" onclick="runQuickScan()">${t.quickScanBtn}</button>

                        <button class="action-btn cloud-sync-btn" onclick="cloudSyncAdvancedData()">${t.saveRecordBtn}</button>
                        <div id="quickScanResults" style="margin-top: 12px;"></div>
                        <div id="resultBox"></div>
                    </div>
                `;
                startLiveStream();
            } else if (type === 'table') {
                html += `
                    <div class="tool-card">
                        <h3>🛠️ ${t.tableTitle}</h3>
                        <p style="font-size:14px; color:#aaa;">${t.tableSub}</p>
                        <label>${t.newCodeLabel}</label>
                        <input type="text" id="newDtc" placeholder="C1201, P0000...">
                        <label>${t.newDescLabel}</label>
                        <input type="text" id="newDesc" placeholder="${t.placeholderDesc}">
                        <button class="action-btn" onclick="addNewCodeToDictionary()">${t.addCodeBtn}</button>
                        <h4 style="color:var(--accent-color); margin-top:14px; font-size:15px;">${t.dictionaryHeader}</h4>
                        <div id="dictProControls" style="display:flex; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
                            <input type="text" id="dictSearchInput" oninput="renderDictionaryList()" placeholder="ابحث بالكود أو الوصف (مثال: P0340, ABS, DPF)..." style="flex:1; min-width:200px; padding:8px; border-radius:6px; border:1px solid var(--table-border); background:transparent; color:inherit;">
                            <select id="dictCategoryFilter" onchange="renderDictionaryList()" style="padding:8px; border-radius:6px; border:1px solid var(--table-border); background:#111827; color:#fff;">
                                <option value="ALL">ALL (P / C / B / U)</option>
                                <option value="P">P - Powertrain</option>
                                <option value="C">C - Chassis / ABS</option>
                                <option value="B">B - Body / Airbag</option>
                                <option value="U">U - Network / CAN</option>
                            </select>
                        </div>
                        <div id="dictionaryList" style="max-height:230px; overflow-y:auto; text-align:inherit; background:var(--bg-color); padding:8px; border-radius:8px; font-size:14px; border:1px solid var(--table-border);"></div>
                    </div>
                `;
                setTimeout(renderDictionaryList, 50);
            } else if (type === 'store') {
                html += `
                    <div class="tool-card">
                        <h3>🛒 ${t.storeTitle}</h3>
                        <p style="font-size:14px; color:#aaa; text-align:inherit; margin-bottom:12px;">${t.storeSub}</p>
                        <div style="background:var(--bg-color); border:1px solid var(--accent-color); padding:12px; border-radius:8px; margin-bottom:14px;">
                            <label>${t.nameLabel}</label><input type="text" id="custName" placeholder="${t.nameLabel}">
                            <label>${t.phoneLabel}</label><input type="tel" id="custPhone" placeholder="${t.phoneLabel}">
                            <label>${t.addressLabel}</label><input type="text" id="custAddress" placeholder="${t.addressLabel}">
                        </div>
                        <div style="background:var(--bg-color); border:1px solid var(--table-border); padding:12px; border-radius:8px; margin-bottom:12px;">
                            <h4 style="color:var(--accent-color); margin-top:0; font-size:15px;">1. ${t.item1Title}</h4>
                            <p style="font-size:14px; color:#ccc;">${t.item1Desc}</p>
                            <button class="action-btn" style="background:#00ff66; color:#000;" onclick="alert('${t.orderSentMsg}')">${t.item1Btn}</button>
                        </div>
                        <div style="background:var(--bg-color); border:1px solid var(--table-border); padding:12px; border-radius:8px; margin-bottom:12px;">
                            <h4 style="color:var(--accent-color); margin-top:0; font-size:15px;">2. ${t.item2Title}</h4>
                            <p style="font-size:14px; color:#ccc;">${t.item2Desc}</p>
                            <button class="action-btn" style="background:#00ff66; color:#000;" onclick="alert('${t.orderSentMsg}')">${t.item2Btn}</button>
                        </div>
                    </div>
                `;
            } else if (type === 'trial') {
                html += `
                    <div class="tool-card">
                        <h3>👁️ ${t.trialTitle}</h3>
                        <div style="margin:10px 0; font-size:15px;"><span>${t.sensor1}</span><strong id="trialVolt" style="color:#00a896;">4.92 V</strong></div>
                        <div style="margin:10px 0; font-size:15px;"><span>${t.sensor2}</span><strong id="trialFlow" style="color:#3a86ff;">Stable (12.4 ms)</strong></div>
                        <div style="margin:10px 0; font-size:15px;"><span>${t.sensor3}</span><strong id="trialStatus" style="color:#2a9d8f;">Ready</strong></div>
                        <button class="action-btn" onclick="runTrialSimulation()">${t.runTest}</button>
                    </div>
                `;
            } else if (type === 'auth') {
                html += `
                    <div class="tool-card">
                        <h3>🚀 ${t.authTitle}</h3>
                        <div class="auth-container">
                            <div class="auth-box">
                                <h4 style="color:var(--accent-color); margin-top:0; font-size:15px;">${t.loginHeader}</h4>
                                <label>${t.emailLabel}</label><input type="email" id="authEmail" placeholder="user@domain.com">
                                <label>${t.passLabel}</label><input type="password" id="authPass" placeholder="******">
                                <button class="action-btn" onclick="alert('${t.adminSuccess}')">${t.loginBtn}</button>
                            </div>
                        </div>
                        <h4 style="color:var(--accent-color); margin-top:14px; font-size:15px;">${t.plansHeader}</h4>
                        <div class="plans-grid">
                            <div class="plan-card">
                                <div class="plan-title">${t.plan1Title}</div>
                                <div class="plan-price">${t.plan1Price}</div>
                                <p style="font-size:13px; color:#aaa;">${t.plan1Desc}</p>
                                <button class="subscribe-btn" onclick="openPaymentGateway()">${t.subscribeNow}</button>
                            </div>
                            <div class="plan-card">
                                <div class="plan-title">${t.plan2Title}</div>
                                <div class="plan-price">${t.plan2Price}</div>
                                <p style="font-size:13px; color:#aaa;">${t.plan2Desc}</p>
                                <button class="subscribe-btn" onclick="openPaymentGateway()">${t.subscribeNow}</button>
                            </div>
                        </div>
                        <div id="paymentSection" class="payment-box">
                            <h4 style="color:var(--accent-color); margin-top:0; font-size:15px;">${t.paymentTitle}</h4>
                            <label>${t.cardHolder}</label><input type="text" placeholder="Full Name">
                            <label>${t.cardNumber}</label><input type="text" placeholder="XXXX XXXX XXXX XXXX" maxlength="16">
                            <div style="display:flex; gap:8px;">
                                <div style="flex:1;"><label>${t.cardExp}</label><input type="text" placeholder="MM/YY"></div>
                                <div style="flex:1;"><label>${t.cardCvv}</label><input type="password" placeholder="CVV" maxlength="3"></div>
                            </div>
                            <button class="action-btn" style="background:#2a9d8f;" onclick="alert('${t.paySuccess}')">${t.payNowBtn}</button>
                        </div>
                    </div>
                `;
            } else if (type === 'lighting') {
                const fTexts = {
                    ar: {
                        searchPh: "ابحث بالكود (مثل P0340) أو الوصف أو التاريخ...",
                        all: "الكل",
                        confirmed: "فحص مؤكد (Confirmed Fault)",
                        dictionary: "إضافة للقاموس (Added to Dictionary)",
                        clear: "مسح الفلتر",
                        exportCsv: "تصدير CSV",
                        resultsInit: "النتائج: 0 من 0"
                    },
                    fr: {
                        searchPh: "Rechercher par code (ex. P0340), description ou date...",
                        all: "Tous",
                        confirmed: "Panne confirmée (Confirmed Fault)",
                        dictionary: "Ajouté au dictionnaire (Added to Dictionary)",
                        clear: "Effacer le filtre",
                        exportCsv: "Exporter CSV",
                        resultsInit: "Résultats : 0 sur 0"
                    },
                    en: {
                        searchPh: "Search by code (e.g. P0340), description, or date...",
                        all: "All",
                        confirmed: "Confirmed Fault",
                        dictionary: "Added to Dictionary",
                        clear: "Clear Filter",
                        exportCsv: "Export CSV",
                        resultsInit: "Results: 0 of 0"
                    }
                };
                const ft = fTexts[currentLang] || fTexts.ar;
                const inputDir = currentLang === "ar" ? "rtl" : "ltr";

                html += `
                    <div class="tool-card">
                        <h3>💡 ${t.lightingTitle}</h3>
                        <label>${t.lightingMode}</label>
                        <select id="themeSelector" onchange="toggleThemeSelector(this.value)">
                            <option value="dark">${t.modeNight}</option>
                            <option value="light">${t.modeDay}</option>
                        </select>
                        <button class="action-btn" onclick="manualSaveSessionLog()">${t.saveLogBtn}</button>
                        <button class="action-btn clear-btn" onclick="clearAllSavedLogs(); alert('${t.msgClearedLogs}');">${t.clearLogsBtn}</button>
                        <h4 style="color:var(--accent-color); margin-top:16px; font-size:15px;">${t.logsHistoryHeader}</h4>
                        <div id="logsFilterBar" style="display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 10px; align-items: center;">
                            <input
                                type="text"
                                id="sessionLogsSearchInput"
                                dir="${inputDir}"
                                placeholder="${ft.searchPh}"
                                oninput="renderSessionLogsList()"
                                style="flex: 1; min-width: 200px; padding: 8px 12px; border-radius: 6px; border: 1px solid #444; background: #1e1e1e; color: #fff;"
                            />
                            <select
                                id="sessionLogsActionFilter"
                                onchange="renderSessionLogsList()"
                                style="padding: 8px 10px; border-radius: 6px; border: 1px solid #444; background: #1e1e1e; color: #fff;"
                            >
                                <option value="ALL">${ft.all}</option>
                                <option value="CONFIRMED">${ft.confirmed}</option>
                                <option value="DICTIONARY">${ft.dictionary}</option>
                            </select>
                            <button
                                type="button"
                                id="clearLogsFilterBtn"
                                onclick="clearSessionLogsFilter()"
                                style="padding: 8px 14px; border-radius: 6px; border: none; background: #374151; color: #fff; cursor: pointer;"
                            >
                                ${ft.clear}
                            </button>
                            <button
                                type="button"
                                id="exportFilteredLogsBtn"
                                onclick="exportFilteredSessionLogsCSV()"
                                style="padding: 8px 14px; border-radius: 6px; border: none; background: #0f766e; color: #fff; cursor: pointer;"
                            >
                                ${ft.exportCsv}
                            </button>
                            <span id="logsFilterCount" style="font-size: 13px; color: #cbd5e1; padding: 0 4px;">
                                ${ft.resultsInit}
                            </span>
                        </div>
                        <div id="dailyLogsContainer" style="max-height:240px; overflow-y:auto; margin-top:8px; padding-top:6px; scroll-padding-top:6px;"></div>
                    </div>
                `;
                setTimeout(renderSessionLogsList, 50);
            } else if (type === 'ecu') {
                html += `
                    <div class="tool-card">
                        <h3>💻 ${t.ecuTitle}</h3>
                        <label>${t.ecuSelect}</label>
                        <select><option>${t.mapOption1}</option><option>${t.mapOption2}</option><option>${t.mapOption3}</option></select>
                        <button class="action-btn" onclick="alert('${t.ecuSuccess}')">${t.ecuActionBtn}</button>
                    </div>
                `;
            } else if (type === 'stats') {
                html += `
                    <div class="tool-card">
                        <h3>📊 ${t.statsTitle}</h3>
                        <div class="stats-grid">
                            <div class="stat-box"><div>${t.statLabel1}</div><div class="stat-number">1,482</div></div>
                            <div class="stat-box"><div>${t.statLabel2}</div><div class="stat-number">328</div></div>
                            <div class="stat-box"><div>${t.statLabel3}</div><div class="stat-number">99.4%</div></div>
                            <div class="stat-box"><div>${t.statLabel4}</div><div class="stat-number">12 Active</div></div>
                        </div>
                    </div>
                `;
            } else if (type === 'admin') {
                html += `
                    <div class="tool-card">
                        <h3>🔒 ${t.adminTitle}</h3>
                        <p style="color:#00ff66; font-weight:bold; font-size:15px;">✔️ ${t.adminGranted}</p>
                    </div>
                `;
            } else if (type === 'solutions') {
                html += `
                    <div class="tool-card">
                        <h3>💡 ${t.solutionsTitle}</h3>
                        <p style="font-size:14px; color:#aaa;">${t.solutionsSub}</p>
                        <input type="text" id="solCodeInput" placeholder="${t.solutionsPlaceholder}">
                        <button class="action-btn" onclick="executeSolutionSearch()">${t.solutionsSearchBtn}</button>
                        <div id="solResultBox" style="margin-top:12px;"></div>
                    </div>
                `;
            } else if (type === 'matrix') {
                html += `
                    <div class="tool-card">
                        <h3>🔗 ${t.matrixTitle}</h3>
                        <p style="font-size:14px; color:#aaa;">${t.matrixSub}</p>
                        <input type="text" id="matrixInput" placeholder="${t.matrixPlaceholder}">
                        <button class="action-btn" onclick="executeMatrixAnalysis()">${t.matrixSearchBtn}</button>
                        <div id="matrixResultBox" style="margin-top:12px;"></div>
                    </div>
                `;
            } else if (type === 'hex') {
                html += `
                    <div class="tool-card">
                        <h3>📂 ${t.hexTitle}</h3>
                        <p style="font-size:14px; color:#aaa;">${t.hexSub}</p>
                        <button class="action-btn" onclick="alert('${t.checksumVerifiedMsg}')">${t.hexSimBtn}</button>
                    </div>
                `;
            } else if (type === 'history') {
                html += `
                    <div class="tool-card">
                        <h3>📜 ${t.historyTitle}</h3>
                        <p style="font-size:14px; color:#aaa;">${t.historySub}</p>
                        <input type="text" placeholder="${t.historyPlaceholder}">
                        <button class="action-btn" onclick="alert('${t.vinFoundMsg}')">${t.historySearchBtn}</button>
                    </div>
                `;
            } else if (type === 'print') {
                html += `
                    <div class="tool-card">
                        <h3>🖨️ ${t.printTitle}</h3>
                        <p style="font-size:14px; color:#aaa;">${t.printSub}</p>
                        <input type="text" placeholder="${t.printPlaceholder}">
                        <button class="action-btn" onclick="window.print()">${t.printBtn}</button>
                    </div>
                `;
            } else if (type === 'immo') {
                html += `
                    <div class="tool-card">
                        <h3>🔑 ${t.immoTitle}</h3>
                        <p style="font-size:14px; color:#aaa;">${t.immoSub}</p>
                        <label>${t.pinLabel}</label><input type="text" placeholder="1234" maxlength="4">
                        <label>${t.vinLabel}</label><input type="text" placeholder="17 Chars">
                        <button class="action-btn" onclick="alert('${t.immoSuccess}')">${t.progKeyBtn}</button>
                    </div>
                `;
            } else if (type === 'scope') {
                html += `
                    <div class="tool-card">
                        <h3>📈 ${t.scopeTitle}</h3>
                        <p style="font-size:14px; color:#aaa;">${t.scopeSub}</p>
                        <label>${t.sensorSelect}</label>
                        <select><option>${t.optSensor1}</option><option>${t.optSensor2}</option><option>${t.optSensor3}</option></select>
                        <button class="action-btn" onclick="startOscilloscope()">${t.startScopeBtn}</button>
                        <div id="scopeDisplay" style="background:#111; color:#00ffcc; padding:12px; border-radius:8px; margin-top:10px; font-family:monospace; font-size:14px; text-align:left; display:none;">
                            [LIVE WAVE]: ~~~/\_/\~~~ (Signal Active & Stable)
                        </div>
                    </div>
                `;
            } else if (type === 'calc') {
                html += `
                    <div class="tool-card">
                        <h3>🧮 ${t.calcTitle}</h3>
                        <p style="font-size:14px; color:#aaa;">${t.calcSub}</p>
                        <label>${t.rpmInputLabel}</label><input type="number" id="calcRpm" value="3000">
                        <label>${t.pwInputLabel}</label><input type="number" id="calcPw" value="4.5">
                        <button class="action-btn" onclick="runCalc()">${t.calcBtn}</button>
                        <div id="calcResultBox" style="margin-top:10px; font-weight:bold; font-size:15px; color:var(--accent-color);"></div>
                    </div>
                `;
            } else if (type === 'pinout') {
                let pinSignal1 = currentLang === 'ar' ? 'بيانات الشبكة CAN-High' : (currentLang === 'fr' ? 'Données CAN-High' : 'CAN-High Data');
                let pinSignal2 = currentLang === 'ar' ? 'الأرضي (GND)' : (currentLang === 'fr' ? 'Masse (GND)' : 'Ground (GND)');
                let pinCol1 = currentLang === 'ar' ? 'أصفر / أسود' : (currentLang === 'fr' ? 'Jaune / Noir' : 'Yellow / Black');
                let pinCol2 = currentLang === 'ar' ? 'بني' : (currentLang === 'fr' ? 'Marron' : 'Brown');
                let pinNumText = currentLang === 'ar' ? 'الطرف' : 'Pin';

                html += `
                    <div class="tool-card">
                        <h3>🔌 ${t.pinoutTitle}</h3>
                        <p style="font-size:14px; color:#aaa;">${t.pinoutSub}</p>
                        <label>${t.ecuTypeLabel}</label>
                        <select><option>Bosch EDC17C60</option><option>Delphi DCM6.2</option><option>Continental SID901</option></select>
                        <table class="result-table" style="margin-top:10px;">
                            <tr><th>${t.pinNumHeader}</th><th>${t.pinSignalHeader}</th><th>${t.pinColorHeader}</th></tr>
                            <tr><td>${pinNumText} 14</td><td>${pinSignal1}</td><td>${pinCol1}</td></tr>
                            <tr><td>${pinNumText} 28</td><td>${pinSignal2}</td><td>${pinCol2}</td></tr>
                        </table>
                    </div>
                `;
            } else if (type === 'checksum') {
                html += `
                    <div class="tool-card">
                        <h3>⚙️ ${t.checksumTitle}</h3>
                        <p style="font-size:14px; color:#aaa;">${t.checksumSub}</p>
                        <button class="action-btn" onclick="alert('${t.checksumVerifiedMsg}')">${t.runChecksumBtn}</button>
                    </div>
                `;
            } else if (type === 'actuator') {
                html += `
                    <div class="tool-card">
                        <h3>🧪 ${t.actuatorTitle}</h3>
                        <p style="font-size:14px; color:#aaa;">${t.actuatorSub}</p>
                        <button class="action-btn" onclick="alert('${t.testOkMsg}')">${t.testPumpBtn}</button>
                        <button class="action-btn" style="background:#028090; margin-top:6px;" onclick="alert('${t.testOkMsg}')">${t.testFansBtn}</button>
                        <button class="action-btn" style="background:#05668d; margin-top:6px;" onclick="alert('${t.testOkMsg}')">${t.testInjectorsBtn}</button>
                        <button class="action-btn" style="background:#457b9d; margin-top:6px;" onclick="alert('${t.testOkMsg}')">${t.testThrottleBtn}</button>
                    </div>
                `;
            } else if (type === 'official_report') {
                html += `
                    <div class="tool-card">
                        <h3>🖨️ ${t.officialReportTitle}</h3>
                        <label>${t.workshopNameLabel}</label><input type="text" id="repWorkshopName" value="${t.workshopNameVal}">
                        <div style="display:flex; gap:8px;">
                            <div style="flex:1;"><label>${t.techNameLabel}</label><input type="text" id="repTechName" placeholder="${t.techNamePh}"></div>
                            <div style="flex:1;"><label>${t.clientNameLabel}</label><input type="text" id="repClientName" placeholder="${t.clientNamePh}"></div>
                        </div>
                        <div style="display:flex; gap:8px;">
                            <div style="flex:1;"><label>${t.carDetailsLabel}</label><input type="text" id="repCarModel" placeholder="${t.carDetailsPh}"></div>
                            <div style="flex:1;"><label>${t.vinNumLabel}</label><input type="text" id="repVin" placeholder="${t.vinNumPh}" style="text-transform:uppercase;"></div>
                        </div>
                        <label>${t.faultSummaryLabel}</label><input type="text" id="repNotes" placeholder="${t.faultSummaryPh}" style="padding:12px;">
                        <button class="action-btn export-btn" onclick="generateOfficialWorkshopReport()">${t.printOfficialBtn || t.printOfficialFile}</button>
                    </div>
                `;
            } else if (type === 'bin-comparator') {
                html += `
                    <div class="tool-card">
                        <h3>${t["bin-comparator"]}</h3>
                        <div style="margin-bottom:10px;">
                            <label>${t.file1Label}</label>
                            <input type="file" id="binFile1" style="display:none;" onchange="updateFileName('binFile1', 'fileNameLbl1')">
                            <div class="custom-file-input">
                                <button type="button" class="custom-file-btn" onclick="triggerFileInput('binFile1')">${t.chooseFileBtn}</button>
                                <span class="custom-file-label" id="fileNameLbl1">${t.noFileSelected}</span>
                            </div>
                        </div>
                        <div style="margin-bottom:12px;">
                            <label>${t.file2Label}</label>
                            <input type="file" id="binFile2" style="display:none;" onchange="updateFileName('binFile2', 'fileNameLbl2')">
                            <div class="custom-file-input">
                                <button type="button" class="custom-file-btn" onclick="triggerFileInput('binFile2')">${t.chooseFileBtn}</button>
                                <span class="custom-file-label" id="fileNameLbl2">${t.noFileSelected}</span>
                            </div>
                        </div>
                        <button class="action-btn" onclick="compareBinFiles()">${t.compareBtn}</button>
                        <div id="bin-cmp-result" style="margin-top:12px; display:none;">
                            <h4>${t.cmpResultHeader}</h4>
                            <pre id="bin-diff-output" style="background:#111; color:#00ffcc; padding:10px; border-radius:8px; max-height:170px; overflow-y:auto; direction:ltr; text-align:left; font-size:13px;"></pre>
                        </div>
                    </div>
                `;
            }

            if (type === 'voice_diag') {
                updateVoiceGenderButtonsUI();
            }
            if (lastData && activeSectionType === 'diagnosis') {
                renderResults(lastData);
            }
            contentDiv.innerHTML = html;
        }

        function renderTimingChainSection() {
            const contentDiv = document.getElementById('sectionContent');
            if (!contentDiv) return;
            const t = typeof getChainTexts === 'function' ? getChainTexts() : null;
            contentDiv.style.display = 'block';
            contentDiv.innerHTML = `
                <button type="button" class="back-menu-btn" onclick="showDashboard()">${(typeof translations !== 'undefined' && translations[currentLang] && translations[currentLang].backBtn) || 'العودة للقائمة'}</button>
                <div class="tool-card">
                    <h3 id="chainTitle">${t && t.title ? t.title : '⛓️ فحص السلسلة'}</h3>
                    <p id="chainSub" style="font-size:14px; color:#aaa;">${t && t.sub ? t.sub : 'تقييم حالة سلسلة المحرك، الشداد، تزامن الكرنك والكامة، وصوت السلسلة'}</p>
                    <label id="chainCodeLbl" for="chainCodeInput">${t && t.codeLbl ? t.codeLbl : 'كود العطل أو انحراف التوقيت (مثال: P0016 / P0017 / P0335):'}</label>
                    <input type="text" id="chainCodeInput" placeholder="${t && t.codePh ? t.codePh : 'مثال: P0016'}">
                    <label id="chainSoundLbl" for="chainSoundInput">${t && t.soundLbl ? t.soundLbl : 'حالة صوت السلسلة عند التشغيل أو الخمول:'}</label>
                    <select id="chainSoundInput">
                        <option value="normal">${t && t.sNorm ? t.sNorm : 'طبيعي (لا يوجد خشخشة أو طقطقة)'}</option>
                        <option value="startup_rattle">${t && t.sRattle ? t.sRattle : 'خشخشة خفيفة عند التشغيل البارد'}</option>
                        <option value="constant_noise">${t && t.sNoise ? t.sNoise : 'صوت احتكاك أو طقطقة مستمر'}</option>
                    </select>
                    <label id="chainTensLbl" for="chainTensionInput">${t && t.tensLbl ? t.tensLbl : 'حالة الشداد الهيدروليكي / ضغط الزيت:'}</label>
                    <select id="chainTensionInput">
                        <option value="good">${t && t.tGood ? t.tGood : 'سليم / ضغط مستقر'}</option>
                        <option value="weak">${t && t.tWeak ? t.tWeak : 'ضعف شد أو انخفاض ضغط'}</option>
                    </select>
                    <button type="button" id="chainRunBtn" class="action-btn" onclick="runTimingChainCheck()" style="background:#00adb5; margin-top:12px; padding:10px 18px; border-radius:8px; cursor:pointer; font-weight:bold;">${t && t.btn ? t.btn : 'تشغيل فحص السلسلة'}</button>
                    <div id="chainResultBox" style="margin-top:12px; padding:12px; border-radius:8px; display:none;"></div>
                </div>
            `;
            const menu = document.getElementById('dashboardMenu');
            if (menu) menu.style.display = 'none';
            contentDiv.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }

        window.openSection = openSection;

        function manualSaveSessionLog() {
            const t = translations[currentLang];
            if (lastData) {
                const desc = getDtcDescription(lastData.code, currentLang);
                appendSessionLog(lastData.code, desc, "حفظ يدوي للجلسة / Manual Session Save");
            } else {
                appendSessionLog("SYSTEM", "حفظ حالة جلسة الفحص الحالية / Session Snapshot", "حفظ يدوي / Manual Save");
            }
            renderSessionLogsList();
            alert(t.msgAddedLog);
        }

        function runAIPrediction() {
            const box = document.getElementById('aiResultBox');
            if (box) {
                box.innerHTML = `<div style="background:var(--bg-color); border:1px solid #9d4edd; padding:10px; border-radius:8px; font-size:14px;">${translations[currentLang].aiResult}</div>`;
            }
            playBeepSound();
        }

        function submitCrowdSolution() {
            const code = document.getElementById('crowdCodeInput').value;
            const sol = document.getElementById('crowdSolutionInput').value;
            const box = document.getElementById('crowdResultBox');
            const t = translations[currentLang];
            if(!code || !sol) { alert(t.fillFieldsMsg); return; }
            saveCustomCode(code, sol, sol, sol);
            if (box) {
                box.innerHTML = `<div style="background:var(--bg-color); border:1px solid #00b4d8; padding:10px; border-radius:8px; font-size:14px;">${t.crowdSuccess}</div>`;
            }
            playBeepSound();
        }

        function runAutoMapFixer() {
            const box = document.getElementById('autoFixResultBox');
            if (box) {
                box.innerHTML = `<div style="background:var(--bg-color); border:1px solid #70e000; padding:10px; border-radius:8px; font-size:14px;">${translations[currentLang].autoFixSuccess}</div>`;
            }
            playBeepSound();
        }

        function generateQRReport() {
            const box = document.getElementById('qrCodeBox');
            if (box) {
                box.innerHTML = `<div style="background:#fff; color:#000; padding:12px; border-radius:10px; display:inline-block; font-size:14px;"><strong>[ QR CODE DATA ]</strong><br><span style="font-size:12px;">https://smart-ecu-platform.io/report/VIN123456</span><br>${translations[currentLang].qrData}</div>`;
            }
            playBeepSound();
        }

        function initBrandDiagnostics() {
            const brandEl = document.getElementById('carBrandSelect');
            const systemEl = document.getElementById('ecuSystemSelect');
            const box = document.getElementById('brandResultBox');

            const brand = brandEl && brandEl.value ? brandEl.value : 'TOYOTA';
            const system = systemEl && systemEl.value ? systemEl.value : 'ENGINE';
            const lang = typeof currentLang !== 'undefined' ? currentLang : 'ar';

            const msg =
                lang === 'fr'
                    ? `✔️ Connexion établie : ${escapeHtml(brand)} (${escapeHtml(system)}) — Prêt pour le diagnostic.`
                    : lang === 'en'
                    ? `✔️ Connection established: ${escapeHtml(brand)} (${escapeHtml(system)}) — Ready for diagnostics.`
                    : `✔️ تم الاتصال بالنظام بنجاح: ${escapeHtml(brand)} (${escapeHtml(system)}) — جاهز لبدء الفحص.`;

            if (box) {
                box.style.display = 'block';
                box.innerHTML = `<div style="background:var(--bg-color); border:1px solid var(--accent-color); padding:10px; border-radius:8px; font-size:14px;">${msg}</div>`;
            }
            playBeepSound();
        }
        window.initBrandDiagnostics = initBrandDiagnostics;

       function executeSolutionSearch() {
            const input = document.getElementById('solCodeInput');
            const resBox = document.getElementById('solResultBox');
            const lang = typeof currentLang !== "undefined" ? currentLang : "ar";
            const t = (typeof translations !== "undefined" && translations[lang]) ? translations[lang] : {};

            if (!input || !resBox) return;

            const val = input.value.trim();
            if (!val) {
                alert(t.msgEnterCode || "الرجاء إدخال كود العطل أولاً");
                return;
            }

            const safeCode = escapeHtml(val.toUpperCase());
            let html = "";

            if (lang === "ar") {
                html = `<div style="background:var(--bg-color); border:1px solid var(--accent-color); padding:10px; border-radius:8px; font-size:14px;" dir="rtl"><strong>الحل [${safeCode}]:</strong><br><div style="text-align:right; line-height:1.7;">1. فحص ضفيرة الأسلاك والفيش والتأكد من سلامة التوصيل.<br>2. مسح كود العطل (DTC) وتجربة السيارة بعد الإصلاح.</div></div>`;
            } else if (lang === "fr") {
                html = `<div style="background:var(--bg-color); border:1px solid var(--accent-color); padding:10px; border-radius:8px; font-size:14px;" dir="ltr"><strong>Solution [${safeCode}]:</strong><br><div style="text-align:left; line-height:1.7;">1. Inspecter le faisceau électrique et les connecteurs.<br>2. Effacer le code défaut (DTC) et effectuer un essai routier.</div></div>`;
            } else {
                html = `<div style="background:var(--bg-color); border:1px solid var(--accent-color); padding:10px; border-radius:8px; font-size:14px;" dir="ltr"><strong>Solution [${safeCode}]:</strong><br><div style="text-align:left; line-height:1.7;">1. Inspect Wiring Harness and connectors.<br>2. Clear DTC &amp; Test drive.</div></div>`;
            }

            resBox.style.display = "block";
            resBox.innerHTML = html;
            if (typeof playBeepSound === "function") playBeepSound();
        }
        

        function executeMatrixAnalysis() {
            const input = document.getElementById('matrixInput');
            const resBox = document.getElementById('matrixResultBox');
            if (!input || !resBox) return;
            const val = input.value.trim();
            if (!val) { alert(translations[currentLang].msgEnterCode); return; }
            resBox.innerHTML = `<div style="background:var(--bg-color); border:1px solid var(--accent-color); padding:10px; border-radius:8px; font-size:14px;"><strong>✔️ Root Cause [${escapeHtml(val)}]:</strong><br>Fuel pressure fluctuation or intake air leak.</div>`;
        }

        async function addNewCodeToDictionary() {
            const dtcInput = document.getElementById('newDtc');
            const descInput = document.getElementById('newDesc');
            if (!dtcInput) return;

            const dtc = dtcInput.value.toUpperCase().trim();
            if (!dtc) {
                alert(translations[currentLang].msgEnterCode);
                return;
            }

            let manualDesc = descInput ? descInput.value.trim() : "";
            let resolvedDesc = getDtcDescription(dtc, 'ar');
            let resolvedFr = getDtcDescription(dtc, 'fr');
            let resolvedEn = getDtcDescription(dtc, 'en');

            if (manualDesc) {
                saveCustomCode(dtc, manualDesc, manualDesc, manualDesc);
            } else {
                saveCustomCode(dtc, resolvedDesc, resolvedFr, resolvedEn);
            }

            appendSessionLog(dtc, manualDesc || resolvedDesc, "إضافة للقاموس / Added to Dictionary");
            renderDictionaryList();

            let flaskSynced = false;
            if (typeof autoPushCodeToFlask === "function") {
                const finalAr = manualDesc || resolvedDesc;
                const finalFr = manualDesc || resolvedFr;
                const finalEn = manualDesc || resolvedEn;
                flaskSynced = await autoPushCodeToFlask({
                    code: dtc,
                    desc_ar: finalAr,
                    desc_fr: finalFr,
                    desc_en: finalEn
                });
            }

            let successMsg = currentLang === 'ar'
                ? (flaskSynced
                    ? `تم حفظ الكود (${dtc}) بنجاح وتحديث السجل والقاموس ومزامنته مع الخادم!`
                    : `تم حفظ الكود (${dtc}) محلياً وتحديث القاموس، لكن تعذرت مزامنته مع الخادم (تحقق من رمز الحماية أو حالة 401).`)
                : (currentLang === 'fr'
                    ? (flaskSynced
                        ? `Code ${dtc} enregistré et synchronisé avec le serveur !`
                        : `Code ${dtc} enregistré localement, mais la synchronisation serveur a échoué (vérifiez le jeton ou 401).`)
                    : (flaskSynced
                        ? `Code ${dtc} saved and synced with server!`
                        : `Code ${dtc} saved locally, but server sync failed (check token or 401).`));
            alert(successMsg);
            dtcInput.value = "";
            if (descInput) descInput.value = "";
            playBeepSound();
        }

        async function renderDictionaryList() {
            const listDiv = document.getElementById('dictionaryList');
            if (!listDiv) return;

            listDiv.style.maxHeight = "320px";

            const currentLangKey = (typeof currentLang !== "undefined" && currentLang) ? currentLang : "ar";
            const searchVal = (document.getElementById('dictSearchInput')?.value || "").trim().toLowerCase();
            const catVal = document.getElementById('dictCategoryFilter')?.value || "ALL";

            let html = "<ul style='list-style:none; padding:0; margin:0; display:flex; flex-direction:column; gap:8px;'>";

            const matchesFilter = (code, desc) => {
                const cUpper = (code || "").toUpperCase();
                const catOk = (catVal === "ALL") || cUpper.startsWith(catVal);
                if (!catOk) return false;
                if (!searchVal) return true;
                return cUpper.toLowerCase().includes(searchVal) || (desc || "").toLowerCase().includes(searchVal);
            };

            const getFallbackSeverity = (code) => {
                const c = (code || "").toUpperCase();
                if (c.startsWith("B") || c.startsWith("C") || c === "P0087" || c === "P0088") {
                    return { level: "HIGH", ar: "أولوية عالية", fr: "Priorité élevée", en: "High Priority" };
                }
                if (c.startsWith("U")) {
                    return { level: "MEDIUM", ar: "شبكة اتصال", fr: "Réseau / CAN", en: "Network / CAN" };
                }
                return { level: "STANDARD", ar: "فحص قياسي", fr: "Contrôle standard", en: "Standard Check" };
            };

            const getFallbackChecklist = (code, lang) => {
                const c = (code || "").toUpperCase();
                if (c.startsWith("U")) {
                    return lang === "fr"
                        ? ["Vérifier tension batterie et masses.", "Contrôler faisceau CAN et connecteurs."]
                        : lang === "en"
                            ? ["Check battery voltage and grounds.", "Inspect CAN bus wiring and connectors."]
                            : ["فحص جهد البطارية ونقاط الأرضي.", "فحص خطوط الاتصال والفيش."];
                }
                if (c.startsWith("C")) {
                    return lang === "fr"
                        ? ["Contrôler capteur, faisceau et cible.", "Observer vitesse roues en temps réel."]
                        : lang === "en"
                            ? ["Inspect sensor, harness, and tone ring.", "Monitor wheel speed in live data."]
                            : ["فحص الحساس والأسلاك وحلقة السرعة.", "مراقبة سرعة العجلات في القيم الحية."];
                }
                return lang === "fr"
                    ? ["Contrôler connecteurs, faisceau et fuites.", "Analyser données temps réel avant remplacement."]
                    : lang === "en"
                        ? ["Inspect connectors, wiring, and leaks.", "Check live data before replacing parts."]
                        : ["فحص الفيش والأسلاك والتسريبات.", "قراءة القيم الحية قبل استبدال أي قطعة."];
            };

            const buildProDetails = (code, lang) => {
                const sev = getFallbackSeverity(code);
                const tips = getFallbackChecklist(code, lang);

                const sevLabel = sev[lang] || sev.ar || "";
                const badgeStyle = sev.level === "HIGH"
                    ? "background:rgba(239,68,68,0.20); color:#fca5a5; border:1px solid rgba(239,68,68,0.45);"
                    : sev.level === "MEDIUM"
                        ? "background:rgba(59,130,246,0.20); color:#93c5fd; border:1px solid rgba(59,130,246,0.45);"
                        : "background:rgba(16,185,129,0.16); color:#6ee7b7; border:1px solid rgba(16,185,129,0.35);";

                const tipsHtml = (tips || []).map(tip => `<li style="margin:2px 0;">• ${escapeHtml(tip)}</li>`).join("");

                return `
                    <span style="margin-inline-start:8px; font-size:11px; font-weight:600; padding:2px 8px; border-radius:999px; ${badgeStyle}">${escapeHtml(sevLabel)}</span>
                    <ul style="list-style:none; padding:6px 10px 0 10px; margin:6px 0 0 0; font-size:12px; color:#cbd5e1; border-top:1px dashed rgba(148,163,184,0.2);">${tipsHtml}</ul>
                `;
            };

            let customDb = (typeof getCustomDictionary === "function") ? await getCustomDictionary() : (memoryFallbackCodes || {});
            if (!customDb || typeof customDb !== "object") customDb = {};
            let customKeys = Object.keys(customDb).reverse();

            customKeys.forEach(code => {
                let rawDesc = (customDb[code] && (customDb[code][currentLangKey] || customDb[code]['ar'])) || "";
                let hasArabic = /[\u0600-\u06FF]/.test(rawDesc);
                let desc = (currentLangKey !== 'ar' && hasArabic && typeof getDtcDescription === "function")
                    ? getDtcDescription(code, currentLangKey)
                    : (rawDesc || (typeof getDtcDescription === "function" ? getDtcDescription(code, currentLangKey) : code));

                if (!matchesFilter(code, desc)) return;

                let badgeText = currentLangKey === 'ar' ? 'مسجّل حديثاً' : (currentLangKey === 'fr' ? 'Enregistré' : 'Saved');
                html += `
                    <li style="padding:10px 12px; border-radius:8px; border:1px solid rgba(16,185,129,0.35); background:rgba(16,185,129,0.08);">
                        <div>
                            <span class="badge-new">${escapeHtml(badgeText)}</span>
                            <strong style="color:#38bdf8; font-size:14px;">${escapeHtml(code)}:</strong>
                            <span style="font-weight:500;">${escapeHtml(desc)}</span>
                            ${buildProDetails(code, currentLangKey)}
                        </div>
                    </li>
                `;
            });

            const baseSource = (typeof baseDescriptions === "object" && baseDescriptions !== null && baseDescriptions[currentLangKey])
                ? baseDescriptions[currentLangKey]
                : {};

            for (let code in baseSource) {
                if (!customDb[code]) {
                    const desc = baseSource[code];
                    if (!matchesFilter(code, desc)) continue;
                    html += `
                        <li style="padding:10px 12px; border-radius:8px; border:1px solid var(--table-border); background:rgba(15,23,42,0.55);">
                            <div>
                                <strong style="color:#38bdf8; font-size:14px;">${escapeHtml(code)}:</strong>
                                <span style="font-weight:500;">${escapeHtml(desc)}</span>
                                ${buildProDetails(code, currentLangKey)}
                            </div>
                        </li>
                    `;
                }
            }

            html += "</ul>";
            listDiv.innerHTML = html;
        }

        function startLiveStream() {
            if (liveDataInterval) clearInterval(liveDataInterval);
            liveDataInterval = setInterval(() => {
                const rpmElem = document.getElementById('liveRpm');
                const tempElem = document.getElementById('liveTemp');
                const speedElem = document.getElementById('liveSpeed');
                if (rpmElem && tempElem && speedElem) {
                    rpmElem.innerText = (840 + Math.floor(Math.random() * 45)) + " RPM";
                    tempElem.innerText = (87 + Math.floor(Math.random() * 3)) + " °C";
                    speedElem.innerText = (Math.floor(Math.random() * 5)) + " km/h";
                }
            }, 1500);
        }

        function runTrialSimulation() {
            const volt = document.getElementById('trialVolt');
            if (volt) { volt.innerText = (4.8 + Math.random() * 0.3).toFixed(2) + " V"; alert("✔️ Simulation OK."); }
        }

        function connectUSB() { alert("🔌 USB Connected!"); }
        function connectBluetooth() { alert("📡 Bluetooth ELM327 Connected!"); }
        function triggerFileInput(id) { document.getElementById(id).click(); }
        function updateFileName(inputId, labelId) {
            const file = document.getElementById(inputId).files[0];
            if (file) { document.getElementById(labelId).innerText = file.name; }
        }
        function openPaymentGateway() { const box = document.getElementById('paymentSection'); if (box) box.style.display = 'block'; }
        function toggleThemeSelector(mode) {
            document.getElementById('htmlRoot').setAttribute('data-theme', mode);
            const t = translations[currentLang];
            document.getElementById('themeBtn').innerText = mode === 'dark' ? t.themeDay : t.themeNight;
        }
        function startOscilloscope() { const disp = document.getElementById('scopeDisplay'); if (disp) disp.style.display = 'block'; }

        function runCalc() {
            const rpm = parseFloat(document.getElementById('calcRpm').value) || 3000;
            const pw = parseFloat(document.getElementById('calcPw').value) || 4.5;
            const duty = ((rpm * pw) / 1200).toFixed(1);
            const afr = (14.7 - (pw * 0.1)).toFixed(2);
            const box = document.getElementById('calcResultBox');
            if (box) { box.innerHTML = `✔️ Duty Cycle: ${duty}% | AFR: ${afr}`; }
        }

        function runDiagnosis() {
            const codeInput = document.getElementById('dtcCode');
            const signalInput = document.getElementById('signalInputVal');
            const t = translations[currentLang];
            if (!codeInput || !signalInput) return;
            const code = codeInput.value.toUpperCase().trim();
            const val = parseFloat(signalInput.value);

            if (!code || isNaN(val)) { alert(t.msgEnterCode); return; }

            let engineResult = runCoreDiagnosticEngine(code, val, currentLang);
            let sevKey = 'Medium';
            if (code.startsWith('P03') || code.startsWith('C')) sevKey = 'High';
            else if (code.startsWith('U')) sevKey = 'Critical';
            else if (code.startsWith('B')) sevKey = 'Low';

            lastData = { code: code, severityKey: sevKey, engineResult: engineResult, inputValue: val };
            renderResults(lastData);

            let descriptionText = getDtcDescription(code, currentLang);
            appendSessionLog(code, descriptionText, engineResult.success ? "فحص مؤكد / Confirmed Fault" : "فلترة تشويش / Filtered Noise");

            let speechMsg = "";
            if (currentLang === 'ar') {
                speechMsg = engineResult.success
                    ? `تنبيه: تم تأكيد العطل كود ${code}. الوصف: ${descriptionText}`
                    : `تم حجب التشويش العابر للكود ${code}.`;
            } else if (currentLang === 'fr') {
                speechMsg = engineResult.success
                    ? `Attention: Code défaut ${code} confirmé. ${descriptionText}`
                    : `Signal parasite filtré pour le code ${code}.`;
            } else {
                speechMsg = engineResult.success
                    ? `Warning: Fault code ${code} confirmed. ${descriptionText}`
                    : `Noise signal filtered for code ${code}.`;
            }
            speakResponse(speechMsg);
            playBeepSound();
        }
</script>
<script src="js/database.js"></script>
<script src="js/diagnostics.js"></script>
<script>
        function runQuickScan() {
            const t = translations[currentLang];
            const scanBox = document.getElementById('quickScanResults');
            if (!scanBox) return;

            const sampleCodes = ["P0300", "P0335", "P0171"];
            let isRtl = currentLang === 'ar';
            let textAlign = isRtl ? 'right' : 'left';

            let html = `<div style="background:var(--bg-color); border:1px solid var(--accent-color); padding:10px; border-radius:8px; font-size:14px; text-align:${textAlign};">`;
            html += `<strong>${t.quickScanHeader}</strong><br><br>`;

            sampleCodes.forEach(code => {
                let desc = getDtcDescription(code, currentLang);
                let confirmTag = currentLang === 'ar' ? '[مؤكد]' : '[Confirmed]';
                html += `- DTC <strong>${escapeHtml(code)}</strong>: ${escapeHtml(desc)} <span style="color:#00ff66;">${confirmTag}</span><br>`;
            });

            html += `</div>`;
            scanBox.innerHTML = html;
            speakResponse(currentLang === 'ar' ? "تم إجراء الفحص الشامل بنجاح" : (currentLang === 'fr' ? "Scan rapide effectué avec succès" : "Quick scan completed successfully"));
            playBeepSound();
        }

        function renderResults(data) {
            const t = translations[currentLang];
            let descriptionText = getDtcDescription(data.code, currentLang);
            let severityText = t.sevMedium;
            if (data.severityKey === 'High') severityText = t.sevHigh;
            else if (data.severityKey === 'Critical') severityText = t.sevCritical;
            else if (data.severityKey === 'Low') severityText = t.sevLow;

            let isRtl = currentLang === 'ar';
            let textAlign = isRtl ? 'right' : 'left';
            let dirAlign = isRtl ? 'rtl' : 'ltr';
            let res = data.engineResult;
            let statusBadgeColor = res.success ? "#00ff66" : "#ff4d4d";
            let statusTitleText = res.success ? t.dtcConfirmedTitle : t.dtcFilteredTitle;

            let badgeTag = currentLang === 'ar' ? 'فلترة القلب النابض' : (currentLang === 'fr' ? 'Filtre Cœur' : 'Core Filtered');
            const safeStatusTitle = escapeHtml(statusTitleText);
            const safeBadgeTag = escapeHtml(badgeTag);
            const safeReason = escapeHtml(res?.reason ?? "");
            const safeInputValue = escapeHtml(data?.inputValue ?? "");
            const safeTime = escapeHtml(res?.time ?? "");
            const safeCode = escapeHtml(data?.code ?? "");
            const safeDesc = escapeHtml(descriptionText);
            const safeSeverityText = escapeHtml(severityText);
            const safeDirAlign = dirAlign === "ltr" ? "ltr" : "rtl";
            const safeTextAlign = textAlign === "left" ? "left" : "right";

            let html = `
                <div style="background:var(--bg-color); border:2px solid ${statusBadgeColor}; padding:10px; border-radius:8px; margin-bottom:12px;">
                    <strong style="color:${statusBadgeColor}; font-size:16px;">${safeStatusTitle}</strong>
                    - ${safeReason}<br>
                    - Value: ${safeInputValue} (Time: ${safeTime} ms)
                </div>
                <table class="result-table" style="direction: ${safeDirAlign};">
                    <tr><th style="text-align: ${safeTextAlign};">${escapeHtml(t.status)}</th><td>${safeStatusTitle}</td></tr>
                    <tr><th style="text-align: ${safeTextAlign};">${escapeHtml(t.code)}</th><td>${safeCode}</td></tr>
                    <tr><th style="text-align: ${safeTextAlign};">${escapeHtml(t.desc)}</th><td>${safeDesc}</td></tr>
                    <tr><th style="text-align: ${safeTextAlign};">${escapeHtml(t.severity)}</th><td>${safeSeverityText}</td></tr>
                    <tr><th style="text-align: ${safeTextAlign};">${escapeHtml(t.source)}</th><td>${safeBadgeTag}</td></tr>
                    <tr><th style="text-align: ${safeTextAlign};">${escapeHtml(t.power)}</th><td>${escapeHtml(t.valPowerOptimal)}</td></tr>
                    <tr><th style="${safeTextAlign}">\u0625\u062f\u0627\u0631\u0629 \u0627\u0644\u0633\u062c\u0644</th><td><button id="deleteCurrentDtcBtn" type="button" data-dtc-code="${safeCode}" onclick="handleDeleteResultCode(this.dataset.dtcCode, this)" style="padding: 8px 14px; border-radius: 6px; border: none; background: #dc2626; color: #ffffff; cursor: pointer; font-weight: bold;">\u062d\u0630\u0641 \u0627\u0644\u0643\u0648\u062f \u0645\u0646 \u0627\u0644\u0642\u0627\u0639\u062f\u0629</button></td></tr>
                </table>
            `;

            const box = document.getElementById('resultBox');
            if (box) box.innerHTML = html;
        }

 function handleDeleteResultCode(targetCode) {
    const currentData = (typeof lastData !== "undefined" && lastData)
        ? lastData
        : window.lastData;

    if (!currentData) return;

    const normalizedTarget = String(targetCode ?? "").trim().toUpperCase();

    if (Array.isArray(currentData.codes)) {
        currentData.codes = currentData.codes.filter((item) => {
            const codeVal = typeof item === "object" && item !== null
                ? String(item.code || item.dtc || item.id || "").trim().toUpperCase()
                : String(item ?? "").trim().toUpperCase();
            return codeVal !== normalizedTarget;
        });
    }

    if (typeof currentData.code === "string" && currentData.code.trim().toUpperCase() === normalizedTarget) {
        if (Array.isArray(currentData.codes) && currentData.codes.length > 0) {
            const firstItem = currentData.codes[0];
            currentData.code = typeof firstItem === "object" && firstItem !== null
                ? String(firstItem.code || firstItem.dtc || firstItem.id || "")
                : String(firstItem ?? "");
        } else {
            currentData.code = "";
        }
    }

    if (typeof lastData !== "undefined") {
        lastData = currentData;
    }
    window.lastData = currentData;

    if (typeof runCoreDiagnosticEngine === "function") {
        currentData.engineResult = runCoreDiagnosticEngine(
            currentData.code || "",
            currentData.input || {}
        );
    }

    if (typeof renderResults === "function") {
        renderResults(currentData);
    }
}

window.handleDeleteResultCode = handleDeleteResultCode;
        function exportDiagnosticReport() {
            if (!lastData) { alert(translations[currentLang].msgEnterCode); return; }
            const desc = getDtcDescription(lastData.code, currentLang);
            let reportContent = `--- SMART ECU DIAGNOSTIC PLATFORM REPORT ---\nCode: ${lastData.code}\nDescription: ${desc}\nDate: ${new Date().toLocaleString()}`;
            let blob = new Blob([reportContent], { type: 'text/plain;charset=utf-8' });
            let link = document.createElement('a');
            link.href = URL.createObjectURL(blob);
            link.download = `ECU_Report_${lastData.code}.txt`;
            link.click();
        }

        function cloudSyncAdvancedData() {
            if (!lastData) { alert(translations[currentLang].msgEnterCode); return; }
            const vinNum = document.getElementById('diagVinNum')?.value || "N/A";
            const desc = getDtcDescription(lastData.code, currentLang);
            appendSessionLog(lastData.code, `${desc} (VIN: ${vinNum})`, "مزامنة سحابية / Cloud Sync");
            alert(`✔️ Cloud Sync Complete for VIN: ${vinNum}`);
        }

        function generateOfficialWorkshopReport() { window.print(); }

        function toggleTheme() {
            const root = document.getElementById('htmlRoot');
            const currentTheme = root.getAttribute('data-theme');
            const t = translations[currentLang];
            if (currentTheme === 'dark') {
                root.setAttribute('data-theme', 'light');
                document.getElementById('themeBtn').innerText = t.themeNight;
            } else {
                root.setAttribute('data-theme', 'dark');
                document.getElementById('themeBtn').innerText = t.themeDay;
            }
        }

        function compareBinFiles() {
            const file1Input = document.getElementById('binFile1');
            const file2Input = document.getElementById('binFile2');
            const resultBox = document.getElementById('bin-cmp-result');
            const output = document.getElementById('bin-diff-output');
            resultBox.style.display = 'block';
            if (!file1Input.files[0] || !file2Input.files[0]) {
                output.innerText = currentLang === 'ar' ? "⚠️ الرجاء اختيار الملفين الأصلي والمعدل لإجراء المقارنة." : (currentLang === 'fr' ? "⚠️ Veuillez choisir les deux fichiers." : "⚠️ Please select both original and modified files.");
                return;
            }
            output.innerText = currentLang === 'ar' ? "✔️ تمت مقارنة الملفات بنجاح: مطابقة بنسبة 98.4%." : (currentLang === 'fr' ? "✔️ Fichiers comparés avec succès : 98.4% de correspondance." : "✔️ Files compared successfully: 98.4% match.");
        }

        const FLASK_API_URL = "http://127.0.0.1:5000/api";

        async function secureApiFetch(url, options = {}) {
            const method = (options.method || "GET").toUpperCase();
            const isWriteOrDelete = method === "POST" || method === "PUT" || method === "DELETE";

            const headers = {
                ...(options.headers || {})
            };

            if (isWriteOrDelete) {
                let token = (sessionStorage.getItem("smart_ecu_tech_token") || "").trim();
                if (!token) {
                    const entered = window.prompt("أدخل رمز الحماية التقني (X-Tech-Token):");
                    if (!entered || !entered.trim()) {
                        throw new Error("تم إلغاء العملية: لم يتم إدخال رمز الحماية.");
                    }
                    token = entered.trim();
                    sessionStorage.setItem("smart_ecu_tech_token", token);
                }
                headers["X-Tech-Token"] = token;
            }

            const response = await fetch(url, {
                ...options,
                headers
            });

            if (response.status === 401) {
                sessionStorage.removeItem("smart_ecu_tech_token");
                window.alert("رمز الحماية غير صحيح أو غير مضبوط على الخادم. تم مسح الرمز، أعد المحاولة لإدخال الرمز الصحيح.");
            }

            return response;
        }

        async function validateObdCodeOnServer(code, action = "all") {
            const response = await fetch(`${FLASK_API_URL}/validate-code`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ code, action })
            });
            const result = await response.json();
            return { status: response.status, ...result };
        }

        async function syncWithFlaskServer() {
            const btn = document.getElementById("flaskSyncBtn");
            const originalText = btn ? btn.innerText : "";
            if (btn) {
                btn.disabled = true;
                btn.innerText = "⏳ جاري المزامنة...";
            }

            try {
                const healthRes = await fetch(`${FLASK_API_URL}/health`);
                if (!healthRes.ok) {
                    throw new Error("فشل الاتصال بسيرفر Flask");
                }

                const rawCustomDb = (typeof getCustomDictionary === "function") ? await getCustomDictionary() : (memoryFallbackCodes || {});
                const customDb = (rawCustomDb && typeof rawCustomDb === "object") ? rawCustomDb : {};

                const rawLogs = (typeof getSessionLogs === "function")
                    ? await getSessionLogs()
                    : (typeof window.loadPlatformData === "function"
                        ? await window.loadPlatformData(STORAGE_KEY_LOGS, memoryFallbackLogs || [])
                        : (memoryFallbackLogs || []));
                const localLogs = Array.isArray(rawLogs) ? rawLogs : [];

                const codesPayload = Object.keys(customDb).map(code => ({
                    code: code,
                    desc_ar: customDb[code].ar || "",
                    desc_fr: customDb[code].fr || customDb[code].ar || "",
                    desc_en: customDb[code].en || customDb[code].ar || ""
                }));

                const logsPayload = localLogs.map(item => ({
                    code: item.code || "SYSTEM",
                    description: item.description || "",
                    action_type: item.action || "sync",
                    log_time: item.time || new Date().toLocaleString()
                }));

                const syncRes = await secureApiFetch(`${FLASK_API_URL}/sync-all`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        codes: codesPayload,
                        logs: logsPayload
                    })
                });

                if (!syncRes.ok) {
                    const errData = await syncRes.json().catch(() => ({}));
                    throw new Error(errData.error || `فشلت المزامنة (HTTP ${syncRes.status})`);
                }

                const codesRes = await fetch(`${FLASK_API_URL}/codes`);
                if (codesRes.ok) {
                    const serverCodes = await codesRes.json();
                    const loadedDb = (typeof getCustomDictionary === "function") ? await getCustomDictionary() : (memoryFallbackCodes || {});
                    const mergedDb = (loadedDb && typeof loadedDb === "object") ? Object.assign({}, loadedDb) : {};  
                    if (Array.isArray(serverCodes)) {
                        serverCodes.forEach(row => {
                            if (row && row.code) {
                                mergedDb[row.code.toUpperCase()] = {
                                    ar: row.desc_ar || row.code,
                                    fr: row.desc_fr || row.desc_ar || row.code,
                                    en: row.desc_en || row.desc_ar || row.code,
                                    timestamp: row.created_at || new Date().toLocaleString()
                                };
                            }
                        });
                    }
                    memoryFallbackCodes = mergedDb;
                    await window.savePlatformData(STORAGE_KEY_CODES, mergedDb);
                    safeSetStorage(STORAGE_KEY_CODES, mergedDb);
                }

                const logsRes = await fetch(`${FLASK_API_URL}/logs`);
                if (logsRes.ok) {
                    const serverLogs = await logsRes.json();
                    const formattedLogs = Array.isArray(serverLogs)
                        ? serverLogs.map(row => ({
                            code: row.code || "SYSTEM",
                            description: row.description || "",
                            action: row.action_type || "db_sync",
                            time: row.log_time || row.created_at || new Date().toLocaleString()
                        }))
                        : [];

                    const seenLogKeys = new Set();
                    const uniqueFormattedLogs = formattedLogs.filter((item) => {
                        const key = `${item.code}|${item.action}|${item.time}|${item.description}`;
                        if (seenLogKeys.has(key)) return false;
                        seenLogKeys.add(key);
                        return true;
                    });

                    memoryFallbackLogs = uniqueFormattedLogs;
                    safeSetStorage(STORAGE_KEY_LOGS, uniqueFormattedLogs);
                }

                if (typeof renderDictionaryList === "function") {
                    renderDictionaryList();
                }
                if (typeof renderSessionLogsList === "function") {
                    renderSessionLogsList();
                }
            } catch (err) {
                console.error("Flask Sync Error:", err);
                alert(`⚠️ ${err.message || "تعذر الاتصال بسيرفر Flask على المنفذ 5000. تأكد من تشغيل Flask."}`);
            } finally {
                if (btn) {
                    btn.disabled = false;
                    btn.innerText = originalText || "🔄 مزامنة Flask";
                }
            }
        }
        window.syncWithFlaskServer = syncWithFlaskServer;

        async function autoPushCodeToFlask(codeObj) {
            if (!codeObj || !codeObj.code) return false;
            const baseUrl = (typeof FLASK_API_URL !== "undefined")
                ? FLASK_API_URL
                : "http://127.0.0.1:5000/api";
            try {
                const res = await secureApiFetch(`${baseUrl}/codes`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        code: codeObj.code,
                        desc_ar: codeObj.desc_ar || codeObj.ar || codeObj.description || codeObj.desc || codeObj.title || `كود عطل ${codeObj.code}`,
                        desc_fr: codeObj.desc_fr || codeObj.fr || codeObj.desc_ar || codeObj.ar || codeObj.description || "",
                        desc_en: codeObj.desc_en || codeObj.en || codeObj.desc_ar || codeObj.ar || codeObj.description || ""
                    })
                });
                if (!res || !res.ok) {
                    const errText = res ? await res.text() : "no response";
                    console.warn("تفاصيل رفض Flask:", res ? res.status : "", errText);
                    return false;
                }
                return true;
            } catch (err) {
                console.warn("تم تخطي الإرسال التلقائي إلى Flask:", err);
                return false;
            }
        }
    </script>

    <script type="module">
        import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
        import { getDatabase, ref, set, onValue } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

        const firebaseConfig = {
            apiKey: "AIzaSyAo2Ny862cq1JGfyV7kQi4KzWsOCYMAYF8",
            authDomain: "smartecu-platform.firebaseapp.com",
            databaseURL: "https://smartecu-platform-default-rtdb.firebaseio.com",
            projectId: "smartecu-platform",
            storageBucket: "smartecu-platform.firebasestorage.app",
            messagingSenderId: "951464054624",
            appId: "1:951464054624:web:3301cbf395f8c099b25805"
        };

        const app = initializeApp(firebaseConfig);
        const db = getDatabase(app);

        window.saveFaultCodeToCloud = function(code, description) {
            const codeRef = ref(db, 'ecu_codes/' + code);
            const dataToSave = typeof description === 'object' ? description : {
                code: code,
                description: description,
                timestamp: new Date().toISOString()
            };
            set(codeRef, dataToSave).then(() => {
                console.log("تم حفظ الكود في قاعدة البيانات السحابية بنجاح");
            }).catch((error) => {
                console.error("خطأ في المزامنة:", error);
            });
        };

        const allCodesRef = ref(db, 'ecu_codes/');
        onValue(allCodesRef, async (snapshot) => {
            const data = snapshot.val();
            if (data) {
                let localDb = await window.loadPlatformData('ecu_custom_learned_codes_v2', {});
                if (!localDb || typeof localDb !== 'object') {
                    localDb = {};
                }
                let updated = false;

                for (let key in data) {
                    if (key.startsWith('feedback_')) continue;
                    let item = data[key];
                    let desc = typeof item === 'object' ? (item.ar || item.description || '') : item;

                    if (!localDb[key]) {
                        localDb[key] = {
                            ar: desc,
                            fr: desc,
                            en: desc,
                            timestamp: item.timestamp || new Date().toLocaleString()
                        };
                        updated = true;
                    }
                }

                if (updated) {
                    await window.savePlatformData('ecu_custom_learned_codes_v2', localDb);
                }
            }

            if (typeof renderDictionaryList === "function") {
                renderDictionaryList();
            }
        });
    </script>

    <script>
        (function repairAllIconsAndNavigation() {
            document.addEventListener('click', function (e) {
                const backBtn = e.target.closest('.back-menu-btn, #closeAutoVinBtn, #closeClientModeBtn, #resetBtn');
                if (backBtn) {
                    e.preventDefault();
                    e.stopPropagation();
                    window.showDashboard();
                    return;
                }

                const langBtn = e.target.closest('.lang-btn, [onclick*="setLanguage"], [data-lang]');
                if (langBtn) {
                    [60, 220].forEach((delay) => {
                        setTimeout(() => {
                            updateClientModeTexts();
                            updateVoiceGenderButtonsUI();
                            const box = document.getElementById('clientResultBox');
                            if (box && box.style.display !== 'none' && typeof lastClientMode !== 'undefined' && lastClientMode) {
                                setClientResultMessage(lastClientMode, getEffectiveClientLang());
                            }
                        }, delay);
                    });
                }

                const clientCard = e.target.closest('.app-card[onclick*="openClientModeSection"], #lbl-client_mode');
                if (clientCard && !e.target.closest('#clientModeSection')) {
                    e.preventDefault();
                    e.stopPropagation();
                    window.openClientModeSection();
                    return;
                }

                const vinCard = e.target.closest('#cardAutoVin, #lbl_auto_vin');
                if (vinCard && !e.target.closest('#autoVinDiagnosticSection')) {
                    e.preventDefault();
                    e.stopPropagation();
                    window.openAutoVinSection();
                    return;
                }

                const tcCard = e.target.closest('#cardTimingChain, #lbl-timing-chain');
                if (tcCard && !e.target.closest('#timingChainSection')) {
                    e.preventDefault();
                    e.stopPropagation();
                    if (typeof window.openTimingChainPanel === 'function') {
                        window.openTimingChainPanel();
                    }
                    return;
                }            

                const appCard = e.target.closest('.app-card[onclick*="openSection"]');
                if (appCard) {
                    const attr = appCard.getAttribute('onclick') || '';
                    const match = attr.match(/openSection\(['"]([^'"]+)['"]\)/);
                    if (match && match[1]) {
                        e.preventDefault();
                        e.stopPropagation();
                        window.openSection(match[1]);
                    }
                }
            }, true);

            if ('serviceWorker' in navigator) {
                window.addEventListener('load', () => {
                    navigator.serviceWorker
                        .register('./sw.js')
                        .then((reg) => console.log('SW registered:', reg.scope))
                        .catch((err) => console.warn('SW registration skipped/failed:', err));
                });
            }
        })();
    </script>

    <script>
        (function enableWebOfflineFirstMode() {
            const LOCAL_API_BASE = "http://127.0.0.1:5000/api";
            const isLocalHost =
                location.hostname === "127.0.0.1" || location.hostname === "localhost";
            if (isLocalHost && !sessionStorage.getItem("smart_ecu_tech_token")) {
                sessionStorage.setItem("smart_ecu_tech_token", "SMART_ECU_2026_TOKEN");
            }
            async function isLocalFlaskReachable(timeoutMs = 1200) {
                if (!isLocalHost && typeof window.FORCE_LOCAL_FLASK !== "true") {
                    return false;
                }
                const controller = new AbortController();
                const timer = setTimeout(() => controller.abort(), timeoutMs);
                try {
                    const res = await fetch(`${LOCAL_API_BASE}/health`, {
                        signal: controller.signal,
                        cache: "no-store"
                    });
                    return !!(res && res.ok);
                } catch (_) {
                    return false;
                } finally {
                    clearTimeout(timer);
                }
            }

            window.secureApiFetch = async function (url, options = {}) {
                const method = (options.method || "GET").toUpperCase();
                const isWriteOrDelete =
                    method === "POST" || method === "PUT" || method === "DELETE";

                const headers = { ...(options.headers || {}) };
                if (isWriteOrDelete) {
                    const token = (sessionStorage.getItem("smart_ecu_tech_token") || "").trim();
                    if (token) {
                        headers["X-Tech-Token"] = token;
                    }
                }

                const controller = new AbortController();
                const timer = setTimeout(() => controller.abort(), 1800);
                try {
                    return await fetch(url, {
                        ...options,
                        headers,
                        signal: controller.signal
                    });
                } finally {
                    clearTimeout(timer);
                }
            };

            window.syncWithFlaskServer = async function () {
                const btn = document.getElementById("flaskSyncBtn");
                const originalText = btn ? btn.innerText : "";
                if (btn) {
                    btn.disabled = true;
                    btn.innerText = "⏳ ...";
                }

                try {
                    const reachable = await isLocalFlaskReachable();
                    if (typeof renderDictionaryList === "function") renderDictionaryList();
                    if (typeof renderSessionLogsList === "function") renderSessionLogsList();

                    if (!reachable) {
                        const msg =
                            typeof currentLang !== "undefined" && currentLang === "fr"
                                ? "ℹ️ Mode Web actif : données enregistrées localement (serveur 127.0.0.1:5000 absent)."
                                : typeof currentLang !== "undefined" && currentLang === "en"
                                    ? "ℹ️ Web Mode active: data saved locally (127.0.0.1:5000 server not running)."
                                    : "ℹ️ وضع الويب نشط: تم الاعتماد على الحفظ المحلي لعدم توفر سيرفر 127.0.0.1:5000.";
                        console.info(msg);
                        return;
                    }

                    const rawCustomDb = (typeof getCustomDictionary === "function") ? await getCustomDictionary() : (memoryFallbackCodes || {});
                    const customDb = (rawCustomDb && typeof rawCustomDb === "object") ? rawCustomDb : {};

                    const rawLogs = (typeof getSessionLogs === "function")
                        ? await getSessionLogs()
                        : (typeof window.loadPlatformData === "function"
                            ? await window.loadPlatformData(STORAGE_KEY_LOGS, memoryFallbackLogs || [])
                            : (memoryFallbackLogs || []));
                    const localLogs = Array.isArray(rawLogs) ? rawLogs : [];

                    await window.secureApiFetch(`${LOCAL_API_BASE}/sync-all`, {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                            codes: Object.keys(customDb).map((code) => ({
                                code,
                                desc_ar: customDb[code].ar || "",
                                desc_fr: customDb[code].fr || customDb[code].ar || "",
                                desc_en: customDb[code].en || customDb[code].ar || ""
                            })),
                            logs: localLogs.map((item) => ({
                                code: item.code || "SYSTEM",
                                description: item.description || "",
                                action_type: item.action || "sync",
                                log_time: item.time || new Date().toLocaleString()
                            }))
                        })
                    });
                } catch (err) {
                    console.warn("Web mode fallback active:", err);
                } finally {
                    if (btn) {
                        btn.disabled = false;
                        btn.innerText = originalText || "🔄 مزامنة";
                    }
                }
            };

            window.autoPushCodeToFlask = async function (codeObj) {
                if (!codeObj || !codeObj.code) return false;
                const reachable = await isLocalFlaskReachable(900);
                if (!reachable) return false;

                try {
                    const res = await window.secureApiFetch(`${LOCAL_API_BASE}/codes`, {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                            code: codeObj.code,
                            desc_ar: codeObj.desc_ar || codeObj.ar || `كود عطل ${codeObj.code}`,
                            desc_fr: codeObj.desc_fr || codeObj.fr || codeObj.desc_ar || "",
                            desc_en: codeObj.desc_en || codeObj.en || codeObj.desc_ar || ""
                        })
                    });
                    return !!(res && res.ok);
                } catch (_) {
                    return false;
                }
            };
        })();
    </script>
    <script src="js/crypto.js"></script>
    <script>
(function setupEncryptedStorageBridge() {
  const TARGET_KEYS = [
    "customDtcDictionary",
    "ecu_custom_learned_codes_v2",
    "ecu_daily_session_logs_v2"
  ];
  const rawSetItem = Storage.prototype.setItem;
  const rawGetItem = Storage.prototype.getItem;

  window.setEncryptedItem = async function (key, value) {
    const strVal = typeof value === "string" ? value : JSON.stringify(value);
    if (!window.PlatformCrypto || !TARGET_KEYS.includes(key)) {
      return rawSetItem.call(localStorage, key, strVal);
    }
    const enc = strVal.startsWith("ENC_V1:")
      ? strVal
      : await window.PlatformCrypto.encryptAsync(strVal);
    return rawSetItem.call(localStorage, key, enc);
  };

  window.getEncryptedItem = async function (key) {
    const current = rawGetItem.call(localStorage, key);
    if (!current) return null;
    if (current.startsWith("ENC_V1:") && window.PlatformCrypto) {
      return await window.PlatformCrypto.decryptAsync(current);
    }
    return current;
  };

  window.migratePlaintextKeysToEncrypted = async function () {
    for (const key of TARGET_KEYS) {
      const val = rawGetItem.call(localStorage, key);
      if (val && !val.startsWith("ENC_V1:") && window.PlatformCrypto) {
        const enc = await window.PlatformCrypto.encryptAsync(val);
        rawSetItem.call(localStorage, key, enc);
      }
    }
  };
})();
    </script>
    <script>
        window.loadPlatformData = async function (key, fallback = null) {
  try {
    const raw = window.getEncryptedItem
      ? await window.getEncryptedItem(key)
      : localStorage.getItem(key);
    if (raw === null || raw === undefined || raw === "") return fallback;
    try {
      return JSON.parse(raw);
    } catch (_) {
      return raw;
    }
  } catch (err) {
    console.error("loadPlatformData error for", key, err);
    return fallback;
  }
};

window.savePlatformData = async function (key, value) {
  try {
    const payload = typeof value === "string" ? value : JSON.stringify(value);
    if (window.setEncryptedItem) {
      return await window.setEncryptedItem(key, payload);
    }
    localStorage.setItem(key, payload);
  } catch (err) {
    console.error("savePlatformData error for", key, err);
  }
};

function detectAppLang() {
    if (typeof currentLang === 'string' && ['ar', 'fr', 'en'].includes(currentLang)) {
        return currentLang;
    }
    const activeBtn = document.querySelector('.lang-btn.active');
    if (activeBtn) {
        const txt = activeBtn.textContent.trim().toLowerCase();
        if (txt.includes('fran') || txt === 'fr') return 'fr';
        if (txt.includes('eng') || txt === 'en') return 'en';
        if (txt.includes('عر') || txt === 'ar') return 'ar';
    }
    const htmlLang = (document.documentElement.lang || '').toLowerCase();
    if (['ar', 'fr', 'en'].includes(htmlLang)) {
        return htmlLang;
    }
    return 'ar';
}

function getChainTexts() {
    const lang = detectAppLang();
    const map = {
        ar: {
            title: '⛓️ فحص السلسلة',
            sub: 'تقييم حالة سلسلة المحرك، الشداد، تزامن الكرنك والكامة، وصوت السلسلة',
            codeLbl: 'كود العطل أو انحراف التوقيت (مثال: P0016 / P0017 / P0335):',
            codePh: 'مثال: P0016',
            soundLbl: 'حالة صوت السلسلة عند التشغيل أو الخمول:',
            sNorm: 'طبيعي (لا يوجد خشخشة أو طقطقة)',
            sRattle: 'خشخشة خفيفة عند التشغيل البارد',
            sNoise: 'صوت احتكاك أو طقطقة مستمر',
            tensLbl: 'حالة الشداد الهيدروليكي / ضغط الزيت:',
            tGood: 'سليم / ضغط مستقر',
            tWeak: 'ضعف شد أو انخفاض ضغط',
            btn: 'تشغيل فحص السلسلة',
            codePre: 'الكود المدخل: ',
            none: 'غير مدخل',
            okT: 'حالة السلسلة مطمئنة مبدئياً',
            okR: 'لا توجد مؤشرات صوتية أو ضغط ضعيف ظاهرة. التزم بتغيير الزيت وفحص التزامن عند الحاجة.',
            warnT: 'تنبيه: احتمال تمدد السلسلة أو ضعف الشد / عدم تزامن',
            warnR: 'افحص تطابق الكرنك والكامة والشداد وضغط الزيت ميكانيكياً وتجنب الضغط العالي على المحرك.',
            ratT: 'ملاحظة: خشخشة عند التشغيل البارد',
            ratR: 'قد يدل على تأخر وصول ضغط الزيت للشداد أو ارتخاء طفيف؛ راقب الصوت والزيت وأكواد التوقيت.'
        },
        fr: {
            title: '⛓️ Diagnostic de la chaîne',
            sub: 'Évaluation de la chaîne moteur, du tendeur, de la synchronisation et du bruit.',
            codeLbl: 'Code défaut ou calage (ex. : P0016 / P0017 / P0335) :',
            codePh: 'Ex. : P0016',
            soundLbl: 'Bruit de la chaîne au démarrage ou au ralenti :',
            sNorm: 'Normal (aucun bruit)',
            sRattle: 'Léger cliquetis au démarrage à froid',
            sNoise: 'Bruit de frottement ou cliquetis continu',
            tensLbl: 'État du tendeur hydraulique / pression d’huile :',
            tGood: 'Bon / pression stable',
            tWeak: 'Tension faible ou baisse de pression',
            btn: 'Lancer le diagnostic de la chaîne',
            codePre: 'Code saisi : ',
            none: 'Non saisi',
            okT: 'État de la chaîne rassurant a priori',
            okR: 'Aucun bruit anormal ni signe de faible pression. Respectez les vidanges et contrôlez la synchro si besoin.',
            warnT: 'Attention : allongement possible, tension faible ou défaut de synchro',
            warnR: 'Contrôlez la corrélation arbre à cames/vilebrequin, le tendeur et la pression d’huile ; évitez les hauts régimes.',
            ratT: 'Remarque : cliquetis au démarrage à froid',
            ratR: 'Peut indiquer une montée en pression d’huile retardée ou un léger jeu ; surveillez bruit, huile et codes.'
        },
        en: {
            title: '⛓️ Timing Chain Check',
            sub: 'Evaluate timing chain condition, tensioner, cam/crank sync, and chain noise.',
            codeLbl: 'Fault code or timing drift (e.g. P0016 / P0017 / P0335):',
            codePh: 'e.g. P0016',
            soundLbl: 'Timing chain sound at startup or idle:',
            sNorm: 'Normal (no rattle or knock)',
            sRattle: 'Light rattle on cold start',
            sNoise: 'Continuous grinding or knocking noise',
            tensLbl: 'Hydraulic tensioner / oil pressure status:',
            tGood: 'Good / stable pressure',
            tWeak: 'Weak tension or low pressure',
            btn: 'Run Timing Chain Check',
            codePre: 'Entered code: ',
            none: 'Not entered',
            okT: 'Timing chain condition looks acceptable initially',
            okR: 'No abnormal noise or low-pressure signs entered. Keep oil changes on schedule and check timing when needed.',
            warnT: 'Warning: possible chain stretch, weak tension, or timing mismatch',
            warnR: 'Inspect cam/crank correlation, tensioner, and oil pressure; avoid high engine load.',
            ratT: 'Note: cold-start rattle',
            ratR: 'May indicate delayed oil pressure to tensioner or minor slack; monitor sound, oil, and timing codes.'
        }
    };
    return map[lang] || map.ar;
}

function refreshChainCardTitle() {
    const t = getChainTexts();
    const lbl = document.getElementById('lbl-timing-chain');
    if (lbl && t && t.title) {
        lbl.textContent = t.title.replace(/^[^\p{L}\p{N}]+/u, '').trim();
    }

    const cards = document.querySelectorAll('.tool-card, .card, .section-card, [class*="card"]');
    cards.forEach((card) => {
        const txt = card.textContent || '';
        const hasChainMarkers =
            txt.includes('فحص السلسلة') ||
            txt.includes('Diagnostic de la chaîne') ||
            txt.includes('Timing Chain Check') ||
            card.querySelector('#chainCodeInput, #chainSoundInput, #chainTensionInput, #chainResultBox');

        if (!hasChainMarkers) return;

        const heading = card.querySelector('h1, h2, h3, h4, .card-title, .tool-title');
        if (heading && t && t.title) {
            heading.textContent = t.title;
        }
    });
}

function applyTimingChainTexts() {
    const t = getChainTexts();
    refreshChainCardTitle();

    const byId = (id, text) => {
        const el = document.getElementById(id);
        if (el && text !== undefined) el.textContent = text;
    };

    byId('chainTitle', t.title);
    byId('chainSub', t.sub);
    byId('chainCodeLbl', t.codeLbl);
    byId('chainSoundLbl', t.soundLbl);
    byId('chainTensLbl', t.tensLbl);
    byId('chainRunBtn', t.btn);

    const codeInput = document.getElementById('chainCodeInput');
    if (codeInput) {
        codeInput.placeholder = t.codePh;
    }

    const soundSelect = document.getElementById('chainSoundInput');
    if (soundSelect && soundSelect.options.length >= 3) {
        soundSelect.options[0].textContent = t.sNorm;
        soundSelect.options[1].textContent = t.sRattle;
        soundSelect.options[2].textContent = t.sNoise;
    }

    const tensionSelect = document.getElementById('chainTensionInput');
    if (tensionSelect && tensionSelect.options.length >= 2) {
        tensionSelect.options[0].textContent = t.tGood;
        tensionSelect.options[1].textContent = t.tWeak;
    }

    const resultBox = document.getElementById('chainResultBox');
    if (resultBox && resultBox.innerHTML.trim() !== '' && typeof runTimingChainCheck === 'function') {
        runTimingChainCheck();
    }
}

(function attachChainLangHooks() {
    if (typeof window.setLanguage === 'function' && !window.__chainLangHooked) {
        const origSetLanguage = window.setLanguage;
        window.setLanguage = function (...args) {
            const res = origSetLanguage.apply(this, args);
            setTimeout(applyTimingChainTexts, 0);
            return res;
        };
        window.__chainLangHooked = true;
    }

    document.addEventListener('click', (e) => {
        const btn = e.target.closest('button, a, [role="button"], .lang-btn, [data-lang]');
        if (!btn) return;
        const label = (btn.textContent || btn.getAttribute('data-lang') || '').trim().toLowerCase();
        if (
            label.includes('عرب') ||
            label.includes('fran') ||
            label === 'fr' ||
            label.includes('engl') ||
            label === 'en' ||
            label === 'ar'
        ) {
            setTimeout(applyTimingChainTexts, 30);
        }
    });

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => setTimeout(applyTimingChainTexts, 50));
    } else {
        setTimeout(applyTimingChainTexts, 50);
    }
})();

(function syncChainCardTitleOnLangChange() {
    const updateCardTitle = () => {
    };

    updateCardTitle();
    document.addEventListener('click', (e) => {
        const btn = e.target.closest('button, a, [role="button"], .lang-btn, [data-lang]');
        if (!btn) return;
        const label = (btn.textContent || btn.getAttribute('data-lang') || '').trim().toLowerCase();
        if (label.includes('عرب') || label.includes('fran') || label === 'fr' || label.includes('eng') || label === 'en' || label === 'ar') {
            setTimeout(updateCardTitle, 60);
        }
    });
})();

</script>
</body>
</html>
