// Logica_template.js

async function verificarTemplate() {
  const d = await api('/api/template/status');
  const btn = document.getElementById('tpl-btn');
  const lbl = document.getElementById('tpl-label');
  if (d.exists) {
    btn.className = 'sb-tpl ok';
    lbl.textContent = 'Documento_parametrizado.doc ✓';
  } else {
    btn.className = 'sb-tpl err';
    lbl.textContent = 'Selecione o template';
  }
}

async function uploadTemplate(input) {
  if (!input.files || !input.files[0]) return;
  const file = input.files[0];
  const reader = new FileReader();
  reader.onload = async function(e) {
    const b64 = e.target.result.split(',')[1];
    const r = await api('/api/template/upload', {method:'POST', body: JSON.stringify({data: b64, nome: file.name})});
    if (r && r.ok) {
      document.getElementById('tpl-btn').className = 'sb-tpl ok';
      document.getElementById('tpl-label').textContent = file.name + ' ✓';
    }
  };
  reader.readAsDataURL(file);
}
