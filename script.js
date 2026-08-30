// =========================================================
// WorkPulse — configuration
// =========================================================

// URL HTTPS directe du fichier APK (ex : lien d'une GitHub Release).
// Remplacer cette valeur à chaque nouvelle version de l'application —
// c'est la SEULE ligne à modifier pour mettre à jour le téléchargement.
const APK_URL = "APK_URL";

// URL WhatsApp de l'administrateur (optionnelle).
// Laisser vide pour ne pas afficher le bouton.
// Exemple : "https://wa.me/213XXXXXXXXX"
const WHATSAPP_URL = "";

// =========================================================
// Téléchargement de l'application
// =========================================================

document.getElementById("downloadBtn").addEventListener("click", () => {
  const link = document.createElement("a");
  link.href = APK_URL;
  link.download = "WorkPulse.apk";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
});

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
