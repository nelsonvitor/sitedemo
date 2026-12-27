const q = s => document.querySelectorAll(s);
const wa = t => "https://wa.me/" + SITE.whatsapp + "?text=" + encodeURIComponent(t);
q("[data-nome]").forEach(e => e.textContent = SITE.nome);
const link = (sel, url) => url && q(sel).forEach(a => { a.href = url; a.target = "_blank"; a.rel = "noopener"; });
link("[data-wa]", SITE.whatsapp && wa("Olá! Vi seu site e gostaria de conversar."));
link("[data-insta]", SITE.instagram);
link("[data-email]", SITE.email && "mailto:" + SITE.email);
if (!SITE.email) q("[data-email]").forEach(e => e.remove());
link("[data-wa-en]", SITE.whatsapp && wa("Hello! I found your website and would like to talk."));
if (!SITE.presencial) q("[data-presencial]").forEach(e => e.remove());
if (SITE.cidade && SITE.presencial) q("[data-cidade-em]").forEach(e => e.textContent = " em " + SITE.cidade);
if (SITE.endereco) q("p[data-endereco]").forEach(e => e.textContent = SITE.endereco);
document.getElementById("ano").textContent = new Date().getFullYear();
const form = document.getElementById("form");
if (form) form.onsubmit = ev => {
  ev.preventDefault();
  if (!SITE.whatsapp) { document.getElementById("aviso").textContent = "Demonstração: no seu site, a mensagem abre no seu WhatsApp."; return; }
  const v = id => document.getElementById(id).value;
  location.href = wa(`Olá! Meu nome é ${v("f-nome")}. Atendimento: ${v("f-mod")}. ${v("f-msg")}`);
};

// Demonstração: simula os contatos, sem chamar ninguém
const aviso = document.createElement("dialog");
aviso.className = "sim";
aviso.innerHTML = '<p></p><button class="btn" type="button">Fechar</button>';
document.body.append(aviso);
aviso.querySelector("button").onclick = () => aviso.close();
const simular = t => { aviso.querySelector("p").textContent = t; aviso.showModal(); };
document.addEventListener("click", e => {
  const a = e.target.closest("[data-wa],[data-wa-en],[data-insta],[data-email]");
  if (!a) return;
  e.preventDefault();
  simular(a.matches("[data-insta]") ? "Aqui abriria o seu Instagram." : a.matches("[data-email]") ? "Aqui abriria um e-mail para contato@exemplo.com." : "Aqui abriria o seu WhatsApp com a mensagem: “Olá! Vi seu site e gostaria de conversar.”");
});
if (form) form.onsubmit = e => {
  e.preventDefault();
  const v = id => document.getElementById(id).value;
  simular(`Mensagem que chegaria no seu WhatsApp: “Olá! Meu nome é ${v("f-nome")}. Atendimento: ${v("f-mod")}. ${v("f-msg")}”`);
};
