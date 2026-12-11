function resolveDiagnosticResultBox() {
    return (
        document.getElementById("resultBox") ||
        document.getElementById("clientResultBox")
    );
}

function renderResults(data) {
    const safeData = data || {};
    const code = String(safeData.code || "").trim();
    const severityKey = safeData.severityKey || "medium";
    const engineResult = safeData.engineResult || {};

    const lblCode = "\u0627\u0644\u0643\u0648\u062f";
    const lblDesc = "\u0627\u0644\u0648\u0635\u0641";
    const lblSeverity = "\u0645\u0633\u062a\u0648\u0649 \u0627\u0644\u062e\u0637\u0648\u0631\u0629";
    const lblReason = "\u0627\u0644\u062a\u0641\u0627\u0635\u064a\u0644";
    const lblManage = "\u0625\u062f\u0627\u0631\u0629 \u0627\u0644\u0633\u062c\u0644";
    const btnDeleteLabel = "\u062d\u0630\u0641 \u0627\u0644\u0643\u0648\u062f \u0645\u0646 \u0627\u0644\u0642\u0627\u0639\u062f\u0629";

    const descText =
        safeData.desc_ar ||
        safeData.desc ||
        engineResult.reason ||
        "\u0646\u062a\u064a\u062c\u0629 \u062a\u0634\u062e\u064a\u0635 \u0627\u0644\u0643\u0648\u062f";

    const reasonText =
        engineResult.reason ||
        "\u062a\u0645 \u062a\u0648\u0644\u064a\u062f \u0627\u0644\u0646\u062a\u064a\u062c\u0629 \u0628\u0646\u062c\u0627\u062d";

    const escapedCodeAttr = code.replace(/"/g, "&quot;").replace(/'/g, "&#39;");

    const deleteRowHtml = code
        ? `
        <tr>
            <td style="padding: 8px; font-weight: bold;">${lblManage}</td>
            <td style="padding: 8px;">
                <button
                    id="deleteCurrentDtcBtn"
                    type="button"
                    data-dtc-code="${escapedCodeAttr}"
                    onclick="handleDeleteResultCode(this.dataset.dtcCode, this)"
                    style="padding: 8px 14px; border-radius: 6px; border: none; background: #dc2626; color: #ffffff; cursor: pointer; font-weight: bold;">
                    ${btnDeleteLabel}
                </button>
            </td>
        </tr>
    `
        : "";

    const html = `
        <table class="result-table" style="width: 100%; border-collapse: collapse; margin-top: 10px;">
            <tbody>
                <tr>
                    <td style="padding: 8px; font-weight: bold; width: 28%;">${lblCode}</td>
                    <td style="padding: 8px;">${code || "-"}</td>
                </tr>
                <tr>
                    <td style="padding: 8px; font-weight: bold;">${lblDesc}</td>
                    <td style="padding: 8px;">${descText}</td>
                </tr>
                <tr>
                    <td style="padding: 8px; font-weight: bold;">${lblSeverity}</td>
                    <td style="padding: 8px;">${severityKey}</td>
                </tr>
                <tr>
                    <td style="padding: 8px; font-weight: bold;">${lblReason}</td>
                    <td style="padding: 8px;">${reasonText}</td>
                </tr>
                ${deleteRowHtml}
            </tbody>
        </table>
    `;

    const box = resolveDiagnosticResultBox();
    if (box) {
        box.style.display = "block";
        box.hidden = false;
        box.innerHTML = html;
    }
}

async function handleDeleteResultCode(code, btnEl) {
    const cleanCode = String(code || "").trim();
    if (!cleanCode) return;

    try {
        if (btnEl) {
            btnEl.disabled = true;
        }

        if (typeof window.deleteDtcCodeBackend !== "function") {
            throw new Error("deleteDtcCodeBackend is not defined");
        }

        await window.deleteDtcCodeBackend(cleanCode);

        const box = resolveDiagnosticResultBox();
        if (box) {
            box.style.display = "block";
            box.hidden = false;
            const msgPrefix = "\u062a\u0645 \u062d\u0630\u0641 \u0627\u0644\u0643\u0648\u062f ";
            const msgSuffix = " \u0645\u0646 \u0642\u0627\u0639\u062f\u0629 \u0627\u0644\u0628\u064a\u0627\u0646\u0627\u062a \u0628\u0646\u062c\u0627\u062d.";
            box.innerHTML =
                `<p style="color:#00a86b; font-weight:bold; margin:8px 0;">` +
                msgPrefix +
                `<strong>` +
                cleanCode +
                `</strong>` +
                msgSuffix +
                `</p>`;
        }
    } catch (err) {
        console.error("Delete DTC error:", err);
        alert("\u062a\u0639\u0630\u0631 \u062d\u0630\u0641 \u0627\u0644\u0643\u0648\u062f: " + err.message);
        if (btnEl) {
            btnEl.disabled = false;
        }
    }
}

window.renderResults = renderResults;
window.handleDeleteResultCode = handleDeleteResultCode;
function runTimingChainCheck() {
    const codeInput = document.getElementById("dtcCodeInput") || document.getElementById("codeInput");
   const valInput = document.getElementById("signalInputVal") || document.getElementById("sensorValueInput")

    const enteredCode = codeInput ? codeInput.value.trim().toUpperCase() : "";
    const rawValue = valInput && valInput.value !== "" ? parseFloat(valInput.value) : null;

    // رموز شائعة ترتبط بتزامن الكرنك والكامة أو استطالة السلسلة
    const timingCodes = ["P0016", "P0017", "P0018", "P0019", "P0008", "P0009", "P0011", "P0012"];
    const hasTimingCode = timingCodes.includes(enteredCode);

    // تقييم مبسط بناءً على القيمة المدخلة أو الرمز إن وُجد
    let statusText = "✅ تزامن سلسلة المحرك ضمن الحدود الطبيعية";
    let severity = "منخفض / سليم";
    let description = "لا توجد مؤشرات واضحة على استطالة السلسلة أو اختلال تزامن الكرنك والكامة من المعطيات الحالية. يُنصح بمراقبة صوت المحرك عند التشغيل البارد.";
    let signalScore = "96.5% (مستقر)";

    if (hasTimingCode || (rawValue !== null && (rawValue < 150 || rawValue > 850))) {
        statusText = "⚠️ اشتباه استطالة أو اختلال تزامن سلسلة المحرك";
        severity = "عالي — يتطلب فحصاً دقيقاً";
        description = hasTimingCode
            ? `تم رصد الكود ${enteredCode} المرتبط بتزامن عمود المرفق/الحدبات أو توقيت الصمامات، مما يشير لاحتمال تمدد السلسلة أو ضعف الشداد.`
            : `القيمة المدخلة (${rawValue}) تشير إلى انحراف أو تذبذب يستدعي التحقق من ضغط الزيت وحالة شداد السلسلة ومقارنة إشارتي الكرنك والكامة.`;
        signalScore = "68.0% (تذبذب / انحراف)";
    } else if (rawValue !== null && (rawValue < 250 || rawValue > 700)) {
        statusText = "🔔 تنبيه مبكر لفحص شداد وسلسلة المحرك";
        severity = "متوسط";
        description = `القيمة الحالية (${rawValue}) تقع قرب الحد الانتقالي؛ يُستحسن الاستماع لصوت خشخشة أو طرق خفيف عند بدء التشغيل البارد وفحص لزوجة ومستوى زيت المحرك.`;
        signalScore = "84.2% (متوسط)";
    }

    const resultPayload = {
        code: enteredCode || "TIMING-CHAIN",
        status: statusText,
        description: description,
        severity: severity,
        source: "فحص مستقل — سلسلة المحرك الداخلية",
        signalStrength: signalScore,
        value: rawValue !== null ? rawValue : "غير محدد"
    };
const box = document.getElementById("resultBox");
if (box) {
    box.innerHTML = `
        <div style="background:#1e293b; border:1px solid #d97706; border-radius:8px; padding:12px; margin-top:10px; color:#f8fafc; text-align:right;">
            <div style="font-weight:bold; color:#fbbf24; margin-bottom:6px;">⛓️ ${resultPayload.source} (${resultPayload.code})</div>
            <div><strong>الحالة:</strong> ${resultPayload.status}</div>
            <div><strong>الخطورة:</strong> ${resultPayload.severity}</div>
            <div><strong>قوة الإشارة:</strong> ${resultPayload.signalStrength}</div>
            <div><strong>القيمة:</strong> ${resultPayload.value}</div>
            <div style="margin-top:6px; color:#cbd5e1;">${resultPayload.description}</div>
        </div>
    `;
} else {
    console.log("Timing Chain Check Result:", resultPayload);
}
}

window.runTimingChainCheck = runTimingChainCheck;