/**
 * LÓGICA DO PORTAL DE VAGAS & RECRUTAMENTO IA - TUICIAL
 * Tecnologia para crescer.
 */

const INITIAL_VACANCIES = [
    {
        id: "vaga-1",
        title: "Auxiliar Financeiro",
        department: "Administrativo & RH",
        location: "Cascavel, PR (Presencial)",
        type: "Efetivo - CLT",
        salary: "R$ 2.000,00 - R$ 2.200,00 por mês",
        shortDesc: "Atue no controle de cobrança de clientes, emissão de boletos, negociação de prazos e apoio geral às rotinas do setor financeiro da Gráfica Tuicial em Cascavel, PR.",
        fullDesc: "Como Auxiliar Financeiro na Gráfica Tuicial, você será responsável pelo controle diário de cobrança de clientes (via telefone, WhatsApp e e-mail), emissão de boletos, negociação de prazos e apoio contínuo às rotinas administrativas do setor financeiro corporativo.",
        requirements: [
            "Ensino médio completo.",
            "Excelente comunicação verbal/escrita e habilidade de negociação.",
            "Conhecimento básico em informática e planilhas.",
            "Organização rigorosa e perfil proativo.",
            "Desejável experiência anterior na área administrativa ou financeira."
        ],
        benefits: [
            "Estacionamento gratuito na empresa.",
            "Vale-alimentação robusto.",
            "Vale-transporte."
        ],
        screeningQuestions: [
            "Você possui experiência com cobrança direta ou contato de negociação de dívidas com clientes? Como lidava com isso?",
            "Quais ferramentas ou sistemas administrativos você já utilizou para controle financeiro (ex: planilhas, sistemas ERP, etc.)?"
        ]
    },
    {
        id: "vaga-2",
        title: "Auxiliar de produção",
        department: "Produção & Arte",
        location: "Cascavel, PR (Presencial)",
        type: "Efetivo - CLT (Tempo Integral)",
        salary: "R$ 1.750,00 - R$ 2.599,56 por mês",
        shortDesc: "Auxilie no abastecimento de máquinas, organização de setor, paletização, movimentação de materiais e inspeção visual em um dos parques gráficos mais modernos do estado.",
        fullDesc: "Como Auxiliar de Produção, sua missão será dar o suporte fundamental para que a nossa linha de impressão gráfica não pare. Você atuará lado a lado com nossa equipe técnica, auxiliando no abastecimento de insumos, movimentação física de bobinas e papéis, paletização de caixas e inspeção da qualidade visual de embalagens prontas.",
        requirements: [
            "Ensino fundamental completo.",
            "Interesse genuíno em construir carreira sólida no setor gráfico industrial.",
            "Disponibilidade para trabalhar em turnos (Comercial, 1º, 2º ou 3º turno, ou escala 12x36).",
            "Boa disposição física, dinamismo e capacidade de trabalhar em equipe.",
            "Desejável experiência prévia em indústrias, metalúrgicas ou metalgrafia."
        ],
        benefits: [
            "Salário fixo + Prêmio Assiduidade.",
            "Refeitório estruturado na empresa + Vale alimentação.",
            "Transporte fretado da empresa ou vale transporte.",
            "Plano de saúde + Plano odontológico Unimed.",
            "Acesso Wellhub (Gympass) + Kit proteína semanal.",
            "Seguro de vida corporativo + Estacionamento coberto."
        ],
        screeningQuestions: [
            "Você possui disponibilidade imediata para trabalhar em turnos de revezamento (ex: manhã, tarde ou noite)?",
            "Tem alguma experiência anterior em indústrias ou trabalhos operacionais pesados? Descreva brevemente."
        ]
    },
    {
        id: "vaga-3",
        title: "Designer gráfico júnior",
        department: "Produção & Arte",
        location: "São Paulo, SP (Presencial) ou Cascavel, PR (Presencial)",
        type: "Efetivo - CLT (Horário Comercial)",
        salary: "R$ 2.500,00 - R$ 3.500,00 por mês",
        shortDesc: "Atue no desenvolvimento visual de embalagens e na comunicação institucional e corporativa da Tuicial utilizando ferramentas Adobe e conceitos aplicados à indústria gráfica.",
        fullDesc: "Responsável pelo desenvolvimento de mockups, layouts de embalagens e caixas, criação de peças promocionais, catálogos, folders corporativos e suporte geral à equipe de marketing e pré-impressão.",
        requirements: [
            "Formação concluída ou em andamento em Design Gráfico, Publicidade ou Comunicação.",
            "Domínio completo das ferramentas Adobe (Illustrator, Photoshop e InDesign).",
            "Noções básicas de processos gráficos e especificações para impressão offset.",
            "Apresentação de portfólio atualizado de projetos (acadêmico ou profissional).",
            "Capacidade de cumprir prazos com criatividade e atenção aos detalhes."
        ],
        benefits: [
            "Salário compatível com a função no mercado gráfico.",
            "Vale-transporte + Vale-alimentação.",
            "Plano de saúde + Plano odontológico coparticipativo.",
            "Acesso a convênios corporativos e descontos em empresas parceiras.",
            "Seguro de vida + Estacionamento gratuito."
        ],
        screeningQuestions: [
            "Qual é o seu nível de experiência prática com Illustrator e Photoshop especificamente na criação de facas e layouts de embalagens?",
            "Por favor, compartilhe o link ou descreva os principais trabalhos do seu portfólio de design gráfico."
        ]
    },
    {
        id: "vaga-4",
        title: "Arte-finalista | Pré-Impressão",
        department: "Produção & Arte",
        location: "Cascavel, PR (Presencial)",
        type: "Efetivo - CLT (Tempo Integral)",
        salary: "R$ 3.800,00 - R$ 4.800,00 por mês",
        shortDesc: "Seja o guardião da qualidade técnica dos nossos projetos gráficos, garantindo que as artes em PDF sejam preparadas com máxima precisão para os equipamentos de impressão.",
        fullDesc: "Sua missão será atuar no fechamento de arquivos complexos, conferência minuciosa de pré-impressão (preflight), tratamento de imagens digitais, montagem e imposição eletrônica de planos (layouts) e interface direta com as equipes de design e produção gráfica.",
        requirements: [
            "Experiência sólida e comprovada em fechamento de arquivos em formato PDF para impressão.",
            "Domínio absoluto de softwares de criação: Adobe Illustrator, Photoshop e InDesign.",
            "Perfil extremamente analítico, focado em detalhes, pontualidade e controle rigoroso de qualidade.",
            "Conhecimento sobre sangria, marcas de corte, registros, trapping e perfis de cores CMYK."
        ],
        benefits: [
            "Salário competitivo + Premiação por Produtividade.",
            "Refeitório na empresa + Vale alimentação + Kit proteína semanal.",
            "Transporte fretado corporativo ou vale transporte.",
            "Ajuda de custo especial para mudança (se aplicável).",
            "Plano de saúde e odontológico + Seguro de vida.",
            "Wellhub (Gympass) + Estacionamento coberto."
        ],
        screeningQuestions: [
            "Como você lida com a imposição de páginas e planos Heidelberg (Prinect / Signa) em fechamento de revistas ou caixas?",
            "Descreva um erro técnico comum de pré-impressão (ex: overprint incorreto ou perfil RGB) que você identificou e evitou que fosse para a chapa."
        ]
    },
    {
        id: "vaga-5",
        title: "Analista de recrutamento e seleção",
        department: "Administrativo & RH",
        location: "Cascavel, PR (Presencial)",
        type: "CLT ou PJ (Tempo Integral)",
        salary: "R$ 3.000,00 - R$ 4.500,00 por mês",
        shortDesc: "Seja um dos arquitetos de nossa estratégia de pessoas, liderando subsistemas de Atração de Talentos, Guardião da Cultura corporativa e Desenvolvimento.",
        fullDesc: "Responsável pelo end-to-end do fluxo de Recrutamento & Seleção da Gráfica Tuicial (alinhamento de perfil, atração, triagem técnica e psicológica, dinâmicas de grupo), estruturação de Planos de Desenvolvimento Individual (PDI) e ações contínuas de engajamento e integração de novos colaboradores.",
        requirements: [
            "Superior completo em Psicologia, Administração de Empresas, Gestão de RH ou correlatas.",
            "Experiência sólida como Analista de RH generalista ou com foco em recrutamento corporativo.",
            "Excelente capacidade de escuta ativa, articulação interpessoal, paciência e organização.",
            "Interesse genuíno em 'importar-se' com o desenvolvimento humano e em otimizar processos internos."
        ],
        benefits: [
            "Salário competitivo compatível com a experiência.",
            "Celular corporativo + Notebook fornecido pela empresa.",
            "Vale alimentação + Kit proteína semanal + Refeitório na empresa.",
            "Auxílio combustível para deslocamento ou transporte fretado.",
            "Plano de saúde, odontológico e seguro de vida.",
            "Acesso a descontos em faculdades, farmácias e Wellhub (Gympass)."
        ],
        screeningQuestions: [
            "Descreva a sua experiência conduzindo processos de contratação de perfis operacionais e técnicos de fábrica (ex: chão de fábrica, operadores de máquina).",
            "Quais métodos ou testes comportamentais você costuma utilizar para avaliar a aderência cultural e psicológica de candidatos em entrevistas?"
        ]
    }
];

