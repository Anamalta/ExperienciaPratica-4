/* main.js - SPA, acessibilidade, validação e armazenagem */

// nomes de imagens usados no projeto (já existentes no seu assets/imagens)
const IMAGES = {
  aulaMusica: 'assets/imagens/aula_de_musica.jpg',
  aulaArte: 'assets/imagens/aula_de_arte.jpg',
  arteTerapia: 'assets/imagens/arte_terapia_idosos.jpg',
  atividades: 'assets/imagens/atividades-cognitivas.jpg',
  doacao: 'assets/imagens/doacao.jpg',
  voluntariado: 'assets/imagens/voluntariado_idosos.jpg',
  voluntarios: 'assets/imagens/voluntarios_com_idosos.jpg',
  idosos: 'assets/imagens/idosos_sorrindo.jpg'
};

/* ===== helpers ===== */
function el(id){return document.getElementById(id)}
function $(sel, ctx=document){return ctx.querySelector(sel)}

/* ===== pages ===== */
function loadHome(){
  const root = el('conteudo');
  root.innerHTML = `
    <section class="wrap" aria-labelledby="homeTitle">
      <h2 id="homeTitle">Quem Somos</h2>
      <p style="text-align:center;margin-bottom:14px;color:#355">A Abraço Amigo promove qualidade de vida, companheirismo e atividades para a melhor idade — arte, exercícios cognitivos, eventos e apoio social.</p>
      <div class="section-grid">
        <div class="card"><img src="${IMAGES.aulaArte}" alt="Aula de arte com idosos"><h3>Aulas de Arte</h3><p>Espaço para expressão criativa e socialização.</p></div>
        <div class="card"><img src="${IMAGES.voluntarios}" alt="Voluntários com idosos"><h3>Voluntariado</h3><p>Conexão entre gerações por meio de amor e cuidado.</p></div>
        <div class="card"><img src="${IMAGES.idosos}" alt="Idosos sorrindo"><h3>Bem-Estar</h3><p>Atividades que promovem alegria e saúde emocional.</p></div>
      </div>
    </section>
  `;
}

function loadProjetos(){
  const root = el('conteudo');
  root.innerHTML = `
    <section class="wrap" aria-labelledby="projTitle">
      <h2 id="projTitle">Nossas Atividades</h2>
      <div class="section-grid">
        <div class="card"><img src="${IMAGES.arteTerapia}" alt="Arteterapia"><h3>Arteterapia</h3><p>Oficinas para expressão, memória e socialização.</p></div>
        <div class="card"><img src="${IMAGES.atividades}" alt="Atividades cognitivas"><h3>Atividades Cognitivas</h3><p>Exercícios de memória e raciocínio.</p></div>
        <div class="card"><img src="${IMAGES.doacao}" alt="Campanhas de doação"><h3>Campanhas</h3><p>Arrecadação e distribuição para quem precisa.</p></div>
      </div>
    </section>
  `;
}

function renderVolunteersList(){
  const lista = JSON.parse(localStorage.getItem('voluntarios')||'[]');
  if(!lista.length) return '<p class="small" style="text-align:center;color:#556">Nenhum voluntário cadastrado ainda.</p>';
  return lista.map(v=>`
    <div class="vol" role="article" aria-label="Voluntário ${v.nome}">
      <div class="meta">
        <strong>${v.nome}</strong> — ${v.areaInteresse} • ${v.cidade} (${v.estado})
        <small>${v.email} • ${v.telefone}</small>
      </div>
      <div style="font-size:12px;color:#556">${new Date(v.criado).toLocaleString()}</div>
    </div>
  `).join('');
}

