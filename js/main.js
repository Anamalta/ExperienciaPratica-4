document.addEventListener('DOMContentLoaded', () => {

  // Referências
  const conteudo = document.getElementById('conteudo');
  const navLinks = document.querySelectorAll('.nav-link');
  const modal = document.getElementById('modal');
  const modalMsg = document.getElementById('modalMsg');
  const closeModal = document.getElementById('closeModal');
  const toggleThemeBtn = document.getElementById('toggleTheme');

  // Tema
  toggleThemeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
    const pressed = toggleThemeBtn.getAttribute('aria-pressed') === 'true';
    toggleThemeBtn.setAttribute('aria-pressed', !pressed);
  });

  // Modal
  function showModal(msg) {
    modalMsg.textContent = msg;
    modal.hidden = false;
  }
  closeModal.addEventListener('click', () => modal.hidden = true);

  // SPA
  navLinks.forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      navLinks.forEach(l => l.classList.remove('ativo'));
      link.classList.add('ativo');
      loadPage(link.dataset.page);
    });
  });

  function loadPage(page) {
    if(page === 'home') conteudo.innerHTML = homePage();
    if(page === 'projetos') conteudo.innerHTML = projetosPage();
    if(page === 'cadastro') conteudo.innerHTML = cadastroPage();
  }

  // Conteúdos
  function homePage() {
    return `
      <section class="wrap">
        <h2>Bem-vindo ao Abraço Amigo</h2>
        <p>Oferecemos amor e atenção para a melhor idade com projetos de música, arte, terapias e atividades cognitivas.</p>
        <div class="section-grid">
          <div class="card"><img src="assets/imagens/aula_de_musica.jpg" alt="Aula de música"><h3>Aula de Música</h3></div>
          <div class="card"><img src="assets/imagens/aula_de_arte.jpg" alt="Aula de arte"><h3>Aula de Arte</h3></div>
          <div class="card"><img src="assets/imagens/arte_terapia_idosos.jpg" alt="Arte terapia"><h3>Arte Terapia</h3></div>
          <div class="card"><img src="assets/imagens/atividades-cognitivas.jpg" alt="Atividades cognitivas"><h3>Atividades Cognitivas</h3></div>
        </div>
      </section>
    `;
  }

  function projetosPage() {
    return `
      <section class="wrap">
        <h2>Nossos Projetos</h2>
        <div class="section-grid">
          <div class="card"><img src="assets/imagens/doacao.jpg" alt="Doação"><h3>Campanhas de Doação</h3></div>
          <div class="card"><img src="assets/imagens/voluntariado_idosos.jpg" alt="Voluntariado"><h3>Voluntariado</h3></div>
        </div>
      </section>
    `;
  }

  function cadastroPage() {
    return `
      <section class="wrap">
        <h2>Cadastro de Voluntário</h2>
        <form id="formCadastro">
          <div class="row">
            <div class="campo">
              <label for="nome">Nome completo</label>
              <input type="text" id="nome" required>
            </div>
            <div class="campo">
              <label for="email">Email</label>
              <input type="email" id="email" required>
            </div>
          </div>
          <div class="row">
            <div class="campo">
              <label for="telefone">Telefone</label>
              <input type="tel" id="telefone" required placeholder="(11) 99999-9999">
            </div>
            <div class="campo">
              <label for="cpf">CPF</label>
              <input type="text" id="cpf" required placeholder="000.000.000-00">
            </div>
          </div>
          <div class="row">
            <div class="campo">
              <label for="cep">CEP</label>
              <input type="text" id="cep" required placeholder="00000-000">
            </div>
            <div class="campo">
              <label for="endereco">Endereço</label>
              <input type="text" id="endereco" required placeholder="Rua, nº, bairro">
            </div>
          </div>
          <div class="row">
            <div class="campo">
              <label for="cidade">Cidade</label>
              <input type="text" id="cidade" required>
            </div>
            <div class="campo">
              <label for="uf">UF</label>
              <select id="uf" required>
                <option value="">Selecione</option>
                <option>AC</option><option>AL</option><option>AP</option><option>AM</option>
                <option>BA</option><option>CE</option><option>DF</option><option>ES</option>
                <option>GO</option><option>MA</option><option>MT</option><option>MS</option>
                <option>MG</option><option>PA</option><option>PB</option><option>PR</option>
                <option>PE</option><option>PI</option><option>RJ</option><option>RN</option>
                <option>RS</option><option>RO</option><option>RR</option><option>SC</option>
                <option>SP</option><option>SE</option><option>TO</option>
              </select>
            </div>
          </div>
          <div class="campo">
            <label>Área de Interesse</label>
            <div class="checkbox-group">
              <label><input type="checkbox" name="interesse" value="Música"> Música</label>
              <label><input type="checkbox" name="interesse" value="Arte"> Arte</label>
              <label><input type="checkbox" name="interesse" value="Atividades Cognitivas"> Atividades Cognitivas</label>
              <label><input type="checkbox" name="interesse" value="Voluntariado"> Voluntariado</label>
              <label><input type="checkbox" name="interesse" value="Doações"> Doações</label>
            </div>
          </div>
          <div class="actions">
            <button type="submit" class="btn">Enviar Cadastro</button>
            <button type="reset" class="btn">Limpar</button>
          </div>
        </form>
      </section>
    `;
  }

  // Submit cadastro
  conteudo.addEventListener('submit', e => {
    if(e.target.id === 'formCadastro'){
      e.preventDefault();
      const nome = document.getElementById('nome').value.trim();
      const email = document.getElementById('email').value.trim();
      const telefone = document.getElementById('telefone').value.trim();
      const cpf = document.getElementById('cpf').value.trim();
      const cep = document.getElementById('cep').value.trim();
      const endereco = document.getElementById('endereco').value.trim();
      const cidade = document.getElementById('cidade').value.trim();
      const uf = document.getElementById('uf').value;
      const interesses = Array.from(document.querySelectorAll('input[name="interesse"]:checked')).map(c => c.value);

      if(!nome || !email || !telefone || !cpf || !cep || !endereco || !cidade || !uf || interesses.length===0){
        showModal('Preencha todos os campos obrigatórios e selecione ao menos uma área de interesse.');
        return;
      }

      const cadastro = {nome,email,telefone,cpf,cep,endereco,cidade,uf,interesses};
      let cadastros = JSON.parse(localStorage.getItem('cadastros')) || [];
      cadastros.push(cadastro);
      localStorage.setItem('cadastros', JSON.stringify(cadastros));
      e.target.reset();
      showModal('Cadastro realizado com sucesso!');
    }
  });

  // Inicializa página
  loadPage('home');

});