// MOCK DE CANDIDATOS E THREADS INICIAIS (Para o Painel de RH parecer preenchido ao carregar)
const INITIAL_CANDIDATES = [
    {
        id: "cand-1",
        name: "Ana Silva",
        email: "ana.silva@email.com",
        phone: "(47) 99999-1234",
        resumeData: {
            filename: "Ana_Silva_Financeiro.pdf",
            experience: "3 anos como Auxiliar Administrativa e Financeira (Cobrança e Emissão de Boletos)",
            skills: ["Conciliação Bancária", "Faturamento", "Excel", "Controle de Cobrança", "Emissão de Boletos"]
        }
    },
    {
        id: "cand-2",
        name: "Carlos Souza",
        email: "carlos.souza@gmail.com",
        phone: "(47) 98888-5678",
        resumeData: {
            filename: "Carlos_Curriculo_Producao.pdf",
            experience: "1 ano trabalhando em Linha de Montagem Industrial",
            skills: ["Trabalho em Equipe", "Paletização", "Abastecimento de Máquinas", "Segurança do Trabalho", "Inspeção Visual"]
        }
    }
];

const INITIAL_THREADS = [
    {
        threadId: "thread-cand-1-vaga-1",
        candidateId: "cand-1",
        vacancyId: "vaga-1",
        status: "Aprovado",
        messages: [
            { sender: "bot", text: "Olá! Seja muito bem-vindo ao portal de carreiras da **TUICIAL**. Eu sou o Assistente IA de Recrutamento. 👋" },
            { sender: "bot", text: "Estou super animado em conhecer mais sobre você e apoiar a sua candidatura para a vaga de **Auxiliar Financeiro**!" },
            { sender: "bot", text: "Para darmos início ao nosso processo seletivo rápido, qual é o seu **nome completo**?" },
            { sender: "user", text: "Ana Silva" },
            { sender: "bot", text: "Prazer em te conhecer, **Ana Silva**! Agora, por favor, me diga o seu **e-mail principal** de contato." },
            { sender: "user", text: "ana.silva@email.com" },
            { sender: "bot", text: "Excelente! Para finalizarmos a parte de contatos, qual é o seu telefone com DDD?" },
            { sender: "user", text: "(47) 99999-1234" },
            { sender: "bot", text: "Maravilhoso! Agora, por favor, envie o seu currículo anexando-o aqui na área indicada." },
            { sender: "bot", text: "📄 Currículo 'Ana_Silva_Financeiro.pdf' carregado e processado com sucesso pela nossa IA!" },
            { sender: "bot", text: "Que ótimo! As informações de contato extraídas do seu currículo conferem perfeitamente com os dados informados anteriormente." },
            { sender: "bot", text: "Como parte da nossa pré-seleção, tenho duas perguntinhas sobre a vaga. Primeiro: Você possui experiência com cobrança direta ou contato de negociação de dívidas com clientes? Como lidava com isso?" },
            { sender: "user", text: "Sim, trabalhei por 2 anos em uma distribuidora realizando conciliação de faturas, emissão de boletos diários e cobrança direta via WhatsApp/Telefone de clientes inadimplentes." },
            { sender: "bot", text: "Excelente! Segunda pergunta: Quais ferramentas ou sistemas administrativos você já utilizou para controle financeiro (ex: planilhas, sistemas ERP, etc.)?" },
            { sender: "user", text: "Utilizava diariamente planilhas dinâmicas no Excel para controle de fluxo de caixa e o sistema ERP integrado da Senior Sistemas para emissão e baixa de boletos." },
            { sender: "bot", text: "Excelente! Coletei todas as informações de que preciso. Seu perfil foi enviado ao nosso time de Recursos Humanos e logo entraremos em contato. Obrigado pela conversa!" }
        ]
    },
    {
        threadId: "thread-cand-2-vaga-2",
        candidateId: "cand-2",
        vacancyId: "vaga-2",
        status: "Pendente",
        messages: [
            { sender: "bot", text: "Olá! Seja muito bem-vindo ao portal de carreiras da **TUICIAL**. Eu sou o Assistente IA de Recrutamento. 👋" },
            { sender: "bot", text: "Estou super animado em conhecer mais sobre você e apoiar a sua candidatura para a vaga de **Auxiliar de produção**!" },
            { sender: "bot", text: "Para darmos início ao nosso processo seletivo rápido, qual é o seu **nome completo**?" },
            { sender: "user", text: "Carlos Souza" },
            { sender: "bot", text: "Prazer em te conhecer, **Carlos Souza**! Agora, por favor, me diga o seu **e-mail principal** de contato." },
            { sender: "user", text: "carlos.souza@gmail.com" },
            { sender: "bot", text: "Excelente! Para finalizarmos a parte de contatos, qual é o seu telefone com DDD?" },
            { sender: "user", text: "(47) 98888-5678" },
            { sender: "bot", text: "Maravilhoso! Agora, por favor, envie o seu currículo anexando-o aqui na área indicada." },
            { sender: "bot", text: "📄 Currículo 'Carlos_Curriculo_Producao.pdf' carregado e processado com sucesso pela nossa IA!" },
            { sender: "bot", text: "Que ótimo! As informações de contato extraídas do seu currículo conferem perfeitamente com os dados informados anteriormente." },
            { sender: "bot", text: "Como parte da nossa pré-seleção, tenho duas perguntinhas sobre a vaga. Primeiro: Você possui disponibilidade imediata para trabalhar em turnos de revezamento (ex: manhã, tarde ou noite)?" },
            { sender: "user", text: "Sim, tenho disponibilidade total e imediata para trabalhar em qualquer um dos turnos oferecidos pela empresa." },
            { sender: "bot", text: "Excelente! Segunda pergunta: Tem alguma experiência anterior em indústrias ou trabalhos operacionais pesados? Descreva brevemente." },
            { sender: "user", text: "Trabalhei por 1 ano na linha de produção e expedição de uma distribuidora de bebidas local, efetuando paletização de engradados e carregamento físico." }
        ]
    }
];