function loadCadastro(){
  const root = el('conteudo');
  root.innerHTML = `
    <section class="wrap" aria-labelledby="cadTitle">
      <h2 id="cadTitle">Cadastro de Voluntários</h2>

      <div id="formAlert" role="status" aria-live="polite"></div>

      <form id="formCadastro" novalidate>
        <div class="row">
          <div class="campo"><label for="nome">Nome completo *</label><input id="nome" name="nome" type="text" required aria-required="true"></div>
          <div class="campo"><label for="email">E-mail *</label><input id="email" name="email" type="email" required aria-required="true"></div>
        </div>

        <div class="row">
          <div class="campo"><label for="cpf">CPF *</label><input id="cpf" name="cpf" type="text" placeholder="000.000.000-00" pattern="\\d{3}\\.\\d{3}\\.\\d{3}-\\d{2}" required aria-required="true"></div>
          <div class="campo"><label for="telefone">Telefone *</label><input id="telefone" name="telefone" type="tel" placeholder="(XX) XXXXX-XXXX" required aria-required="true"></div>
        </div>

        <div class="row-3">
          <div class="campo"><label for="dataNascimento">Data de Nascimento *</label><input id="dataNascimento" name="dataNascimento" type="date" required aria-required="true"></div>
          <div class="campo"><label for="cep">CEP *</label><input id="cep" name="cep" type="text" placeholder="00000-000" pattern="\\d{5}-\\d{3}" required aria-required="true"></div>
          <div class="campo"><label for="cidade">Cidade *</label><input id="cidade" name="cidade" type="text" required aria-required="true"></div>
        </div>

        <div class="row">
          <div class="campo"><label for="estado">Estado *</label>
            <select id="estado" name="estado" required aria-required="true">
              <option value="">Selecione...</option>
              <option>SP</option><option>RJ</option><option>MG</option><option>RS</option><option>BA</option><option>PR</option>
            </select>
          </div>

          <div class="campo"><label for="endereco">Endereço *</label><input id="endereco" name="endereco" type="text" required aria-required="true"></div>
        </div>

        <div class="campo"><label for="areaInteresse">Área de Interesse *</label>
          <select id="areaInteresse" name="areaInteresse" required aria-required="true">
            <option value="">Selecione...</option>
            <option value="arteterapia">Arteterapia</option>
            <option value="musica">Oficina de Música</option>
            <option value="eventos">Eventos e Campanhas</option>
            <option value="apoio">Apoio ao Idoso</option>
            <option value="saude">Apoio à Saúde</option>
          </select>
        </div>

        <div class="campo"><label for="disponibilidade">Disponibilidade (marque pelo menos uma)</label>
          <div class="checkbox-row" role="group" aria-label="Disponibilidade">
            <label><input type="checkbox" name="disponibilidade" value="Seg-Manhã"> Seg-Manhã</label>
            <label><input type="checkbox" name="disponibilidade" value="Ter-Tarde"> Ter-Tarde</label>
            <label><input type="checkbox" name="disponibilidade" value="Qua-Noite"> Qua-Noite</label>
            <label><input type="checkbox" name="disponibilidade" value="FimSemana"> Fim de semana</label>
          </div>
        </div>

        <div class="campo"><label for="mensagem">Por que deseja ser voluntário? *</label><textarea id="mensagem" name="mensagem" required aria-required="true"></textarea></div>

        <div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap">
          <label style="display:flex;gap:8px;align-items:center"><input id="termos" type="checkbox" required aria-required="true"> <span class="small">Concordo em participar e receber informações.</span></label>
          <div style="margin-left:auto" class="actions">
            <button class="btn" type="submit">Enviar Cadastro</button>
            <button class="btn" type="button" id="limparLista">Limpar lista</button>
          </div>
        </div>
      </form>

      <div class="list" aria-live="polite">
        <h3 style="margin:10px 0 8px;color:#0d7a6c">Voluntários cadastrados</h3>
        <div id="listaVoluntarios">${renderVolunteersList()}</div>
      </div>
    </section>
  `;
}

