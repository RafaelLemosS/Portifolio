// script.js atualizado para gerar PDF estilizado do CV

document.getElementById('year').textContent = new Date().getFullYear();

document.querySelectorAll('nav a[data-target]').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault(); // evita comportamento padrão
    const targetId = link.getAttribute('data-target');
    const targetEl = document.getElementById(targetId);
    if(targetEl){
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

function handleSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  const status = document.getElementById('form-status');

  if(!name || !email || !message) {
    status.textContent = 'Por favor, preencha todos os campos.';
    return;
  }

  const subject = encodeURIComponent('Contato via portfólio: ' + name);
  const body = encodeURIComponent(message + '\n\n--\n' + name + ' | ' + email);
  window.location.href = `mailto:rafael.lemos@email.com?subject=${subject}&body=${body}`;
  status.textContent = 'Abrindo seu cliente de email...';
  setTimeout(() => status.textContent = '', 3500);
}

function downloadResume() {
  // PDF estilizado usando jsPDF
  if (typeof jsPDF === 'undefined') {
    alert('Biblioteca jsPDF não carregada. Adicione <script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"></script> no HTML.');
    return;
  }

  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();
  doc.setFontSize(22);
  doc.setTextColor(60, 60, 60);
  doc.text('Rafael Lemos', 20, 30);
  doc.setFontSize(14);
  doc.setTextColor(100, 100, 100);
  doc.text('Desenvolvedor Fullstack / FiveM / Bots Discord / Web', 20, 40);

  doc.setFontSize(16);
  doc.setTextColor(50, 50, 50);
  doc.text('Resumo', 20, 55);
  doc.setFontSize(12);
  doc.setTextColor(80, 80, 80);
  doc.text('Sou desenvolvedor com experiência em servidores GTA RP (FiveM), criação de bots para Discord e desenvolvimento web.', 20, 65, { maxWidth: 170 });

  doc.setFontSize(16);
  doc.setTextColor(50, 50, 50);
  doc.text('Habilidades', 20, 85);
  doc.setFontSize(12);
  doc.setTextColor(80, 80, 80);
  doc.text('JavaScript, Node.js, Discord.js, Lua (FiveM), MySQL, HTML/CSS, React, Git', 20, 95, { maxWidth: 170 });

  doc.setFontSize(16);
  doc.setTextColor(50, 50, 50);
  doc.text('Projetos em destaque', 20, 115);
  doc.setFontSize(12);
  doc.setTextColor(80, 80, 80);
  doc.text('- Sistema de Tickets (Discord) \
- Fila Avançada (FiveM) \
- RLSAC — Anticheat (FiveM) \
- Whitelist Web', 20, 125, { maxWidth: 170 });

  doc.save('Rafael_Lemos_CV.pdf');
}