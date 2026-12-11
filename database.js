window.deleteDtcCodeBackend = async function 
(code) {
  const cleanCode = encodeURIComponent(String(code || "").trim().toUpperCase());
  const token =
    sessionStorage.getItem("smart_ecu_tech_token") || "SMART_ECU_2026_TOKEN";

  const res = await fetch(`http://127.0.0.1:5000/api/codes/${cleanCode}`, {
    method: "DELETE",
    headers: {
      "X-Tech-Token": token,
    },
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `HTTP ${res.status}`);
  }
  return data;
};
(function () {
    "use strict";

    const dtcCatalog = {
        ar: {
            "P0010": "دائرة مشغل توقيت عمود الكامات (البنك 1)",
            "P0016": "عدم تطابق إشارة عمود الكرنك وعمود الكامات (البنك 1)",
            "P0030": "دائرة سخان حساس الأكسجين الأول (البنك 1، حساس 1)",
            "P0087": "ضغط سكة الوقود منخفض عن الحد المطلوب",
            "P0088": "ضغط سكة الوقود مرتفع عن الحد المطلوب",
            "P0100": "دائرة حساس تدفق الهواء الكتلي (MAF)",
            "P0115": "دائرة حساس حرارة سائل التبريد (ECT)",
            "P0120": "دائرة حساس موضع الخانق أو دواسة الوقود (TPS)",
            "P0130": "دائرة حساس الأكسجين الأول (البنك 1، حساس 1)",
            "P0171": "خليط الوقود فقير جداً (البنك 1)",
            "P0172": "خليط الوقود غني جداً (البنك 1)",
            "P0201": "دائرة حاقن الوقود للأسطوانة 1",
            "P0300": "اشتعال غير منتظم أو متعدد في الأسطوانات",
            "P0325": "دائرة حساس الطرق (Knock Sensor - البنك 1)",
            "P0335": "دائرة حساس موضع عمود الكرنك (CKP)",
            "P0340": "دائرة حساس موضع عمود الكامات (CMP - البنك 1)",
            "P0401": "تدفق غير كافٍ في نظام إعادة تدوير غازات العادم (EGR)",
            "P0420": "كفاءة المحول الحفاز دون المستوى المطلوب (البنك 1)",
            "P0500": "دائرة حساس سرعة المركبة (VSS)",
            "P0562": "انخفاض جهد التغذية في النظام الكهربائي",
            "P0700": "طلب إضاءة مؤشر الأعطال من وحدة ناقل الحركة (TCM)",
            "P2002": "انخفاض كفاءة مصيدة جسيمات الديزل (DPF)",
            "P2452": "دائرة حساس ضغط التفاضل لمصيدة الديزل (DPF)",
            "C0031": "دائرة حساس سرعة العجلة الأمامية اليسرى",
            "C0036": "دائرة حساس سرعة العجلة الخلفية اليسرى",
            "C1201": "خلل في نظام مانع الانغلاق / حساسات العجلات (ABS)",
            "B1342": "عطل في وحدة التحكم بالوسائد الهوائية (SRS)",
            "B1600": "خلل في إشارة المفتاح / نظام منع التشغيل (Immo)",
            "U0001": "خلل في ناقل الاتصال عالي السرعة (High Speed CAN)",
            "U0100": "فقدان الاتصال مع وحدة التحكم بالمحرك (ECM/PCM)",
            "U0101": "فقدان الاتصال مع وحدة التحكم بناقل الحركة (TCM)",
            "U0121": "فقدان الاتصال مع وحدة نظام الفرامل (ABS)"
        },
        fr: {
            "P0010": "Circuit actionneur position arbre à cames (Ligne 1)",
            "P0016": "Corrélation vilebrequin / arbre à cames (Ligne 1)",
            "P0030": "Circuit chauffage sonde O2 amont (Ligne 1, Capteur 1)",
            "P0087": "Pression rampe d'alimentation carburant trop basse",
            "P0088": "Pression rampe d'alimentation carburant trop élevée",
            "P0100": "Circuit débitmètre d'air massique (MAF)",
            "P0115": "Circuit sonde température liquide de refroidissement (ECT)",
            "P0120": "Circuit capteur position papillon / pédale (TPS)",
            "P0130": "Circuit sonde lambda amont (Ligne 1, Capteur 1)",
            "P0171": "Mélange trop pauvre (Ligne 1)",
            "P0172": "Mélange trop riche (Ligne 1)",
            "P0201": "Circuit commande injecteur cylindre 1",
            "P0300": "Ratés d'allumage aléatoires ou multiples détectés",
            "P0325": "Circuit capteur de cliquetis (Ligne 1)",
            "P0335": "Circuit capteur position vilebrequin (CKP)",
            "P0340": "Circuit capteur position arbre à cames (CMP - Ligne 1)",
            "P0401": "Débit recyclage gaz d'échappement (EGR) insuffisant",
            "P0420": "Efficacité catalyseur inférieure au seuil (Ligne 1)",
            "P0500": "Circuit capteur vitesse véhicule (VSS)",
            "P0562": "Tension d'alimentation système trop basse",
            "P0700": "Demande allumage voyant défaut par boîte (TCM)",
            "P2002": "Efficacité filtre à particules diesel (FAP / DPF) insuffisante",
            "P2452": "Circuit capteur pression différentielle FAP / DPF",
            "C0031": "Circuit capteur vitesse roue avant gauche",
            "C0036": "Circuit capteur vitesse roue arrière gauche",
            "C1201": "Défaut système ABS / capteurs de vitesse de roue",
            "B1342": "Calculateur airbag (SRS) défectueux",
            "B1600": "Problème signal transpondeur / antidémarrage",
            "U0001": "Bus de communication CAN haute vitesse",
            "U0100": "Perte de communication avec ECM / PCM",
            "U0101": "Perte de communication avec calculateur boîte (TCM)",
            "U0121": "Perte de communication avec module ABS"
        },
        en: {
            "P0010": "Camshaft Position Actuator Circuit (Bank 1)",
            "P0016": "Crankshaft Position - Camshaft Position Correlation (Bank 1)",
            "P0030": "HO2S Heater Control Circuit (Bank 1, Sensor 1)",
            "P0087": "Fuel Rail/System Pressure Too Low",
            "P0088": "Fuel Rail/System Pressure Too High",
            "P0100": "Mass or Volume Air Flow (MAF) Circuit",
            "P0115": "Engine Coolant Temperature (ECT) Circuit",
            "P0120": "Throttle/Pedal Position Sensor/Switch A Circuit",
            "P0130": "O2 Sensor Circuit (Bank 1, Sensor 1)",
            "P0171": "System Too Lean (Bank 1)",
            "P0172": "System Too Rich (Bank 1)",
            "P0201": "Injector Circuit/Open - Cylinder 1",
            "P0300": "Random/Multiple Cylinder Misfire Detected",
            "P0325": "Knock Sensor 1 Circuit (Bank 1)",
            "P0335": "Crankshaft Position Sensor A Circuit",
            "P0340": "Camshaft Position Sensor A Circuit (Bank 1)",
            "P0401": "Exhaust Gas Recirculation Flow Insufficient",
            "P0420": "Catalyst System Efficiency Below Threshold (Bank 1)",
            "P0500": "Vehicle Speed Sensor A Circuit",
            "P0562": "System Voltage Low",
            "P0700": "Transmission Control System MIL Request",
            "P2002": "Diesel Particulate Filter Efficiency Below Threshold",
            "P2452": "DPF Differential Pressure Sensor A Circuit",
            "C0031": "Left Front Wheel Speed Sensor Circuit",
            "C0036": "Left Rear Wheel Speed Sensor Circuit",
            "C1201": "ABS / Wheel Speed System Malfunction",
            "B1342": "Airbag Control Module (SRS) Fault",
            "B1600": "Immobilizer / Key Transponder Signal Error",
            "U0001": "High Speed CAN Communication Bus",
            "U0100": "Lost Communication with ECM/PCM",
            "U0101": "Lost Communication with TCM",
            "U0121": "Lost Communication with ABS Control Module"
        }
    };

    function deepFreeze(obj) {
        if (!obj || typeof obj !== "object") return obj;
        Object.keys(obj).forEach((key) => {
            deepFreeze(obj[key]);
        });
        return Object.freeze(obj);
    }

    function normalizeCode(code) {
        if (typeof code !== "string") return "";
        const cleaned = code.trim().toUpperCase().slice(0, 20);
        return /^[A-Z0-9._-]+$/.test(cleaned) ? cleaned : "";
    }

    function normalizeLang(lang) {
        return ["ar", "fr", "en"].includes(lang) ? lang : "ar";
    }

    window.DTC_CATALOG = deepFreeze(dtcCatalog);

    if (typeof baseDescriptions === "object" && baseDescriptions !== null) {
        ["ar", "fr", "en"].forEach(function (lang) {
            if (!baseDescriptions[lang] || typeof baseDescriptions[lang] !== "object") {
                baseDescriptions[lang] = {};
            }
            const items = dtcCatalog[lang] || {};
            Object.keys(items).forEach(function (code) {
                if (!Object.prototype.hasOwnProperty.call(baseDescriptions[lang], code) || !baseDescriptions[lang][code]) {
                    baseDescriptions[lang][code] = items[code];
                }
            });
        });
    }

    const proDiagHelper = {
        getSeverity(code) {
            const c = normalizeCode(code);
            if (c.startsWith("B") || c.startsWith("C") || c === "P0087" || c === "P0088") {
                return { level: "HIGH", ar: "أولوية عالية", fr: "Priorité élevée", en: "High Priority" };
            }
            if (c.startsWith("U")) {
                return { level: "MEDIUM", ar: "شبكة اتصال", fr: "Réseau / CAN", en: "Network / CAN" };
            }
            return { level: "STANDARD", ar: "فحص قياسي", fr: "Contrôle standard", en: "Standard Check" };
        },
        getChecklist(code, lang) {
            const l = normalizeLang(lang);
            const c = normalizeCode(code);
            if (c.startsWith("U")) {
                return {
                    ar: ["فحص جهد البطارية ونقاط الأرضي.", "فحص خطوط الاتصال والفيش.", "التحقق من تغذية الوحدة المستهدفة."],
                    fr: ["Vérifier tension batterie et masses.", "Contrôler faisceau et connecteurs.", "Vérifier alimentation du calculateur."],
                    en: ["Check battery voltage and grounds.", "Inspect wiring harness and connectors.", "Verify power supply to the module."]
                }[l];
            }
            if (c.startsWith("C")) {
                return {
                    ar: ["فحص الحساس والأسلاك وحلقة السرعة.", "مراقبة سرعة العجلات في القيم الحية.", "فحص فيوزات ومرحلات نظام ABS."],
                    fr: ["Contrôler capteur, faisceau et cible.", "Observer vitesse roues en temps réel.", "Vérifier fusibles et relais ABS."],
                    en: ["Inspect sensor, harness, and tone ring.", "Monitor wheel speed in live data.", "Check ABS fuses and relays."]
                }[l];
            }
            return {
                ar: ["فحص الفيش والأسلاك والتسريبات.", "قراءة القيم الحية ومقارنتها بالمعايير.", "تأكيد العطل قبل استبدال القطعة."],
                fr: ["Contrôler connecteurs, faisceau et fuites.", "Analyser données temps réel.", "Confirmer avant remplacement."],
                en: ["Inspect connectors, wiring, and leaks.", "Check live data against specs.", "Confirm fault before part replacement."]
            }[l];
        }
    };

    window.ProDiagHelper = Object.freeze(proDiagHelper);

    window.SecureStore = {
        prefix: "enc_v1:",
        isReady() {
            return typeof window.CryptoModule !== "undefined" &&
                typeof window.CryptoModule.encryptData === "function" &&
                typeof window.CryptoModule.decryptJSON === "function";
        },
        async saveEncrypted(storageKey, payload, passphrase) {
            if (!this.isReady()) {
                throw new Error("CryptoModule غير متاح. تأكد من تحميل js/crypto.js قبل database.js.");
            }
            if (typeof storageKey !== "string" || !storageKey.trim()) {
                throw new Error("اسم مفتاح التخزين غير صالح.");
            }
            if (typeof passphrase !== "string" || passphrase.length < 4) {
                throw new Error("كلمة المرور أو مفتاح التشفير قصير جداً أو غير صالح.");
            }
            const cipherText = await window.CryptoModule.encryptData(payload, passphrase);
            localStorage.setItem(storageKey.trim(), this.prefix + cipherText);
        },
        async loadEncrypted(storageKey, passphrase) {
            if (!this.isReady()) {
                throw new Error("CryptoModule غير متاح. تأكد من تحميل js/crypto.js قبل database.js.");
            }
            if (typeof storageKey !== "string" || !storageKey.trim()) {
                throw new Error("اسم مفتاح التخزين غير صالح.");
            }
            if (typeof passphrase !== "string" || passphrase.length < 4) {
                throw new Error("كلمة المرور أو مفتاح فك التشفير غير صالحة.");
            }
            const raw = localStorage.getItem(storageKey.trim());
            if (!raw) return null;
            const cipherText = raw.startsWith(this.prefix) ? raw.slice(this.prefix.length) : raw;
            return await window.CryptoModule.decryptJSON(cipherText, passphrase);
        }
    };
})();