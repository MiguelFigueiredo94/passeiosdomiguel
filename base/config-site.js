(() => {
  const STORAGE_KEY = "passeios_miguel_site_config_v1";
  const DISMISS_NOTICE_KEY = "passeios_miguel_aviso_oculto_sessao";
  const DISMISS_XMAS_TICKER_KEY = "passeios_miguel_faixa_natal_oculta_sessao";
  const XMAS_TICKER_DURATION_SEC = 28;
  const XMAS_MUSIC_MUTED_KEY = "passeios_miguel_natal_musica_silenciada_v1";
  const XMAS_MUSIC_TIME_KEY = "passeios_miguel_natal_musica_tempo_v1";
  const XMAS_MUSIC_INDEX_KEY = "passeios_miguel_natal_musica_indice_v1";

  const FRASE_NATAL_SUPERIOR =
    "O Natal não se mede pelo tamanho das luzes, mas pelo calor das pessoas que aquecem o coração e tornam cada encontro numa memória para guardar.";

  const SLOGAN_MENU = "Passeios com Alma e Aventura";

  const PLAYLIST_NATAL_PADRAO = [
    "audio/musica1.mp3",
    "audio/musica2.mp3",
    "audio/musica3.mp3",
    "audio/musica4.mp3",
    "audio/musica5.mp3"
  ];

  const CONFIG_PADRAO = {
    tema: "natal",
    natal: {
      imagemCabecalhoUrl: "",
      musicaUrl: "",
      musicasUrl: [...PLAYLIST_NATAL_PADRAO]
    },
    avisoGlobal: {
      ativo: false,
      texto: "Novos roteiros em preparação — consulte a agenda e reserve o seu lugar!",
      linkTexto: "Ver passeios",
      linkHref: "passeios.html"
    },
    integracao: {
      ativo: false,
      endpointConfig: "https://api.passeiosdomiguel.com/api/site-config"
    }
  };

  function injetarEstilosNatalRefinados() {
    if (document.getElementById("pm-natal-refinado-style")) return;
    const style = document.createElement("style");
    style.id = "pm-natal-refinado-style";
    style.textContent = `
      .footer-container .f-brand h2 {
        color: #ffffff !important;
        opacity: 1 !important;
      }

      /* Ocultar redes sociais e RNAAT dentro da barra superior */
      #menu-lateral .redes-sociais-menu,
      #menu-lateral .pm-rnaat-rodape-menu {
        display: none !important;
      }

      /* Destaque da marca (logótipo + marca de água + nome + slogan) */
      #menu-lateral .pm-marca-menu {
        position: relative;
        display: inline-flex;
        align-items: center;
        gap: 12px;
        padding: 6px 14px 6px 6px;
        border-radius: 999px;
        background: rgba(255, 255, 255, 0.07);
        border: 1px solid rgba(255, 255, 255, 0.14);
        text-decoration: none;
        overflow: hidden;
        flex-shrink: 0;
        transition: background-color 0.2s ease, border-color 0.2s ease, transform 0.18s ease;
      }

      #menu-lateral .pm-marca-menu:hover {
        background: rgba(255, 255, 255, 0.13);
        border-color: rgba(255, 255, 255, 0.28);
        transform: translateY(-1px);
      }

      #menu-lateral .pm-marca-watermark {
        position: absolute;
        right: -14px;
        top: 50%;
        transform: translateY(-50%) rotate(-8deg);
        width: 118px;
        height: 118px;
        object-fit: contain;
        opacity: 0.08;
        pointer-events: none;
        user-select: none;
        z-index: 0;
      }

      #menu-lateral .logo-container {
        position: relative;
        z-index: 1;
        width: 58px;
        height: 58px;
        border-radius: 50%;
        overflow: hidden;
        background: #ffffff;
        border: 2.5px solid #ffffff;
        box-shadow: 0 6px 16px rgba(0, 0, 0, 0.26);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }

      #menu-lateral .logo-container .logo {
        width: 100%;
        height: 100%;
        object-fit: contain;
        transform: none;
        display: block;
      }

      #menu-lateral .pm-marca-identidade {
        position: relative;
        z-index: 1;
        display: flex;
        flex-direction: column;
        line-height: 1.15;
      }

      #menu-lateral .pm-marca-nome {
        color: #ffffff;
        font-size: 1.02rem;
        font-weight: 800;
        letter-spacing: 0.01em;
        white-space: nowrap;
      }

      #menu-lateral .pm-marca-slogan {
        color: #fde68a;
        font-size: 0.72rem;
        font-weight: 600;
        letter-spacing: 0.02em;
        margin-top: 2px;
        white-space: nowrap;
      }

      html:not([data-tema="natal"]) #menu-lateral .pm-marca-slogan {
        color: rgba(255, 255, 255, 0.82);
      }

      /* Submenu suspenso em PASSEIOS */
      #menu-lateral li.pm-menu-dropdown {
        position: relative;
      }

      #menu-lateral li.pm-menu-dropdown > a .pm-caret {
        margin-left: 3px;
        font-size: 0.72rem;
        opacity: 0.85;
        transition: transform 0.2s ease;
      }

      #menu-lateral li.pm-menu-dropdown:hover > a .pm-caret,
      #menu-lateral li.pm-menu-dropdown:focus-within > a .pm-caret {
        transform: rotate(180deg);
      }

      #menu-lateral li.pm-menu-dropdown .pm-submenu-passeios {
        display: none;
        position: absolute;
        top: calc(100% + 8px);
        left: 0;
        min-width: 245px;
        background: #ffffff;
        border: 1px solid #d9e2ec;
        border-radius: 14px;
        padding: 8px 0;
        box-shadow: 0 16px 36px rgba(13, 34, 77, 0.22);
        z-index: 2000;
      }

      #menu-lateral li.pm-menu-dropdown::after {
        content: "";
        position: absolute;
        left: 0;
        right: 0;
        top: 100%;
        height: 10px;
      }

      #menu-lateral li.pm-menu-dropdown:hover .pm-submenu-passeios,
      #menu-lateral li.pm-menu-dropdown:focus-within .pm-submenu-passeios {
        display: block !important;
      }

      #menu-lateral li.pm-menu-dropdown .pm-submenu-passeios a {
        display: flex !important;
        align-items: center;
        gap: 9px;
        width: 100%;
        box-sizing: border-box;
        background: transparent !important;
        color: #162238 !important;
        border: none !important;
        border-radius: 0 !important;
        padding: 10px 16px !important;
        font-size: 0.78rem !important;
        font-weight: 700 !important;
        letter-spacing: 0.05em;
        text-transform: uppercase;
        white-space: nowrap;
        transform: none !important;
        box-shadow: none !important;
      }

      #menu-lateral li.pm-menu-dropdown .pm-submenu-passeios a i {
        color: #d97706;
        width: 15px;
        text-align: center;
        font-size: 0.8rem;
      }

      #menu-lateral li.pm-menu-dropdown .pm-submenu-passeios a + a {
        border-top: 1px solid #eef2f7 !important;
      }

      #menu-lateral li.pm-menu-dropdown .pm-submenu-passeios a:hover,
      #menu-lateral li.pm-menu-dropdown .pm-submenu-passeios a.active {
        background: #f4f7fb !important;
        color: #1e4d8c !important;
      }

      @media (max-width: 1024px) {
        #menu-lateral .logo-container {
          width: 48px;
          height: 48px;
        }
        #menu-lateral .pm-marca-nome {
          font-size: 0.92rem;
        }
        #menu-lateral .pm-marca-slogan {
          font-size: 0.68rem;
        }
        #menu-lateral li.pm-menu-dropdown .pm-submenu-passeios {
          position: static;
          min-width: 100%;
          margin-top: 6px;
          border-radius: 10px;
          box-shadow: 0 8px 20px rgba(13, 34, 77, 0.16);
        }
      }

      @media (max-width: 520px) {
        #menu-lateral .pm-marca-slogan {
          white-space: normal;
          max-width: 175px;
        }
      }

      /* Área direita do menu superior: apenas botão RESERVAR LUGAR */
      .pm-menu-direita {
        display: flex;
        align-items: center;
        gap: 10px;
        flex-shrink: 0;
      }

      .pm-btn-reservar-menu {
        display: inline-flex;
        align-items: center;
        gap: 7px;
        background: linear-gradient(135deg, #ff8c00 0%, #d97706 100%);
        color: #ffffff !important;
        text-decoration: none;
        padding: 8px 16px;
        border-radius: 999px;
        font-size: 0.76rem;
        font-weight: 800;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        border: 1px solid rgba(255, 255, 255, 0.28);
        box-shadow: 0 6px 16px rgba(217, 119, 6, 0.35);
        white-space: nowrap;
        transition: transform 0.18s ease, box-shadow 0.2s ease, filter 0.2s ease;
      }

      .pm-btn-reservar-menu:hover {
        transform: translateY(-1px);
        filter: brightness(1.06);
        box-shadow: 0 8px 20px rgba(217, 119, 6, 0.48);
      }

      .pm-btn-reservar-menu:focus-visible {
        outline: 2px solid #ffffff;
        outline-offset: 2px;
      }

      /* Redes sociais flutuantes na lateral */
      #pm-redes-flutuantes {
        position: fixed;
        left: 14px;
        top: 50%;
        transform: translateY(-50%);
        z-index: 940;
        display: flex;
        flex-direction: column;
        gap: 10px;
        padding: 10px 8px;
        border-radius: 999px;
        background: rgba(13, 34, 77, 0.9);
        backdrop-filter: blur(8px);
        border: 1px solid rgba(255, 255, 255, 0.18);
        box-shadow: 0 12px 28px rgba(13, 34, 77, 0.26);
      }

      html[data-tema="natal"] #pm-redes-flutuantes {
        border-color: rgba(251, 191, 36, 0.55);
        box-shadow: 0 12px 28px rgba(13, 34, 77, 0.32), 0 0 14px rgba(251, 191, 36, 0.22);
      }

      .pm-rede-flutuante-link {
        position: relative;
        width: 38px;
        height: 38px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.1);
        border: 1px solid rgba(255, 255, 255, 0.16);
        color: #ffffff;
        text-decoration: none;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        font-size: 16px;
        transition: transform 0.2s ease, background-color 0.2s ease, color 0.2s ease;
      }

      .pm-rede-flutuante-link:hover {
        background: #ff8c00;
        border-color: #ffd700;
        color: #ffffff;
        transform: translateX(3px) scale(1.06);
      }

      .pm-rede-flutuante-link:focus-visible {
        outline: 2px solid #ffd700;
        outline-offset: 2px;
      }

      .pm-rede-flutuante-link::after {
        content: attr(data-label);
        position: absolute;
        left: calc(100% + 10px);
        top: 50%;
        transform: translateY(-50%) translateX(-4px);
        background: #0d224d;
        color: #ffffff;
        border: 1px solid rgba(255, 255, 255, 0.2);
        padding: 5px 10px;
        border-radius: 8px;
        font-size: 0.72rem;
        font-weight: 600;
        white-space: nowrap;
        opacity: 0;
        pointer-events: none;
        box-shadow: 0 8px 18px rgba(0, 0, 0, 0.22);
        transition: opacity 0.18s ease, transform 0.18s ease;
      }

      .pm-rede-flutuante-link:hover::after,
      .pm-rede-flutuante-link:focus-visible::after {
        opacity: 1;
        transform: translateY(-50%) translateX(0);
      }

      @media (max-width: 1024px) {
        #pm-redes-flutuantes {
          left: 10px;
          top: auto;
          bottom: 20px;
          transform: none;
          gap: 8px;
          padding: 8px 6px;
        }
        .pm-rede-flutuante-link {
          width: 34px;
          height: 34px;
          font-size: 14px;
        }
        .pm-rede-flutuante-link::after {
          display: none;
        }
        .pm-btn-reservar-menu {
          padding: 7px 12px;
          font-size: 0.7rem;
        }
      }

      html:not([data-tema="natal"]) .pm-natal-only,
      html:not([data-tema="natal"]) #pm-faixa-natal,
      html:not([data-tema="natal"]) #pm-efeito-natal,
      html:not([data-tema="natal"]) #pm-sobreposicao-natal-cabecalho,
      html:not([data-tema="natal"]) #pm-cenas-natal,
      html:not([data-tema="natal"]) #pm-rasto-rato-natal {
        display: none !important;
      }

      html[data-tema="natal"],
      html[data-tema="natal"] body {
        overflow-x: clip;
      }

      html[data-tema="natal"] {
        --pm-natal-ouro: #e2b857;
        --pm-natal-pinheiro: #14452f;
        --pm-natal-bordeaux: #8f1d2c;
      }

      /* Faixa de Natal integrada de forma limpa no fluxo abaixo do menu */
      html[data-tema="natal"] #pm-faixa-natal {
        position: relative;
        width: 100%;
        box-sizing: border-box;
        z-index: 820;
        background: linear-gradient(90deg, #0d234d 0%, #17366d 50%, #0d234d 100%);
        color: #ffffff;
        border-bottom: 1px solid rgba(251, 191, 36, 0.45);
        padding: 7px 16px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        font-size: 0.82rem;
        font-weight: 500;
      }

      html[data-tema="natal"] .pm-faixa-natal-clip {
        flex: 1;
        min-width: 0;
        overflow: hidden;
      }

      html[data-tema="natal"] .pm-faixa-natal-pista {
        display: flex;
        width: max-content;
        animation: pmDeslizarNatal var(--pm-ticker-dur, 28s) linear infinite;
      }

      html[data-tema="natal"] .pm-faixa-natal:hover .pm-faixa-natal-pista {
        animation-play-state: paused;
      }

      html[data-tema="natal"] .pm-faixa-natal-texto {
        white-space: nowrap;
        padding-right: 3rem;
        color: #fef9c3;
      }

      html[data-tema="natal"] .pm-faixa-natal-acoes {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        flex-shrink: 0;
      }

      html[data-tema="natal"] .pm-controles-musica-faixa {
        display: inline-flex;
        align-items: center;
        gap: 5px;
      }

      html[data-tema="natal"] .pm-musica-natal-btn,
      html[data-tema="natal"] .pm-proxima-musica-btn {
        background: rgba(255, 255, 255, 0.14);
        color: #fde68a;
        border: 1px solid rgba(251, 191, 36, 0.5);
        border-radius: 999px;
        padding: 3px 10px;
        font-size: 0.72rem;
        font-weight: 600;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        gap: 5px;
        white-space: nowrap;
      }

      html[data-tema="natal"] .pm-faixa-natal-fechar {
        position: static;
        transform: none;
        background: rgba(255, 255, 255, 0.14);
        color: #ffffff;
        border: 1px solid rgba(255, 255, 255, 0.25);
        width: 22px;
        height: 22px;
        border-radius: 50%;
        font-size: 14px;
        line-height: 1;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }

      html[data-tema="natal"] #pm-rasto-rato-natal {
        position: fixed;
        inset: 0;
        pointer-events: none;
        user-select: none;
        z-index: 970;
        overflow: hidden;
      }

      .pm-particula-rato {
        position: fixed;
        left: 0;
        top: 0;
        pointer-events: none;
        transform: translate3d(-100px, -100px, 0);
        filter: drop-shadow(0 0 6px rgba(250, 204, 21, 0.95));
        will-change: transform, opacity;
        animation: pmParticulaRatoFade 0.8s ease-out forwards;
      }

      @keyframes pmParticulaRatoFade {
        0% { opacity: 1; scale: 1.15; }
        100% { opacity: 0; scale: 0.45; translate: 0 -18px; }
      }

      html[data-tema="natal"] #pm-cenas-natal {
        position: fixed !important;
        inset: 0 !important;
        pointer-events: none !important;
        user-select: none;
        z-index: 880 !important;
        overflow: hidden !important;
      }

      html[data-tema="natal"] .pm-estrela-cadente {
        position: fixed !important;
        top: var(--pm-cadente-top, 56px);
        right: -140px;
        width: 130px;
        height: 3px;
        border-radius: 999px;
        background: linear-gradient(90deg, rgba(251, 191, 36, 0.98) 0%, rgba(254, 240, 138, 0.55) 45%, rgba(251, 191, 36, 0) 100%);
        transform: rotate(-18deg);
        opacity: 0;
        animation: pmEstrelaCadente var(--pm-cadente-dur, 6.5s) linear var(--pm-cadente-delay, 0s) infinite;
      }

      @keyframes pmEstrelaCadente {
        0% { opacity: 0; transform: translate3d(0, 0, 0) rotate(-18deg); }
        6% { opacity: 1; }
        28% { opacity: 0; transform: translate3d(-115vw, 34vh, 0) rotate(-18deg); }
        100% { opacity: 0; transform: translate3d(-115vw, 34vh, 0) rotate(-18deg); }
      }

      html[data-tema="natal"] #pm-efeito-natal {
        position: fixed !important;
        inset: 0 !important;
        pointer-events: none !important;
        z-index: 900 !important;
        overflow: hidden !important;
      }

      html[data-tema="natal"] .pm-floco-suave {
        position: absolute;
        top: -16px;
        border-radius: 50%;
        background: radial-gradient(circle, rgba(255,255,255,1) 0%, rgba(241,245,249,0.85) 65%, rgba(255,255,255,0.2) 100%);
        animation: pmQuedaSuave var(--pm-floco-dur, 8s) linear var(--pm-floco-delay, 0s) infinite;
      }

      @keyframes pmQuedaSuave {
        0% { transform: translate3d(0, -16px, 0); }
        50% { transform: translate3d(var(--pm-floco-drift, 16px), 52vh, 0); }
        100% { transform: translate3d(0, 106vh, 0); }
      }
    `;
    document.head.appendChild(style);
  }

  const MENU_ITENS_HTML = `
    <ul>
      <li>
        <a href="index.html" data-nav-match="index.html,index_2.html">
          <i class="fas fa-home main-icon" aria-hidden="true"></i> Início
        </a>
      </li>

      <li class="pm-menu-dropdown">
        <a href="passeios.html" data-nav-match="passeios.html,passeios_2.html,galeria.html,galeria-v13.html,galeria-v14.html,galeria-v15.html,galeria-v16.html,cancelamento.html" aria-haspopup="true">
          <i class="fas fa-bus main-icon" aria-hidden="true"></i> Passeios
          <i class="fas fa-chevron-down pm-caret" aria-hidden="true"></i>
        </a>
        <div class="pm-submenu-passeios" role="menu" aria-label="Opções de Passeios">
          <a href="passeios.html" role="menuitem" data-nav-match="passeios.html,passeios_2.html">
            <i class="fas fa-route" aria-hidden="true"></i> Todos os Passeios
          </a>
          <a href="galeria.html" role="menuitem" data-nav-match="galeria.html,galeria-v13.html,galeria-v14.html,galeria-v15.html,galeria-v16.html">
            <i class="fas fa-images" aria-hidden="true"></i> Exposição de Fotos
          </a>
          <a href="cancelamento.html" role="menuitem" data-nav-match="cancelamento.html">
            <i class="fas fa-file-contract" aria-hidden="true"></i> Cancelamento e Termos
          </a>
        </div>
      </li>

      <li>
        <a href="sobre.html" data-nav-match="sobre.html,sobre_2.html">
          <i class="fas fa-user main-icon" aria-hidden="true"></i> Sobre Mim
        </a>
      </li>

      <li>
        <a href="contatos.html" data-nav-match="contatos.html">
          <i class="fas fa-envelope main-icon" aria-hidden="true"></i> Contactos
        </a>
      </li>

      <hr>

      <li>
        <a href="dicas.html" data-nav-match="dicas.html,dicas_2.html">
          <i class="fas fa-lightbulb main-icon" aria-hidden="true"></i> Dicas Úteis
        </a>
      </li>

      <li>
        <a href="faq.html" data-nav-match="faq.html,faq_2.html">
          <i class="fas fa-question-circle main-icon" aria-hidden="true"></i> FAQ
        </a>
      </li>
    </ul>

    <div class="pm-menu-direita">
      <a href="/inscricao" class="pm-btn-reservar-menu" data-nav-match="inscricao,inscricao.html">
        <i class="fas fa-ticket-alt" aria-hidden="true"></i>
        <span>RESERVAR LUGAR</span>
      </a>
    </div>
  `;

  const LOGO_URL = "https://i.imgur.com/X1xT7Fx.png";

  function construirMenuHTML() {
    return `
      <nav id="menu-lateral" aria-label="Navegação principal">
        <a href="index.html" class="pm-marca-menu" aria-label="Passeios do Miguel - Início">
          <img src="${LOGO_URL}" class="pm-marca-watermark" alt="" aria-hidden="true">
          <span class="logo-container">
            <img src="${LOGO_URL}" class="logo" alt="Passeios do Miguel">
          </span>
          <span class="pm-marca-identidade">
            <span class="pm-marca-nome">Passeios do Miguel</span>
            <span class="pm-marca-slogan">${SLOGAN_MENU}</span>
          </span>
        </a>
        ${MENU_ITENS_HTML}
      </nav>
    `;
  }

  function gerirRedesFlutuantes(tipoPagina) {
    const existente = document.getElementById("pm-redes-flutuantes");
    if (tipoPagina === "viagem") {
      if (existente) existente.remove();
      return;
    }
    if (existente) return;

    const barra = document.createElement("aside");
    barra.id = "pm-redes-flutuantes";
    barra.setAttribute("aria-label", "Redes sociais flutuantes");
    barra.innerHTML = `
      <a href="https://www.facebook.com/passeiosdomiguel" target="_blank" rel="noopener noreferrer" class="pm-rede-flutuante-link" data-label="Facebook" aria-label="Facebook">
        <i class="fab fa-facebook-f" aria-hidden="true"></i>
      </a>
      <a href="https://www.instagram.com/passeiosdomiguel/" target="_blank" rel="noopener noreferrer" class="pm-rede-flutuante-link" data-label="Instagram" aria-label="Instagram">
        <i class="fab fa-instagram" aria-hidden="true"></i>
      </a>
      <a href="https://chat.whatsapp.com/GOsICa89IntAlMqS9ydUzJ" target="_blank" rel="noopener noreferrer" class="pm-rede-flutuante-link" data-label="Comunidade WhatsApp" aria-label="Comunidade WhatsApp">
        <i class="fab fa-whatsapp" aria-hidden="true"></i>
      </a>
    `;
    document.body.appendChild(barra);
  }

  const RODAPE_HTML = `
    <div class="footer-wrapper">
      <footer class="footer-container" aria-label="Rodapé do site">
        <div class="footer-grid">
          <div class="f-brand">
            <div class="f-brand-head">
              <span class="f-brand-compass" aria-hidden="true"><i class="far fa-compass"></i></span>
              <h2>Passeios do Miguel</h2>
            </div>
            <p>O prazer de descobrir Portugal com a proximidade de um amigo. Passeios com alma e aventura, com saída de São Pedro do Sul e região.</p>
            <div class="f-pill-badge">RNAAT 688/2026 · HOBBY FEITO COM PAIXÃO</div>
          </div>

          <div>
            <div class="f-col-title">EXPLORAR</div>
            <nav class="f-links-col" aria-label="Explorar páginas">
              <a href="index.html">Início</a>
              <a href="passeios.html">Todos os Passeios</a>
              <a href="galeria.html" data-nav-match="galeria.html,galeria-v13.html,galeria-v14.html,galeria-v15.html,galeria-v16.html">Exposição de Fotos</a>
              <a href="testemunhos.html">Mural</a>
              <a href="sobre.html">Sobre</a>
              <a href="contatos.html">Contacto</a>
              <a href="dicas.html">Dicas úteis</a>
            </nav>
          </div>

          <div>
            <div class="f-col-title">AJUDA</div>
            <nav class="f-links-col" aria-label="Ajuda e informações">
              <a href="faq.html">Dúvidas (FAQ)</a>
              <a href="cancelamento.html">Cancelamento e Termos</a>
              <a href="/inscricao.html">Inscrição</a>
              <a href="https://www.livroreclamacoes.pt/Inicio/" target="_blank" rel="noopener noreferrer">Livro de Reclamações</a>
            </nav>

            <div class="f-social-row" aria-label="Redes sociais">
              <a href="https://www.facebook.com/passeiosdomiguel" target="_blank" rel="noopener noreferrer" class="f-social-btn" aria-label="Facebook">
                <i class="fab fa-facebook-f" aria-hidden="true"></i>
              </a>
              <a href="https://www.instagram.com/passeiosdomiguel/" target="_blank" rel="noopener noreferrer" class="f-social-btn" aria-label="Instagram">
                <i class="fab fa-instagram" aria-hidden="true"></i>
              </a>
              <a href="https://chat.whatsapp.com/GOsICa89IntAlMqS9ydUzJ" target="_blank" rel="noopener noreferrer" class="f-social-btn" aria-label="Comunidade WhatsApp">
                <i class="fas fa-users" aria-hidden="true"></i>
              </a>
            </div>
          </div>

          <div class="f-actions">
            <a href="tel:+351965715465" class="f-btn">
              <i class="fas fa-phone-alt" aria-hidden="true"></i>
              <div>
                <span>LIGAR PARA O MIGUEL</span>
                <strong>965 715 465</strong>
                <small>Custo de chamada para a rede móvel nacional</small>
              </div>
            </a>

            <a href="https://wa.me/351965715465" class="f-btn" target="_blank" rel="noopener noreferrer">
              <i class="fab fa-whatsapp" aria-hidden="true"></i>
              <div>
                <span>WHATSAPP</span>
                <strong>Conversar agora</strong>
              </div>
            </a>

            <a href="mailto:passeiosdomiguel@gmail.com" class="f-btn">
              <i class="far fa-envelope" aria-hidden="true"></i>
              <div>
                <strong>passeiosdomiguel@gmail.com</strong>
              </div>
            </a>
          </div>
        </div>

        <div class="f-bottom">
          <div><i class="fas fa-map-marker-alt" aria-hidden="true"></i> São Pedro do Sul, Viseu · &copy; 2026 Passeios do Miguel</div>

          <div class="f-legal">
            <span>RNAAT 688/2026</span>
            <a href="https://www.livroreclamacoes.pt/Inicio/"
               target="_blank"
               rel="noopener noreferrer"
               class="livro-reclamacoes"
               aria-label="Livro de Reclamações Eletrónico">
              <img src="https://i.imgur.com/T0HnFBi.png" alt="Livro de Reclamações">
            </a>
          </div>
        </div>
      </footer>
    </div>
  `;

  function clonarPadrao() {
    return {
      tema: CONFIG_PADRAO.tema,
      natal: {
        ...CONFIG_PADRAO.natal,
        musicasUrl: [...PLAYLIST_NATAL_PADRAO]
      },
      avisoGlobal: { ...CONFIG_PADRAO.avisoGlobal },
      integracao: { ...CONFIG_PADRAO.integracao }
    };
  }

  function lerConfigLocal() {
    try {
      const guardado = localStorage.getItem(STORAGE_KEY);
      const padrao = clonarPadrao();
      if (!guardado) return padrao;
      const parsed = JSON.parse(guardado);
      const listaGuardada = Array.isArray(parsed?.natal?.musicasUrl)
        ? parsed.natal.musicasUrl.filter((u) => typeof u === "string" && u.trim())
        : [];
      return {
        ...padrao,
        ...(parsed && typeof parsed === "object" ? parsed : {}),
        tema: parsed?.tema === "natal" || parsed?.tema === "normal" ? parsed.tema : padrao.tema,
        natal: {
          ...padrao.natal,
          ...(parsed?.natal && typeof parsed.natal === "object" ? parsed.natal : {}),
          musicasUrl: listaGuardada.length > 0 ? listaGuardada : [...PLAYLIST_NATAL_PADRAO]
        },
        avisoGlobal: {
          ...padrao.avisoGlobal,
          ...(parsed?.avisoGlobal && typeof parsed.avisoGlobal === "object" ? parsed.avisoGlobal : {})
        },
        integracao: {
          ...padrao.integracao,
          ...(parsed?.integracao && typeof parsed.integracao === "object" ? parsed.integracao : {})
        }
      };
    } catch {
      return clonarPadrao();
    }
  }

  function guardarConfigLocal(cfg) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cfg));
    } catch (e) {
      console.warn("Não foi possível guardar a configuração no localStorage:", e);
    }
  }

  function aplicarTemaDaQueryString(cfg) {
    try {
      const params = new URLSearchParams(window.location.search);
      const temaParam = params.get("tema");
      if (temaParam === "natal" || temaParam === "normal") {
        cfg.tema = temaParam;
        guardarConfigLocal(cfg);
      }
    } catch {}
    return cfg;
  }

  function marcarLinkAtivoNoMenu(container) {
    const caminhoAtual = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
    container.querySelectorAll("a[data-nav-match]").forEach((link) => {
      link.classList.remove("active");
      link.removeAttribute("aria-current");
      const alvos = (link.getAttribute("data-nav-match") || "")
        .split(",")
        .map((s) => s.trim().toLowerCase())
        .filter(Boolean);
      if (alvos.includes(caminhoAtual)) {
        link.classList.add("active");
        link.setAttribute("aria-current", "page");
      }
    });
  }

  function renderizarMenu(tipoPagina) {
    if (tipoPagina === "viagem") return;
    const placeholder = document.getElementById("menu-placeholder");
    if (!placeholder) return;
    placeholder.innerHTML = construirMenuHTML();
    marcarLinkAtivoNoMenu(placeholder);
  }

  function renderizarRodapeSeNecessario(tipoPagina) {
    if (tipoPagina === "viagem") return;
    const placeholder =
      document.getElementById("footer-placeholder") ||
      document.getElementById("rodape-placeholder");
    if (!placeholder) return;
    placeholder.innerHTML = RODAPE_HTML;
  }

  function urlSegura(src) {
    if (!src || typeof src !== "string") return "";
    const limpo = src.trim();
    if (/^(javascript|data|vbscript):/i.test(limpo)) return "";
    return limpo;
  }

  function obterPlaylistSegura(natalCfg) {
    const lista = [];
    if (Array.isArray(natalCfg?.musicasUrl)) {
      natalCfg.musicasUrl.forEach((item) => {
        const segura = urlSegura(item);
        if (segura && !lista.includes(segura)) lista.push(segura);
      });
    }
    const unica = urlSegura(natalCfg?.musicaUrl);
    if (unica && !lista.includes(unica)) {
      lista.unshift(unica);
    }
    return lista.length > 0 ? lista : [...PLAYLIST_NATAL_PADRAO];
  }

  let audioNatal = {
    el: null,
    playlist: [],
    indiceAtual: 0,
    urlAtual: "",
    silenciado: false,
    retryHookRegistado: false,
    syncTimer: null
  };

  function lerPreferenciaSilencio() {
    try { return sessionStorage.getItem(XMAS_MUSIC_MUTED_KEY) === "1"; } catch { return false; }
  }

  function guardarPreferenciaSilencio(muted) {
    try { sessionStorage.setItem(XMAS_MUSIC_MUTED_KEY, muted ? "1" : "0"); } catch {}
  }

  function lerIndiceGuardado(total) {
    if (total <= 0) return 0;
    try {
      const idx = Number(sessionStorage.getItem(XMAS_MUSIC_INDEX_KEY));
      if (Number.isInteger(idx) && idx >= 0 && idx < total) return idx;
    } catch {}
    return 0;
  }

  function guardarIndiceAtual(idx) {
    try { sessionStorage.setItem(XMAS_MUSIC_INDEX_KEY, String(idx)); } catch {}
  }

  function lerTempoGuardado() {
    try {
      const guardado = Number(sessionStorage.getItem(XMAS_MUSIC_TIME_KEY));
      return Number.isFinite(guardado) && guardado > 0 ? guardado : 0;
    } catch { return 0; }
  }

  function guardarTempoMusica() {
    if (!audioNatal.el) return;
    try {
      if (Number.isFinite(audioNatal.el.currentTime) && audioNatal.el.currentTime > 0) {
        sessionStorage.setItem(XMAS_MUSIC_TIME_KEY, String(audioNatal.el.currentTime));
      }
      guardarIndiceAtual(audioNatal.indiceAtual);
    } catch {}
  }

  function atualizarBotaoMusicaUI() {
    const btn = document.getElementById("pm-musica-natal-btn");
    const btnProx = document.getElementById("pm-proxima-musica-btn");
    if (btn) {
      const isMuted = audioNatal.silenciado;
      btn.classList.toggle("is-muted", isMuted);
      btn.setAttribute("aria-pressed", String(!isMuted));
      btn.innerHTML = isMuted
        ? '<i class="fas fa-volume-mute" aria-hidden="true"></i><span>Silenciado</span>'
        : '<i class="fas fa-music" aria-hidden="true"></i><span>Som</span>';
    }
    if (btnProx) {
      btnProx.style.display = audioNatal.playlist.length > 1 ? "inline-flex" : "none";
    }
  }

  function fazerFadeInVolume(el, alvo = 0.22, duracaoMs = 400) {
    if (!el) return;
    el.volume = 0.01;
    const passos = 8;
    const intervalo = Math.max(20, Math.floor(duracaoMs / passos));
    let atual = 0;
    if (el._pmFadeTimer) window.clearInterval(el._pmFadeTimer);
    el._pmFadeTimer = window.setInterval(() => {
      atual += 1;
      const progresso = Math.min(1, atual / passos);
      el.volume = Number((0.01 + (alvo - 0.01) * progresso).toFixed(3));
      if (progresso >= 1) {
        window.clearInterval(el._pmFadeTimer);
        el._pmFadeTimer = null;
      }
    }, intervalo);
  }

  function aplicarTempoSalvoSeNecessario(el, tempoAlvo) {
    if (!el || !(tempoAlvo > 0)) return;
    try {
      const destinoTempo =
        Number.isFinite(el.duration) && el.duration > 0
          ? Math.min(tempoAlvo, Math.max(0, el.duration - 0.5))
          : tempoAlvo;
      if (el.currentTime < 1 || Math.abs(el.currentTime - destinoTempo) > 1.2) {
        el.currentTime = destinoTempo;
      }
    } catch {}
  }

  function tentarTocarMusicaNatal() {
    if (audioNatal.silenciado) {
      if (audioNatal.el?._pmFadeTimer) {
        window.clearInterval(audioNatal.el._pmFadeTimer);
        audioNatal.el._pmFadeTimer = null;
      }
      audioNatal.el?.pause();
      return;
    }
    if (audioNatal.el && audioNatal.urlAtual) {
      const promessa = audioNatal.el.play();
      if (promessa && typeof promessa.then === "function") {
        promessa.then(() => fazerFadeInVolume(audioNatal.el, 0.22, 400)).catch(() => {});
      } else {
        fazerFadeInVolume(audioNatal.el, 0.22, 400);
      }
    }
  }

  function carregarFaixaPorIndice(novoIndice, restaurarTempo = false) {
    const total = audioNatal.playlist.length;
    if (!audioNatal.el || total === 0) return;

    const idxValido = ((novoIndice % total) + total) % total;
    const url = audioNatal.playlist[idxValido];

    audioNatal.indiceAtual = idxValido;
    audioNatal.urlAtual = url;
    audioNatal.el.dataset.tentouErro = "0";
    guardarIndiceAtual(idxValido);

    const tempoAlvo = restaurarTempo ? lerTempoGuardado() : 0;
    if (!restaurarTempo) {
      try { sessionStorage.removeItem(XMAS_MUSIC_TIME_KEY); } catch {}
    }

    if (audioNatal.el.getAttribute("src") !== url) {
      audioNatal.el.src = url;
      audioNatal.el.load();
    }

    atualizarBotaoMusicaUI();

    if (tempoAlvo > 0) {
      audioNatal.el.addEventListener(
        "loadedmetadata",
        () => aplicarTempoSalvoSeNecessario(audioNatal.el, tempoAlvo),
        { once: true }
      );
    }

    tentarTocarMusicaNatal();
  }

  function avancarProximaFaixaNatal() {
    if (audioNatal.playlist.length <= 1) return;
    carregarFaixaPorIndice(audioNatal.indiceAtual + 1, false);
  }

  function gerirMusicaNatal(ativar, natalCfg, tipoPagina) {
    const ocultar = tipoPagina === "viagem" && document.body?.dataset?.ocultarAviso === "true";
    const playlist = obterPlaylistSegura(natalCfg);
    audioNatal.playlist = playlist;

    if (!ativar || ocultar || playlist.length === 0) {
      if (audioNatal.el) {
        guardarTempoMusica();
        audioNatal.el.pause();
      }
      atualizarBotaoMusicaUI();
      return;
    }

    audioNatal.silenciado = lerPreferenciaSilencio();

    if (!audioNatal.el) {
      const el = document.createElement("audio");
      el.id = "pm-audio-natal";
      el.preload = "auto";
      el.volume = 0.01;
      el.style.display = "none";
      el.addEventListener("timeupdate", () => {
        if (!el.paused && Number.isFinite(el.currentTime) && el.currentTime > 0) {
          try {
            sessionStorage.setItem(XMAS_MUSIC_TIME_KEY, String(el.currentTime));
            guardarIndiceAtual(audioNatal.indiceAtual);
          } catch {}
        }
      });
      el.addEventListener("pause", guardarTempoMusica);
      el.addEventListener("ended", () => {
        if (audioNatal.playlist.length > 1) {
          carregarFaixaPorIndice(audioNatal.indiceAtual + 1, false);
        } else {
          el.currentTime = 0;
          tentarTocarMusicaNatal();
        }
      });
      document.body.appendChild(el);
      audioNatal.el = el;

      if (!audioNatal.syncTimer) {
        audioNatal.syncTimer = window.setInterval(() => {
          if (audioNatal.el && !audioNatal.el.paused && audioNatal.el.currentTime > 0) {
            guardarTempoMusica();
          }
        }, 400);
      }

      window.addEventListener("pagehide", guardarTempoMusica);
      window.addEventListener("beforeunload", guardarTempoMusica);
    }

    audioNatal.el.loop = playlist.length === 1;
    carregarFaixaPorIndice(lerIndiceGuardado(playlist.length), true);

    if (!audioNatal.retryHookRegistado) {
      const aoInteragir = () => {
        if (!audioNatal.silenciado && audioNatal.urlAtual && audioNatal.el?.paused) {
          tentarTocarMusicaNatal();
        }
      };
      document.addEventListener("pointerdown", aoInteragir, { passive: true });
      document.addEventListener("keydown", aoInteragir, { passive: true });
      audioNatal.retryHookRegistado = true;
    }
  }

  let estadoRatoNatal = { ativo: false, ultimoTempo: 0, listenerRegistado: false };

  function gerirRastoRatoNatal(ativar, tipoPagina) {
    const ocultar = tipoPagina === "viagem" && document.body?.dataset?.ocultarAviso === "true";
    const deveAtivar = Boolean(ativar && !ocultar);
    estadoRatoNatal.ativo = deveAtivar;

    let camada = document.getElementById("pm-rasto-rato-natal");
    if (!deveAtivar) {
      if (camada) camada.remove();
      return;
    }

    if (!camada) {
      camada = document.createElement("div");
      camada.id = "pm-rasto-rato-natal";
      camada.setAttribute("aria-hidden", "true");
      document.body.appendChild(camada);
    }

    if (!estadoRatoNatal.listenerRegistado) {
      document.addEventListener("mousemove", (ev) => {
        if (!estadoRatoNatal.ativo) return;
        const agora = performance.now();
        if (agora - estadoRatoNatal.ultimoTempo < 36) return;
        estadoRatoNatal.ultimoTempo = agora;

        const host = document.getElementById("pm-rasto-rato-natal");
        if (!host) return;

        const part = document.createElement("span");
        part.className = "pm-particula-rato";
        part.style.transform = `translate3d(${Math.round(ev.clientX)}px, ${Math.round(ev.clientY)}px, 0)`;
        part.innerHTML = `<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 1L9.9 5.6L15 6.1L11.1 9.4L12.3 14.5L8 11.8L3.7 14.5L4.9 9.4L1 6.1L6.1 5.6L8 1Z" fill="#fde047" stroke="#d97706" stroke-width="0.9"/></svg>`;
        host.appendChild(part);
        window.setTimeout(() => part.remove(), 820);
      }, { passive: true });
      estadoRatoNatal.listenerRegistado = true;
    }
  }

  function gerirSobreposicaoCabecalhoNatal(ativar, natalCfg, tipoPagina) {
    const existente = document.getElementById("pm-sobreposicao-natal-cabecalho");
    const ocultar = tipoPagina === "viagem" && document.body?.dataset?.ocultarAviso === "true";
    const srcSegura = urlSegura(natalCfg?.imagemCabecalhoUrl);

    if (!ativar || ocultar || !srcSegura) {
      if (existente) existente.remove();
      return;
    }

    const alvoHero = document.querySelector(".hero-section") || document.querySelector("header");
    if (!alvoHero) return;

    let wrapper = existente;
    if (!wrapper) {
      wrapper = document.createElement("div");
      wrapper.id = "pm-sobreposicao-natal-cabecalho";
      wrapper.setAttribute("aria-hidden", "true");
      alvoHero.appendChild(wrapper);
    }

    let img = wrapper.querySelector("img");
    if (!img) {
      img = document.createElement("img");
      img.alt = "";
      wrapper.appendChild(img);
    }
    if (img.getAttribute("src") !== srcSegura) img.setAttribute("src", srcSegura);
  }

  function gerirCenasNatal(ativar, tipoPagina) {
    const existente = document.getElementById("pm-cenas-natal");
    const ocultar = tipoPagina === "viagem" && document.body?.dataset?.ocultarAviso === "true";

    if (!ativar || ocultar) {
      if (existente) existente.remove();
      return;
    }
    if (existente) return;

    const cenas = document.createElement("div");
    cenas.id = "pm-cenas-natal";
    cenas.setAttribute("aria-hidden", "true");

    [
      { top: "54px", dur: "6.5s", delay: "0s" },
      { top: "118px", dur: "7.8s", delay: "-2.8s" },
      { top: "82px", dur: "8.6s", delay: "-5.1s" }
    ].forEach((item) => {
      const estrela = document.createElement("span");
      estrela.className = "pm-estrela-cadente";
      estrela.style.setProperty("--pm-cadente-top", item.top);
      estrela.style.setProperty("--pm-cadente-dur", item.dur);
      estrela.style.setProperty("--pm-cadente-delay", item.delay);
      cenas.appendChild(estrela);
    });

    document.body.appendChild(cenas);
  }

  function gerirFaixaNatal(ativar, natalCfg, tipoPagina) {
    const existente = document.getElementById("pm-faixa-natal");
    const ocultarEmViagem = tipoPagina === "viagem" && document.body?.dataset?.ocultarAviso === "true";

    let ocultadaSessao = false;
    try { ocultadaSessao = sessionStorage.getItem(DISMISS_XMAS_TICKER_KEY) === "1"; } catch {}

    if (!ativar || ocultarEmViagem || ocultadaSessao) {
      if (existente) existente.remove();
      return;
    }
    if (existente) return;

    const faixa = document.createElement("div");
    faixa.id = "pm-faixa-natal";
    faixa.className = "pm-faixa-natal";

    const clip = document.createElement("div");
    clip.className = "pm-faixa-natal-clip";

    const pista = document.createElement("div");
    pista.className = "pm-faixa-natal-pista";
    pista.style.setProperty("--pm-ticker-dur", `${XMAS_TICKER_DURATION_SEC}s`);

    for (let i = 0; i < 2; i++) {
      const span = document.createElement("span");
      span.className = "pm-faixa-natal-texto";
      span.textContent = FRASE_NATAL_SUPERIOR;
      pista.appendChild(span);
    }

    clip.appendChild(pista);
    faixa.appendChild(clip);

    const acoes = document.createElement("div");
    acoes.className = "pm-faixa-natal-acoes";

    const controlesMusica = document.createElement("div");
    controlesMusica.className = "pm-controles-musica-faixa";

    const btnMusica = document.createElement("button");
    btnMusica.type = "button";
    btnMusica.id = "pm-musica-natal-btn";
    btnMusica.className = "pm-musica-natal-btn";
    btnMusica.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      audioNatal.silenciado = !audioNatal.silenciado;
      guardarPreferenciaSilencio(audioNatal.silenciado);
      atualizarBotaoMusicaUI();
      if (!audioNatal.silenciado && audioNatal.urlAtual) {
        tentarTocarMusicaNatal();
      } else {
        guardarTempoMusica();
        audioNatal.el?.pause();
      }
    });
    controlesMusica.appendChild(btnMusica);

    const playlist = obterPlaylistSegura(natalCfg);
    if (playlist.length > 1) {
      const btnProx = document.createElement("button");
      btnProx.type = "button";
      btnProx.id = "pm-proxima-musica-btn";
      btnProx.className = "pm-proxima-musica-btn";
      btnProx.title = "Próxima música";
      btnProx.setAttribute("aria-label", "Próxima música de Natal");
      btnProx.innerHTML = '<i class="fas fa-step-forward" aria-hidden="true"></i>';
      btnProx.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        audioNatal.silenciado = false;
        guardarPreferenciaSilencio(false);
        avancarProximaFaixaNatal();
      });
      controlesMusica.appendChild(btnProx);
    }

    acoes.appendChild(controlesMusica);

    const btnFechar = document.createElement("button");
    btnFechar.type = "button";
    btnFechar.className = "pm-faixa-natal-fechar";
    btnFechar.setAttribute("aria-label", "Fechar faixa de Natal");
    btnFechar.textContent = "×";
    btnFechar.addEventListener("click", () => {
      try { sessionStorage.setItem(DISMISS_XMAS_TICKER_KEY, "1"); } catch {}
      faixa.remove();
    });
    acoes.appendChild(btnFechar);

    faixa.appendChild(acoes);

    const menuPlaceholder = document.getElementById("menu-placeholder");
    if (menuPlaceholder && menuPlaceholder.parentNode) {
      menuPlaceholder.insertAdjacentElement("afterend", faixa);
    } else {
      const destino = document.querySelector("main") || document.body;
      destino.prepend(faixa);
    }
    atualizarBotaoMusicaUI();
  }

  function gerirNeve(ativar, tipoPagina) {
    const existente = document.getElementById("pm-efeito-natal");
    const permitirNeve = ativar && (tipoPagina !== "viagem" || document.body?.dataset?.neveViagem === "true");

    if (!permitirNeve) {
      if (existente) existente.remove();
      return;
    }
    if (existente) return;

    const container = document.createElement("div");
    container.id = "pm-efeito-natal";
    container.setAttribute("aria-hidden", "true");

    for (let i = 0; i < 36; i++) {
      const floco = document.createElement("span");
      floco.className = "pm-floco-suave";
      const tamanho = 6 + (i % 4) * 2;
      floco.style.width = `${tamanho}px`;
      floco.style.height = `${tamanho}px`;
      floco.style.left = `${((i * 2.75) % 98) + 1}%`;
      floco.style.setProperty("--pm-floco-dur", `${7 + (i % 5) * 1.8}s`);
      floco.style.setProperty("--pm-floco-delay", `${(i % 9) * -0.9}s`);
      floco.style.setProperty("--pm-floco-drift", `${(i % 2 === 0 ? 1 : -1) * 14}px`);
      container.appendChild(floco);
    }

    document.body.appendChild(container);
  }

  function urlAvisoSegura(href) {
    if (!href || typeof href !== "string") return "";
    const limpo = href.trim();
    if (/^(javascript|data|vbscript):/i.test(limpo)) return "";
    return limpo;
  }

  function renderizarAvisoGlobal(aviso, tipoPagina) {
    const antigo = document.getElementById("pm-aviso-global");
    if (antigo) antigo.remove();

    if (!aviso || !aviso.ativo || !aviso.texto) return;
    if (tipoPagina === "viagem" && document.body?.dataset?.ocultarAviso === "true") return;

    try { if (sessionStorage.getItem(DISMISS_NOTICE_KEY) === "1") return; } catch {}

    const bar = document.createElement("div");
    bar.id = "pm-aviso-global";
    bar.className = "pm-aviso-bar";

    const msg = document.createElement("span");
    msg.textContent = aviso.texto;
    bar.appendChild(msg);

    const hrefSeguro = urlAvisoSegura(aviso.linkHref);
    if (aviso.linkTexto && hrefSeguro) {
      const a = document.createElement("a");
      a.href = hrefSeguro;
      a.textContent = aviso.linkTexto;
      bar.appendChild(a);
    }

    const btnFechar = document.createElement("button");
    btnFechar.type = "button";
    btnFechar.className = "pm-aviso-fechar";
    btnFechar.setAttribute("aria-label", "Fechar aviso");
    btnFechar.textContent = "×";
    btnFechar.addEventListener("click", () => {
      try { sessionStorage.setItem(DISMISS_NOTICE_KEY, "1"); } catch {}
      bar.remove();
    });
    bar.appendChild(btnFechar);

    const destino = document.querySelector("main") || document.body;
    destino.prepend(bar);
  }

  function aplicarTemaNoDOM(cfg) {
    injetarEstilosNatalRefinados();
    const root = document.documentElement;
    const temaValido = cfg.tema === "natal" ? "natal" : "normal";
    root.setAttribute("data-tema", temaValido);

    const tipoPagina = document.body?.dataset?.pagina || "geral";
    root.setAttribute("data-pagina", tipoPagina);

    renderizarMenu(tipoPagina);
    gerirRedesFlutuantes(tipoPagina);
    renderizarRodapeSeNecessario(tipoPagina);
    gerirRastoRatoNatal(temaValido === "natal", tipoPagina);
    gerirSobreposicaoCabecalhoNatal(temaValido === "natal", cfg.natal, tipoPagina);
    gerirCenasNatal(temaValido === "natal", tipoPagina);
    gerirFaixaNatal(temaValido === "natal", cfg.natal, tipoPagina);
    gerirMusicaNatal(temaValido === "natal", cfg.natal, tipoPagina);
    gerirNeve(temaValido === "natal", tipoPagina);
    renderizarAvisoGlobal(cfg.avisoGlobal, tipoPagina);
  }

  let estadoAtual = aplicarTemaDaQueryString(lerConfigLocal());

  window.SiteConfig = {
    get() { return { ...estadoAtual }; },
    setTema(novoTema) {
      estadoAtual.tema = novoTema === "natal" ? "natal" : "normal";
      guardarConfigLocal(estadoAtual);
      aplicarTemaNoDOM(estadoAtual);
      return this.get();
    },
    setAviso(avisoParcial) {
      estadoAtual.avisoGlobal = { ...estadoAtual.avisoGlobal, ...avisoParcial };
      guardarConfigLocal(estadoAtual);
      aplicarTemaNoDOM(estadoAtual);
      return this.get();
    },
    setNatal(natalParcial) {
      estadoAtual.natal = { ...estadoAtual.natal, ...(natalParcial || {}) };
      guardarConfigLocal(estadoAtual);
      aplicarTemaNoDOM(estadoAtual);
      return this.get();
    },
    reset() {
      estadoAtual = clonarPadrao();
      guardarConfigLocal(estadoAtual);
      aplicarTemaNoDOM(estadoAtual);
      return this.get();
    }
  };

  function iniciar() {
    aplicarTemaNoDOM(estadoAtual);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciar);
  } else {
    iniciar();
  }
})();