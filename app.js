// let nickname = prompt("Nickname kiriting:").toLowerCase();
// let password = prompt("Parol kiriting:");
// let yosh = +prompt("Yoshingizni kiriting:"); 

// let username = "steve"; 
// let parol = 12345678;

// if (nickname !== username) {
//   console.log("Nickname noto'g'ri");
// } else if (password.length < 8) {
//   console.log("Parol kamida 8 ta belgidan iborat bo'lishi kerak");
// } else if (+password === parol && yosh < 13) {
//   console.log("Serverga kirish uchun kamida 13 yosh bo'lishingiz kerak");
// } else if (+password === parol && yosh >= 13) {
//   console.log("Xush kelibsiz, Steve!");
// } else {
//   console.log("Parol noto'g'ri");
// }


// let son1 = +prompt("Birinchi sonni kiriting:");
// let son2 = +prompt("Ikkinchi sonni kiriting:");

// function qoshish(son1, son2) {
//   console.log(son1 + son2);
// }

// qoshish(son1, son2);

// if (son1 > son2) {
//   console.log("Birinchi son ikkinchi sondan katta");
// }
// else if (son1 < son2) {
//   console.log("Ikkinchi son birinchi sondan katta");
// }
// else {
//   console.log("Sonlar teng");
// }
// if (son1 +son2 >100){
//   console.log("Sonlar yig'indisi 100 dan katta");
// }
// else if (son1 + son2 <=100){
//   console.log("Sonlar yig'indisi 100 dan kichik yoki teng");
// }








// let random = Math.floor(Math.random() * 20) + 1;

// let son = Number(prompt("1 dan 20 gacha son kiriting"));

// if(son === random) {
//     alert("Topdingiz!");
// } else if (son < random) {
//     alert("kattaroq tering");
// } else {
//     alert("kichikroq kiriting");}
//     {son = Number(prompt("1 dan 20 gacha son kiriting"));
// }

// alert("To'g'ri son: ");



// let password = prompt("Parol kiriting:").toUpperCase();

// if (password.length < 6) {
//     console.log("Parol kamida 6 ta belgidan iborat bo'lishi kerak");
// } else {
//     console.log("Parol to'g'ri");
// }if(password.length === 0) {
//     console.log("Parol kiritilmadi");
// }
// if (password.at(0) === "a" || password.at(0) === "A") {
//     console.log("Parol A harfi bilan boshlanmasi kerak");
// }else if (password.at(-1) === "!" ) {
//     console.log("Ishonchli parol");
// }


// let malumotlar = ["jizzax", "samarqand", "buxoro", "namangan", "toshkent", "farg'ona", "andijon", "xorazm", "qashqadaryo", "surxondaryo", "sirdaryo", "navoiy"];

// malumotlar.push("qoraqalpog'iston");
// malumotlar.unshift("qoraqalpog'iston");
// malumotlar.pop();
// malumotlar.shift();

// console.log(malumotlar);

// let son = confirm("birinchi va oxirgi elementni o'chirishni xohlaysizmi?");

// if (son) {
//     malumotlar.pop();
//     malumotlar.shift();
   
// }
// else {
//     console.log("Elementlar o'chirilmadi");
// }
//  console.log(malumotlar);

 
// let sonlar = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// let juftsonlar = [];
// let toqsonlar = [];
// for (let i = 0; i < sonlar.length; i++) {
//     if (sonlar[i] % 2 === 0) {
//         juftsonlar.push(sonlar[i]);
//     } else {
//         toqsonlar.push(sonlar[i]);
//     }
// }
// console.log("Juft sonlar:", juftsonlar);
// console.log("Toq sonlar:", toqsonlar);

// let imgurl = prompt("Tovar rasm manzilini kiriting:");

// let img = document.createElement("img");
// img.src = imgurl;
// document.body.append(img);

// let tovar = prompt("Tovar nomini kiriting:").toLowerCase();
// let narx = +prompt("Tovar narxini kiriting:");
// let miqdor = +prompt("Tovar miqdorini kiriting:");
// let aksiya = +prompt("Aksiyadagi narxni kiriting")



// let tavar1 = document.createElement("p");
// tavar1.textContent = tovar;
// document.body.append(tavar1);

// let narx1 = document.createElement("p");
// narx1.textContent = `Narx: $${narx}`;
// document.body.append(narx1);

// let miqdor1 = document.createElement("p");
// miqdor1.textContent = `Miqdor: ${miqdor}`;
// document.body.append(miqdor1);

// let aksiya1 = document.createElement("h4");
// aksiya1.textContent = `Aksiyadagi narx: $${aksiya}`;
// document.body.append(aksiya1);
// aksiya1.style.color = "red";


/* ==========================================================
   SMART MARKET
   ========================================================== */

