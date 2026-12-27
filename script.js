"use strict";
/* ================= dados dos modelos ================= */
var MODELOS = [
  { id:"domino", nome:"Dominó que cai", selo:"Destaque do reel", codigo:"4271", destaque:true,
    desc:"O modelo do reel: se o código estiver certo, os dominós caem um empurrando o outro. Se errar, eles travam e balançam sem cair.",
    tags:"domino dominó queda sucesso erro sms destaque" },
  { id:"pulo", nome:"Caixinhas que pulam", codigo:"2468",
    desc:"Cada dígito digitado faz a caixinha dar um pulinho e o foco salta para a próxima, sem precisar clicar.",
    tags:"pulo salto foco automatico digitar" },
  { id:"treme", nome:"Tremida no erro", codigo:"1357",
    desc:"O clássico das telas de login: código errado faz as caixinhas tremerem e ficarem vermelhas na hora.",
    tags:"tremida shake erro vermelho" },
  { id:"check", nome:"Check desenhado", codigo:"9021",
    desc:"No acerto, um círculo e um sinal de certo se desenham sozinhos na tela, como nos aplicativos de banco.",
    tags:"check certo sucesso desenho svg confirmado" },
  { id:"confete", nome:"Chuva de confete", codigo:"3141",
    desc:"Acertou, comemorou: uma chuva de confete colorido cai sobre o cartão. Ótimo para cadastro e boas-vindas.",
    tags:"confete festa sucesso comemorar" },
  { id:"colar", nome:"Colar de uma vez", codigo:"8392",
    desc:"Copiou o código da mensagem? Cole em qualquer caixinha que ele se espalha sozinho por todas.",
    tags:"colar paste ctrl v automatico" },
  { id:"reenviar", nome:"Reenviar com contagem", codigo:"5519",
    desc:"Botão de reenviar travado com contagem regressiva, para ninguém pedir código novo a cada segundo.",
    tags:"reenviar contagem timer espera sms" },
  { id:"escondido", nome:"Dígitos escondidos", codigo:"6084",
    desc:"Os dígitos viram bolinhas, igual senha, com botão de olho para mostrar ou esconder quando quiser.",
    tags:"senha escondido bolinha olho mostrar privacidade" },
  { id:"linha", nome:"Linha minimalista", codigo:"482916",
    desc:"Seis dígitos só com a linha embaixo, visual limpo e elegante para telas mais sérias.",
    tags:"linha underline minimalista seis 6 digitos limpo" },
  { id:"teclado", nome:"Teclado na tela", codigo:"2580",
    desc:"Teclado numérico próprio, grande e fácil de tocar — perfeito para celular e totens.",
    tags:"teclado numerico celular tocar botoes" },
  { id:"vidro", nome:"Vidro roxo", codigo:"7315",
    desc:"Caixinhas de vidro fosco sobre degradê roxo e rosa, no estilo premium dos painéis modernos.",
    tags:"vidro glass roxo degradê premium glassmorphism" },
  { id:"anel", nome:"Anel de progresso", codigo:"1946",
    desc:"Um anel enche conforme você digita e mostra quanto tempo falta para o código expirar.",
    tags:"anel progresso expira tempo circular" },
  { id:"letras", nome:"Código com letras", codigo:"A7K2",
    desc:"Para códigos mistos de letras e números, como os de cupom e convite. Aceita maiúsculas e minúsculas.",
    tags:"letras numeros alfanumerico cupom convite" }
];

/* ================= montagem dos cartões ================= */
var grade = document.getElementById("grade");
var padroesDomino = {1:[[50,25]],2:[[32,14],[68,36]],3:[[30,12],[50,25],[70,38]],
  4:[[32,13],[68,13],[32,37],[68,37]],5:[[30,11],[70,11],[50,25],[30,39],[70,39]],
  6:[[32,10],[68,10],[32,25],[68,25],[32,40],[68,40]]};

function el(tag, classe, texto){
  var e = document.createElement(tag);
  if (classe) e.className = classe;
  if (texto != null) e.textContent = texto;
  return e;
}

