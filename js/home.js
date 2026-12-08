// ---------- GRAB PAGE ELEMENTS ----------
const sign = document.getElementById("sign");
const overlay = document.getElementById("overlay");

// ---------- OPEN / CLOSE THE POPUP ----------
function openGuide() { overlay.hidden = false; }
function closeGuide() { overlay.hidden = true; }

sign.addEventListener("click", openGuide);
document.getElementById("close").addEventListener("click", closeGuide);
overlay.addEventListener("click", e => { if (e.target === overlay) closeGuide(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeGuide(); });