/* ===== navigation + init ===== */
document.addEventListener('DOMContentLoaded', ()=>{
  const navLinks = document.querySelectorAll('.nav-link');
  const themeBtn = document.getElementById('toggleTheme');

  function setActive(page){
    navLinks.forEach(a=>a.classList.toggle('ativo', a.dataset.page===page));
  }

  function go(page){
    setActive(page);
    if(page==='home') loadHome();
    else if(page==='projetos') loadProjetos();
    else if(page==='cadastro') loadCadastro();
    else loadHome();

    const main = el('conteudo');
    if(main) main.focus();
    window.scrollTo({top:0,behavior:'smooth'});
  }

  navLinks.forEach(a=>a.addEventListener('click', function(e){e.preventDefault();go(this.dataset.page)}));

  // Theme from localStorage
  const saved = localStorage.getItem('theme');
  if(saved==='dark') document.body.classList.add('dark-theme');
  if(saved==='high-contrast') document.body.classList.add('high-contrast');

  if(themeBtn){
    themeBtn.addEventListener('click', ()=>{
      // cycle: none -> dark -> high-contrast -> dark ...
      if(document.body.classList.contains('high-contrast')){
        document.body.classList.remove('high-contrast');
        document.body.classList.add('dark-theme');
        localStorage.setItem('theme','dark');
        themeBtn.setAttribute('aria-pressed','true');
      } else if(document.body.classList.contains('dark-theme')){
        document.body.classList.remove('dark-theme');
        document.body.classList.add('high-contrast');
        localStorage.setItem('theme','high-contrast');
        themeBtn.setAttribute('aria-pressed','true');
      } else {
        document.body.classList.add('dark-theme');
        localStorage.setItem('theme','dark');
        themeBtn.setAttribute('aria-pressed','true');
      }
    });
  }

  // keyboard focus outline helper
  document.addEventListener('keydown', (e)=>{ if(e.key==='Tab') document.body.classList.add('user-is-tabbing'); });

  // start on home
  go('home');

  // Delegated events (submit and clicks)
  document.body.addEventListener('submit', function(e){
    if(e.target && e.target.id==='formCadastro'){
      e.preventDefault();
      handleFormSubmit(e.target);
    }
  });

  document.body.addEventListener('click', function(e){
    if(e.target && e.target.id==='limparLista'){
      if(!confirm('Apagar todos os voluntários salvos?')) return;
      localStorage.removeItem('voluntarios');
      const listContainer = el('listaVoluntarios');
      if(listContainer) listContainer.innerHTML = renderVolunteersList();
      showInlineAlert('Lista limpa.', 'success');
      alert('Lista limpa.');
    }

    if(e.target && e.target.id==='closeModal'){
      closeModal();
    }
  });

  // modal close by Esc
  document.addEventListener('keydown', function(e){ if(e.key==='Escape') closeModal(); });
});

/* ===== form handling ===== */
function handleFormSubmit(form){
  const disponibilidade = Array.from(form.querySelectorAll('input[name="disponibilidade"]:checked')).map(n=>n.value);
  const dados = {
    nome: form.nome.value.trim(),
    email: form.email.value.trim(),
    cpf: form.cpf.value.trim(),
    telefone: form.telefone.value.trim(),
    dataNascimento: form.dataNascimento.value,
    endereco: form.endereco.value.trim(),
    cep: form.cep.value.trim(),
    cidade: form.cidade.value.trim(),
    estado: form.estado.value,
    areaInteresse: form.areaInteresse.value,
    disponibilidade: disponibilidade,
    mensagem: form.mensagem.value.trim(),
    criado: new Date().toISOString()
  };

  // validações simples
  const required = ['nome','email','cpf','telefone','dataNascimento','endereco','cep','cidade','estado','areaInteresse','mensagem'];
  for(const k of required){ if(!dados[k] || dados[k].length===0){ showInlineAlert('Preencha todos os campos obrigatórios.', 'error'); alert('Preencha todos os campos!'); return; } }

  if(!dados.disponibilidade.length){ if(!confirm('Você não marcou disponibilidade. Deseja continuar?')) return; }

  // salvar
  const lista = JSON.parse(localStorage.getItem('voluntarios')||'[]');
  lista.push(dados);
  localStorage.setItem('voluntarios', JSON.stringify(lista));

  // atualizar lista
  const listContainer = el('listaVoluntarios'); if(listContainer) listContainer.innerHTML = renderVolunteersList();

  // feedback: modal + inline + alert
  showInlineAlert('Cadastro realizado com sucesso!', 'success');
  alert('Cadastro realizado com sucesso!');
  openModal('Cadastro realizado com sucesso!');
  form.reset();
}

/* ===== inline alert utilities ===== */
function showInlineAlert(message, type){
  const container = el('formAlert');
  if(!container) return;
  container.innerHTML = `<div class="alert ${type==='success'? 'alert-success':'alert-error'}" role="alert">${message}</div>`;
  container.scrollIntoView({behavior:'smooth', block:'center'});
}

/* ===== modal utils ===== */
function openModal(msg){
  const modal = el('modal');
  if(!modal) return;
  el('modalMsg').textContent = msg;
  modal.removeAttribute('hidden');
  modal.classList.add('open');
  el('closeModal') && el('closeModal').focus();
}
function closeModal(){
  const modal = el('modal');
  if(!modal) return;
  modal.setAttribute('hidden','true');
  modal.classList.remove('open');
  el('conteudo') && el('conteudo').focus();
}