MODELOS.forEach(function(m, idx){
  var card = el("article", "card modelo-" + m.id + (m.destaque ? " destaque-card" : ""));
  card.dataset.busca = (m.nome + " " + m.desc + " " + m.tags).toLowerCase();

  var topo = el("div", "card-topo");
  topo.appendChild(el("span", "num", String(idx + 1).padStart(2, "0")));
  var titulos = el("div");
  titulos.appendChild(el("h2", null, m.nome));
  titulos.appendChild(el("p", "desc", m.desc));
  topo.appendChild(titulos);
  if (m.selo) topo.appendChild(el("span", "selo", m.selo));
  card.appendChild(topo);

  var exemplo = el("div", "codigo-exemplo");
  exemplo.appendChild(el("span", null, "Código de exemplo para testar:"));
  exemplo.appendChild(el("code", null, m.codigo));
  card.appendChild(exemplo);

  var palco = el("div", "palco");
  card.appendChild(palco);

  var status = el("p", "status", "Digite o código para testar.");
  status.setAttribute("aria-live", "polite");

  var estado = { timerReenvio: null, timerExpira: null, segundos: 0 };

  /* extras acima das caixas */
  if (m.id === "domino"){
    var doms = el("div", "dominoes");
    [3,5,2,6].forEach(function(n, i){
      var d = el("div", "domino");
      d.style.transitionDelay = (i * 0.16) + "s";
      padroesDomino[n].forEach(function(p){
        var pt = el("span", "ponto");
        pt.style.left = p[0] + "%"; pt.style.top = p[1] + "%";
        d.appendChild(pt);
      });
      padroesDomino[(n % 6) + 1].forEach(function(p){
        var pt = el("span", "ponto");
        pt.style.left = p[0] + "%"; pt.style.top = (p[1] + 50) + "%";
        d.appendChild(pt);
      });
      doms.appendChild(d);
    });
    palco.appendChild(doms);
    palco.appendChild(el("div", "chao"));
  }
  if (m.id === "check"){
    var svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 80 80"); svg.setAttribute("class", "check-svg");
    svg.setAttribute("aria-hidden", "true");
    svg.innerHTML = '<circle cx="40" cy="40" r="36"/><path d="M25 41 L36 52 L56 29"/>';
    palco.appendChild(svg);
  }
  if (m.id === "anel"){
    var wrap = el("div", "anel-wrap");
    var anel = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    anel.setAttribute("viewBox", "0 0 62 62"); anel.setAttribute("class", "anel");
    anel.innerHTML = '<circle class="fundo" cx="31" cy="31" r="26"/><circle class="prog" cx="31" cy="31" r="26"/>';
    wrap.appendChild(anel);
    var txt = el("div", "anel-txt");
    txt.innerHTML = "Preenchido: <strong class='pct'>0%</strong><br>Expira em <strong class='exp'>45s</strong>";
    wrap.appendChild(txt);
    palco.appendChild(wrap);
    estado.prog = anel.querySelector(".prog");
    estado.pct = txt.querySelector(".pct");
    estado.exp = txt.querySelector(".exp");
  }

  /* caixas */
  var caixas = el("div", "caixas treme" + (m.codigo.length === 6 ? " seis" : ""));
  var inputs = [];
  for (var i = 0; i < m.codigo.length; i++){
    var inp = el("input", "caixa");
    inp.maxLength = 1;
    inp.autocomplete = i === 0 ? "one-time-code" : "off";
    inp.setAttribute("aria-label", "Caractere " + (i + 1) + " de " + m.codigo.length + " — " + m.nome);
    if (m.id === "letras"){ inp.inputMode = "text"; inp.style.textTransform = "uppercase"; }
    else inp.inputMode = "numeric";
    if (m.id === "escondido") inp.type = "password";
    caixas.appendChild(inp);
    inputs.push(inp);
  }
  palco.appendChild(caixas);
  palco.appendChild(status);

  /* extras abaixo das caixas */
  if (m.id === "colar"){
    var btnColar = el("button", "extra-btn", "Colar o código de exemplo");
    btnColar.type = "button";
    btnColar.addEventListener("click", function(){ preencher(m.codigo); });
    palco.appendChild(btnColar);
    palco.appendChild(el("p", "dica", "Ou copie " + m.codigo + " de qualquer lugar e cole numa caixinha."));
  }
  if (m.id === "escondido"){
    var btnOlho = el("button", "extra-btn", "Mostrar código");
    btnOlho.type = "button";
    btnOlho.addEventListener("click", function(){
      var mostrar = inputs[0].type === "password";
      inputs.forEach(function(x){ x.type = mostrar ? "text" : "password"; });
      btnOlho.textContent = mostrar ? "Esconder código" : "Mostrar código";
    });
    palco.appendChild(btnOlho);
  }
  if (m.id === "reenviar"){
    var btnReenviar = el("button", "extra-btn");
    btnReenviar.type = "button";
    palco.appendChild(btnReenviar);
    estado.btnReenviar = btnReenviar;
    btnReenviar.addEventListener("click", function(){
      limpar();
      status.textContent = "Novo código enviado! (neste exemplo continua " + m.codigo + ")";
      iniciarReenvio();
      inputs[0].focus();
    });
  }
  if (m.id === "teclado"){
    var teclado = el("div", "teclado");
    ["1","2","3","4","5","6","7","8","9","","0","⌫"].forEach(function(t){
      if (!t){ teclado.appendChild(el("span")); return; }
      var tecla = el("button", "tecla", t);
      tecla.type = "button";
      tecla.setAttribute("aria-label", t === "⌫" ? "Apagar" : "Digitar " + t);
      tecla.addEventListener("click", function(){
        if (t === "⌫"){
          for (var j = inputs.length - 1; j >= 0; j--){
            if (inputs[j].value){ inputs[j].value = ""; aoMudar(j); inputs[j].focus(); break; }
          }
        } else {
          for (var k = 0; k < inputs.length; k++){
            if (!inputs[k].value){ inputs[k].value = t; aoMudar(k); break; }
          }
        }
      });
      teclado.appendChild(tecla);
    });
    palco.appendChild(teclado);
  }

  /* ações do cartão */
  var acoes = el("div", "acoes");
  var btnReset = el("button", "btn", "Testar de novo");
  btnReset.type = "button";
  btnReset.addEventListener("click", function(){
    limpar();
    status.textContent = "Digite o código para testar.";
    if (m.id === "anel") iniciarExpiracao();
    inputs[0].focus();
  });
  var btnCopiar = el("button", "btn copiar", "Copiar código");
  btnCopiar.type = "button";
  btnCopiar.addEventListener("click", function(){ copiar(gerarCodigo(m)); });
  acoes.appendChild(btnReset);
  acoes.appendChild(btnCopiar);
  card.appendChild(acoes);
  grade.appendChild(card);

  /* ---------- comportamento ---------- */
  function valor(){ return inputs.map(function(x){ return x.value; }).join(""); }
  function limpar(){
    inputs.forEach(function(x){ x.value = ""; x.classList.remove("preenchida", "pulou"); x.disabled = false; });
    card.classList.remove("ok", "erro");
    atualizarAnel();
  }
  function preencher(texto){
    var chars = texto.replace(/\s/g, "").slice(0, inputs.length).split("");
    limpar();
    chars.forEach(function(c, i){
      setTimeout(function(){
        inputs[i].value = m.id === "letras" ? c.toUpperCase() : c;
        aoMudar(i);
      }, i * 110);
    });
  }
  function atualizarAnel(){
    if (!estado.prog) return;
    var cheios = inputs.filter(function(x){ return x.value; }).length;
    var frac = cheios / inputs.length;
    estado.prog.style.strokeDashoffset = String(163.4 * (1 - frac));
    estado.pct.textContent = Math.round(frac * 100) + "%";
  }
  function confete(){
    var cores = ["#5a4bd1", "#0e9f8a", "#f59e0b", "#ec4899", "#3b82f6", "#22c55e"];
    for (var i = 0; i < 42; i++){
      var p = el("span", "confete");
      p.style.left = (4 + Math.random() * 92) + "%";
      p.style.background = cores[i % cores.length];
      p.style.setProperty("--dx", (Math.random() * 130 - 65) + "px");
      p.style.setProperty("--giro", (Math.random() * 720 - 360) + "deg");
      p.style.animationDelay = (Math.random() * 0.25) + "s";
      if (i % 3 === 0) p.style.borderRadius = "50%";
      palco.appendChild(p);
      (function(peca){ setTimeout(function(){ peca.remove(); }, 2100); })(p);
    }
  }
  function conferir(){
    var v = valor();
    if (v.length < inputs.length) return;
    var certo = m.id === "letras" ? v.toUpperCase() === m.codigo : v === m.codigo;
    if (certo){
      card.classList.remove("erro"); card.classList.add("ok");
      status.textContent = m.id === "domino"
        ? "Código certo! Os dominós caíram em sequência."
        : "Código certo! Verificação concluída.";
      if (m.id === "confete") confete();
      if (estado.timerExpira) clearInterval(estado.timerExpira);
    } else {
      card.classList.remove("ok"); card.classList.add("erro");
      status.textContent = m.id === "domino"
        ? "Código errado — os dominós travaram. Tente de novo."
        : "Código incorreto. Confira e tente de novo.";
      caixas.classList.remove("treme");
      void caixas.offsetWidth;
      caixas.classList.add("treme");
    }
  }
  function aoMudar(i){
    var inp = inputs[i];
    inp.classList.toggle("preenchida", !!inp.value);
    if (m.id === "pulo" && inp.value){
      inp.classList.remove("pulou"); void inp.offsetWidth; inp.classList.add("pulou");
    }
    card.classList.remove("ok", "erro");
    if (valor().length < inputs.length) status.textContent = "Digite o código para testar.";
    atualizarAnel();
    if (inp.value && i < inputs.length - 1) inputs[i + 1].focus();
    conferir();
  }
  inputs.forEach(function(inp, i){
    inp.addEventListener("input", function(){
      var v = inp.value;
      if (m.id !== "letras") v = v.replace(/\D/g, "");
      else v = v.replace(/[^a-zA-Z0-9]/g, "").toUpperCase();
      if (v.length > 1){ preencher(v); return; }
      inp.value = v;
      aoMudar(i);
    });
    inp.addEventListener("keydown", function(e){
      if (e.key === "Backspace" && !inp.value && i > 0){
        inputs[i - 1].value = "";
        aoMudar(i - 1);
        inputs[i - 1].focus();
      }
      if (e.key === "ArrowLeft" && i > 0) inputs[i - 1].focus();
      if (e.key === "ArrowRight" && i < inputs.length - 1) inputs[i + 1].focus();
    });
    inp.addEventListener("paste", function(e){
      e.preventDefault();
      var texto = (e.clipboardData || window.clipboardData).getData("text");
      preencher(texto);
    });
    inp.addEventListener("focus", function(){ inp.select(); });
  });

  function iniciarReenvio(){
    var s = 15;
    clearInterval(estado.timerReenvio);
    estado.btnReenviar.disabled = true;
    estado.btnReenviar.textContent = "Reenviar código em " + s + "s";
    estado.timerReenvio = setInterval(function(){
      s--;
      if (s <= 0){
        clearInterval(estado.timerReenvio);
        estado.btnReenviar.disabled = false;
        estado.btnReenviar.textContent = "Reenviar código";
      } else {
        estado.btnReenviar.textContent = "Reenviar código em " + s + "s";
      }
    }, 1000);
  }
  function iniciarExpiracao(){
    var s = 45;
    clearInterval(estado.timerExpira);
    estado.exp.textContent = s + "s";
    estado.timerExpira = setInterval(function(){
      s--;
      if (s <= 0){
        clearInterval(estado.timerExpira);
        estado.exp.textContent = "0s";
        if (!card.classList.contains("ok")){
          inputs.forEach(function(x){ x.disabled = true; });
          card.classList.add("erro");
          status.textContent = "O código expirou. Clique em Testar de novo.";
        }
      } else estado.exp.textContent = s + "s";
    }, 1000);
  }
  if (m.id === "reenviar") iniciarReenvio();
  if (m.id === "anel") iniciarExpiracao();
});

