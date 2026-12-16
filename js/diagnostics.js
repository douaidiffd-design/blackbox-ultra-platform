function getTimingCodeDetails(code, lang) {
  const sensorCodes = ['P0335', 'P0336', 'P0340', 'P0341', 'P0345'];
  const vvtTimingCodes = [
    'P0010', 'P0011', 'P0012', 'P0013', 'P0014', 'P0015',
    'P0016', 'P0017', 'P0018', 'P0019',
    'P0020', 'P0021', 'P0022', 'P0024'
  ];
  const customTimingCodes = ['P0008', 'P0009'];

  const messages = {
    sensor: {
      ar: 'عطل في دائرة أو إشارة حساس الكرنك/الكامة: افحص التوصيلات الكهربائية، الفيش، مقاومة الحساس، ومسنن القراءة قبل الحكم بتمدد السلسلة.',
      fr: 'Défaut de signal ou de circuit capteur vilebrequin/arbre à cames : contrôlez le faisceau, les connecteurs, le capteur et la cible avant de conclure à un allongement de chaîne.',
      en: 'Crankshaft/camshaft sensor circuit or signal fault: inspect wiring, connectors, sensor resistance, and reluctor wheel before diagnosing chain stretch.'
    },
    vvt: {
      ar: 'انحراف في توقيت الكامة أو نظام التوقيت المتغير (VVT): افحص صمامات التحكم بالزيت (OCV)، ضغط ومستوى الزيت، وتطابق علامات التوقيت.',
      fr: 'Décalage de distribution ou système VVT : vérifiez les électrovannes d’huile (OCV), la pression/niveau d’huile et le calage mécanique.',
      en: 'Camshaft timing or VVT system deviation: inspect oil control valves (OCV), oil pressure/level, and mechanical timing alignment.'
    },
    custom: {
      ar: 'كود تزامن مسجّل ضمن قائمة المتابعة الخاصة بالمنصة: راجع وصف الكود في جهاز الفحص وتحقق من تطابق الكرنك والكامة وضغط الزيت.',
      fr: 'Code de synchronisation enregistré dans la liste personnalisée : vérifiez la référence exacte sur la valise et contrôlez le calage ainsi que la pression d’huile.',
      en: 'Synchronization code registered in the custom watchlist: verify exact scanner definition and inspect timing alignment and oil pressure.'
    }
  };

  if (sensorCodes.includes(code)) {
    return messages.sensor[lang] || messages.sensor.ar;
  }
  if (vvtTimingCodes.includes(code)) {
    return messages.vvt[lang] || messages.vvt.ar;
  }
  if (customTimingCodes.includes(code)) {
    return messages.custom[lang] || messages.custom.ar;
  }
  return null;
}

function escapeChainHtml(val) {
    return String(val ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function getTimingChainRunTexts() {
    const lang = (typeof detectAppLang === "function"
        ? detectAppLang()
        : (typeof currentLang === "string" ? currentLang : "ar"));

    const texts = {
        ar: {
            title: "نتيجة فحص السلسلة",
            enteredCode: "الكود المدخل",
            none: "غير مدخل",
            confirmedFault: "تم رصد مؤشر تنبيه أو كود مرتبط بتوقيت المحرك/السلسلة.",
            normalCheck: "لا توجد مؤشرات خطورة فورية ظاهرة من المدخلات الحالية.",
            normalState: "حالة الصوت والشداد ضمن المعدل الطبيعي مبدئياً.",
            abnormalState: "يرجى فحص صوت السلسلة والشداد وضغط الزيت ميكانيكياً.",
            timingCodeNote: "الكود المدخل يرتبط بتزامن الكرنك/الكامة أو حساس الموضع؛ يُنصح بفحص التوقيت الفعلي."
        },
        fr: {
            title: "Résultat du diagnostic de chaîne",
            enteredCode: "Code saisi",
            none: "Non saisi",
            confirmedFault: "Une alerte ou un code lié à la distribution / synchronisation a été détecté.",
            normalCheck: "Aucun signe critique immédiat selon les paramètres saisis.",
            normalState: "Le bruit et le tendeur paraissent normaux à première vue.",
            abnormalState: "Vérifiez le bruit de chaîne, le tendeur et la pression d’huile mécaniquement.",
            timingCodeNote: "Le code saisi concerne la corrélation AAC/vilebrequin ou un capteur ; vérifiez le calage."
        },
        en: {
            title: "Timing Chain Check Result",
            enteredCode: "Entered code",
            none: "Not entered",
            confirmedFault: "An alert or fault indicator related to timing/chain condition was detected.",
            normalCheck: "No immediate critical signs from the entered values.",
            normalState: "Sound and tension status appear normal initially.",
            abnormalState: "Inspect chain noise, tensioner, and oil pressure mechanically.",
            timingCodeNote: "The entered code relates to cam/crank correlation or position sensing; verify timing."
        }
    };

    return texts[lang] || texts.ar;
}

function runTimingChainCheck() {
    const t = getTimingChainRunTexts();
    const codeInput = document.getElementById("chainCodeInput");
    const soundInput = document.getElementById("chainSoundInput");
    const tensionInput = document.getElementById("chainTensionInput");
    const resultBox = document.getElementById("chainResultBox");

    const rawCode = codeInput ? codeInput.value.trim().toUpperCase() : "";
    const soundVal = soundInput ? soundInput.value : "normal";
    const tensionVal = tensionInput ? tensionInput.value : "good";

    const timingCodes = ["P0008", "P0009", "P0011", "P0012", "P0014", "P0015", "P0016", "P0017", "P0018", "P0019", "P0335", "P0340"];
    const hasTimingCode = rawCode.length > 0 && timingCodes.some((c) => rawCode.includes(c));
    const isAbnormalState = soundVal !== "normal" || tensionVal !== "good";
    const isAlert = hasTimingCode || isAbnormalState;

    const details = [];
    if (isAlert) {
        details.push(`<strong>${escapeChainHtml(t.confirmedFault)}</strong>`);
    } else {
        details.push(`<strong>${escapeChainHtml(t.normalCheck)}</strong>`);
    }

    if (hasTimingCode) {
        details.push(escapeChainHtml(t.timingCodeNote));
    }

    details.push(escapeChainHtml(isAbnormalState ? t.abnormalState : t.normalState));

    if (resultBox) {
        resultBox.style.display = "block";
        resultBox.classList.remove("status-ok", "status-warn", "alert-success", "alert-danger");
        resultBox.classList.add(isAlert ? "alert-danger" : "alert-success");
        resultBox.style.borderWidth = "2px";
        resultBox.style.borderStyle = "solid";
        resultBox.style.borderColor = isAlert ? "#dc2626" : "#16a34a";
        resultBox.style.backgroundColor = isAlert ? "rgba(220, 38, 38, 0.12)" : "rgba(22, 163, 74, 0.12)";
        resultBox.style.color = isAlert ? "#fecaca" : "#bbf7d0";

        const safeCode = rawCode ? escapeChainHtml(rawCode) : escapeChainHtml(t.none);
        resultBox.innerHTML = `
            <div style="margin-bottom:6px;"><strong>${escapeChainHtml(t.title)}</strong></div>
            <div style="margin-bottom:6px;">${escapeChainHtml(t.enteredCode)}: <strong>${safeCode}</strong></div>
            <div>${details.join("<br>")}</div>
        `;
    }
}

window.runTimingChainCheck = runTimingChainCheck;