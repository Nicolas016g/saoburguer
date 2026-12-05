const menu = {
  combos: [
    ["Combo Bacon Barbecue", "Lanche Bacon Barbecue, batata frita e lata", "46,90", "p50"],
    ["Combo do Chefe", "Lanche do Chefe, batata frita e lata", "50,90", "p52"],
    ["Combo Salada Burger", "Salada Burger, batata frita e lata", "43,90", "p55"],
    ["Combo Bacana JF", "Bacana JF, batata frita e lata", "50,90", "p59"],
    ["Combo Poderoso Chefão", "Chefão, batata frita e lata", "50,90", "p54"],
    ["Combo Poderoso Chefinho", "Chefinho, batata frita e lata", "47,90", "p63"],
    ["Combo Mafioso", "Mafioso, batata frita e lata", "55,90", "p92"],
    ["Combo Glorioso", "Glorioso, batata frita e lata", "58,90", "p107"],
    ["Combo Cheeseburger", "Cheeseburger, batata frita e lata", "43,90", "p113"],
    ["Combo Supremo", "Supremo, batata frita e lata", "55,90", "p119"],
    ["Combo Big Santo", "Big Santo, batata frita e lata", "50,90", "p140"],
    ["Combo Gladiador", "Gladiador, batata e lata", "56,90", "p68"],
    ["Combo Santo Crispy", "Santo Crispy, batata frita e lata", "43,90", "p108"],
    ["Dose dupla Chefão", "Dois Poderoso Chefão", "69,90", "p173"],
    ["2 saladas + batata + refri 1L", "Dois Salada Burger, uma porção de batata e refrigerante de 1 litro", "78,00", "p103"],
    ["2 Chefinho + 2 batatas + refri 1L", "Dois Poderoso Chefinho, duas batatas e refrigerante de 1 litro", "88,90", "p164"],
  ],
  lanches: [
    ["Salada Burger", "Pão de batata, bife 120g, cheddar, alface, tomate, cebola roxa e molho especial", "32,00", "p3"],
    ["Bacon Barbecue", "Brioche, bife 120g, cheddar, bacon e barbecue. Repolho roxo ou alface e tomate", "35,00", "p4"],
    ["Do Chefe", "Brioche, dois bifes de 120g, cheddar em dobro, cebola caramelizada e molho especial", "39,00", "p5"],
    ["Catubacon", "Brioche, blend 180g, catupiry original, bacon e maionese de bacon", "42,00", "p6"],
    ["Kids", "Pão de batata com gergelim, bife 120g, queijo prato e batata smile", "29,00", "p7"],
    ["Santo Frango", "Pão de batata, frango 120g, catupiry, queijo prato e alface americana", "32,00", "p8"],
    ["Bacana JF", "Pão de batata, bife 120g, cheddar, catupiry, bacon, cebola crispy e geleia de pimenta", "39,00", "p9"],
    ["Poderoso Chefão", "Brioche, dois bifes de 120g, bacon, cheddar, picles, onion rings e molho especial", "42,00", "p10"],
    ["Poderoso Chefinho", "Brioche, bife 120g, bacon, cheddar, picles, onion rings e molho especial", "36,00", "p11"],
    ["Gladiador", "Brioche, blend 180g, coalho chapeado, bacon, geleia de pimenta, rúcula e maionese", "45,00", "p68"],
    ["Mafioso", "Brioche, blend 180g, cheddar, cream cheese, bacon e molho chipotle", "44,00", "p74"],
    ["Santo Crispy", "Brioche, 120g de frango empanado, cheddar e catupiry", "32,00", "p105"],
    ["Glorioso", "Pão de sal, três bifes de 120g, três camadas de cheddar, maionese caseira e bacon", "47,00", "p106"],
    ["Supremo Burger", "Brioche, bife 180g, american cheese, bacon e cebola caramelizada", "44,00", "p114"],
    ["Salada promo", "Três Salada Burger", "79,99", "p118"],
    ["Big Santo", "Pão de batata, dois bifes de 120g, cheddar, alface, molho, picles e cebola", "39,00", "p140"],
    ["São Gorgon", "Brioche, duas carnes de 120g, gorgonzola, geleia de pimenta, cebola caramelizada, bacon, maionese e rúcula", "48,90", "p160"],
    ["Cheeseburger", "Pão de batata, bife 180g, queijo prato em dobro, ketchup e mostarda", "32,00", "p95"],
    ["Provo Bacon", "Brioche, duas carnes de 120g na brasa, provolone, bacon, geleia de pimenta, cebola roxa, rúcula e maionese", "44,00", "p180"],
  ],
  porcoes: [
    ["Anel de cebola", "7 unidades", "13,99", "p28"],
    ["Batata smile", "6 unidades", "9,00", "p29"],
    ["Batata frita", "Cerca de 150g", "9,00", "p98"],
    ["Batata com cheddar e bacon", "Cerca de 250g", "29,99", "p109"],
  ],
  bebidas: [
    ["Coca lata", "", "7,00", "p22"],
    ["Guaraná lata", "Sabor conforme disponibilidade", "6,00", "p23"],
    ["Guaraná Antarctica 1L", "", "8,00", "p167"],
  ],
  molhos: [["Maionese caseira", "Sachê", "2,50", ""]],
};

function orderLink(name, price) {
  return "https://wa.me/551633575979?text=" + encodeURIComponent("Olá, quero pedir: " + name + " — R$ " + price);
}

