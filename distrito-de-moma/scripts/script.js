/* =======================================================================
         DADOS DOS ARTIGOS — EDITE FACILMENTE ESTE ARRAY PARA ADICIONAR OU ALTERAR
         ARTIGOS E SUBSTITUIR OS PLACEHOLDERS PELAS FOTOGRAFIAS REAIS DO DISTRITO.
         =========================================================== */
      const ARTIGOS = [
        {
          id: 'paisagens-macone-e-vales',
          categoria: 'Paisagens',
          titulo: 'Entre o Índico e os Vales de Moma',
          resumo:
            'Das falésias suaves e dunas de Macone às terras interiores de cultivo, descubra a geografia que molda o quotidiano momense.',
          data: '18 de Outubro de 2026',
          tempoLeitura: '5 min de leitura',
          destaqueInicial: true,
          ordemDestaque: 1,
          imagemCapa: '', // Coloque aqui o caminho da fotografia real (ex: 'imagens/moma-paisagens.jpg')
          placeholderCapa: 'Insira fotografia de vales e montanhas do Distrito de Moma',
          conteudo: [
            'Situado no extremo sul do litoral da província de Nampula, o Distrito de Moma estende-se entre as águas cálidas do Oceano Índico e os planaltos interiores onde despontam maciços rochosos e vales férteis. A viagem pela estrada que liga a sede distrital às zonas costeiras revela uma sucessão serena de coqueirais, mangais e aldeias rodeadas de cajueiros.',
            'Ao nascer do sol, uma bruma ligeira pousa sobre as baixas agrícolas antes de se dissipar com a brisa marítima. É nessa hora calma que se percebe a escala natural do território: de um lado, praias extensas de areia clara como Macone e Pilivili; do outro, cursos de água sazonais que sustentam hortas familiares durante quase todo o ano.',
            '«Em Moma, o horizonte nunca se fecha: onde termina o verde espesso dos cajueiros, começa o azul largo do canal de Moçambique.»',
            '## Turismo costeiro e miradouros naturais',
            'O potencial turístico do distrito reside na sua autenticidade e baixa densidade urbana. As enseadas protegidas por recifes coralinos e a proximidade do arquipélago das Ilhas Primeiras e Segundas oferecem condições raras para o ecoturismo, a observação de aves costeiras e passeios de vela em embarcações tradicionais.',
            'Valorizar estas paisagens implica preservar os cordões dunares e criar roteiros comunitários em que visitantes possam conhecer o património natural guiados por moradores locais.'
          ]
        },
        {
          id: 'natureza-ilhas-e-mangais',
          categoria: 'Natureza',
          titulo: 'Nevoeiro Matinal, Mangais e Águas Vivas',
          resumo:
            'A biodiversidade das zonas húmidas, dos rios interiores e da reserva marinha que protegem a costa de Nampula.',
          data: '11 de Outubro de 2026',
          tempoLeitura: '4 min de leitura',
          destaqueInicial: true,
          ordemDestaque: 2,
          imagemCapa: '',
          placeholderCapa: 'Insira fotografia de montanhas com nevoeiro e vegetação natural de Moma',
          conteudo: [
            'Os ecossistemas de Moma funcionam como um escudo vivo entre a terra firme e o mar aberto. Nos estuários dos rios Larde e Moma, extensos bosques de mangal servem de berçário a camarões, caranguejos e inúmeras espécies de peixe que garantem o equilíbrio ecológico e o sustento de milhares de famílias.',
            'Para o interior, pequenas elevações graníticas e matas de miombo retêm a humidade das chuvas tropicais. Nas manhãs mais frescas entre Maio e Agosto, o nevoeiro envolve as copas das árvores e os afloramentos rochosos, criando cenários de rara quietude.',
            '«Cuidar do mangal e das nascentes interiores é assegurar que as gerações futuras continuem a colher do mar e da terra com a mesma abundância.»',
            '## Conservação e ciência cidadã',
            'Projetos locais de reflorestamento de mangais e monitorização da pesca têm mostrado como o conhecimento tradicional dos pescadores converge com a biologia marinha moderna. Ao respeitar períodos de defeso e zonas de proteção junto às ilhas costeiras, a natureza recupera rapidamente o seu vigor.'
          ]
        },
        {
          id: 'comunidade-cultura-e-tradicoes',
          categoria: 'Comunidade',
          titulo: 'Gentes, Tradições e Ritmos de Moma',
          resumo:
            'A força da cultura macua, as danças tradicionais, a hospitalidade e a vida vibrante nas comunidades costeiras e rurais.',
          data: '03 de Outubro de 2026',
          tempoLeitura: '6 min de leitura',
          destaqueInicial: true,
          ordemDestaque: 3,
          imagemCapa: '',
          placeholderCapa: 'Insira fotografia de uma pessoa numa colina com vista panorâmica sobre Moma',
          conteudo: [
            'A identidade do Distrito de Moma exprime-se no encontro entre a tradição macua e a vida marítima da costa norte de Moçambique. Nas praças sombreadas por mangueiras e junto aos mercados locais, o idioma emakhuwa mistura-se com o português num quotidiano marcado pela cortesia e pela entreajuda.',
            'As manifestações culturais ocupam um lugar central na coesão comunitária. Os grupos de Tufo, acompanhados pelos seus tambores característicos e capulanas coloridas, animam celebrações cívicas e encontros familiares, transmitindo memória oral e valores às camadas mais jovens.',
            '«A riqueza maior desta terra está nas mãos de quem madruga para lançar a rede ao mar, cuidar do pomar e receber quem chega com mesa posta.»',
            '## Artesanato, gastronomia e saber local',
            'A gastronomia local celebra o encontro entre a costa e a machamba: peixe grelhado com leite de coco fresco, caril de caranguejo, mandioca assada e pratos preparados com castanha de caju colhida no próprio distrito. Nas feiras semanais, cestaria de palma e esteiras tecidas à mão revelam uma estética utilitária aperfeiçoada ao longo de gerações.'
          ]
        },
        {
          id: 'sobre-o-distrito-de-moma',
          categoria: 'Identidade',
          titulo: 'Um Lugar Único para Explorar na Província de Nampula',
          resumo:
            'Geografia, história local e a visão de futuro de um distrito que une costa atlântica do Índico, agricultura familiar e dinamismo económico.',
          data: '25 de Setembro de 2026',
          tempoLeitura: '5 min de leitura',
          destaqueInicial: false,
          imagemCapa: '',
          placeholderCapa: 'Insira fotografia panorâmica da sede distrital e costa de Moma',
          conteudo: [
            'Localizado a sul da província de Nampula, fazendo fronteira com os distritos de Larde, Mogovolas e Angoche, e estendendo-se até ao limite com a província da Zambézia, Moma ocupa uma posição estratégica no litoral centro-norte de Moçambique.',
            'A sua paisagem alterna extensas planícies costeiras com solos propícios à agricultura familiar, tornando o distrito um ponto de referência tanto na produção alimentar como na ligação marítima e rodoviária regional.',
            '«Conhecer Moma é descobrir um território onde a serenidade da paisagem caminha lado a lado com o desejo legítimo de progresso sustentável.»',
            '## Pontos de interesse e hospitalidade',
            'Quem visita Moma encontra não apenas praias quase intocadas e estuários tranquilos, mas também comunidades organizadas que valorizam o intercâmbio cultural, a educação dos jovens e o desenvolvimento de infraestruturas capazes de melhorar a qualidade de vida local.'
          ]
        },
        {
          id: 'agricultura-e-caju',
          categoria: 'Agricultura',
          titulo: 'Ouro Verde nos Pomares: Agricultura e Caju',
          resumo:
            'Como a castanha de caju, a mandioca, o amendoim e o coco sustentam a economia familiar e abrem portas à agroindústria.',
          data: '17 de Setembro de 2026',
          tempoLeitura: '5 min de leitura',
          destaqueInicial: false,
          imagemCapa: '',
          placeholderCapa: 'Insira fotografia dos campos agrícolas e cajueiros de Moma',
          conteudo: [
            'A agricultura é o pilar silencioso de Moma. Em dezenas de localidades do interior, a paisagem é dominada por cajueiros centenários e novos pomares enxertados que colocam o distrito entre os produtores relevantes da província de Nampula.',
            'A par do caju, as famílias cultivam mandioca, milho, feijão-nhemba, amendoim e gergelim, garantindo segurança alimentar e excedentes comercializados nos mercados distritais e provinciais.',
            '«Quando a castanha é processada localmente, o valor gerado permanece nas aldeias e multiplica oportunidades para jovens e mulheres.»',
            '## Agroprocessamento e cadeias de valor',
            'O futuro agrícola do distrito passa por pequenas unidades de descasque e torrefação de caju, extração artesanal e semi-industrial de óleo de coco e sistemas de irrigação de baixo custo nos vales húmidos.'
          ]
        },
        {
          id: 'pesca-e-oportunidades-investimento',
          categoria: 'Economia',
          titulo: 'Pesca Artesanal e Oportunidades de Investimento',
          resumo:
            'Do pescado fresco na costa às areias pesadas, energia solar e serviços logísticos: os caminhos do desenvolvimento em Moma.',
          data: '08 de Setembro de 2026',
          tempoLeitura: '6 min de leitura',
          destaqueInicial: false,
          imagemCapa: '',
          placeholderCapa: 'Insira fotografia de barcos de pesca artesanal na costa de Moma',
          conteudo: [
            'Ao longo da faixa costeira, centenas de pescadores artesanais partem de madrugada em dhows e canoas à vela, regressando com peixe-pedra, garoupa, cavala e camarão. A conservação pelo frio e o escoamento eficiente representam hoje uma das áreas mais promissoras para pequenos e médios empreendedores locais.',
            'Além da economia azul e do turismo de natureza, o distrito possui recursos minerais estratégicos — nomeadamente areias pesadas na região costeira — que já atraem investimento industrial, exigindo em contrapartida cadeias locais de fornecimento de bens, formação técnica e responsabilidade ambiental.',
            '«Investir em Moma com visão de longo prazo significa alinhar infraestruturas, energia limpa e qualificação profissional com as necessidades reais da população.»',
            '## Áreas prioritárias para parcerias',
            'Entre as oportunidades mais consistentes destacam-se a instalação de fábricas de gelo movidas a energia solar, oficinas de construção naval artesanal, alojamentos ecológicos junto à praia de Macone, processamento agroalimentar e serviços de logística regional.'
          ]
        }
      ];

      /* ==========================================================================
         ESTADO DA APLICAÇÃO (SEM LOCALSTORAGE NEM BASES DE DADOS)
         ========================================================================== */
      const estadoApp = {
        vista: 'inicio', // 'inicio' | 'artigos' | 'artigo'
        artigoAtualId: null,
        filtroCategoria: 'Todos',
        menuAberto: false
      };

      const appRoot = document.getElementById('app-root');
      const topHero = document.getElementById('topo-hero');
      const modalBackdrop = document.getElementById('modal-backdrop');
      const modalBody = document.getElementById('modal-body');
      const modalCloseBtn = document.getElementById('modal-close');

      /* ==========================================================================
         COMPONENTES DE INTERFACE EM PORTUGUÊS
         ========================================================================== */

      // Ícone SVG minimalista para placeholders fotográficos
      function obterIconeFotoSVG(tamanho = 28) {
        return `
          <svg class="media-placeholder__icon" width="${tamanho}" height="${tamanho}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect x="3" y="5" width="18" height="14" rx="2.5"></rect>
            <circle cx="8.5" cy="10.5" r="1.5"></circle>
            <path d="M21 15l-4.5-4.5a1.5 1.5 0 0 0-2.1 0L7 18"></path>
          </svg>
        `;
      }

      // Fundo ilustrativo subtil para sugerir montanhas, nevoeiro e lua nos placeholders
      function obterFundoPaisagemSVG(variante = 'hero') {
        if (variante === 'hero') {
          return `
            <svg class="media-placeholder__backdrop" viewBox="0 0 1200 540" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <defs>
                <linearGradient id="skyG" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#1e3c68" stop-opacity="0.7" />
                  <stop offset="100%" stop-color="#0b1c36" stop-opacity="0.95" />
                </linearGradient>
              </defs>
              <rect width="1200" height="540" fill="url(#skyG)" />
              <circle cx="910" cy="105" r="24" fill="#d8b76e" opacity="0.75" />
              <ellipse cx="320" cy="120" rx="140" ry="26" fill="#f3eee3" opacity="0.12" />
              <ellipse cx="640" cy="150" rx="190" ry="30" fill="#f3eee3" opacity="0.09" />
              <path d="M0 390 Q210 240 430 330 T880 280 T1200 350 L1200 540 L0 540 Z" fill="#142d52" opacity="0.7" />
              <path d="M0 430 Q290 310 580 390 T1200 385 L1200 540 L0 540 Z" fill="#081529" opacity="0.9" />
              <rect y="365" width="1200" height="45" fill="#d8b76e" opacity="0.08" />
            </svg>
          `;
        }
        return `
          <svg class="media-placeholder__backdrop" viewBox="0 0 600 450" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <path d="M0 310 Q150 200 320 275 T600 240 L600 450 L0 450 Z" fill="#152e54" opacity="0.7" />
            <path d="M0 365 Q210 280 410 345 T600 330 L600 450 L0 450 Z" fill="#081529" opacity="0.9" />
          </svg>
        `;
      }

      // Constrói um placeholder de imagem (ou renderiza <img> se o utilizador já tiver adicionado uma foto)
      function renderizarMediaPlaceholder({
        src = '',
        label,
        hint = '',
        classeExtra = '',
        varianteFundo = 'padrao'
      }) {
        const imgTag = src ? `<img src="${src}" alt="${label}" loading="lazy" />` : '';
        const conteudoPlaceholder = src
          ? ''
          : `
            ${obterFundoPaisagemSVG(varianteFundo)}
            <div class="media-placeholder__content">
              ${obterIconeFotoSVG()}
              <span class="media-placeholder__label">${label}</span>
              ${hint ? `<span class="media-placeholder__hint">${hint}</span>` : ''}
            </div>
          `;

        return `
          <div class="media-placeholder ${classeExtra}">
            ${imgTag}
            ${conteudoPlaceholder}
          </div>
        `;
      }

      // SECÇÃO 1 — CABEÇALHO DO SITE (reutilizado na página inicial e nas páginas de artigo)
      function renderizarCabecalho() {
        const ativoInicio = estadoApp.vista === 'inicio' ? 'is-active' : '';
        const ativoPaisagens = estadoApp.vista === 'artigos' ? 'is-active' : '';
        const ativoSobre =
          estadoApp.vista === 'artigo' && estadoApp.artigoAtualId === 'sobre-o-distrito-de-moma'
            ? 'is-active'
            : '';

        return `
          <header class="site-header">
            <a href="#inicio" class="brand-logo" data-action="ir-inicio">
              <img src="./logos/logo-m.svg" alt="Logotipo" style="width: 120px; height: auto; max-width: 100%;" />
            </a>

            <nav class="header-right" aria-label="Navegação principal">
              <ul class="nav-list">
                <li><a href="#inicio" class="nav-link ${ativoInicio}" data-action="ir-inicio">Início</a></li>
                <li><a href="#paisagens" class="nav-link ${ativoPaisagens}" data-action="ir-paisagens">Paisagens</a></li>
                <li><a href="#sobre" class="nav-link ${ativoSobre}" data-action="ir-sobre">Sobre</a></li>
              </ul>
              <button type="button" class="btn-pill btn-pill--outline" data-action="abrir-subscricao">
                Subscrever
              </button>
            </nav>

            <button
              type="button"
              class="hamburger-btn"
              data-action="alternar-menu"
              aria-label="Abrir ou fechar menu de navegação"
              aria-expanded="${estadoApp.menuAberto ? 'true' : 'false'}"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
                ${
                  estadoApp.menuAberto
                    ? '<line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line>'
                    : '<line x1="3" y1="7" x2="21" y2="7"></line><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="17" x2="21" y2="17"></line>'
                }
              </svg>
            </button>
          </header>

          <div class="mobile-drawer ${estadoApp.menuAberto ? 'is-open' : ''}" id="mobile-drawer">
            <a href="#inicio" class="nav-link ${ativoInicio}" data-action="ir-inicio">Início</a>
            <a href="#paisagens" class="nav-link ${ativoPaisagens}" data-action="ir-paisagens">Paisagens</a>
            <a href="#sobre" class="nav-link ${ativoSobre}" data-action="ir-sobre">Sobre</a>
            <button type="button" class="btn-pill btn-pill--outline" data-action="abrir-subscricao">
              Subscrever
            </button>
          </div>
        `;
      }

      // Renderiza um cartão de artigo (usado na Secção 5 e em Artigos Relacionados)
      function renderizarCartaoArtigo(artigo) {
        const mediaHtml = artigo.imagemCapa
          ? `<img src="${artigo.imagemCapa}" alt="${artigo.titulo}" loading="lazy" />`
          : obterFundoPaisagemSVG('padrao');

        return `
          <article class="feature-card" data-action="abrir-artigo" data-artigo-id="${artigo.id}" tabindex="0" role="button" aria-label="Ler artigo: ${artigo.titulo}">
            <div class="feature-card__media">
              ${mediaHtml}
            </div>
            <div class="feature-card__scrim" aria-hidden="true"></div>

            <div class="feature-card__top">
              <span class="feature-card__tag">${artigo.categoria}</span>
            </div>

            ${
              artigo.imagemCapa
                ? ''
                : `<div class="feature-card__placeholder-note">${artigo.placeholderCapa}</div>`
            }

            <div class="feature-card__bottom">
              <h3 class="feature-card__title">${artigo.titulo}</h3>
              <span class="btn-pill btn-pill--outline-sm">Ler artigo</span>
            </div>
          </article>
        `;
      }

      // SECÇÃO 6 — RODAPÉ
      function renderizarRodape() {
        return `
          <footer class="site-footer">
            <span class="footer-domain">blogmoma.com</span>

            <div class="footer-links">
              <button type="button" class="footer-link" data-action="ir-sobre">Sobre</button>
              <button type="button" class="footer-link" data-action="abrir-contacto">Contacto</button>
              <button type="button" class="footer-link" data-action="abrir-privacidade">Privacidade</button>
            </div>

            <div class="footer-socials" aria-label="Redes sociais">
              <a href="#facebook" class="social-link" data-action="abrir-rede" data-rede="Facebook" aria-label="Facebook de blogmoma.com">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                </svg>
              </a>
              <a href="#instagram" class="social-link" data-action="abrir-rede" data-rede="Instagram" aria-label="Instagram de blogmoma.com">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
              <a href="#whatsapp" class="social-link" data-action="abrir-rede" data-rede="WhatsApp" aria-label="WhatsApp de blogmoma.com">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
                </svg>
              </a>
            </div>
          </footer>
        `;
      }

      /* ==========================================================================
         RENDERIZAÇÃO DAS VISTAS (PÁGINA INICIAL, TODOS OS ARTIGOS, PÁGINA DE ARTIGO)
         ========================================================================== */

      function renderizarPaginaInicial() {
        const destaques = ARTIGOS.filter((a) => a.destaqueInicial).slice(0, 3);

        return `
          <div class="frame-top-stage">
            ${renderizarCabecalho()}

            <!-- SECÇÃO 3 — IMAGEM PRINCIPAL PANORÂMICA -->
            <section class="hero-media-wrap" aria-label="Fotografia panorâmica do Distrito de Moma">
              ${renderizarMediaPlaceholder({
                src: 'fotos/miramar.jpg',
                label: 'Praia de Miramar no Distrito de Moma',
                classeExtra: 'hero-media-box',
                varianteFundo: 'hero'
              })}
            </section>
          </div>

          <div class="frame-body">
            <!-- SECÇÃO 4 — DUAS COLUNAS (APRESENTAÇÃO) -->
            <section class="intro-section" id="secao-sobre">
              <div>
                ${renderizarMediaPlaceholder({
                  label: 'Insira fotografia de uma pessoa a caminhar numa paisagem de montanha',
                  classeExtra: 'intro-portrait'
                })}
              </div>

              <div class="intro-content">
                <p class="section-kicker">CONHEÇA A NOSSA TERRA</p>
                <h2 class="intro-title">Um lugar único para explorar</h2>
                <p class="intro-text">
                  Situado no litoral sul da província de Nampula, o Distrito de Moma reúne praias luminosas no Índico,
                  vales férteis de cajueiros e uma identidade macua acolhedora que convida a descobrir cada paisagem com calma.
                </p>

                <button
                  type="button"
                  class="btn-pill btn-pill--gold"
                  data-action="abrir-artigo"
                  data-artigo-id="sobre-o-distrito-de-moma"
                >
                  Ler mais
                </button>

                <div class="thumb-row" aria-label="Miniaturas das paisagens de Moma">
                  <div
                    class="thumb-item"
                    role="button"
                    tabindex="0"
                    data-action="abrir-artigo"
                    data-artigo-id="paisagens-macone-e-vales"
                    aria-label="Ver artigo sobre montanhas e vales"
                  >
                    ${renderizarMediaPlaceholder({
                      label: 'Insira fotografia de montanhas',
                      classeExtra: 'h-full'
                    })}
                  </div>
                  <div
                    class="thumb-item"
                    role="button"
                    tabindex="0"
                    data-action="abrir-artigo"
                    data-artigo-id="agricultura-e-caju"
                    aria-label="Ver artigo sobre vales e agricultura"
                  >
                    ${renderizarMediaPlaceholder({
                      label: 'Insira fotografia de vales',
                      classeExtra: 'h-full'
                    })}
                  </div>
                  <div
                    class="thumb-item"
                    role="button"
                    tabindex="0"
                    data-action="abrir-artigo"
                    data-artigo-id="natureza-ilhas-e-mangais"
                    aria-label="Ver artigo sobre rios e lagos"
                  >
                    ${renderizarMediaPlaceholder({
                      label: 'Insira fotografia de lago ou rio',
                      classeExtra: 'h-full'
                    })}
                  </div>
                </div>
              </div>
            </section>

            <!-- SECÇÃO 5 — DESTAQUES (3 CARTÕES) -->
            <section class="highlights-section" id="secao-destaques">
              <h2 class="highlights-title">
                Explore as paisagens e as<br />
                potencialidades do distrito
              </h2>

              <div class="cards-grid">
                ${destaques.map(renderizarCartaoArtigo).join('')}
              </div>

              <div class="highlights-cta">
                <button type="button" class="btn-pill btn-pill--gold" data-action="ir-paisagens">
                  Ver todos os artigos
                </button>
              </div>
            </section>

            ${renderizarRodape()}
          </div>
        `;
      }

      function renderizarTodosArtigos() {
        const categorias = ['Todos', ...new Set(ARTIGOS.map((a) => a.categoria))];
        const artigosFiltrados =
          estadoApp.filtroCategoria === 'Todos'
            ? ARTIGOS
            : ARTIGOS.filter((a) => a.categoria === estadoApp.filtroCategoria);

        return `
          <div class="frame-top-stage">
            ${renderizarCabecalho()}

            <section class="article-hero-head">
              <div class="article-back-wrap">
                <button type="button" class="article-back-btn" data-action="ir-inicio">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <line x1="19" y1="12" x2="5" y2="12"></line>
                    <polyline points="12 19 5 12 12 5"></polyline>
                  </svg>
                  Voltar ao início
                </button>
              </div>
              <h2 class="article-title">Paisagens, Cultura e Oportunidades</h2>
              <p class="article-meta">
                <span>Arquivo editorial do Distrito de Moma</span>
                <span aria-hidden="true">·</span>
                <span>${ARTIGOS.length} artigos publicados</span>
              </p>
            </section>
          </div>

          <div class="frame-body">
            <section class="catalog-section">
              <div class="catalog-header">
                <h2 class="catalog-title">Todos os artigos</h2>
                <div class="filter-tabs" role="tablist" aria-label="Filtrar artigos por tema">
                  ${categorias
                    .map(
                      (cat) => `
                        <button
                          type="button"
                          class="filter-tab ${estadoApp.filtroCategoria === cat ? 'is-active' : ''}"
                          data-action="filtrar-categoria"
                          data-categoria="${cat}"
                        >
                          ${cat}
                        </button>
                      `
                    )
                    .join('')}
                </div>
              </div>

              <div class="cards-grid">
                ${artigosFiltrados.map(renderizarCartaoArtigo).join('')}
              </div>
            </section>

            ${renderizarRodape()}
          </div>
        `;
      }

      function renderizarPaginaArtigo(artigo) {
        const relacionados = ARTIGOS.filter((item) => item.id !== artigo.id).slice(0, 3);

        // Converte os blocos do artigo (parágrafos, subtítulos ## e citações «...») em HTML semântico
        const corpoHtml = artigo.conteudo
          .map((bloco) => {
            if (bloco.startsWith('## ')) {
              return `<h2>${bloco.slice(3)}</h2>`;
            }
            if (bloco.startsWith('«') && bloco.endsWith('»')) {
              return `<blockquote>${bloco}</blockquote>`;
            }
            return `<p>${bloco}</p>`;
          })
          .join('');

        return `
          <div class="frame-top-stage">
            ${renderizarCabecalho()}

            <header class="article-hero-head">
              <div class="article-back-wrap">
                <button type="button" class="article-back-btn" data-action="ir-inicio">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <line x1="19" y1="12" x2="5" y2="12"></line>
                    <polyline points="12 19 5 12 12 5"></polyline>
                  </svg>
                  Voltar ao início
                </button>
              </div>
              <h1 class="article-title">${artigo.titulo}</h1>
              <p class="article-meta">
                <span>${artigo.data}</span>
                <span aria-hidden="true">·</span>
                <span>${artigo.tempoLeitura}</span>
              </p>
            </header>

            <div class="article-cover-wrap">
              ${renderizarMediaPlaceholder({
                src: artigo.imagemCapa,
                label: artigo.placeholderCapa,
                hint: artigo.resumo,
                classeExtra: 'article-cover',
                varianteFundo: 'hero'
              })}
            </div>
          </div>

          <div class="frame-body">
            <article class="article-body">
              ${corpoHtml}
            </article>

            <section class="related-section" aria-label="Artigos relacionados">
              <h2 class="related-heading">Artigos relacionados</h2>
              <div class="cards-grid">
                ${relacionados.map(renderizarCartaoArtigo).join('')}
              </div>
              <div class="highlights-cta">
                <button type="button" class="btn-pill btn-pill--gold" data-action="ir-paisagens">
                  Ver todos os artigos
                </button>
              </div>
            </section>

            ${renderizarRodape()}
          </div>
        `;
      }

      /* ==========================================================================
         CONTROLADOR PRINCIPAL E NAVEGAÇÃO
         ========================================================================== */
      function atualizarVista() {
        // Esconde o Hero superior apenas quando o utilizador está numa página de artigo individual para foco na leitura
        if (estadoApp.vista === 'artigo') {
          topHero.style.display = 'none';
          const artigo = ARTIGOS.find((a) => a.id === estadoApp.artigoAtualId) || ARTIGOS[0];
          appRoot.innerHTML = renderizarPaginaArtigo(artigo);
          document.title = `${artigo.titulo} — Moma`;
        } else if (estadoApp.vista === 'artigos') {
          topHero.style.display = 'block';
          appRoot.innerHTML = renderizarTodosArtigos();
          document.title = 'Paisagens e Artigos — Distrito de Moma';
        } else {
          topHero.style.display = 'block';
          appRoot.innerHTML = renderizarPaginaInicial();
          document.title = 'Moma — Paisagens, Cultura e Potencialidades';
        }
      }

      function navegarPara(vista, artigoId = null, atualizarHash = true) {
        estadoApp.vista = vista;
        estadoApp.artigoAtualId = artigoId;
        estadoApp.menuAberto = false;

        if (atualizarHash) {
          if (vista === 'artigo' && artigoId) {
            window.location.hash = `artigo/${artigoId}`;
          } else if (vista === 'artigos') {
            window.location.hash = 'paisagens';
          } else {
            window.location.hash = 'inicio';
          }
        }

        atualizarVista();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }

      function sincronizarComHash() {
        const hash = window.location.hash.replace(/^#/, '');
        if (hash.startsWith('artigo/')) {
          const id = hash.slice('artigo/'.length);
          const existe = ARTIGOS.some((a) => a.id === id);
          if (existe) {
            estadoApp.vista = 'artigo';
            estadoApp.artigoAtualId = id;
            atualizarVista();
            return;
          }
        }
        if (hash === 'paisagens') {
          estadoApp.vista = 'artigos';
          estadoApp.artigoAtualId = null;
          atualizarVista();
          return;
        }
        if (hash === 'sobre') {
          estadoApp.vista = 'artigo';
          estadoApp.artigoAtualId = 'sobre-o-distrito-de-moma';
          atualizarVista();
          return;
        }
        estadoApp.vista = 'inicio';
        estadoApp.artigoAtualId = null;
        atualizarVista();
      }

      /* ==========================================================================
         MODAIS (SUBSCRIÇÃO, CONTACTO, PRIVACIDADE E REDES SOCIAIS)
         ========================================================================== */
      function abrirModal(tipo, detalhe = '') {
        let html = '';

        if (tipo === 'subscricao') {
          html = `
            <h2 class="modal-title" id="modal-title">Subscrever crónicas de Moma</h2>
            <p class="modal-desc">
              Receba novos artigos sobre as paisagens, a cultura, a pesca artesanal e as oportunidades no Distrito de Moma.
            </p>
            <form class="modal-form" id="form-subscricao">
              <input
                type="email"
                class="modal-input"
                id="input-email-subscricao"
                placeholder="O seu endereço de correio eletrónico"
                required
                aria-label="Endereço de correio eletrónico"
              />
              <button type="submit" class="btn-pill btn-pill--gold">Confirmar subscrição</button>
              <div class="modal-feedback" id="modal-feedback" role="status"></div>
            </form>
          `;
        } else if (tipo === 'contacto') {
          html = `
            <h2 class="modal-title" id="modal-title">Contacto editorial</h2>
            <p class="modal-desc">
              Tem fotografias do Distrito de Moma, histórias locais ou propostas de colaboração? Envie uma mensagem à nossa equipa editorial.
            </p>
            <form class="modal-form" id="form-contacto">
              <input type="text" class="modal-input" placeholder="O seu nome" required aria-label="O seu nome" />
              <input type="email" class="modal-input" placeholder="O seu e-mail" required aria-label="O seu e-mail" />
              <textarea class="modal-input" rows="3" placeholder="A sua mensagem sobre o Distrito de Moma..." required aria-label="A sua mensagem"></textarea>
              <button type="submit" class="btn-pill btn-pill--gold">Enviar mensagem</button>
              <div class="modal-feedback" id="modal-feedback" role="status"></div>
            </form>
          `;
        } else if (tipo === 'privacidade') {
          html = `
            <h2 class="modal-title" id="modal-title">Política de Privacidade</h2>
            <p class="modal-desc">
              O blogmoma.com é uma publicação digital dedicada à divulgação cultural e territorial do Distrito de Moma. Não utilizamos cookies de rastreamento comercial nem armazenamos dados pessoais no seu navegador.
            </p>
            <p class="modal-desc" style="margin-bottom: 0;">
              As fotografias reais do distrito podem ser inseridas diretamente na configuração editorial do ficheiro.
            </p>
          `;
        } else if (tipo === 'rede') {
          html = `
            <h2 class="modal-title" id="modal-title">${detalhe} · blogmoma.com</h2>
            <p class="modal-desc">
              Acompanhe as atualizações fotográficas e relatos comunitários do Distrito de Moma através do canal oficial no ${detalhe}: <strong>@blogmoma.mz</strong>.
            </p>
          `;
        }

        modalBody.innerHTML = html;
        modalBackdrop.classList.add('is-open');

        const formSub = document.getElementById('form-subscricao');
        if (formSub) {
          formSub.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('input-email-subscricao').value.trim();
            const feedback = document.getElementById('modal-feedback');
            feedback.textContent = `Obrigado! O endereço ${email} foi registado para receber as novidades de Moma.`;
            feedback.classList.add('is-visible');
            formSub.reset();
          });
        }

        const formContacto = document.getElementById('form-contacto');
        if (formContacto) {
          formContacto.addEventListener('submit', (e) => {
            e.preventDefault();
            const feedback = document.getElementById('modal-feedback');
            feedback.textContent = 'Mensagem enviada com sucesso. Obrigado pelo seu contributo para a memória de Moma!';
            feedback.classList.add('is-visible');
            formContacto.reset();
          });
        }
      }

      function fecharModal() {
        modalBackdrop.classList.remove('is-open');
      }

      /* ==========================================================================
         GESTÃO GLOBAL DE EVENTOS (DELEGAÇÃO)
         ========================================================================== */
      document.addEventListener('click', (evento) => {
        const alvo = evento.target.closest('[data-action]');
        if (!alvo) return;

        const acao = alvo.dataset.action;

        if (acao === 'ir-inicio') {
          evento.preventDefault();
          navegarPara('inicio');
        } else if (acao === 'ir-paisagens') {
          evento.preventDefault();
          navegarPara('artigos');
        } else if (acao === 'ir-sobre') {
          evento.preventDefault();
          navegarPara('artigo', 'sobre-o-distrito-de-moma');
        } else if (acao === 'abrir-artigo') {
          evento.preventDefault();
          navegarPara('artigo', alvo.dataset.artigoId);
        } else if (acao === 'filtrar-categoria') {
          estadoApp.filtroCategoria = alvo.dataset.categoria;
          atualizarVista();
        } else if (acao === 'alternar-menu') {
          estadoApp.menuAberto = !estadoApp.menuAberto;
          const drawer = document.getElementById('mobile-drawer');
          if (drawer) drawer.classList.toggle('is-open', estadoApp.menuAberto);
          alvo.setAttribute('aria-expanded', estadoApp.menuAberto ? 'true' : 'false');
        } else if (acao === 'abrir-subscricao') {
          evento.preventDefault();
          abrirModal('subscricao');
        } else if (acao === 'abrir-contacto') {
          evento.preventDefault();
          abrirModal('contacto');
        } else if (acao === 'abrir-privacidade') {
          evento.preventDefault();
          abrirModal('privacidade');
        } else if (acao === 'abrir-rede') {
          evento.preventDefault();
          abrirModal('rede', alvo.dataset.rede);
        }
      });

      // Suporte de teclado (Enter / Espaço) para cartões e miniaturas interativas
      document.addEventListener('keydown', (evento) => {
        if (evento.key === 'Escape') {
          fecharModal();
          return;
        }
        if (evento.key === 'Enter' || evento.key === ' ') {
          const alvo = evento.target.closest('[data-action="abrir-artigo"]');
          if (alvo) {
            evento.preventDefault();
            navegarPara('artigo', alvo.dataset.artigoId);
          }
        }
      });

      modalCloseBtn.addEventListener('click', fecharModal);
      modalBackdrop.addEventListener('click', (evento) => {
        if (evento.target === modalBackdrop) fecharModal();
      });

      window.addEventListener('hashchange', sincronizarComHash);

      // Inicialização imediata da aplicação
      sincronizarComHash();