// ---------- 1. MA'LUMOTLAR ----------
const mahsulotlar = [
  { id: 1, name: "iPhone 15", price: 12500000, category: "Telefonlar", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwpD0PiLQ07J__GLz_CZ0SVK9DQDvHto2124ov8Lpb9g&s=10", rating: 4.8, stock: 5 },
  { id: 2, name: "Samsung Galaxy S24", price: 10900000, category: "Telefonlar", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHkmhpJfeNaMm9VGfOzbDzOskG4TOe51vBdCug9FZdRQ&s=10", rating: 4.7, stock: 8 },
  { id: 3, name: "Redmi Note 13", price: 3200000, category: "Telefonlar", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjukUAgfYJvoS0fgrG5mPIt72czsxlVeYRieN80VeZnA&s=10", rating: 4.4, stock: 0 },
  { id: 4, name: "MacBook Air M2", price: 15900000, category: "Kompyuterlar", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRbFouxHYbpb68dDrGaf3pqhhHZkLGUbb9WRhh3_juF1w&s=10", rating: 4.9, stock: 3 },
  { id: 5, name: "Lenovo IdeaPad 5", price: 8400000, category: "Kompyuterlar", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_UOYb2egUknneZGIwpfgDT5PY2KNYyZeVVzOH5_kohg&s=10", rating: 4.3, stock: 6 },
  { id: 6, name: "HP Victus 15", price: 11200000, category: "Kompyuterlar", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZfYLkdMQfHS8lb4u2BOJCJpzvlX1M6FtL5G5YHr4z_g&s=10", rating: 4.5, stock: 0 },
  { id: 7, name: "AirPods Pro 2", price: 3100000, category: "Aksessuarlar", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTiafhTdaqS_FSmGxCScl0RcBJIvyVvVXN8xC_0RHBEgw&s=10", rating: 4.8, stock: 12 },
  { id: 8, name: "Logitech sichqoncha", price: 350000, category: "Aksessuarlar", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTajq3SD4blOWnyObN_ZbIS-W8rNFzB10PW1kFkLgBivQ&s=10", rating: 4.2, stock: 20 },
  { id: 9, name: "Zaryadlovchi 25W", price: 250000, category: "Aksessuarlar", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMWRnW1OMfaYH64knxgqojYyIENNlNnjQSDZqJsphu2A&s", rating: 4.1, stock: 15 },
  { id: 10, name: "Artel muzlatgich", price: 6500000, category: "Maishiy texnika", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYTJU0s0pO9nsG9BHvNh0ii1IbLS-VJuNuoMOX0aRuJw&s=10", rating: 4.0, stock: 4 },
  { id: 11, name: "LG kir yuvish mashinasi", price: 5800000, category: "Maishiy texnika", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-61NXyGA8UHLWdkvrtmpjCrBGvg5r2e7RjljNSfrcAw&s=10", rating: 4.6, stock: 2 },
  { id: 12, name: "Philips changyutgich", price: 1900000, category: "Maishiy texnika", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrumgWCC_am0nF76QNoJ9ZGIw-seWhgtcwNA8yXHrBKg&s=10", rating: 4.3, stock: 7 },
];

const kategoriyalar = ["Barchasi", "Telefonlar", "Kompyuterlar", "Aksessuarlar", "Maishiy texnika"];

// ---------- 2. HOLAT (STATE) ----------
let qidiruv = "";
let kategoriya = "Barchasi";
let saralash = "default";
let savat = []; // [{ id, soni }]

try {
  const saqlangan = JSON.parse(localStorage.getItem("savat"));
  if (Array.isArray(saqlangan)) savat = saqlangan;
} catch (e) {
  savat = [];
}

// ---------- 3. YORDAMCHI FUNKSIYALAR ----------
function formatla(son) {
  return son.toLocaleString("ru-RU") + " so'm";
}

function saqla() {
  try {
    localStorage.setItem("savat", JSON.stringify(savat));
  } catch (e) {
    // localStorage ishlamasa ham sayt buzilmaydi
  }
}

function topMahsulot(id) {
  return mahsulotlar.find(function (m) {
    return m.id === id;
  });
}

let bildirishTaymer;
function bildirish(matn) {
  const b = document.getElementById("bildirish");
  b.textContent = "✓ " + matn;
  b.classList.add("korinadi");
  clearTimeout(bildirishTaymer);
  bildirishTaymer = setTimeout(function () {
    b.classList.remove("korinadi");
  }, 2200);
}

// ---------- 4. FILTR + SARALASH ----------
function royxatniOl() {
  const natija = mahsulotlar.filter(function (m) {
    const kategoriyaTogri = kategoriya === "Barchasi" || m.category === kategoriya;
    const qidiruvTogri = m.name.toLowerCase().includes(qidiruv);
    return kategoriyaTogri && qidiruvTogri;
  });

  // filter yangi massiv qaytaradi, shuning uchun sort asl massivni buzmaydi
  if (saralash === "arzon") natija.sort(function (a, b) { return a.price - b.price; });
  if (saralash === "qimmat") natija.sort(function (a, b) { return b.price - a.price; });
  if (saralash === "reyting") natija.sort(function (a, b) { return b.rating - a.rating; });

  return natija;
}

// ---------- 5. MAHSULOT CARDLARI ----------
function chiqar() {
  const quti = document.getElementById("mahsulotQuti");
  quti.innerHTML = "";

  const royxat = royxatniOl();

  if (royxat.length === 0) {
    const bosh = document.createElement("div");
    bosh.classList.add("boshHolat");
    bosh.innerHTML = "<span>🔍</span><b>Mahsulot topilmadi</b><p>Qidiruvni o'zgartiring yoki kategoriyani almashtiring.</p>";
    quti.append(bosh);
    return;
  }

  royxat.forEach(function (m) {
    const card = document.createElement("div");
    card.classList.add("card");

    const mavjud = m.stock > 0;

    card.innerHTML =
      '<div class="rasmQuti">' +
        '<img src="' + m.image + '" alt="' + m.name + '">' +
        (mavjud ? "" : '<span class="belgi">Sotuvda mavjud emas</span>') +
      "</div>" +
      "<h3>" + m.name + "</h3>" +
      '<div class="meta"><span>★ ' + m.rating + "</span><span>Omborda: " + m.stock + "</span></div>" +
      '<p class="narx">' + formatla(m.price) + "</p>";

    const tugma = document.createElement("button");
    if (mavjud) {
      tugma.textContent = "Savatga qo'shish";
      tugma.onclick = function () {
        qosh(m.id);
      };
    } else {
      tugma.textContent = "Sotuvda mavjud emas";
      tugma.disabled = true;
      card.classList.add("tugagan");
    }
    card.append(tugma);

    // hover animatsiya (onmouseover / onmouseout)
    card.onmouseover = function () {
      card.classList.add("kotarilgan");
    };
    card.onmouseout = function () {
      card.classList.remove("kotarilgan");
    };

    quti.append(card);
  });
}

// ---------- 6. KATEGORIYA TUGMALARI ----------
function kategoriyaTugmalari() {
  const quti = document.getElementById("kategoriyaQuti");
  quti.innerHTML = "";

  kategoriyalar.forEach(function (nom) {
    const t = document.createElement("button");
    t.textContent = nom;
    if (nom === kategoriya) t.classList.add("faol");

    t.onclick = function () {
      kategoriya = nom;
      kategoriyaTugmalari();
      chiqar();
    };
    quti.append(t);
  });
}

// ---------- 7. QIDIRUV VA SARALASH HODISALARI ----------
document.getElementById("qidiruv").oninput = function () {
  qidiruv = this.value.trim().toLowerCase();
  chiqar();
};

document.getElementById("saralash").onchange = function () {
  saralash = this.value;
  chiqar();
};

// ---------- 8. SAVATCHA ----------
function qosh(id) {
  const m = topMahsulot(id);
  if (!m || m.stock <= 0) return;

  const bor = savat.find(function (x) { return x.id === id; });

  if (bor) {
    if (bor.soni >= m.stock) {
      bildirish("Omborda bundan ortiq yo'q (" + m.stock + " ta)");
      return;
    }
    bor.soni++;
  } else {
    savat.push({ id: id, soni: 1 });
  }

  saqla();
  savatniChiqar();
  bildirish(m.name + " savatchaga qo'shildi");
}

function ozgartir(id, farq) {
  const element = savat.find(function (x) { return x.id === id; });
  const m = topMahsulot(id);
  if (!element || !m) return;

  if (farq > 0 && element.soni >= m.stock) {
    bildirish("Omborda bundan ortiq yo'q (" + m.stock + " ta)");
    return;
  }

  element.soni += farq;
  if (element.soni <= 0) {
    ochir(id);
    return;
  }

  saqla();
  savatniChiqar();
}

function ochir(id) {
  savat = savat.filter(function (x) { return x.id !== id; });
  saqla();
  savatniChiqar();
}

function savatniChiqar() {
  const quti = document.getElementById("savatRoyxat");
  quti.innerHTML = "";

  // localStorage da noto'g'ri yoki eskirgan ma'lumot bo'lsa tozalab olamiz
  savat = savat.filter(function (x) {
    return x && topMahsulot(x.id) && Number.isInteger(x.soni) && x.soni > 0;
  });

  let jami = 0;
  let jamiSoni = 0;

  if (savat.length === 0) {
    const bosh = document.createElement("p");
    bosh.classList.add("savatBosh");
    bosh.textContent = "Savatcha bo'sh. Mahsulot qo'shing.";
    quti.append(bosh);
  }

  savat.forEach(function (element) {
    const m = topMahsulot(element.id);
    const summa = m.price * element.soni;
    jami += summa;
    jamiSoni += element.soni;

    const qator = document.createElement("div");
    qator.classList.add("qator");

    const tepa = document.createElement("div");
    tepa.classList.add("qatorTepa");
    tepa.innerHTML = "<b>" + m.name + "</b><span>" + formatla(summa) + "</span>";

    const past = document.createElement("div");
    past.classList.add("qatorPast");

    const minus = document.createElement("button");
    minus.textContent = "−";
    minus.classList.add("kichik");
    minus.onclick = function () { ozgartir(m.id, -1); };

    const son = document.createElement("span");
    son.classList.add("soni");
    son.textContent = element.soni;

    const plus = document.createElement("button");
    plus.textContent = "+";
    plus.classList.add("kichik");
    plus.onclick = function () { ozgartir(m.id, 1); };

    const ochirTugma = document.createElement("button");
    ochirTugma.textContent = "O'chirish";
    ochirTugma.classList.add("ochirTugma");
    ochirTugma.onclick = function () { ochir(m.id); };

    past.append(minus, son, plus, ochirTugma);
    qator.append(tepa, past);
    quti.append(qator);
  });

  document.getElementById("jami").textContent = formatla(jami);
  document.getElementById("savatSoni").textContent = jamiSoni;
}

document.getElementById("savatTugma").onclick = function () {
  document.getElementById("savatPanel").classList.toggle("yashirin");
};

// ---------- 9. BUYURTMA FORMASI ----------
const modal = document.getElementById("modal");
const xatoMatn = document.getElementById("xato");

function formaniTozala() {
  document.getElementById("ism").value = "";
  document.getElementById("telefon").value = "";
  document.getElementById("manzil").value = "";
  xatoMatn.textContent = "";
  document.getElementById("telefon").classList.remove("xatoInput");
}

function modalniOch() {
  xatoMatn.textContent = "";
  document.getElementById("formaQism").classList.remove("yashirin");
  document.getElementById("natijaQism").classList.add("yashirin");
  modal.classList.remove("yashirin");
}

function modalniYop() {
  modal.classList.add("yashirin");
}

document.getElementById("buyurtmaTugma").onclick = function () {
  if (savat.length === 0) {
    bildirish("Savatcha bo'sh. Avval mahsulot qo'shing");
    return;
  }
  modalniOch();
};

document.getElementById("yopTugma").onclick = modalniYop;
document.getElementById("natijaYopTugma").onclick = modalniYop;

// fonga bosilganda ham yopiladi
modal.onclick = function (e) {
  if (e.target === modal) modalniYop();
};

document.getElementById("yuborTugma").onclick = function () {
  const ism = document.getElementById("ism").value.trim();
  const telefonInput = document.getElementById("telefon");
  const telefon = telefonInput.value.replace(/[\s\-()]/g, "");
  const manzil = document.getElementById("manzil").value.trim();

  telefonInput.classList.remove("xatoInput");

  if (savat.length === 0) {
    xatoMatn.textContent = "Savatcha bo'sh. Avval mahsulot qo'shing.";
    return;
  }
  if (ism === "" || telefon === "" || manzil === "") {
    xatoMatn.textContent = "Barcha maydonlarni to'ldiring.";
    return;
  }
  if (!/^\+998\d{9}$/.test(telefon)) {
    xatoMatn.textContent = "Telefon raqam noto'g'ri. Format: +998 XX XXX XX XX";
    telefonInput.classList.add("xatoInput");
    return;
  }

  // Hammasi to'g'ri
  savat = [];
  saqla();
  savatniChiqar();
  formaniTozala();

  document.getElementById("formaQism").classList.add("yashirin");
  document.getElementById("natijaQism").classList.remove("yashirin");
};

// ---------- 10. DARK / LIGHT MODE ----------
const temaTugma = document.getElementById("temaTugma");

function temaniQoy(qorongu) {
  if (qorongu) {
    document.body.classList.add("dark");
    temaTugma.textContent = "☀️ Light";
  } else {
    document.body.classList.remove("dark");
    temaTugma.textContent = "🌙 Dark";
  }
  try {
    localStorage.setItem("tema", qorongu ? "dark" : "light");
  } catch (e) {}
}

temaTugma.onclick = function () {
  temaniQoy(!document.body.classList.contains("dark"));
};

let saqlanganTema = null;
try {
  saqlanganTema = localStorage.getItem("tema");
} catch (e) {}
temaniQoy(saqlanganTema === "dark");

// ---------- 11. ISHGA TUSHIRISH ----------
kategoriyaTugmalari();
chiqar();
savatniChiqar();