// SISTEMA DE BANCO DE DADOS LOCAL (localStorage)
const db = {
    get: (key) => {
        try {
            const data = localStorage.getItem(key);
            return data ? JSON.parse(data) : null;
        } catch (e) {
            console.error("Erro ao ler do localStorage", e);
            return null;
        }
    },
    set: (key, value) => {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch (e) {
            console.error("Erro ao escrever no localStorage", e);
        }
    },
    init: () => {
        // Se já existirem dados antigos fictícios, vamos limpar para migrar para as vagas reais!
        const existingVacancies = db.get("tuicial_vacancies");
        if (existingVacancies && (existingVacancies.length !== 5 || existingVacancies.some(v => v.title.includes("Full Stack Pleno")))) {
            localStorage.removeItem("tuicial_vacancies");
            localStorage.removeItem("tuicial_candidates");
            localStorage.removeItem("tuicial_threads");
        }

        if (!db.get("tuicial_vacancies")) {
            db.set("tuicial_vacancies", INITIAL_VACANCIES);
        }
        if (!db.get("tuicial_candidates")) {
            db.set("tuicial_candidates", INITIAL_CANDIDATES);
        }
        if (!db.get("tuicial_threads")) {
            db.set("tuicial_threads", INITIAL_THREADS);
        }
    }
};

// CORE DA APLICAÇÃO (STATE MANAGEMENT)
class TuicialApp {
    constructor() {
        // Inicializa Banco de Dados
        db.init();

        this.vacancies = db.get("tuicial_vacancies");
        
        // Estado Geral
        this.currentView = "vagas"; // vagas, chat, admin
        this.activeFilterDept = "Todos";
        this.activeJobId = null;

        // Estado do Chat Ativo
        this.activeThreadId = null;
        this.chatStep = "WELCOME"; // WELCOME, ASK_EMAIL, ASK_PHONE, ASK_RESUME, CONFLICT_RESOLUTION, SCREENING_1, SCREENING_2, COMPLETE
        this.chatData = {
            name: "",
            email: "",
            phone: "",
            cvName: "",
            cvEmail: "",
            cvPhone: "",
            cvSkills: [],
            cvExperience: "",
            screeningAnswers: []
        };

        // Estado do RH Admin
        this.isRhLoggedIn = false;
        this.activeAdminTab = "overview";
        this.selectedCandidateId = null;
        this.selectedCandidateThreadId = null;

        // Elementos DOM importantes
        this.initDOMElements();

        // Bindings
        this.handleResize = this.handleResize.bind(this);
    }

    initDOMElements() {
        // Views
        this.viewVagas = document.getElementById("view-vagas");
        this.viewChat = document.getElementById("view-chat");
        this.viewAdmin = document.getElementById("view-admin");

        // Links de Navegação
        this.navVagas = document.getElementById("nav-vagas");
        this.navChat = document.getElementById("nav-chat");
        this.navAdmin = document.getElementById("nav-admin");

        // Chatbot Elements
        this.chatMessages = document.getElementById("chat-messages");
        this.chatInput = document.getElementById("chat-user-input");
        this.botTyping = document.getElementById("bot-typing");
        this.interactivePanel = document.getElementById("interactive-panel");
        this.uploadZone = document.getElementById("upload-zone");
        this.candidateThreadsList = document.getElementById("candidate-threads-list");

        // Dashboard RH
        this.adminLoginCard = document.getElementById("admin-login-card");
        this.adminDashboardView = document.getElementById("admin-dashboard-view");
        this.adminFilterVacancy = document.getElementById("admin-filter-vacancy");
        this.adminCandidatesList = document.getElementById("admin-candidates-list");
        this.adminEmptyDetail = document.getElementById("admin-empty-detail");
        this.adminActiveDetail = document.getElementById("admin-active-detail");
    }

    // Inicialização da UI após carregamento do DOM
    init() {
        this.renderJobsGrid();
        this.setupDragAndDrop();
    }

