// =========================================================
// WorkPulse — configuration
// =========================================================

// URL du fichier APK. Par défaut, l'APK est servi depuis ce même site
// (Render Static Site). Pour une nouvelle version : remplacez le fichier
// WorkPulse.apk dans ce dossier et poussez sur Git.
const APK_URL = "./WorkPulse.apk";

// URL WhatsApp de l'administrateur (optionnelle).
// Laisser vide pour ne pas afficher le bouton.
// Exemple : "https://wa.me/213XXXXXXXXX"
const WHATSAPP_URL = "";

// =========================================================
// Téléchargement de l'application
// =========================================================

function triggerApkDownload() {
  const link = document.createElement("a");
  link.href = APK_URL;
  link.download = "WorkPulse.apk";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

document.getElementById("downloadBtn").addEventListener("click", triggerApkDownload);
document.getElementById("floatingDownloadBtn").addEventListener("click", triggerApkDownload);

// =========================================================
// QR code — pointe toujours vers cette page elle-même
// =========================================================

if (window.QRCode) {
  new QRCode(document.getElementById("qrcode"), {
    text: window.location.href,
    width: 168,
    height: 168,
    colorDark: "#16233F",
    colorLight: "#ffffff",
    correctLevel: QRCode.CorrectLevel.M
  });
}

// =========================================================
// Bouton WhatsApp (affiché uniquement si WHATSAPP_URL est défini)
// =========================================================

if (WHATSAPP_URL) {
  const slot = document.getElementById("whatsappSlot");
  const link = document.createElement("a");
  link.href = WHATSAPP_URL;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.className = "btn btn--whatsapp";
  link.innerHTML = "<span>💬 Contacter sur WhatsApp</span>";
  slot.appendChild(link);
}

// =========================================================
// Traduction FR / AR
// La mise en page ne bascule jamais : seul le texte passe en RTL
// (voir la classe body.lang-ar dans style.css). Le sens de lecture
// des paragraphes change, mais les boutons, icônes et cartes
// gardent toujours la même position à l'écran.
// =========================================================

const translations = {
  fr: {
    pageTitle: "WorkPulse — Installer l'application",
    heroSubtitle: "Application mobile de gestion des employés",

    installEyebrow: "Avant de commencer",
    installTitle: "Comment installer WorkPulse ?",
    installIntro: "Voici les étapes à suivre pour installer l'application sur votre téléphone Android.",

    step1Title: "Télécharger",
    step1Text: "Appuyez sur <strong>Télécharger l'application</strong> un peu plus bas.",
    step2Title: "Ouvrir le fichier",
    step2Text: "Une fois le téléchargement terminé, ouvrez le fichier <strong>WorkPulse.apk</strong> depuis la notification de téléchargement ou depuis le dossier <strong>Téléchargements</strong>.",
    step3Title: "Autoriser l'installation",
    step3Text: "Android peut afficher un message indiquant que l'installation depuis cette source est bloquée. Dans ce cas, appuyez sur <strong>Paramètres</strong>, autorisez temporairement l'installation depuis cette source, puis revenez à l'installation.",
    step4Title: "Installer",
    step4Text: "Appuyez sur <strong>Installer</strong>.",
    step5Title: "Ouvrir WorkPulse",
    step5Text: "Une fois l'installation terminée, appuyez sur <strong>Ouvrir</strong>.",

    downloadEyebrow: "Étape 1",
    downloadTitle: "Télécharger WorkPulse",
    downloadText: "Téléchargez l'application WorkPulse sur votre téléphone Android.",
    downloadBtnLabel: "Télécharger l'application",
    downloadHint: "Le téléchargement démarre automatiquement dans votre navigateur.",

    qrText: "Vous pouvez également scanner ce QR code avec votre téléphone pour accéder à la page d'installation.",

    loginEyebrow: "Étape 2",
    loginTitle: "Première connexion",
    loginStep1Title: "Connectez-vous",
    loginStep1Text: "Utilisez l'identifiant professionnel fourni par l'administrateur.",
    passwordLabel: "Mot de passe initial :",
    loginStep2Title: "Changez votre mot de passe",
    loginStep2Text: "Lors de votre première connexion, WorkPulse vous demandera obligatoirement de créer un nouveau mot de passe. Vous devez effectuer cette étape avant d'accéder à l'application.",

    calloutTitle: "Important",
    calloutText: "<code dir=\"ltr\">newUser@2026</code> est uniquement votre mot de passe initial. Vous devez le remplacer lors de votre première connexion.",

    helpTitle: "Besoin d'aide ?",
    helpText: "Si vous rencontrez un problème lors du téléchargement, de l'installation ou de votre première connexion, contactez l'administrateur."
  },

  ar: {
    pageTitle: "WorkPulse — تثبيت التطبيق",
    heroSubtitle: "تطبيق جوال لإدارة الموظفين",

    installEyebrow: "قبل البدء",
    installTitle: "كيف تُثبّت تطبيق WorkPulse؟",
    installIntro: "اتبع هذه الخطوات لتثبيت التطبيق على هاتفك الذي يعمل بنظام أندرويد.",

    step1Title: "التحميل",
    step1Text: "اضغط على <strong>تحميل التطبيق</strong> بالأسفل قليلاً.",
    step2Title: "فتح الملف",
    step2Text: "بعد اكتمال التحميل، افتح ملف <strong>WorkPulse.apk</strong> من إشعار التحميل أو من مجلد <strong>التنزيلات</strong>.",
    step3Title: "السماح بالتثبيت",
    step3Text: "قد يعرض أندرويد رسالة تفيد بأن التثبيت من هذا المصدر محظور. في هذه الحالة، اضغط على <strong>الإعدادات</strong>، وفعّل السماح المؤقت بالتثبيت من هذا المصدر، ثم عد إلى عملية التثبيت.",
    step4Title: "التثبيت",
    step4Text: "اضغط على <strong>تثبيت</strong>.",
    step5Title: "فتح WorkPulse",
    step5Text: "بعد اكتمال التثبيت، اضغط على <strong>فتح</strong>.",

    downloadEyebrow: "الخطوة 1",
    downloadTitle: "تحميل WorkPulse",
    downloadText: "قم بتحميل تطبيق WorkPulse على هاتفك الذي يعمل بنظام أندرويد.",
    downloadBtnLabel: "تحميل التطبيق",
    downloadHint: "يبدأ التحميل تلقائيًا في متصفحك.",

    qrText: "يمكنك أيضًا مسح رمز QR هذا بهاتفك للوصول إلى صفحة التثبيت.",

    loginEyebrow: "الخطوة 2",
    loginTitle: "أول تسجيل دخول",
    loginStep1Title: "سجّل الدخول",
    loginStep1Text: "استخدم المعرّف المهني الذي قدّمه لك المسؤول.",
    passwordLabel: "كلمة المرور الأولية:",
    loginStep2Title: "غيّر كلمة المرور",
    loginStep2Text: "عند أول تسجيل دخول، سيطلب منك WorkPulse إلزاميًا إنشاء كلمة مرور جديدة. يجب إتمام هذه الخطوة قبل الوصول إلى التطبيق.",

    calloutTitle: "تنبيه هام",
    calloutText: "كلمة المرور <code dir=\"ltr\">newUser@2026</code> هي كلمة المرور الأولية فقط. يجب استبدالها عند أول تسجيل دخول.",

    helpTitle: "هل تحتاج إلى مساعدة؟",
    helpText: "إذا واجهت مشكلة أثناء التحميل أو التثبيت أو تسجيل الدخول لأول مرة، تواصل مع المسؤول."
  }
};

function applyLanguage(lang) {
  const dict = translations[lang];
  if (!dict) return;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key] !== undefined) {
      el.innerHTML = dict[key];
    }
  });

  document.getElementById("pageTitle").textContent = dict.pageTitle;
  document.title = dict.pageTitle;

  // Only the <html lang> attribute changes for accessibility/SEO.
  // dir stays "ltr" on purpose: only text blocks flip to RTL via the
  // body.lang-ar rules in style.css, the page layout itself never mirrors.
  document.documentElement.setAttribute("lang", lang);
  document.body.classList.toggle("lang-ar", lang === "ar");

  document.getElementById("langFr").classList.toggle("is-active", lang === "fr");
  document.getElementById("langAr").classList.toggle("is-active", lang === "ar");
  document.getElementById("langFr").setAttribute("aria-pressed", String(lang === "fr"));
  document.getElementById("langAr").setAttribute("aria-pressed", String(lang === "ar"));
}

document.getElementById("langFr").addEventListener("click", () => applyLanguage("fr"));
document.getElementById("langAr").addEventListener("click", () => applyLanguage("ar"));