/* ================= busca ================= */
var busca = document.getElementById("busca");
var contagem = document.getElementById("contagem");
var vazio = document.getElementById("vazio");
function filtrar(){
  var termo = busca.value.trim().toLowerCase();
  var visiveis = 0;
  grade.querySelectorAll(".card").forEach(function(c){
    var mostra = !termo || c.dataset.busca.indexOf(termo) !== -1;
    c.style.display = mostra ? "" : "none";
    if (mostra) visiveis++;
  });
  contagem.textContent = visiveis + (visiveis === 1 ? " modelo" : " modelos");
  vazio.style.display = visiveis ? "none" : "block";
}
busca.addEventListener("input", filtrar);
filtrar();

/* ================= tema ================= */
var btnTema = document.getElementById("btnTema");
var temaTxt = document.getElementById("temaTxt");
function temaAtual(){
  var forcado = document.documentElement.getAttribute("data-theme");
  if (forcado) return forcado;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}
function rotuloTema(){ temaTxt.textContent = temaAtual() === "dark" ? "Tema claro" : "Tema escuro"; }
btnTema.addEventListener("click", function(){
  document.documentElement.setAttribute("data-theme", temaAtual() === "dark" ? "light" : "dark");
  rotuloTema();
});
rotuloTema();

/* ================= copiar ================= */
var toast = document.getElementById("toast");
var toastTimer = null;
function mostrarToast(msg){
  toast.textContent = msg;
  toast.classList.add("mostra");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function(){ toast.classList.remove("mostra"); }, 2400);
}
function copiar(texto){
  function reserva(){
    var ta = document.createElement("textarea");
    ta.value = texto;
    ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); mostrarToast("Código copiado!"); }
    catch (e) { mostrarToast("Não consegui copiar automaticamente."); }
    ta.remove();
  }
  if (navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(texto).then(function(){ mostrarToast("Código copiado!"); }, reserva);
  } else reserva();
}