const fotos = {
  p68: "fotos/gladiador.jpg",
  p160: "fotos/gorgon.jpg",
  p9: "fotos/bacana.jpg",
  p59: "fotos/bacana.jpg",
  p3: "fotos/salada.jpg",
  p55: "fotos/salada.jpg",
  p10: "fotos/combo.jpg",
  p54: "fotos/combo.jpg",
};

function foto(photo) {
  return fotos[photo] || `cardapio/${photo}.jpg`;
}

function card(item) {
  const [name, desc, price, photo] = item;
  const media = photo
    ? `<img src="${foto(photo)}" alt="${name}">`
    : `<div class="ph" aria-hidden="true">SB</div>`;
  return `<article class="card">${media}<div class="card-body"><h3>${name}</h3>${desc ? `<p>${desc}</p>` : ""}<div class="card-foot"><strong>R$ ${price}</strong><a class="btn" href="${orderLink(name, price)}">Pedir</a></div></div></article>`;
}

const labels = [
  ["combos", "Combos", "Lanche, batata frita e lata.", "Para levar junto"],
  ["lanches", "Lanches", "Os sanduíches da chapa, no preço da casa.", "Da chapa"],
  ["porcoes", "Porções", "Para dividir ou para completar.", "Para acompanhar"],
  ["bebidas", "Bebidas", "Lata e litro, conforme a casa.", "Para beber"],
  ["molhos", "Molho", "Sachê à parte.", "Extra"],
];

document.getElementById("cardapio").innerHTML = labels
  .map(([key, title, lead, kicker]) => `<section class="wrap" id="${key}"><div class="section-head"><p class="kicker">${kicker}</p><h2>${title}</h2><p class="lede">${lead}</p></div><div class="grid">${menu[key].map(card).join("")}</div></section>`)
  .join("");

const slides = menu.combos.slice(0, 8);
const box = document.querySelector("[data-carousel]");
let index = 0;
box.innerHTML = `<div class="stage">` + slides
  .map((item, i) => {
    const [name, desc, price, photo] = item;
    return `<article class="slide${i === 0 ? " is-on" : ""}"><img src="${foto(photo)}" alt="${name}"><div class="slide-copy"><h3>${name}</h3><p>${desc}</p><div class="slide-row"><strong>R$ ${price}</strong><a class="btn" href="${orderLink(name, price)}">Pedir</a></div></div></article>`;
  })
  .join("") + `</div><button class="nav-btn prev" type="button" data-prev aria-label="Anterior">‹</button><button class="nav-btn next" type="button" data-next aria-label="Próximo">›</button><div class="dots">${slides.map((_, i) => `<button type="button" data-dot="${i}" class="${i === 0 ? "is-on" : ""}" aria-label="Combo ${i + 1}"></button>`).join("")}</div>`;

function show(next) {
  index = (next + slides.length) % slides.length;
  box.querySelectorAll(".slide").forEach((el, i) => el.classList.toggle("is-on", i === index));
  box.querySelectorAll("[data-dot]").forEach((el, i) => el.classList.toggle("is-on", i === index));
}

const motionOk = !matchMedia("(prefers-reduced-motion: reduce)").matches;
let timer = 0;
function play() {
  clearInterval(timer);
  if (!motionOk) return;
  timer = setInterval(() => show(index + 1), 5600);
}
box.querySelector("[data-prev]").onclick = () => { show(index - 1); play(); };
box.querySelector("[data-next]").onclick = () => { show(index + 1); play(); };
box.querySelectorAll("[data-dot]").forEach((el) => {
  el.onclick = () => { show(Number(el.dataset.dot)); play(); };
});
box.addEventListener("mouseenter", () => clearInterval(timer));
box.addEventListener("mouseleave", play);
play();

const sheet = document.querySelector("[data-sheet]");
const menuBtn = document.querySelector("[data-menu]");
function setMenu(open) {
  sheet.hidden = !open;
  menuBtn.setAttribute("aria-expanded", String(open));
  document.body.classList.toggle("lock", open);
}
menuBtn.onclick = () => setMenu(sheet.hidden);
sheet.querySelectorAll("[data-close]").forEach((el) => { el.onclick = () => setMenu(false); });

const topBtn = document.querySelector("[data-top]");
addEventListener("scroll", () => { topBtn.hidden = scrollY < 600; }, { passive: true });
topBtn.onclick = () => scrollTo({ top: 0, behavior: motionOk ? "smooth" : "auto" });

const cursor = document.querySelector("[data-cursor]");
const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
if (fine && cursor) {
  document.body.classList.add("fine");
  cursor.hidden = false;
  let x = innerWidth / 2;
  let y = innerHeight / 2;
  let cx = x;
  let cy = y;
  addEventListener("pointermove", (event) => { x = event.clientX; y = event.clientY; }, { passive: true });
  const aim = () => {
    cx += (x - cx) * (motionOk ? 0.18 : 1);
    cy += (y - cy) * (motionOk ? 0.18 : 1);
    cursor.style.transform = `translate(${cx}px, ${cy}px)`;
    if (motionOk) requestAnimationFrame(aim);
  };
  aim();
  const hot = "a, button, .card, .name-card";
  document.addEventListener("pointerover", (event) => {
    cursor.classList.toggle("is-hot", Boolean(event.target.closest(hot)));
  });
}
