(function () {
  // Iznosi se pamte posebno za svaku valutu: prebacivanje ne preračunava po kursu, nego vraća brojeve za tu valutu.
  // Svaka varijanta ima svoje brojeve. "Jedna investicija" je varijanta A; inflacija je zajednička.
  var VALUTE = {
    eur: { znak: "€", A: { pocetak: 1000, mesecno: 100 }, max: [50000, 2000], korak: [500, 10], granica: [1e7, 1e6] },
    rsd: { znak: "din", A: { pocetak: 100000, mesecno: 10000 }, max: [5000000, 200000], korak: [10000, 1000], granica: [5e7, 5e6] }
  };
  var POLJA = [
    { id: "pocetak", naziv: "Početni ulog", iznos: 0 },
    { id: "mesecno", naziv: "Dodaješ svakog meseca", iznos: 1 },
    { id: "godina", naziv: "Koliko godina", od: 1, do: 50, korak: 1, max: 50, znak: "god." },
    { id: "prinos", naziv: "Godišnji prinos", od: 0, do: 20, korak: 0.5, max: 15, znak: "%", pomoc: "Koliko ulaganje prosečno poraste za godinu dana." },
    { id: "inflacija", naziv: "Godišnja inflacija", od: 0, do: 20, korak: 0.5, max: 15, znak: "%", zajedno: true, pomoc: "Koliko novac prosečno gubi na vrednosti za godinu dana." }
  ];
  var valuta = "eur", dve = false, diranoB = false;
  var opste = { A: { godina: 20, prinos: 5 }, B: {}, inflacija: 3 };
  var ime = { A: "Varijanta A", B: "Varijanta B" };
  var niz = [];
  var $ = function (id) { return document.getElementById(id); };

  // ---- Računica ----
  // Godišnji prinos se pretvara u mesečni tako da 12 meseci daje tačno upisani procenat.
  function racun(pocetak, mesecno, godina, prinos) {
    var m = Math.pow(1 + prinos / 100, 1 / 12) - 1, stanje = pocetak, ulozeno = pocetak, out = [];
    for (var g = 1; g <= godina; g++) {
      for (var k = 0; k < 12; k++) { stanje = stanje * (1 + m) + mesecno; ulozeno += mesecno; }
      out.push({ g: g, ulozeno: ulozeno, ukupno: stanje, zarada: stanje - ulozeno });
    }
    return out;
  }

  // ---- Pisanje brojeva ----
  function broj(n, dec) {
    var s = Math.abs(n).toFixed(dec || 0).split(".");
    var ceo = s[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    var ost = s[1] ? s[1].replace(/0+$/, "") : "";
    return (n < 0 && Number(n.toFixed(dec || 0)) !== 0 ? "-" : "") + ceo + (ost ? "," + ost : "");
  }
  function novac(n) { return broj(n) + "\u00A0" + VALUTE[valuta].znak; }
  function kratko(n) { return n >= 1e9 ? broj(n / 1e9, 1) + " mlrd." : n >= 1e6 ? broj(n / 1e6, 1) + " mil." : broj(n); }
  function godRec(n, padez) {
    var d = n % 10, s = n % 100;
    if (d === 1 && s !== 11) return padez;
    return d >= 2 && d <= 4 && (s < 12 || s > 14) ? "godine" : "godina";
  }
  function procitaj(t, iznos) {
    t = t.replace(/[^\d.,]/g, "");
    // Kod iznosa je tačka uvek razdvajanje hiljada; kod procenata su i tačka i zarez decimale.
    t = iznos ? t.replace(/\./g, "").replace(",", ".") : t.replace(",", ".");
    var n = parseFloat(t);
    return isFinite(n) ? n : 0;
  }

  // ---- Polja ----
  function mesto(f, x) { return f.zajedno ? opste : f.iznos === undefined ? opste[x] : VALUTE[valuta][x]; }
  function uzmi(f, x) { return mesto(f, x)[f.id]; }
  function postavi(f, x, n) {
    n = Math.min(f.iznos === undefined ? f.do : VALUTE[valuta].granica[f.iznos], Math.max(f.od || 0, n));
    if (f.id === "godina") n = Math.round(n);
    mesto(f, x)[f.id] = n;
    if (x === "B") diranoB = true;
  }
  function kljuc(f, x) { return f.id + (x === "B" ? "-B" : ""); }
  function klizac(f, x) {
    var r = $("r-" + kljuc(f, x)), v = VALUTE[valuta], n = uzmi(f, x);
    r.max = f.iznos === undefined ? f.max : v.max[f.iznos];
    r.step = f.iznos === undefined ? f.korak : v.korak[f.iznos];
    r.min = f.od || 0;
    r.value = n;
    r.style.setProperty("--p", Math.min(100, (n - r.min) / (r.max - r.min) * 100) + "%");
    r.setAttribute("aria-valuetext", broj(n, 2) + " " + (f.znak || v.znak));
  }
  function upisi(f, x) {
    $("t-" + kljuc(f, x)).value = broj(uzmi(f, x), f.iznos === undefined ? 2 : 0);
    $("z-" + kljuc(f, x)).textContent = f.znak || VALUTE[valuta].znak;
    klizac(f, x);
  }
  function strane(f) { return dve && !f.zajedno ? ["A", "B"] : ["A"]; }
  function upisiSve() { POLJA.forEach(function (f) { strane(f).forEach(function (x) { upisi(f, x); }); }); }

  function napraviPolja() {
    function unos(f, x, opis) {
      return '<div class="unos"><input id="t-' + kljuc(f, x) + '" type="text" inputmode="decimal"' + (opis ? ' aria-label="' + opis + '"' : "") +
        (f.pomoc ? ' aria-describedby="h-' + f.id + '"' : "") + '><span id="z-' + kljuc(f, x) + '"></span></div>';
    }
    function klizacHtml(f, x, opis) { return '<input type="range" class="r-' + x + '" id="r-' + kljuc(f, x) + '" aria-label="' + opis + ', klizač">'; }
    var html = POLJA.map(function (f) {
      var pomoc = f.pomoc ? '<small id="h-' + f.id + '">' + f.pomoc + "</small>" : "";
      if (strane(f).length === 1) {
        return '<div class="stavka"><div class="vrh"><label for="t-' + f.id + '">' + f.naziv + "</label>" + unos(f, "A") + "</div>" +
          klizacHtml(f, "A", f.naziv).replace(' class="r-A"', "") + pomoc + "</div>";
      }
      return '<div class="stavka" role="group" aria-label="' + f.naziv + '"><span class="naslov">' + f.naziv + '</span><div class="par">' +
        ["A", "B"].map(function (x) {
          var opis = f.naziv + ", varijanta " + x;
          return "<div>" + unos(f, x, opis) + klizacHtml(f, x, opis) + "</div>";
        }).join("") + "</div>" + pomoc + "</div>";
    }).join("");
    if (dve) html = '<div class="par imena"><div><input id="ime-A" type="text" maxlength="20" aria-label="Naziv prve varijante"></div><div><input id="ime-B" type="text" maxlength="20" aria-label="Naziv druge varijante"></div></div>' + html;
    $("polja").innerHTML = html;

    POLJA.forEach(function (f) {
      strane(f).forEach(function (x) {
        var t = $("t-" + kljuc(f, x)), r = $("r-" + kljuc(f, x));
        t.addEventListener("input", function () { postavi(f, x, procitaj(t.value, f.iznos !== undefined)); klizac(f, x); crtaj(); });
        t.addEventListener("blur", function () { upisi(f, x); });
        t.addEventListener("focus", function () { t.select(); });
        r.addEventListener("input", function () { postavi(f, x, parseFloat(r.value)); upisi(f, x); crtaj(); });
      });
    });
    if (dve) ["A", "B"].forEach(function (x) {
      var el = $("ime-" + x);
      el.value = ime[x];
      el.addEventListener("focus", function () { el.select(); });
      el.addEventListener("input", function () { ime[x] = el.value.trim() || "Varijanta " + x; crtaj(); });
      el.addEventListener("blur", function () { el.value = ime[x]; });
    });
    upisiSve();
  }
  $("ulaz").addEventListener("submit", function (e) { e.preventDefault(); if (document.activeElement) document.activeElement.blur(); });

  function preklop(id, kad) {
    var dugmad = Array.prototype.slice.call($(id).querySelectorAll("button"));
    function izaberi(b) { dugmad.forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); }); kad(b); }
    dugmad.forEach(function (b) { b.addEventListener("click", function () { izaberi(b); }); });
    return function (i) { izaberi(dugmad[i]); };
  }
  preklop("valuta", function (b) { valuta = b.dataset.v; upisiSve(); crtaj(); });
  var rezim = preklop("rezim", function (b) {
    dve = b.dataset.r === "dve";
    // Dok B nije dirana, kreće od brojeva iz A sa malo većim prinosom, da se razlika odmah vidi.
    if (dve && !diranoB) {
      ["eur", "rsd"].forEach(function (k) { VALUTE[k].B = { pocetak: VALUTE[k].A.pocetak, mesecno: VALUTE[k].A.mesecno }; });
      opste.B = { godina: opste.A.godina, prinos: Math.min(20, opste.A.prinos + 2) };
    }
    $("kalk").classList.toggle("poredi", dve);
    $("jedna").hidden = dve;
    $("dve").hidden = !dve;
    history.replaceState(null, "", dve ? "#uporedi" : location.pathname + location.search);
    napraviPolja();
    crtaj();
  });

  // ---- Prikaz ----
  function korakOse(max) {
    var sirovo = max / 5, red = Math.pow(10, Math.floor(Math.log(sirovo) / Math.LN10)), d = sirovo / red;
    return (d <= 1 ? 1 : d <= 2 ? 2 : d <= 2.5 ? 2.5 : d <= 5 ? 5 : 10) * red;
  }
  // Zajedničko za oba grafikona: podeoci na osi i vodoravne linije.
  function podloga(osaId, max) {
    var korak = max > 0 ? korakOse(max) : 1, vrh = Math.max(korak, Math.ceil(max / korak - 1e-9) * korak), osa = "", linije = "";
    for (var t = 0; t <= vrh + korak / 2; t += korak) {
      var y = t / vrh * 100;
      osa += '<span style="bottom:' + y + '%">' + kratko(t) + "</span>";
      linije += '<div class="linija' + (t === 0 ? " nula" : "") + '" style="bottom:' + y + '%"></div>';
    }
    $(osaId).innerHTML = osa;
    return { vrh: vrh, linije: linije };
  }
  function godineOse(id, n, polozaj) {
    var razmak = n <= 10 ? 1 : n <= 20 ? 5 : 10, god = "";
    for (var g = 1; g <= n; g++) {
      if (g === 1 || g === n || (g % razmak === 0 && n - g >= razmak * 0.6 && g > razmak * 0.4)) god += '<span style="left:' + polozaj(g) + '%">' + g + ".</span>";
    }
    $(id).innerHTML = god;
  }
  function crtaj() { if (dve) uporedi(); else jedna(); }

  // ---- Poređenje ----
  var P = null;
  function uporedi() {
    var v = VALUTE[valuta], r = {}, dug = {}, n = { A: opste.A.godina, B: opste.B.godina };
    ["A", "B"].forEach(function (x) {
      dug[x] = racun(v[x].pocetak, v[x].mesecno, 100, opste[x].prinos);
      r[x] = dug[x].slice(0, n[x]);
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-ime]"), function (e) { e.textContent = ime[e.dataset.ime]; });

    // Pošteno je samo za isto vreme, pa presuđuje poslednja godina u kojoj traju obe.
    var T = Math.min(n.A, n.B), a = r.A[T - 1], b = r.B[T - 1], raz = a.zarada - b.zarada;
    var isto = Math.abs(raz) < 0.5, prva = raz > 0 ? "A" : "B", druga = prva === "A" ? "B" : "A";
    var vece = Math.max(a.zarada, b.zarada), manje = Math.min(a.zarada, b.zarada);
    $("za").textContent = "Za " + T + " " + godRec(T, "godinu") + (isto ? " zarada je" : " više zaradi");
    $("ukupno").textContent = isto ? "Ista" : ime[prva];
    $("danas").textContent = isto ? "Obe zarade oko " + novac(vece) + "." : novac(Math.round(vece) - Math.round(manje)) + " više zarade: " + novac(vece) + " prema " + novac(manje) + ".";

    var recenice = [];
    if (n.A !== n.B) recenice.push("Varijante ne traju isto, pa ih poredim posle " + T + ". godine, dok traju obe. Tabela ispod pokazuje ceo period svake.");
    function na100(x) { return x.ulozeno > 0 ? x.zarada / x.ulozeno * 100 : 0; }
    var uloge = a.ulozeno - b.ulozeno;
    if (Math.abs(uloge) >= 0.5) {
      var viseUlaze = uloge > 0 ? "A" : "B", pa = na100(a), pb = na100(b), bolja = pa > pb ? "A" : "B";
      recenice.push(ime[viseUlaze] + " traži " + novac(Math.abs(uloge)) + " više tvog novca.");
      if (!isto && a.ulozeno > 0 && b.ulozeno > 0 && Math.abs(pa - pb) >= 0.5) {
        recenice.push((bolja === prva ? "I na svakih 100 " : "Ali na svakih 100 ") + v.znak + " uloženih više zaradi " + ime[bolja] + ": " + novac(Math.max(pa, pb)) + " prema " + novac(Math.min(pa, pb)) + ".");
      }
    }
    // Kada vođstvo prelazi sa jedne na drugu.
    var znak = function (g) { var d = dug.A[g - 1].zarada - dug.B[g - 1].zarada; return Math.abs(d) < 0.5 ? 0 : d > 0 ? 1 : -1; };
    if (!isto) {
      var sad = znak(T), g = T;
      while (g >= 1 && znak(g) !== -sad) g--;
      if (g >= 1) recenice.push("Do " + g + ". godine više zaradi " + ime[druga] + ", a posle toga " + ime[prva] + ".");
      else {
        for (g = T + 1; g <= 50 && znak(g) !== -sad; g++);
        if (g <= 50) recenice.push("Kad bi obe trajale duže, od " + g + ". godine veću zaradu ima " + ime[druga] + ".");
      }
    }
    if (!recenice.length) recenice.push(isto ? "Promeni neki broj da vidiš razliku." : v.A.pocetak === v.B.pocetak ? "U obe ulažeš isto, pa celu razliku pravi prinos." : "U obe ukupno ulažeš isto, a razliku prave prinos i to koliko rano novac počne da radi.");
    $("razlog").textContent = "";
    recenice.forEach(function (t) { var p = document.createElement("p"); p.textContent = t; $("razlog").appendChild(p); });

    var ka = r.A[n.A - 1], kb = r.B[n.B - 1], jednako = n.A === n.B;
    function danas(x, g) { return x.ukupno / Math.pow(1 + opste.inflacija / 100, g); }
    var redovi = [
      ["Traje", n.A + " god.", n.B + " god."],
      ["Uložiš ti", novac(ka.ulozeno), novac(kb.ulozeno)],
      ["Zaradi novac", novac(ka.zarada), novac(kb.zarada), ka.zarada - kb.zarada],
      ["Imaš na kraju", novac(ka.ukupno), novac(kb.ukupno), ka.ukupno - kb.ukupno]
    ];
    if (opste.inflacija > 0) redovi.push(["U današnjem novcu", novac(danas(ka, n.A)), novac(danas(kb, n.B)), danas(ka, n.A) - danas(kb, n.B)]);
    redovi.push(["Zarada na 100 " + v.znak + " uloženih", broj(na100(ka)) + "\u00A0" + v.znak, broj(na100(kb)) + "\u00A0" + v.znak, na100(ka) - na100(kb)]);
    $("odnos").innerHTML = redovi.map(function (x) {
      var d = jednako ? x[3] || 0 : 0; // podebljano samo kad je poređenje pošteno, tj. kad traju isto
      return '<tr><th scope="row">' + x[0] + "</th><td" + (d >= 0.5 ? ' class="bolje"' : "") + ">" + x[1] + "</td><td" + (d <= -0.5 ? ' class="bolje"' : "") + ">" + x[2] + "</td></tr>";
    }).join("");

    // Linije zarade; nulta godina je početak.
    var N = Math.max(n.A, n.B), pod = podloga("osa2", Math.max(ka.zarada, kb.zarada));
    function put(x) { return "M0 100" + r[x].map(function (q) { return "L" + q.g / N * 100 + " " + (100 - Math.max(0, q.zarada) / pod.vrh * 100); }).join(""); }
    function tacka(x, i) { var q = r[x][i]; return '<i class="tacka k-' + x.toLowerCase() + '" style="left:' + q.g / N * 100 + "%;bottom:" + Math.max(0, q.zarada) / pod.vrh * 100 + '%"></i>'; }
    $("graf2").innerHTML = pod.linije + '<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path class="p-A" d="' + put("A") + '"/><path class="p-B" d="' + put("B") + '"/></svg>' +
      '<div id="biram">' + tacka("A", n.A - 1) + tacka("B", n.B - 1) + "</div>";
    $("graf2").setAttribute("aria-label", "Zarada kroz godine. " + ime.A + ": " + novac(ka.zarada) + " na kraju. " + ime.B + ": " + novac(kb.zarada) + " na kraju. Strelicama levo i desno biraš godinu, a svi brojevi su i u tabeli ispod.");
    godineOse("godine2", N, function (g) { return g / N * 100; });
    var tb = "";
    for (var k = 0; k < N; k++) tb += "<tr><td>" + (k + 1) + ".</td><td>" + (r.A[k] ? broj(r.A[k].zarada) : "/") + "</td><td>" + (r.B[k] ? broj(r.B[k].zarada) : "/") + "</td></tr>";
    $("redovi2").innerHTML = tb;
    P = { r: r, n: n, N: N, tacka: tacka };
    $("oblak2").hidden = true;
  }

  function jedna() {
    var v = VALUTE[valuta], n = opste.A.godina, p = opste.A.prinos, iz = v.A;
    niz = racun(iz.pocetak, iz.mesecno, n, p);
    var kraj = niz[n - 1];

    $("za").textContent = "Za " + n + " " + godRec(n, "godinu") + " imaš oko";
    $("ukupno").textContent = novac(kraj.ukupno);
    $("danas").textContent = opste.inflacija > 0
      ? "To bi vredelo kao " + novac(kraj.ukupno / Math.pow(1 + opste.inflacija / 100, n)) + " danas, kad se uračuna inflacija."
      : "Bez uračunate inflacije.";
    $("ulozeno").textContent = novac(kraj.ulozeno);
    $("zarada").textContent = novac(kraj.zarada);

    var lose = Math.max(0, p - 2), bolje = p + 2;
    $("l-lose").textContent = "Ako prinos bude " + broj(lose, 2) + "%";
    $("lose").textContent = novac(racun(iz.pocetak, iz.mesecno, n, lose)[n - 1].ukupno);
    $("l-bolje").textContent = "Ako prinos bude " + broj(bolje, 2) + "%";
    $("bolje").textContent = novac(racun(iz.pocetak, iz.mesecno, n, bolje)[n - 1].ukupno);

    var prelaz = racun(iz.pocetak, iz.mesecno, 100, p).filter(function (x) { return x.zarada > x.ulozeno; })[0];
    $("uvid").textContent = kraj.ulozeno <= 0 ? "Upiši početni ili mesečni ulog da vidiš kako raste."
      : p === 0 ? "Bez prinosa imaš samo ono što uložiš, a inflacija mu smanjuje vrednost."
      : prelaz && prelaz.g > n ? "Ako nastaviš istim tempom, posle " + prelaz.g + ". godine zarada će biti veća od svega što si uložio."
      : prelaz ? "Posle " + prelaz.g + ". godine zarada je veća od svega što si uložio. Od tada novac radi više od tebe."
      : "Uz ovako mali prinos ni za 100 godina zarada ne bi prešla ono što si uložio.";

    // Grafikon
    var pod = podloga("osa", kraj.ukupno), vrh = pod.vrh;
    $("graf").innerHTML = pod.linije + niz.map(function (x) {
      var hu = x.ulozeno / vrh * 100, hz = Math.max(0, x.zarada) / vrh * 100, ima = hz > 0.9;
      return '<div class="stub' + (ima ? "" : " bez") + '">' + (ima ? '<i class="z" style="height:calc(' + hz + '% - 2px)"></i>' : "") + '<i class="u" style="height:' + hu + '%"></i></div>';
    }).join("");
    $("graf").setAttribute("aria-label", "Grafikon po godinama. Na kraju: uloženo " + novac(kraj.ulozeno) + ", zarada " + novac(kraj.zarada) + ". Strelicama levo i desno biraš godinu, a svi brojevi su i u tabeli ispod.");
    godineOse("godine", n, function (g) { return (g - 0.5) / n * 100; });
    $("redovi").innerHTML = niz.map(function (x) {
      return "<tr><td>" + x.g + ".</td><td>" + broj(x.ulozeno) + "</td><td>" + broj(x.zarada) + "</td><td>" + broj(x.ukupno) + "</td></tr>";
    }).join("");
    sakrij();
  }

  // ---- Pregled jedne godine (miš, prst, strelice), isto za oba grafikona ----
  function pregled(grafId, oblakId, koliko, nacrtaj, ocisti) {
    var gr = $(grafId), o = $(oblakId), izabrana = -1;
    function pokazi(i) {
      var k = koliko();
      izabrana = i = Math.max(0, Math.min(k.n - 1, i));
      o.textContent = "";
      nacrtaj(i, function (klasa, vrednost, opis) {
        var red = document.createElement(vrednost ? "div" : "p");
        if (klasa) { var c = document.createElement("i"); c.className = klasa; red.appendChild(c); }
        if (vrednost) { var b = document.createElement("b"), sp = document.createElement("span"); b.textContent = vrednost; sp.textContent = opis; red.appendChild(b); red.appendChild(sp); }
        else red.textContent = opis;
        o.appendChild(red);
      });
      o.hidden = false;
      var sredina = gr.offsetLeft + k.x(i) * gr.offsetWidth, w = o.offsetWidth, ceo = gr.parentNode.offsetWidth;
      o.style.left = (sredina - w - 14 >= 0 ? sredina - w - 14 : Math.min(ceo - w, sredina + 14)) + "px";
    }
    function sakrij() { if (izabrana < 0) return; izabrana = -1; o.hidden = true; ocisti(); }
    function izMisa(e) { var b = gr.getBoundingClientRect(); pokazi(koliko().i((e.clientX - b.left) / b.width)); }
    gr.addEventListener("pointermove", izMisa);
    gr.addEventListener("pointerdown", izMisa);
    gr.addEventListener("pointerleave", function (e) { if (e.pointerType === "mouse") sakrij(); });
    gr.addEventListener("blur", sakrij);
    gr.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") pokazi(izabrana < 0 ? 0 : izabrana + 1);
      else if (e.key === "ArrowLeft") pokazi(izabrana < 0 ? koliko().n - 1 : izabrana - 1);
      else if (e.key === "Escape") sakrij();
      else return;
      e.preventDefault();
    });
  }
  function sakrij() { $("oblak").hidden = true; $("graf").classList.remove("aktivan"); }
  pregled("graf", "oblak", function () {
    var n = niz.length;
    return { n: n, x: function (i) { return (i + 0.5) / n; }, i: function (u) { return Math.floor(u * n); } };
  }, function (i, red) {
    var x = niz[i];
    $("graf").classList.add("aktivan");
    Array.prototype.forEach.call($("graf").querySelectorAll(".stub"), function (s, k) { s.classList.toggle("sada", k === i); });
    red("", "", x.g + ". godina");
    red("", novac(x.ukupno), "ukupno");
    red("k-z", novac(x.zarada), "zarada");
    red("k-u", novac(x.ulozeno), "uloženo");
  }, sakrij);
  pregled("graf2", "oblak2", function () {
    return { n: P.N, x: function (i) { return (i + 1) / P.N; }, i: function (u) { return Math.round(u * P.N) - 1; } };
  }, function (i, red) {
    var h = '<div class="nit" style="left:' + (i + 1) / P.N * 100 + '%"></div>';
    red("", "", "Zarada, " + (i + 1) + ". godina");
    ["A", "B"].forEach(function (x) {
      if (!P.r[x][i]) return;
      h += P.tacka(x, i);
      red("k-" + x.toLowerCase(), novac(P.r[x][i].zarada), ime[x]);
    });
    $("biram").innerHTML = h;
  }, function () { $("biram").innerHTML = P.tacka("A", P.n.A - 1) + P.tacka("B", P.n.B - 1); });

  rezim(location.hash === "#uporedi" ? 1 : 0);
})();