/* ================= código para copiar ================= */
function gerarCodigo(m){
  var extrasHtml = "";
  var extrasCss = "";
  if (m.id === "domino"){
    extrasHtml = '  <div class="otp-dominoes"><span></span><span></span><span></span><span></span></div>\n';
    extrasCss = ".otp-dominoes{display:flex;gap:26px;height:96px;align-items:flex-end}\n" +
      ".otp-dominoes span{width:38px;height:78px;border-radius:8px;background:linear-gradient(160deg,#fff,#dfe5f5);border:2px solid #aab6d8;transform-origin:bottom right;transition:transform .55s cubic-bezier(.5,-.1,.7,1.2)}\n" +
      ".otp-dominoes span:nth-child(2){transition-delay:.16s}.otp-dominoes span:nth-child(3){transition-delay:.32s}.otp-dominoes span:nth-child(4){transition-delay:.48s}\n" +
      ".otp.ok .otp-dominoes span{transform:rotate(71deg)}\n" +
      ".otp.erro .otp-dominoes span{animation:otp-travado .45s ease}\n" +
      "@keyframes otp-travado{25%{transform:rotate(-4deg)}55%{transform:rotate(3deg)}80%{transform:rotate(-2deg)}}\n";
  }
  if (m.id === "pulo") extrasCss =
    "@keyframes otp-pulo{40%{transform:translateY(-13px) scale(1.07)}}\n.otp-caixa.pulou{animation:otp-pulo .42s cubic-bezier(.3,1.6,.5,1)}\n";
  if (m.id === "check"){
    extrasHtml = '  <svg class="otp-check" viewBox="0 0 80 80"><circle cx="40" cy="40" r="36"/><path d="M25 41 L36 52 L56 29"/></svg>\n';
    extrasCss = ".otp-check{width:76px;height:76px;display:none}\n.otp.ok .otp-check{display:block}\n" +
      ".otp-check circle{fill:none;stroke:var(--otp-ok);stroke-width:3;stroke-dasharray:227;stroke-dashoffset:227}\n" +
      ".otp-check path{fill:none;stroke:var(--otp-ok);stroke-width:4.5;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:60;stroke-dashoffset:60}\n" +
      ".otp.ok .otp-check circle{animation:otp-desenha .6s ease forwards}\n.otp.ok .otp-check path{animation:otp-desenha .45s .45s ease forwards}\n" +
      "@keyframes otp-desenha{to{stroke-dashoffset:0}}\n";
  }
  if (m.id === "confete") extrasCss =
    ".otp{position:relative;overflow:hidden}\n.otp-confete{position:absolute;top:-14px;width:9px;height:14px;border-radius:2px;pointer-events:none;animation:otp-cair 1.5s ease-in forwards}\n" +
    "@keyframes otp-cair{to{transform:translate(var(--dx),340px) rotate(var(--giro));opacity:0}}\n";
  if (m.id === "colar"){
    extrasHtml = '  <button class="otp-extra" id="otpColar" type="button">Colar o código de exemplo</button>\n';
  }
  if (m.id === "reenviar"){
    extrasHtml = '  <button class="otp-extra" id="otpReenviar" type="button"></button>\n';
  }
  if (m.id === "escondido"){
    extrasHtml = '  <button class="otp-extra" id="otpOlho" type="button">Mostrar código</button>\n';
  }
  if (m.id === "linha") extrasCss =
    ".otp-caixa{background:transparent;border:0;border-bottom:3px solid #d9dfee;border-radius:0}\n" +
    ".otp-caixa:focus{border-bottom-color:var(--otp-cor);box-shadow:none}\n" +
    ".otp.ok .otp-caixa{border-bottom-color:var(--otp-ok)}\n.otp.erro .otp-caixa{border-bottom-color:var(--otp-erro)}\n";
  if (m.id === "teclado"){
    var teclas = ["1","2","3","4","5","6","7","8","9","","0","⌫"].map(function(t){
      return t ? '    <button type="button" data-tecla="' + t + '">' + t + "</button>" : "    <span></span>";
    }).join("\n");
    extrasHtml = '  <div class="otp-teclado">\n' + teclas + "\n  </div>\n";
    extrasCss = ".otp-teclado{display:grid;grid-template-columns:repeat(3,64px);gap:9px}\n" +
      ".otp-teclado button{height:52px;border-radius:14px;border:1px solid #d9dfee;background:#fff;font-size:1.25rem;font-weight:700;cursor:pointer}\n" +
      ".otp-teclado button:active{transform:scale(.93)}\n";
  }
  if (m.id === "vidro") extrasCss =
    ".otp{background:linear-gradient(135deg,#4c1d95,#7c3aed 45%,#db2777)}\n" +
    ".otp h3,.otp .otp-status{color:#fff}\n" +
    ".otp-caixa{background:rgba(255,255,255,.16);border-color:rgba(255,255,255,.45);color:#fff;backdrop-filter:blur(8px)}\n" +
    ".otp-caixa:focus{border-color:#fff;box-shadow:0 0 0 4px rgba(255,255,255,.3)}\n";
  if (m.id === "anel"){
    extrasHtml = '  <div class="otp-anel-txt">Preenchido: <strong id="otpPct">0%</strong> · expira em <strong id="otpExp">45s</strong></div>\n' +
      '  <div class="otp-barra"><span id="otpBarra"></span></div>\n';
    extrasCss = ".otp-barra{width:min(320px,90%);height:10px;border-radius:99px;background:#e3e9f6;overflow:hidden}\n" +
      ".otp-barra span{display:block;height:100%;width:0;background:var(--otp-cor);border-radius:99px;transition:width .35s ease}\n" +
      ".otp.ok .otp-barra span{background:var(--otp-ok)}\n.otp-anel-txt{color:#5b657d;font-size:.9rem}\n";
  }

  var caixasHtml = "";
  for (var i = 0; i < m.codigo.length; i++){
    caixasHtml += '    <input class="otp-caixa" maxlength="1" ' +
      (m.id === "letras" ? 'inputmode="text" style="text-transform:uppercase"' : 'inputmode="numeric"') +
      (m.id === "escondido" ? ' type="password"' : "") +
      ' aria-label="Caractere ' + (i + 1) + '">\n';
  }

  return "<!-- " + m.nome + " — código de verificação animado (© 2026 Jonathan Fragoso) -->\n" +
"<div class=\"otp\" id=\"otp\">\n" +
"  <h3>Digite o código de verificação</h3>\n" +
extrasHtml +
"  <div class=\"otp-caixas\">\n" + caixasHtml + "  </div>\n" +
"  <p class=\"otp-status\" aria-live=\"polite\">Enviamos um código para você.</p>\n" +
"</div>\n\n" +
"<style>\n" +
".otp{--otp-cor:#5a4bd1;--otp-ok:#0c9a5c;--otp-erro:#e0362c;font-family:system-ui,sans-serif;background:#f4f6fd;border:1px solid #d9dfee;border-radius:18px;padding:28px 18px;display:flex;flex-direction:column;align-items:center;gap:16px;max-width:460px;margin:auto;text-align:center}\n" +
".otp h3{margin:0;color:#131a2c}\n" +
".otp-caixas{display:flex;gap:10px}\n" +
".otp-caixa{width:54px;height:64px;text-align:center;font-size:1.65rem;font-weight:700;color:#131a2c;background:#fff;border:2px solid #d9dfee;border-radius:14px;outline:none;transition:border-color .18s,box-shadow .18s}\n" +
".otp-caixa:focus{border-color:var(--otp-cor);box-shadow:0 0 0 4px rgba(90,75,209,.22)}\n" +
".otp.ok .otp-caixa{border-color:var(--otp-ok);color:var(--otp-ok)}\n" +
".otp.erro .otp-caixa{border-color:var(--otp-erro);color:var(--otp-erro)}\n" +
".otp.erro .otp-caixas{animation:otp-treme .55s ease}\n" +
"@keyframes otp-treme{10%,90%{transform:translateX(-2px)}20%,80%{transform:translateX(4px)}30%,50%,70%{transform:translateX(-8px)}40%,60%{transform:translateX(8px)}}\n" +
".otp-status{margin:0;color:#5b657d;font-weight:600;min-height:1.35em}\n" +
".otp.ok .otp-status{color:var(--otp-ok)}.otp.erro .otp-status{color:var(--otp-erro)}\n" +
".otp-extra{border:1px solid #d9dfee;background:#fff;color:#131a2c;border-radius:999px;padding:10px 20px;font-weight:700;cursor:pointer}\n" +
".otp-extra:disabled{opacity:.55;cursor:default}\n" +
extrasCss +
"</style>\n\n" +
"<script>\n" +
"(function(){\n" +
"  var CODIGO_CORRETO = \"" + m.codigo + "\"; // troque pela conferência real do seu sistema\n" +
"  var caixa = document.getElementById(\"otp\");\n" +
"  var inputs = Array.prototype.slice.call(caixa.querySelectorAll(\".otp-caixa\"));\n" +
"  var status = caixa.querySelector(\".otp-status\");\n" +
"  function valor(){ return inputs.map(function(x){ return x.value; }).join(\"\"); }\n" +
"  function preencher(texto){\n" +
"    var chars = texto.replace(/\\s/g,\"\").slice(0, inputs.length).split(\"\");\n" +
"    inputs.forEach(function(x){ x.value = \"\"; });\n" +
"    chars.forEach(function(c, i){ setTimeout(function(){ inputs[i].value = c; aoMudar(i); }, i * 110); });\n" +
"  }\n" +
"  function confete(){\n" +
"    var cores = [\"#5a4bd1\",\"#0e9f8a\",\"#f59e0b\",\"#ec4899\",\"#3b82f6\",\"#22c55e\"];\n" +
"    for (var i = 0; i < 42; i++){\n" +
"      var p = document.createElement(\"span\");\n" +
"      p.className = \"otp-confete\";\n" +
"      p.style.left = (4 + Math.random() * 92) + \"%\";\n" +
"      p.style.background = cores[i % cores.length];\n" +
"      p.style.setProperty(\"--dx\", (Math.random() * 130 - 65) + \"px\");\n" +
"      p.style.setProperty(\"--giro\", (Math.random() * 720 - 360) + \"deg\");\n" +
"      caixa.appendChild(p);\n" +
"      (function(peca){ setTimeout(function(){ peca.remove(); }, 2100); })(p);\n" +
"    }\n" +
"  }\n" +
"  function atualizarProgresso(){\n" +
"    var barra = document.getElementById(\"otpBarra\");\n" +
"    if (!barra) return;\n" +
"    var cheios = inputs.filter(function(x){ return x.value; }).length;\n" +
"    var pct = Math.round(cheios / inputs.length * 100);\n" +
"    barra.style.width = pct + \"%\";\n" +
"    document.getElementById(\"otpPct\").textContent = pct + \"%\";\n" +
"  }\n" +
"  function conferir(){\n" +
"    var v = valor();\n" +
"    if (v.length < inputs.length) return;\n" +
"    if (v.toUpperCase() === CODIGO_CORRETO.toUpperCase()){\n" +
"      caixa.classList.remove(\"erro\"); caixa.classList.add(\"ok\");\n" +
"      status.textContent = \"Código certo! Verificação concluída.\";\n" +
(m.id === "confete" ? "      confete();\n" : "") +
"    } else {\n" +
"      caixa.classList.remove(\"ok\"); caixa.classList.add(\"erro\");\n" +
"      status.textContent = \"Código incorreto. Confira e tente de novo.\";\n" +
"    }\n" +
"  }\n" +
"  function aoMudar(i){\n" +
(m.id === "pulo" ? "    if (inputs[i].value){ inputs[i].classList.remove(\"pulou\"); void inputs[i].offsetWidth; inputs[i].classList.add(\"pulou\"); }\n" : "") +
"    caixa.classList.remove(\"ok\", \"erro\");\n" +
"    atualizarProgresso();\n" +
"    if (inputs[i].value && i < inputs.length - 1) inputs[i + 1].focus();\n" +
"    conferir();\n" +
"  }\n" +
"  inputs.forEach(function(inp, i){\n" +
"    inp.addEventListener(\"input\", function(){\n" +
(m.id === "letras"
  ? "      var v = inp.value.replace(/[^a-zA-Z0-9]/g, \"\").toUpperCase();\n"
  : "      var v = inp.value.replace(/\\D/g, \"\");\n") +
"      if (v.length > 1){ preencher(v); return; }\n" +
"      inp.value = v; aoMudar(i);\n" +
"    });\n" +
"    inp.addEventListener(\"keydown\", function(e){\n" +
"      if (e.key === \"Backspace\" && !inp.value && i > 0){\n" +
"        inputs[i - 1].value = \"\"; aoMudar(i - 1); inputs[i - 1].focus();\n" +
"      }\n" +
"    });\n" +
"    inp.addEventListener(\"paste\", function(e){\n" +
"      e.preventDefault();\n" +
"      preencher((e.clipboardData || window.clipboardData).getData(\"text\"));\n" +
"    });\n" +
"    inp.addEventListener(\"focus\", function(){ inp.select(); });\n" +
"  });\n" +
(m.id === "colar" ? "  document.getElementById(\"otpColar\").addEventListener(\"click\", function(){ preencher(CODIGO_CORRETO); });\n" : "") +
(m.id === "escondido" ?
"  document.getElementById(\"otpOlho\").addEventListener(\"click\", function(){\n" +
"    var mostrar = inputs[0].type === \"password\";\n" +
"    inputs.forEach(function(x){ x.type = mostrar ? \"text\" : \"password\"; });\n" +
"    this.textContent = mostrar ? \"Esconder código\" : \"Mostrar código\";\n" +
"  });\n" : "") +
(m.id === "teclado" ?
"  caixa.querySelectorAll(\"[data-tecla]\").forEach(function(tecla){\n" +
"    tecla.addEventListener(\"click\", function(){\n" +
"      var t = tecla.getAttribute(\"data-tecla\");\n" +
"      if (t === \"⌫\"){\n" +
"        for (var j = inputs.length - 1; j >= 0; j--) if (inputs[j].value){ inputs[j].value = \"\"; aoMudar(j); break; }\n" +
"      } else {\n" +
"        for (var k = 0; k < inputs.length; k++) if (!inputs[k].value){ inputs[k].value = t; aoMudar(k); break; }\n" +
"      }\n" +
"    });\n" +
"  });\n" : "") +
(m.id === "reenviar" ?
"  var btnReenviar = document.getElementById(\"otpReenviar\");\n" +
"  function contagem(){\n" +
"    var s = 15;\n" +
"    btnReenviar.disabled = true;\n" +
"    btnReenviar.textContent = \"Reenviar código em \" + s + \"s\";\n" +
"    var t = setInterval(function(){\n" +
"      s--;\n" +
"      if (s <= 0){ clearInterval(t); btnReenviar.disabled = false; btnReenviar.textContent = \"Reenviar código\"; }\n" +
"      else btnReenviar.textContent = \"Reenviar código em \" + s + \"s\";\n" +
"    }, 1000);\n" +
"  }\n" +
"  btnReenviar.addEventListener(\"click\", function(){\n" +
"    inputs.forEach(function(x){ x.value = \"\"; });\n" +
"    caixa.classList.remove(\"ok\", \"erro\");\n" +
"    status.textContent = \"Novo código enviado!\";\n" +
"    contagem(); inputs[0].focus();\n" +
"  });\n" +
"  contagem();\n" : "") +
(m.id === "anel" ?
"  var segundos = 45;\n" +
"  var relogio = setInterval(function(){\n" +
"    segundos--;\n" +
"    document.getElementById(\"otpExp\").textContent = Math.max(segundos, 0) + \"s\";\n" +
"    if (segundos <= 0){\n" +
"      clearInterval(relogio);\n" +
"      if (!caixa.classList.contains(\"ok\")){\n" +
"        inputs.forEach(function(x){ x.disabled = true; });\n" +
"        caixa.classList.add(\"erro\");\n" +
"        status.textContent = \"O código expirou. Peça um novo.\";\n" +
"      }\n" +
"    }\n" +
"  }, 1000);\n" : "") +
"})();\n" +
"<\/script>\n";
}
