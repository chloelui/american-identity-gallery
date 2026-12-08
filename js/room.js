// ---------- GRAB PAGE ELEMENTS ----------
const artifacts = DATA[document.body.dataset.room];
const world = document.getElementById("world");
const avatar = document.getElementById("avatar");
const body = document.getElementById("avatar-body");
const legs = document.getElementById("avatar-legs");
const overlay = document.getElementById("overlay");

const WALK_FRAMES = [
    "images/avatar-legs-1.png",
    "images/avatar-legs-2.png",
    "images/avatar-legs-3.png"
];
const IDLE_LEGS = "images/avatar-legs-1.png";
const BODY_SIDE = "images/avatar-body-side.png";
const BODY_BACK = "images/avatar-body-back.png";
const LOOK_LEGS = "images/avatar-legs-4.png";

// preload every image to avoid flicker first time it swaps in
[...WALK_FRAMES, IDLE_LEGS, BODY_SIDE, BODY_BACK, LOOK_LEGS].forEach(src => { new Image().src = src; });

let looking = false;
let lookFlip = 1;

// ---------- SCROLLABLE HALLWAY ----------
const START = 600, SPACING = 300;
const END_PAD = 250;
world.style.width = window.innerWidth + "px";
const itemEls = [];

artifacts.forEach((a, i) => {
    const el = document.createElement("div");

    // read plaque setting or use "below" if didn't write one
    const plaquePos = a.plaque || "below";
    el.className = `item ${a.type} plaque-${plaquePos}`;
    el.style.visibility = "hidden";
    itemEls.push(el);
    if (a.plaqueGap) el.style.gap = a.plaqueGap;

    const artSize = a.artHeight
        ? `height:${a.artHeight}; width:auto; max-height:none; max-width:none`
        : "max-height:32vh";
    
    // artwork w/ custom frame if given
    let artHTML;
    if (a.frame) {
        artHTML = `
        <div class="frame-wrap" style="--inset:${a.frameInset || "-8%"}">
            <img class="art" style="${artSize}" src="${a.image}" alt="${a.title}">
            <img class="frame" src="${a.frame}" alt="">
        </div>`;
    } else {
        artHTML = `<img class="art plain"  style="${artSize}" src="${a.image}" alt="${a.title}">`;
    }

    // pedestal image if given
    const pedestalHTML = a.pedestal 
        ? `<img class="pedestal" src="${a.pedestal}" alt="" style="width:${a.pedestalWidth || "16vh"}; margin-top:${a.pedestalGap || "0px"}">` 
        : "";

    const metaHTML = a.meta
        ? a.meta.split("·").map(part => `<span>${part.trim()}</span>`).join("")
        : "";

    // put art and pedestal together
    el.innerHTML = `
        <div class="piece">${artHTML}${pedestalHTML}</div>
        <div class="plaque"><b>${a.short}</b>${metaHTML}</div>`;

    el.querySelector(".plaque").addEventListener("click", () => openCard(a));
    world.appendChild(el);
});

// ---------- EVEN SPACING ----------
// Measures each artifact's full visible width and places one after other w/ even spacing
function layoutItems() {
    let cursor = START;
    itemEls.forEach(el => {
        el.style.left = "0px";
        const base = el.getBoundingClientRect().left;

        // find leftmost + rightmost edges of everything visible in this artifact
        let minL = Infinity, maxR = -Infinity;
        el.querySelectorAll(".art, .frame, .pedestal, .plaque").forEach(n => {
            const r = n.getBoundingClientRect();
            minL = Math.min(minL, r.left);
            maxR = Math.max(maxR, r.right);
        });

        const overhang = base - minL;
        el.style.left = (cursor + overhang) + "px";
        cursor += (maxR - minL) + SPACING;
        el.style.visibility = "visible";
    });
    // hallway ends END_PAD px after last artifact
    world.style.width = Math.max(cursor - SPACING + END_PAD, window.innerWidth) + "px";
}

Promise.all([
    document.fonts.ready,
    ...[...world.querySelectorAll(".item img")].map(img => img.decode().catch(() => {}))
]).then(layoutItems);

window.addEventListener("resize", layoutItems);

// ---------- POP-UP CARD ----------
function openCard(a) {
    document.getElementById("card-title").textContent = a.title;
    document.getElementById("card-meta").textContent = a.meta;
    document.getElementById("card-body").textContent = a.body;
    overlay.hidden = false;
    keys.left = keys.right = false; // stop walking while reading

    const pieceRect = itemEls[artifacts.indexOf(a)].querySelector(".piece").getBoundingClientRect();
    const worldLeft = world.getBoundingClientRect().left;
    const artX = pieceRect.left - worldLeft + pieceRect.width / 2;
    const avatarCenter = x + AVATAR_W() / 2;
    lookFlip = artX > avatarCenter ? -1 : 1;
    looking = true;
}
function closeCard() { overlay.hidden = true; looking = false; }
document.getElementById("close").addEventListener("click", closeCard);
overlay.addEventListener("click", e => { if (e.target === overlay) closeCard(); }); // click dim area
document.addEventListener("keydown", e => { if (e.key === "Escape") closeCard(); });

// ---------- KEYBOARD INPUT ----------
const keys = { left: false, right: false };
function setKey(e, down) {
    if (!overlay.hidden) return;    // ignore arrows while card is open
    if (e.key === "ArrowLeft" || e.key.toLowerCase() === "a") keys.left = down;
    if (e.key === "ArrowRight" || e.key.toLowerCase() === "d") keys.right = down;
    if (e.key.startsWith("Arrow")) e.preventDefault();
}
document.addEventListener("keydown", e => setKey(e, true));
document.addEventListener("keyup", e => setKey(e, false));

// ---------- AVATAR ANIMATION ----------
const MIN_X = () => window.innerWidth * 0.02;
let x = MIN_X();
let facing = 1;
let last = performance.now(), walkTimer = 0, frame = 0;
const SPEED = 320;
const FRAME_TIME = 0.12;
const AVATAR_W = () => avatar.offsetWidth;
const MAX_X = () => world.offsetWidth - AVATAR_W() - 40;

function loop(now) {
    const dt = (now - last) / 1000; last = now;
    const dir = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);

    if (looking) {
        body.src = BODY_BACK;
        legs.src = LOOK_LEGS;
    } else if (dir !== 0) {
        body.src = BODY_SIDE;
        facing = dir;
        x = Math.min(Math.max(x + dir * SPEED * dt, MIN_X()), MAX_X());
        walkTimer += dt;
        if (walkTimer > FRAME_TIME) {
            walkTimer = 0;
            frame = (frame + 1) % WALK_FRAMES.length;
        }
        legs.src = WALK_FRAMES[frame];
    } else {
        body.src = BODY_SIDE;
        legs.src = IDLE_LEGS;
        frame = 0; walkTimer = 0;
    }

    avatar.style.left = x + "px";
    const flip = looking ? lookFlip : facing;
    avatar.style.transform = `scaleX(${flip})`;   // flips container w/ body + legs together

    const vw = window.innerWidth;
    const cam = Math.min(Math.max(x - vw / 2, 0), world.offsetWidth - vw);
    world.style.transform = `translateX(${-cam}px)`;

    requestAnimationFrame(loop);
}
requestAnimationFrame(loop);