    // NAVEGAÇÃO DE PÁGINAS (VIRTUAL ROUTING SPA)
    navigateTo(viewName) {
        this.currentView = viewName;
        
        // Esconde todas as views
        this.viewVagas.classList.remove("active");
        this.viewChat.classList.remove("active");
        this.viewAdmin.classList.remove("active");

        // Remove active dos links
        this.navVagas.classList.remove("active");
        this.navChat.classList.remove("active");
        this.navAdmin.classList.remove("active");

        if (viewName === "vagas") {
            this.viewVagas.classList.add("active");
            this.navVagas.classList.add("active");
            this.renderJobsGrid();
        } 
        else if (viewName === "chat") {
            this.viewChat.classList.add("active");
            this.navChat.classList.add("active");
            this.navChat.style.display = "block";
            this.renderCandidateThreadsSidebar();
        } 
        else if (viewName === "admin") {
            this.viewAdmin.classList.add("active");
            this.navAdmin.classList.add("active");
            
            if (this.isRhLoggedIn) {
                this.adminLoginCard.style.display = "none";
                this.adminDashboardView.style.display = "grid";
                this.renderRHDashboard();
            } else {
                this.adminLoginCard.style.display = "block";
                this.adminDashboardView.style.display = "none";
            }
        }

        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // --- MÓDULO 1: PORTAL DE VAGAS ---
    setDepartmentFilter(dept) {
        this.activeFilterDept = dept;
        
        // Atualiza botões
        const tabs = document.querySelectorAll("#filter-departments .filter-tab");
        tabs.forEach(tab => {
            if (tab.innerText === dept || (dept === "Todos" && tab.innerText === "Todos")) {
                tab.classList.add("active");
            } else {
                tab.classList.remove("active");
            }
        });

        this.renderJobsGrid();
    }

    filterJobs() {
        this.renderJobsGrid();
    }

    renderJobsGrid() {
        const query = document.getElementById("jobs-search-input").value.toLowerCase();
        const container = document.getElementById("jobs-list");
        container.innerHTML = "";

        const filtered = this.vacancies.filter(job => {
            const matchesQuery = job.title.toLowerCase().includes(query) || job.shortDesc.toLowerCase().includes(query);
            
            let matchesDept = true;
            if (this.activeFilterDept !== "Todos") {
                matchesDept = job.department === this.activeFilterDept;
            }

            return matchesQuery && matchesDept;
        });

        if (filtered.length === 0) {
            container.innerHTML = `
                <div class="empty-state-message" style="grid-column: 1 / -1;">
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                    <h5>Nenhuma vaga encontrada</h5>
                    <p>Tente ajustar sua pesquisa de texto ou selecione outra categoria.</p>
                </div>
            `;
            return;
        }

        filtered.forEach(job => {
            const card = document.createElement("div");
            card.className = "job-card";
            
            let deptClass = "tech";
            if (job.department === "Administrativo & RH") deptClass = "adm";

            card.innerHTML = `
                <span class="job-area-badge ${deptClass}">${job.department}</span>
                <h3>${job.title}</h3>
                <div class="job-meta">
                    <div class="job-meta-item">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a8 8 0 0 0-8 8c0 5.25 8 12 8 12s8-6.75 8-12a8 8 0 0 0-8-8z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                        ${job.location}
                    </div>
                    <div class="job-meta-item">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>
                        ${job.type}
                    </div>
                </div>
                <p class="job-desc-short">${job.shortDesc}</p>
                <button class="btn-primary" onclick="app.startCandidacy('${job.id}')">
                    Candidatar-se via Chat
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                </button>
            `;
            container.appendChild(card);
        });
    }

    // --- MÓDULO 2: CHATBOT WORKSPACE & DIÁLOGOS DE IA ---
    
    // Inicia uma candidatura para a vaga clicada
    startCandidacy(jobId) {
        this.activeJobId = jobId;
        const job = this.vacancies.find(j => j.id === jobId);

        // Renderiza detalhes da vaga no painel lateral do chat
        const jobInfoContainer = document.getElementById("chat-job-info");
        
        let bulletsHtml = job.requirements.map(req => `<li>${req}</li>`).join("");

        jobInfoContainer.innerHTML = `
            <h4>${job.title}</h4>
            <div class="salary">${job.salary}</div>
            <ul class="chat-job-bullets">
                <li><strong>Local:</strong> ${job.location}</li>
                <li><strong>Tipo:</strong> ${job.type}</li>
                ${bulletsHtml}
            </ul>
        `;

        // Verifica se já existe uma thread para essa vaga no localStorage deste navegador
        const threads = db.get("tuicial_threads") || [];
        // Filtramos threads com candidateId provisório do navegador "candidato-atual"
        let existingThread = threads.find(t => t.vacancyId === jobId && t.candidateId === "candidato-atual");

        if (existingThread) {
            // Retoma thread existente
            this.activeThreadId = existingThread.threadId;
            this.navigateTo("chat");
            this.renderActiveMessages(existingThread.messages);
            
            // Define o passo atual baseado nas mensagens
            this.determineChatStepFromMessages(existingThread.messages);
        } else {
            // Cria uma nova thread limpa
            this.activeThreadId = `thread-candidato-atual-${jobId}`;
            this.chatStep = "WELCOME";
            this.chatData = {
                name: "",
                email: "",
                phone: "",
                cvName: "",
                cvEmail: "",
                cvPhone: "",
                cvSkills: [],
                cvExperience: "",
                screeningAnswers: []
            };

            const newThread = {
                threadId: this.activeThreadId,
                candidateId: "candidato-atual",
                vacancyId: jobId,
                status: "Pendente",
                messages: []
            };

            threads.push(newThread);
            db.set("tuicial_threads", threads);

            this.navigateTo("chat");
            this.renderActiveMessages([]);
            
            // Dispara boas-vindas do robô
            this.triggerBotWelcome(job.title);
        }
    }

    determineChatStepFromMessages(messages) {
        // Lógica simples para descobrir onde paramos
        const botMessages = messages.filter(m => m.sender === "bot");
        const userMessages = messages.filter(m => m.sender === "user");

        // Recupera dados já informados
        const nameMsgIdx = botMessages.findIndex(m => m.text.includes("qual é o seu nome completo?"));
        if (nameMsgIdx !== -1 && userMessages[nameMsgIdx]) {
            this.chatData.name = userMessages[nameMsgIdx].text;
        }

        const emailMsgIdx = botMessages.findIndex(m => m.text.includes("me informe o seu e-mail"));
        if (emailMsgIdx !== -1 && userMessages[emailMsgIdx]) {
            this.chatData.email = userMessages[emailMsgIdx].text;
        }

        const phoneMsgIdx = botMessages.findIndex(m => m.text.includes("seu telefone com DDD?"));
        if (phoneMsgIdx !== -1 && userMessages[phoneMsgIdx]) {
            this.chatData.phone = userMessages[phoneMsgIdx].text;
        }

        // Verifica se já enviou currículo
        const hasResume = messages.some(m => m.text.includes("Currículo '") && m.text.includes("carregado"));
        const validatedResume = messages.some(m => m.text.includes("dados do currículo coincidem") || m.text.includes("Dados de contato consolidados"));

        if (!this.chatData.name) {
            this.chatStep = "WELCOME";
        } else if (!this.chatData.email) {
            this.chatStep = "ASK_EMAIL";
        } else if (!this.chatData.phone) {
            this.chatStep = "ASK_PHONE";
        } else if (!hasResume) {
            this.chatStep = "ASK_RESUME";
            this.uploadZone.style.display = "block";
        } else if (hasResume && !validatedResume) {
            // Divergência simulada não resolvida
            this.chatStep = "CONFLICT_RESOLUTION";
            // Recria dados fictícios do currículo para resolver
            this.simulateResumeDataExtraction(this.chatData.cvName || "curriculo_atualizado.pdf");
        } else {
            // Checa perguntas de triagem respondidas
            const job = this.vacancies.find(j => j.id === this.activeJobId);
            const q1Text = job.screeningQuestions[0];
            const q2Text = job.screeningQuestions[1];

            const askedQ1 = botMessages.some(m => m.text.includes(q1Text));
            const answeredQ1 = userMessages.some((m, idx) => {
                const prevBot = botMessages.find(bm => bm.text.includes(q1Text));
                return prevBot && messages.indexOf(m) > messages.indexOf(prevBot);
            });

            const askedQ2 = botMessages.some(m => m.text.includes(q2Text));
            const answeredQ2 = userMessages.some((m, idx) => {
                const prevBot = botMessages.find(bm => bm.text.includes(q2Text));
                return prevBot && messages.indexOf(m) > messages.indexOf(prevBot);
            });

            if (!askedQ1 || !answeredQ1) {
                this.chatStep = "SCREENING_1";
            } else if (!askedQ2 || !answeredQ2) {
                this.chatStep = "SCREENING_2";
            } else {
                this.chatStep = "COMPLETE";
            }
        }

        // Esconde ou mostra painel de upload
        if (this.chatStep === "ASK_RESUME") {
            this.uploadZone.style.display = "block";
        } else {
            this.uploadZone.style.display = "none";
        }
    }

    renderActiveMessages(messages) {
        this.chatMessages.innerHTML = "";
        messages.forEach(msg => {
            const row = document.createElement("div");
            row.className = `chat-bubble-row ${msg.sender}`;
            
            // Checa se a mensagem é um card de análise especial de currículo
            if (msg.text.startsWith("CARD_ANALYSIS:")) {
                const jsonText = msg.text.replace("CARD_ANALYSIS:", "");
                const data = JSON.parse(jsonText);
                row.innerHTML = this.getCVAnalysisCardHTML(data);
            } else {
                row.innerHTML = `<div class="message-bubble">${msg.text}</div>`;
            }
            this.chatMessages.appendChild(row);
        });

        // Rola até o final
        setTimeout(() => {
            this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
        }, 100);
    }

    addMessageToThread(sender, text) {
        const threads = db.get("tuicial_threads") || [];
        const thread = threads.find(t => t.threadId === this.activeThreadId);
        
        if (thread) {
            thread.messages.push({ sender, text });
            db.set("tuicial_threads", threads);
            
            // Renderiza na UI
            const row = document.createElement("div");
            row.className = `chat-bubble-row ${sender}`;
            if (text.startsWith("CARD_ANALYSIS:")) {
                const jsonText = text.replace("CARD_ANALYSIS:", "");
                const data = JSON.parse(jsonText);
                row.innerHTML = this.getCVAnalysisCardHTML(data);
            } else {
                row.innerHTML = `<div class="message-bubble">${text}</div>`;
            }
            this.chatMessages.appendChild(row);
            
            // Rola chat
            this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
        }
    }

    getCVAnalysisCardHTML(data) {
        const diffEmailClass = data.emailsDiffer ? "warning-highlight" : "";
        const diffPhoneClass = data.phonesDiffer ? "warning-highlight" : "";

        return `
            <div class="cv-analysis-card">
                <h5>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
                    Resultado da Extração IA: ${data.filename}
                </h5>
                <div class="cv-extracted-data">
                    <div class="extracted-item">
                        <span class="extracted-label">Nome:</span>
                        <span class="extracted-val">${data.name}</span>
                    </div>
                    <div class="extracted-item">
                        <span class="extracted-label">E-mail Extraído:</span>
                        <span class="extracted-val ${diffEmailClass}">${data.email}</span>
                    </div>
                    <div class="extracted-item">
                        <span class="extracted-label">Telefone Extraído:</span>
                        <span class="extracted-val ${diffPhoneClass}">${data.phone}</span>
                    </div>
                    <div class="extracted-item">
                        <span class="extracted-label">Experiência:</span>
                        <span class="extracted-val">${data.experience}</span>
                    </div>
                    <div class="extracted-item" style="border-bottom: none;">
                        <span class="extracted-label">Habilidades:</span>
                        <span class="extracted-val" style="text-align: right; font-size:11px; max-width: 60%;">${data.skills.join(", ")}</span>
                    </div>
                </div>
            </div>
        `;
    }

    // BOT ACTIONS - SIMULAÇÕES COM DELAY
    simulateTyping(show) {
        if (show) {
            this.botTyping.style.display = "inline-flex";
            this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
        } else {
            this.botTyping.style.display = "none";
        }
    }

    botSpeak(text, nextStep = null, delayMs = 1200) {
        this.simulateTyping(true);
        setTimeout(() => {
            this.simulateTyping(false);
            this.addMessageToThread("bot", text);
            if (nextStep) {
                this.chatStep = nextStep;
                // Exibe painel de upload quando apropriado
                if (nextStep === "ASK_RESUME") {
                    this.uploadZone.style.display = "block";
                } else {
                    this.uploadZone.style.display = "none";
                }
            }
        }, delayMs);
    }

    triggerBotWelcome(jobTitle) {
        this.botSpeak(
            `Olá! Seja muito bem-vindo ao portal de carreiras da **TUICIAL**. Eu sou o Assistente IA de Recrutamento. 👋`,
            null,
            800
        );
        setTimeout(() => {
            this.botSpeak(
                `Estou super animado em conhecer mais sobre você e apoiar a sua candidatura para a vaga de **${jobTitle}**!`,
                null,
                1000
            );
        }, 900);
        setTimeout(() => {
            this.botSpeak(
                `Para darmos início ao nosso processo seletivo rápido, qual é o seu **nome completo**?`,
                "ASK_EMAIL",
                1200
            );
        }, 2000);
    }

    // ENVIO DE MENSAGENS PELO CANDIDATO
    sendChatMessage() {
        const text = this.chatInput.value.trim();
        if (!text) return;

        this.chatInput.value = "";
        this.addMessageToThread("user", text);

        // Lógica de Diálogo
        switch (this.chatStep) {
            case "ASK_EMAIL":
                this.chatData.name = text;
                this.botSpeak(
                    `Prazer em te conhecer, **${text}**! Agora, por favor, me diga o seu **e-mail principal** de contato.`,
                    "ASK_PHONE"
                );
                break;

            case "ASK_PHONE":
                // Validação de email básica
                if (!text.includes("@") || !text.includes(".")) {
                    this.botSpeak(
                        `Hum, me parece que esse e-mail não é válido. Por favor, me envie um e-mail válido (exemplo: nome@email.com).`,
                        "ASK_PHONE"
                    );
                    break;
                }
                this.chatData.email = text;
                this.botSpeak(
                    `Perfeito! Anotei o e-mail: *${text}*. Agora, qual é o seu **telefone/WhatsApp** com DDD?`,
                    "ASK_RESUME"
                );
                break;

            case "ASK_RESUME":
                this.chatData.phone = text;
                this.botSpeak(
                    `Maravilhoso! Contato salvo com sucesso. 📞`,
                    null,
                    800
                );
                setTimeout(() => {
                    this.botSpeak(
                        `Agora, por gentileza, faça o **upload do seu currículo** (PDF, Word ou TXT). Você pode arrastar o arquivo na área pontilhada abaixo ou clicar no ícone de clipe de papel!`,
                        "ASK_RESUME", // Continua esperando currículo
                        1000
                    );
                }, 900);
                break;

            case "CONFLICT_RESOLUTION":
                this.botSpeak(
                    `Por favor, utilize os botões interativos acima para resolvermos a divergência dos dados de contato do currículo antes de prosseguirmos!`,
                    "CONFLICT_RESOLUTION"
                );
                break;

            case "SCREENING_1":
                this.chatData.screeningAnswers.push({ question: 1, answer: text });
                const job = this.vacancies.find(j => j.id === this.activeJobId);
                this.botSpeak(
                    `Ótima resposta! Muito obrigado pela explicação. Vamos para a última pergunta de triagem:`,
                    null,
                    800
                );
                setTimeout(() => {
                    this.botSpeak(
                        job.screeningQuestions[1],
                        "SCREENING_2",
                        1200
                    );
                }, 900);
                break;

            case "SCREENING_2":
                this.chatData.screeningAnswers.push({ question: 2, answer: text });
                this.botSpeak(
                    `Excelente! Recebi todas as respostas para a triagem.`,
                    null,
                    800
                );
                
                // FINALIZA E POPULA O BANCO DE DADOS OFICIAL!
                setTimeout(() => {
                    this.finalizeCandidateCandidacy();
                }, 1000);
                break;

            case "COMPLETE":
                this.botSpeak(
                    `Sua candidatura para esta vaga já foi concluída e enviada ao RH! Caso queira se candidatar a outras oportunidades, você pode voltar à lista de vagas.`,
                    "COMPLETE"
                );
                break;
        }
    }

    // UPLOAD E PARSING DE CURRÍCULO
    setupDragAndDrop() {
        const zone = this.uploadZone;

        ['dragenter', 'dragover'].forEach(eventName => {
            zone.addEventListener(eventName, (e) => {
                e.preventDefault();
                zone.classList.add('dragover');
            }, false);
        });

        ['dragleave', 'drop'].forEach(eventName => {
            zone.addEventListener(eventName, (e) => {
                e.preventDefault();
                zone.classList.remove('dragover');
            }, false);
        });

        zone.addEventListener('drop', (e) => {
            const dt = e.dataTransfer;
            const files = dt.files;
            if (files.length > 0) {
                this.processResumeFile(files[0]);
            }
        }, false);
    }

    handleResumeUpload(event) {
        const file = event.target.files[0];
        if (file) {
            this.processResumeFile(file);
        }
    }

    processResumeFile(file) {
        if (this.chatStep !== "ASK_RESUME") {
            this.botSpeak(`Neste momento da conversa não é necessário o upload do currículo. Obrigado!`);
            return;
        }

        this.chatData.cvName = file.name;
        this.uploadZone.style.display = "none";

        // Animação de processamento IA
        this.botSpeak(`📄 Recebi seu arquivo **${file.name}**. Estou ativando nossa IA Lovable de extração de dados para analisá-lo, só um instante... 🤖⚙️`, null, 600);

        this.simulateTyping(true);

        setTimeout(() => {
            this.simulateTyping(false);
            
            // Simula Extração
            const extracted = this.simulateResumeDataExtraction(file.name);
            
            // Adiciona o card de análise IA especial no chat
            this.addMessageToThread("bot", `CARD_ANALYSIS:${JSON.stringify(extracted)}`);

            // EXECUTA REGRA CRÍTICA: Validação de divergências
            setTimeout(() => {
                this.validateExtractedData(extracted);
            }, 1000);

        }, 3000);
    }

    // Simula a leitura e extração de dados baseados na vaga de interesse
    simulateResumeDataExtraction(filename) {
        const job = this.vacancies.find(j => j.id === this.activeJobId);
        
        let skills = [];
        let exp = "2 anos de experiência";
        
        if (job.id === "vaga-1") {
            skills = ["Conciliação Bancária", "Faturamento", "Excel", "Controle de Cobrança", "Emissão de Boletos"];
            exp = "2 anos atuando em setor financeiro";
        } else if (job.id === "vaga-2") {
            skills = ["Paletização", "Abastecimento de Máquinas", "Inspeção Visual", "Trabalho em Equipe", "Rotina Industrial"];
            exp = "1.5 anos em linha de produção gráfica";
        } else if (job.id === "vaga-3") {
            skills = ["Adobe Illustrator", "Adobe Photoshop", "InDesign", "Desenvolvimento de Embalagens", "Mockups"];
            exp = "1 ano de portfólio acadêmico e freelances";
        } else if (job.id === "vaga-4") {
            skills = ["Fechamento de Arquivos PDF", "Preflight", "Imposição Eletrônica", "Heidelberg Prinect", "Color Management"];
            exp = "4 anos atuando em birô de pré-impressão";
        } else {
            skills = ["Triagem Comportamental", "Recrutamento & Seleção", "Subsistemas de RH", "Onboarding", "Psicologia Organizacional"];
            exp = "3 anos atuando como Analista de RH";
        }

        // Criamos intencionalmente emails/tels divergentes para testar a validação requisitada
        // Email: adiciona ".cv" ou usa um provedor ligeiramente diferente
        const cleanName = this.chatData.name.toLowerCase().replace(/\s+/g, '.');
        const cvEmail = `${cleanName}.cv@gmail.com`;
        
        // Telefone: altera o DDD ou os dígitos finais
        const cvPhone = "(11) 98765-4321"; 

        this.chatData.cvEmail = cvEmail;
        this.chatData.cvPhone = cvPhone;
        this.chatData.cvSkills = skills;
        this.chatData.cvExperience = exp;

        return {
            filename: filename,
            name: this.chatData.name,
            email: cvEmail,
            phone: cvPhone,
            experience: exp,
            skills: skills,
            emailsDiffer: cvEmail.toLowerCase() !== this.chatData.email.toLowerCase(),
            phonesDiffer: cvPhone !== this.chatData.phone
        };
    }

    validateExtractedData(extracted) {
        const emailsDiffer = extracted.emailsDiffer;
        const phonesDiffer = extracted.phonesDiffer;

        if (emailsDiffer || phonesDiffer) {
            // Há divergência de dados
            this.chatStep = "CONFLICT_RESOLUTION";
            
            let messageText = `Notei que as informações de contato no arquivo do seu currículo são um pouco **diferentes** das que você me passou no chat agora há pouco:\n\n`;
            
            if (emailsDiffer) {
                messageText += `• **E-mail no Chat:** ${this.chatData.email}\n• **E-mail no Currículo:** ${extracted.email}\n\n`;
            }
            if (phonesDiffer) {
                messageText += `• **Telefone no Chat:** ${this.chatData.phone}\n• **Telefone no Currículo:** ${extracted.phone}\n\n`;
            }

            messageText += `Para mantermos o seu cadastro 100% correto no nosso banco de dados, qual informação você deseja que eu considere como principal?`;

            this.botSpeak(messageText, null, 1200);

            // Abre o Painel Interativo de Botões de Resposta Rápida
            setTimeout(() => {
                this.renderInteractiveConflictPanel(extracted);
            }, 2000);

        } else {
            // Sem divergência
            this.botSpeak(`Que ótimo! As informações de contato extraídas do seu currículo conferem perfeitamente com os dados informados anteriormente.`, null, 1000);
            
            setTimeout(() => {
                this.startScreeningPhase();
            }, 2000);
        }
    }

    renderInteractiveConflictPanel(extracted) {
        this.interactivePanel.innerHTML = `
            <div class="interactive-panel-title">⚠️ Decisão sobre Contato</div>
            <div class="interactive-buttons">
                <button class="btn-interactive primary-action" onclick="app.resolveContactConflict('chat')">
                    Manter Contatos do Chat
                </button>
                <button class="btn-interactive" onclick="app.resolveContactConflict('cv')">
                    Usar Contatos do Currículo
                </button>
            </div>
        `;
        this.interactivePanel.style.display = "flex";
        this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
    }

    resolveContactConflict(choice) {
        // Oculta painel de botões
        this.interactivePanel.style.display = "none";
        this.interactivePanel.innerHTML = "";

        if (choice === 'chat') {
            this.addMessageToThread("user", "Prefiro manter as informações que digitei no chat.");
            
            this.botSpeak(`Entendido! Manteremos o e-mail **${this.chatData.email}** e o telefone **${this.chatData.phone}** no seu cadastro oficial.`, null, 1000);
        } else {
            this.addMessageToThread("user", "Pode atualizar os dados usando as informações do meu currículo.");
            
            // Sobrescreve dados finais do contato com os extraídos do currículo
            this.chatData.email = this.chatData.cvEmail;
            this.chatData.phone = this.chatData.cvPhone;

            this.botSpeak(`Perfeito! Atualizei seu cadastro principal com o e-mail **${this.chatData.email}** e o telefone **${this.chatData.phone}** extraídos do arquivo.`, null, 1000);
        }

        // Segue para a triagem técnica
        setTimeout(() => {
            this.startScreeningPhase();
        }, 2200);
    }

    startScreeningPhase() {
        const job = this.vacancies.find(j => j.id === this.activeJobId);
        
        this.botSpeak(`Tudo pronto na primeira etapa! Agora entraremos em uma rápida fase de pré-seleção técnica automática conduzida pela IA.`, null, 1000);
        
        setTimeout(() => {
            this.botSpeak(
                `Tenho 2 perguntas rápidas para você baseadas nos requisitos da vaga. Vamos para a primeira:\n\n**${job.screeningQuestions[0]}**`,
                "SCREENING_1",
                1500
            );
        }, 1800);
    }

    // FINALIZA CANDIDATURA E SALVA NO BANCO OFICIAL
    finalizeCandidateCandidacy() {
        this.chatStep = "COMPLETE";

        // Cria o registro unificado do candidato no localStorage
        const candidates = db.get("tuicial_candidates") || [];
        const threads = db.get("tuicial_threads") || [];

        // Verifica se o candidato de e-mail já existe
        let candObj = candidates.find(c => c.email.toLowerCase() === this.chatData.email.toLowerCase());

        if (!candObj) {
            // Cria novo
            const newId = `cand-${Date.now()}`;
            candObj = {
                id: newId,
                name: this.chatData.name,
                email: this.chatData.email,
                phone: this.chatData.phone,
                resumeData: {
                    filename: this.chatData.cvName,
                    experience: this.chatData.cvExperience,
                    skills: this.chatData.cvSkills
                }
            };
            candidates.push(candObj);
            db.set("tuicial_candidates", candidates);
        } else {
            // Atualiza existente com novos dados/currículos se for o caso
            candObj.name = this.chatData.name;
            candObj.phone = this.chatData.phone;
            candObj.resumeData = {
                filename: this.chatData.cvName,
                experience: this.chatData.cvExperience,
                skills: this.chatData.cvSkills
            };
            db.set("tuicial_candidates", candidates);
        }

        // Atualiza a thread com o ID final do candidato e status atualizado
        const activeThread = threads.find(t => t.threadId === this.activeThreadId);
        if (activeThread) {
            activeThread.candidateId = candObj.id;
            activeThread.status = "Pendente";
            
            // Adiciona a mensagem conclusiva
            activeThread.messages.push({
                sender: "bot",
                text: `Excelente, concluímos a entrevista! Coletei todas as informações de que preciso para seu perfil da vaga de **${this.vacancies.find(v => v.id === this.activeJobId).title}**.`
            });
            activeThread.messages.push({
                sender: "bot",
                text: `Seus dados unificados de cadastro, respostas do chat e o currículo estão salvos no nosso banco de dados. Nosso time de RH da **TUICIAL** vai avaliar os dados e te daremos um retorno por e-mail ou WhatsApp muito em breve.`
            });
            activeThread.messages.push({
                sender: "bot",
                text: `Muito obrigado pelo seu tempo e boa sorte! Tecnologia para crescer! 🚀`
            });

            db.set("tuicial_threads", threads);
        }

        // Renderiza as mensagens conclusivas na tela
        this.renderActiveMessages(activeThread.messages);

        // Atualiza a barra lateral
        this.renderCandidateThreadsSidebar();
    }

    renderCandidateThreadsSidebar() {
        const threads = db.get("tuicial_threads") || [];
        // Filtra threads "candidato-atual" ou as threads finais criadas neste navegador
        const myThreads = threads.filter(t => t.candidateId === "candidato-atual" || t.threadId.includes("candidato-atual"));
        
        this.candidateThreadsList.innerHTML = "";

        if (myThreads.length === 0) {
            this.candidateThreadsList.innerHTML = `<div class="threads-desc" style="font-style: italic;">Nenhuma conversa ativa no momento.</div>`;
            return;
        }

        myThreads.forEach(t => {
            const job = this.vacancies.find(v => v.id === t.vacancyId);
            if (!job) return;

            const activeClass = t.threadId === this.activeThreadId ? "active" : "";
            
            const item = document.createElement("div");
            item.className = `thread-item ${activeClass}`;
            item.onclick = () => app.switchActiveThread(t.threadId, t.vacancyId);
            
            let statusText = "Pendente";
            if (t.status === "Aprovado") statusText = "Aprovado";
            if (t.status === "Reprovado") statusText = "Reprovado";

            let badgeClass = "pendente";
            if (t.status === "Aprovado") badgeClass = "aprovado";
            if (t.status === "Reprovado") badgeClass = "reprovado";

            item.innerHTML = `
                <div class="thread-item-info">
                    <h5>${job.title}</h5>
                    <span>${job.department}</span>
                </div>
                <span class="status-badge ${badgeClass}">${statusText}</span>
            `;
            this.candidateThreadsList.appendChild(item);
        });
    }

    switchActiveThread(threadId, vacancyId) {
        this.activeThreadId = threadId;
        this.activeJobId = vacancyId;
        const threads = db.get("tuicial_threads") || [];
        const thread = threads.find(t => t.threadId === threadId);

        // Atualiza UI detalhes
        const job = this.vacancies.find(j => j.id === vacancyId);
        const jobInfoContainer = document.getElementById("chat-job-info");
        let bulletsHtml = job.requirements.map(req => `<li>${req}</li>`).join("");
        jobInfoContainer.innerHTML = `
            <h4>${job.title}</h4>
            <div class="salary">${job.salary}</div>
            <ul class="chat-job-bullets">
                <li><strong>Local:</strong> ${job.location}</li>
                <li><strong>Tipo:</strong> ${job.type}</li>
                ${bulletsHtml}
            </ul>
        `;

        this.renderCandidateThreadsSidebar();
        this.renderActiveMessages(thread.messages);
        this.determineChatStepFromMessages(thread.messages);
    }


    // --- MÓDULO 3: PAINEL ADMINISTRATIVO DE RH ---

    handleRHLogin() {
        const user = document.getElementById("login-user").value.trim();
        const pass = document.getElementById("login-pass").value.trim();
        const errorMsg = document.getElementById("login-error-msg");

        if (user === "admin" && pass === "tuicial123") {
            errorMsg.style.display = "none";
            this.isRhLoggedIn = true;
            this.adminLoginCard.style.display = "none";
            this.adminDashboardView.style.display = "grid";
            this.renderRHDashboard();
        } else {
            errorMsg.style.display = "block";
        }
    }

    handleRHLogout() {
        this.isRhLoggedIn = false;
        this.adminLoginCard.style.display = "block";
        this.adminDashboardView.style.display = "none";
        this.navigateTo("vagas");
    }

    setAdminTab(tabName) {
        this.activeAdminTab = tabName;
        
        // Alterna abas
        const tabs = document.querySelectorAll(".admin-nav-item");
        tabs.forEach(tab => {
            if (tab.id === `btn-admin-tab-${tabName}`) {
                tab.classList.add("active");
            } else {
                tab.classList.remove("active");
            }
        });

        // Alterna conteúdos
        document.getElementById("admin-tab-overview").classList.remove("active");
        document.getElementById("admin-tab-candidates").classList.remove("active");
        
        document.getElementById(`admin-tab-${tabName}`).classList.add("active");

        if (tabName === "overview") {
            this.renderRHDashboard();
        } else if (tabName === "candidates") {
            this.populateRHPagingVacancyDropdown();
            this.renderCandidatesTab();
        }
    }

    // Renderiza a Tab 1: Visão Geral com Métricas e Gráficos
    renderRHDashboard() {
        const candidates = db.get("tuicial_candidates") || [];
        const threads = db.get("tuicial_threads") || [];

        // Métricas Rápidas
        document.getElementById("stat-total-candidates").innerText = candidates.length;
        document.getElementById("stat-active-threads").innerText = threads.length;
        
        const countCV = candidates.filter(c => c.resumeData && c.resumeData.filename).length;
        document.getElementById("stat-resumes-uploaded").innerText = countCV;

        const approvedCount = threads.filter(t => t.status === "Aprovado").length;
        const totalScreened = threads.filter(t => t.status !== "Pendente").length;
        const rate = totalScreened > 0 ? Math.round((approvedCount / threads.length) * 100) : 0;
        document.getElementById("stat-interview-rate").innerText = `${rate}%`;

        // Distribuição de Candidatos por Vaga
        const distribContainer = document.getElementById("admin-vacancy-stats");
        distribContainer.innerHTML = "";

        this.vacancies.forEach(job => {
            const countForJob = threads.filter(t => t.vacancyId === job.id).length;
            const percentage = threads.length > 0 ? (countForJob / threads.length) * 100 : 0;

            const item = document.createElement("div");
            item.className = "vacancy-stat-item";
            item.innerHTML = `
                <div class="vacancy-stat-header">
                    <span>${job.title}</span>
                    <span class="vacancy-stat-count">${countForJob} cand.</span>
                </div>
                <div class="progress-bar-bg">
                    <div class="progress-bar-fill" style="width: ${percentage}%"></div>
                </div>
            `;
            distribContainer.appendChild(item);
        });

        // Candidatos Recentes
        const recentContainer = document.getElementById("admin-recent-candidates");
        recentContainer.innerHTML = "";

        // Ordena threads invertido
        const recentThreads = [...threads].slice(-4).reverse();

        if (recentThreads.length === 0) {
            recentContainer.innerHTML = `<div class="threads-desc" style="font-style: italic; text-align: center; padding: 20px;">Nenhum candidato cadastrado.</div>`;
            return;
        }

        recentThreads.forEach(t => {
            const cand = candidates.find(c => c.id === t.candidateId) || { name: "Candidato Iniciando", email: "-" };
            const job = this.vacancies.find(v => v.id === t.vacancyId);
            
            let badgeClass = "pendente";
            if (t.status === "Aprovado") badgeClass = "aprovado";
            if (t.status === "Reprovado") badgeClass = "reprovado";

            const item = document.createElement("div");
            item.className = "recent-candidate-item";
            item.innerHTML = `
                <div class="recent-candidate-info">
                    <h6>${cand.name}</h6>
                    <span>${job ? job.title : "Carregando..."}</span>
                </div>
                <span class="status-badge ${badgeClass}">${t.status}</span>
            `;
            recentContainer.appendChild(item);
        });
    }

    populateRHPagingVacancyDropdown() {
        const select = this.adminFilterVacancy;
        select.innerHTML = `<option value="Todas">Todas as Vagas</option>`;
        
        this.vacancies.forEach(job => {
            const opt = document.createElement("option");
            opt.value = job.id;
            opt.innerText = job.title;
            select.appendChild(opt);
        });
    }

    // Renderiza a Tab 2: Candidatos Segmentados com detalhe e revisão de chat
    renderCandidatesTab() {
        const selectedJobFilter = this.adminFilterVacancy.value;
        const candidates = db.get("tuicial_candidates") || [];
        const threads = db.get("tuicial_threads") || [];

        const listContainer = this.adminCandidatesList;
        listContainer.innerHTML = "";

        // Filtra threads
        const filteredThreads = threads.filter(t => {
            if (selectedJobFilter !== "Todas") {
                return t.vacancyId === selectedJobFilter;
            }
            return true;
        });

        document.getElementById("candidates-count-info").innerText = `Total: ${filteredThreads.length} inscrição(ões)`;

        if (filteredThreads.length === 0) {
            listContainer.innerHTML = `
                <div class="empty-state-message" style="padding: 30px;">
                    <h5>Sem registros</h5>
                    <p>Nenhuma candidatura encontrada para os filtros selecionados.</p>
                </div>
            `;
            this.hideRHCandidateDetail();
            return;
        }

        filteredThreads.forEach(t => {
            const cand = candidates.find(c => c.id === t.candidateId) || {
                name: "Sem nome (Chat incompleto)",
                email: "não coletado",
                phone: "não coletado",
                resumeData: { filename: "" }
            };
            const job = this.vacancies.find(v => v.id === t.vacancyId);

            const card = document.createElement("div");
            const activeClass = this.selectedCandidateThreadId === t.threadId ? "active" : "";
            card.className = `admin-cand-card ${activeClass}`;
            card.onclick = () => app.selectRHCandidate(cand.id, t.threadId);

            let statusText = t.status;
            let badgeClass = "pendente";
            if (t.status === "Aprovado") badgeClass = "aprovado";
            if (t.status === "Reprovado") badgeClass = "reprovado";

            card.innerHTML = `
                <div class="admin-cand-header">
                    <span class="admin-cand-name">${cand.name}</span>
                    <span class="status-badge ${badgeClass}">${statusText}</span>
                </div>
                <div class="admin-cand-job">${job ? job.title : "Carregando..."}</div>
                <div class="admin-cand-meta">
                    <span>${cand.email}</span>
                    <span>${cand.resumeData && cand.resumeData.filename ? "📄 Currículo" : "⚠️ Sem CV"}</span>
                </div>
            `;
            listContainer.appendChild(card);
        });

        // Caso exista um selecionado, re-renderiza o detalhe
        if (this.selectedCandidateThreadId) {
            const activeTh = filteredThreads.find(t => t.threadId === this.selectedCandidateThreadId);
            if (activeTh) {
                this.selectRHCandidate(activeTh.candidateId, activeTh.threadId);
            } else {
                this.hideRHCandidateDetail();
            }
        } else {
            this.hideRHCandidateDetail();
        }
    }

    selectRHCandidate(candId, threadId) {
        this.selectedCandidateId = candId;
        this.selectedCandidateThreadId = threadId;

        // Atualiza seleção visual na lista à esquerda
        const cards = document.querySelectorAll(".admin-cand-card");
        cards.forEach(c => c.classList.remove("active"));
        
        // Destaca o card correto
        // Encontra o index do clique
        const threads = db.get("tuicial_threads") || [];
        const threadObj = threads.find(t => t.threadId === threadId);
        const candidates = db.get("tuicial_candidates") || [];
        const candObj = candidates.find(c => c.id === candId) || {
            name: "Candidato Em Progresso",
            email: "N/D",
            phone: "N/D",
            resumeData: { filename: "Nenhum", experience: "Sem dados", skills: [] }
        };
        const job = this.vacancies.find(v => v.id === threadObj.vacancyId);

        // Mostra Ficha
        this.adminEmptyDetail.style.display = "none";
        this.adminActiveDetail.style.display = "block";

        // Preenche dados cadastrais
        document.getElementById("detail-avatar").innerText = candObj.name.substring(0,2).toUpperCase();
        document.getElementById("detail-name").innerText = candObj.name;
        document.getElementById("detail-job-title").innerText = job ? job.title : "Inscrição";
        
        // Status Badge
        const statusBadge = document.getElementById("detail-current-status");
        statusBadge.className = `status-badge ${threadObj.status.toLowerCase()}`;
        statusBadge.innerText = threadObj.status;

        // Contatos do Chat
        document.getElementById("detail-email").innerText = candObj.email;
        document.getElementById("detail-phone").innerText = candObj.phone;

        // Currículo
        const cvFilename = document.getElementById("detail-cv-filename");
        const cvExp = document.getElementById("detail-cv-exp");
        const cvSkills = document.getElementById("detail-cv-skills");

        if (candObj.resumeData && candObj.resumeData.filename) {
            cvFilename.innerText = candObj.resumeData.filename;
            cvFilename.href = "#"; // link visual fictício
            cvExp.innerText = candObj.resumeData.experience;
            
            cvSkills.innerHTML = "";
            candObj.resumeData.skills.forEach(skill => {
                const tag = document.createElement("span");
                tag.className = "tag-skill";
                tag.innerText = skill;
                cvSkills.appendChild(tag);
            });
        } else {
            cvFilename.innerText = "Nenhum arquivo enviado";
            cvFilename.removeAttribute("href");
            cvExp.innerText = "-";
            cvSkills.innerHTML = `<span style="font-style:italic; font-size:12px; color:var(--gray-400);">Nenhuma</span>`;
        }

        // Histórico de Conversa / Thread Review
        const messagesReviewContainer = document.getElementById("detail-thread-messages");
        messagesReviewContainer.innerHTML = "";

        threadObj.messages.forEach(msg => {
            // Ignora o card JSON cru para não poluir a leitura do RH, ou renderiza como aviso
            if (msg.text.startsWith("CARD_ANALYSIS:")) {
                const row = document.createElement("div");
                row.className = "review-row bot";
                row.innerHTML = `<div class="review-bubble" style="background:#eef2f6; border:1px dashed #cbd5e1; font-weight:600; color:#475569;">📄 IA: Extração e confrontação do Currículo finalizada.</div>`;
                messagesReviewContainer.appendChild(row);
                return;
            }

            const row = document.createElement("div");
            row.className = `review-row ${msg.sender}`;
            row.innerHTML = `<div class="review-bubble">${msg.text}</div>`;
            messagesReviewContainer.appendChild(row);
        });

        // Auto scroll da conversa avaliada
        setTimeout(() => {
            messagesReviewContainer.scrollTop = messagesReviewContainer.scrollHeight;
        }, 100);
    }

    hideRHCandidateDetail() {
        this.selectedCandidateId = null;
        this.selectedCandidateThreadId = null;
        this.adminEmptyDetail.style.display = "flex";
        this.adminActiveDetail.style.display = "none";
    }

    updateCandidateStatus(newStatus) {
        if (!this.selectedCandidateThreadId) return;

        const threads = db.get("tuicial_threads") || [];
        const threadObj = threads.find(t => t.threadId === this.selectedCandidateThreadId);

        if (threadObj) {
            threadObj.status = newStatus;
            
            // Adiciona mensagem sistêmica no histórico
            const dateStr = new Date().toLocaleDateString('pt-BR');
            threadObj.messages.push({
                sender: "bot",
                text: `[NOTIFICAÇÃO RH - ${dateStr}]: Status atualizado pelo Gestor para: **${newStatus}**.`
            });

            db.set("tuicial_threads", threads);

            // Toast de sucesso simples
            alert(`Candidato ${newStatus === 'Aprovado' ? 'APROVADO para entrevista!' : 'REPROVADO com sucesso!'}`);

            // Re-renderiza a visualização
            this.renderCandidatesTab();
            this.selectRHCandidate(this.selectedCandidateId, this.selectedCandidateThreadId);
        }
    }

    handleResize() {
        // Correções de layouts responsivos se necessário
    }
}

// INICIALIZA O APP
let app;
document.addEventListener("DOMContentLoaded", () => {
    app = new TuicialApp();
    app.init();
});
