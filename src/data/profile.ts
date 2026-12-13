export type Locale = "pt" | "en";
export const pair = (pt: string, en: string) => ({ pt, en });
export const person = {
  name: "Daniel Dutra de Aguiar",
  email: "danieldutradeaguiar@gmail.com",
  phone: "+55 (24) 99915-1014",
  linkedin: "https://www.linkedin.com/in/danieldutraa",
  github: "https://github.com/DanielDutraa",
  whatsapp: "",
  calendar: "",
  location: pair("Volta Redonda, RJ, Brasil", "Volta Redonda, RJ, Brazil"),
  available: pair("Aberto a oportunidades", "Open to opportunities"),
  bio: pair(
    "Comecei no suporte técnico em 2023. Desde então, estruturei uma área de QA do zero, automatizei testes com Playwright MCP e implantei agentes de IA integrados a sistemas de atendimento.",
    "I started in technical support in 2023. Since then, I’ve built a QA function from scratch, automated tests with Playwright MCP and deployed AI agents alongside customer support systems.",
  ),
};
export const video = { src: "", captions: pair("", ""), poster: "" };
export const resumes = [
  {
    label: "AI Deployment",
    file: pair(
      "Daniel_Dutra_AI_Deployment.pdf",
      "Daniel_Dutra_AI_Deployment_EN.pdf",
    ),
  },
  {
    label: "Quality Assurance",
    file: pair("Daniel_Dutra_QA.pdf", "Daniel_Dutra_QA_EN.pdf"),
  },
];
export const jobs = [
  {
    company: "DraFut",
    logo: "drafut",
    start: "2026-06",
    end: "",
    title: pair(
      "Sócio e Desenvolvedor de Software",
      "Partner & Software Developer",
    ),
    tools: "React, TypeScript, Vite, Firebase, OpenAI Codex, GitHub",
    points: [
      pair(
        "Desenvolvo a primeira versão de uma plataforma web de captação de atletas. Como sócio, participo das decisões de produto, levanto requisitos e priorizo as funcionalidades que entram no MVP.",
        "I’m building the first version of a web platform for athlete recruitment. As a partner, I help make product decisions, gather requirements and prioritize features for the MVP.",
      ),
      pair(
        "Transformo as regras de negócio em formulários, componentes reutilizáveis e fluxos de navegação. Uso React e TypeScript para que as mesmas jornadas funcionem no celular e no computador.",
        "I translate business rules into forms, reusable components and navigation flows. I use React and TypeScript to support the same user journeys on mobile and desktop.",
      ),
      pair(
        "Integro a aplicação ao Firebase para autenticar usuários, gravar e recuperar dados. Valido os campos dos formulários e trato erros de leitura e gravação.",
        "I integrate Firebase for authentication, storage and data retrieval. I validate form inputs and handle errors when the application reads or saves data.",
      ),
      pair(
        "Testo as jornadas completas, reproduzo os problemas encontrados e corrijo o código. Uso o OpenAI Codex na prototipação, na revisão e na depuração, com as alterações versionadas no GitHub.",
        "I test end-to-end user journeys, reproduce issues and fix the underlying code. I use OpenAI Codex for prototyping, code review and debugging, and track changes in GitHub.",
      ),
    ],
  },
  {
    company: "Magnet Customer",
    logo: "magnet",
    start: "2026-03",
    end: "2026-11",
    title: pair("Analista de Suporte e QA / Testes", "Support & QA Analyst"),
    tools:
      "Zendesk, Chrome DevTools, REST, JSON, Codex, Playwright MCP, Make, Google Sheets",
    points: [
      pair(
        "Estruturei sozinho a área de QA de um CRM SaaS usado por escritórios de investimentos. Defini critérios de aceite e organizei cenários de testes manuais e automatizados, incluindo testes funcionais, exploratórios, de regressão e ponta a ponta.",
        "I set up the QA function from scratch for a SaaS CRM used by investment firms. I defined acceptance criteria and organized manual and automated testing across functional, exploratory, regression and end-to-end scenarios.",
      ),
      pair(
        "Criei o Magnet QA Agent com Codex e Playwright MCP para validar fluxos e coletar evidências. Organizei uma base de conhecimento, instruções especializadas por tarefa e uma sequência de execução para que o agente seguisse os mesmos passos em cada validação.",
        "I built Magnet QA Agent with Codex and Playwright MCP to validate workflows and capture evidence. I organized a knowledge base, task-specific instructions and a fixed execution sequence so the agent could repeat each check consistently.",
      ),
      pair(
        "Fiz a triagem e a priorização de chamados no Zendesk conforme o impacto na operação do cliente. Investiguei divergências em dashboards e indicadores, falhas na importação de leads e problemas com campos personalizados e automações.",
        "I triaged and prioritized Zendesk tickets based on their impact on customer operations. I investigated inconsistent dashboard metrics, failed lead imports and issues with custom fields and automations.",
      ),
      pair(
        "Para reproduzir falhas de integração, acompanhei as chamadas de API nas abas Network e Console do Chrome DevTools. Comparei os dados JSON enviados e recebidos, os códigos de status HTTP e os erros da aplicação com as regras do CRM.",
        "To reproduce integration issues, I traced REST API calls in the Network panel and checked the Chrome DevTools console for errors. I compared JSON requests and responses, HTTP status codes and application behavior against the CRM’s business rules.",
      ),
      pair(
        "Documentei cada bug com passos de reprodução, resultado esperado e observado, logs, impacto e hipóteses de causa. Encaminhei os casos ao suporte N3, Produto e Engenharia e repeti os testes para validar as correções.",
        "I documented reproduction steps, expected and actual behavior, logs, business impact and possible causes. I escalated cases to L3 support, Product and Engineering and reran the tests to verify fixes.",
      ),
    ],
  },
  {
    company: "Channels Educação",
    logo: "channels",
    start: "2026-07",
    end: "2026-10",
    title: pair(
      "Líder Técnico de Customer Success",
      "Customer Success Technical Lead",
    ),
    tools: "CRM, Google Sheets, APIs, LLMs",
    points: [
      pair(
        "Liderei a operação técnica de Customer Success em educação digital. Organizei a fila de demandas, acompanhei indicadores de atendimento e defini como a equipe deveria encaminhar casos que exigiam apoio técnico.",
        "I led technical Customer Success operations in digital education. I prioritized requests, tracked service metrics and defined how the team escalated cases that needed technical assistance.",
      ),
      pair(
        "Mapeei os processos de atendimento com as equipes de operação e gestão. Identifiquei gargalos, levantei requisitos e documentei as mudanças necessárias para a equipe de tecnologia.",
        "I mapped support processes with operations and management, identified bottlenecks, gathered requirements and documented the changes the technology team needed to make.",
      ),
      pair(
        "Desenvolvi automações e integrações via API para as rotinas de atendimento. Configurei agentes de IA e validei tanto as respostas quanto o caminho percorrido em cada fluxo de acordo com as regras do negócio.",
        "I built automations and API integrations for customer service tasks. I configured AI agents and checked both their responses and the steps they followed against business requirements.",
      ),
      pair(
        "Extraí e organizei dados do CRM no Google Sheets para acompanhar a jornada dos clientes. Analisei os cancelamentos e usei os indicadores para orientar iniciativas de retenção e melhorias no atendimento.",
        "I organized CRM data in Google Sheets to track the customer journey. I analyzed churn and used the findings to guide retention initiatives and improvements to customer service.",
      ),
    ],
  },
  {
    company: "Zenvor Tecnologia · ZapiCRM",
    logo: "zapi",
    start: "2025-09",
    end: "2026-03",
    title: pair(
      "Analista de Suporte e Implantação",
      "Support & Implementation Analyst",
    ),
    tools: "n8n, WhatsApp, APIs REST, webhooks, HTTP, JSON, LLMs",
    points: [
      pair(
        "Conduzi a implantação do ZapiCRM em clientes B2B. Levantei os requisitos com cada cliente e configurei funis comerciais, jornadas de atendimento, regras de negócio e automações de mensagens conforme a operação da empresa.",
        "I implemented ZapiCRM for B2B customers. I gathered requirements and configured sales pipelines, support journeys, business rules and messaging automations around each customer’s operations.",
      ),
      pair(
        "Criei e mantive fluxos no n8n para conectar o CRM ao WhatsApp e a serviços externos por APIs REST e webhooks. Configurei agentes com modelos de linguagem para atuar nesses fluxos de atendimento.",
        "I built and maintained n8n workflows connecting the CRM to WhatsApp and external services through REST APIs and webhooks. I configured LLM agents to handle tasks within those support workflows.",
      ),
      pair(
        "Antes da entrada em produção, testei as integrações, as configurações do CRM e as respostas dos agentes. Depois da implantação, acompanhei o uso da plataforma e ajustei os fluxos conforme os problemas identificados.",
        "Before launch, I tested integrations, CRM settings and agent responses. After go-live, I monitored how customers used the platform and adjusted workflows as issues surfaced.",
      ),
      pair(
        "No suporte N1 e N2, reproduzi falhas de sincronização e percorri as etapas dos fluxos no n8n. Analisei requisições HTTP, respostas das APIs e dados JSON para localizar erros e corrigir configurações.",
        "In L1 and L2 support, I reproduced synchronization issues and traced the steps of n8n workflows. I inspected HTTP requests, API responses and JSON payloads to locate and correct configuration errors.",
      ),
      pair(
        "Treinei usuários, documentei os processos e as integrações e dei apoio técnico às demonstrações comerciais da plataforma para empresas interessadas.",
        "I trained users, documented business processes and integrations, and provided technical support during product demonstrations for prospective customers.",
      ),
    ],
  },
  {
    company: "Live Fibra",
    logo: "live",
    start: "2025-03",
    end: "2025-09",
    title: pair(
      "Analista de Suporte Técnico e NOC",
      "Technical Support & NOC Analyst",
    ),
    tools: "TCP/IP, DNS, DHCP, HTTP/HTTPS, Wi-Fi, VPN",
    points: [
      pair(
        "Monitorei a disponibilidade dos serviços de telecomunicações no centro de operações de rede (NOC). Atendi usuários e clientes corporativos nos níveis N1 e N2, registrando e priorizando incidentes de conectividade.",
        "I monitored telecommunications service availability in the network operations center (NOC). I provided L1 and L2 support to individual and business customers, logging and prioritizing connectivity incidents.",
      ),
      pair(
        "Investiguei quedas de conexão e falhas intermitentes. Analisei parâmetros de rede, configurações de IP, DNS e DHCP, além de conexões Wi-Fi e VPN, e configurei dispositivos remotamente.",
        "I investigated outages and intermittent connectivity problems. I checked IP, DNS and DHCP settings, examined Wi-Fi and VPN connections and configured devices remotely.",
      ),
      pair(
        "Quando a solução dependia das equipes de Redes ou Infraestrutura, encaminhei o incidente e acompanhei a intervenção. Depois, confirmei se a conexão e os serviços afetados tinham voltado a funcionar.",
        "I escalated incidents that required the network or infrastructure teams, followed the intervention and verified that connectivity and affected services had recovered.",
      ),
    ],
  },
  {
    company: "VR System",
    logo: "vr",
    start: "2023-09",
    end: "2024-08",
    title: pair("Analista de Suporte Técnico", "Technical Support Analyst"),
    tools: "ERP E-Trade, SQL, XML",
    points: [
      pair(
        "Instalei e configurei o ERP E-Trade e prestei suporte remoto a usuários, técnicos e revendedores. Investiguei falhas no sistema e nas integrações que afetavam vendas e emissão de documentos fiscais.",
        "I installed and configured the E-Trade ERP and provided remote support to users, technicians and resellers. I investigated software and integration issues affecting sales and tax documents.",
      ),
      pair(
        "Usei SELECT e JOIN para cruzar registros, extrair dados e elaborar relatórios. Quando encontrei inconsistências, corrigi os registros com UPDATE e DELETE e verifiquei a integridade dos dados após as alterações.",
        "I used SQL SELECT and JOIN queries to compare records, extract data and build reports. I corrected inconsistent records with UPDATE and DELETE statements and checked data integrity after each change.",
      ),
      pair(
        "Analisei arquivos XML e personalizei layouts de impressão de etiquetas, cupons fiscais e documentos não fiscais conforme os requisitos de cada operação.",
        "I inspected XML files and customized print layouts for labels, tax receipts and other business documents to match each customer’s requirements.",
      ),
      pair(
        "Reproduzi os problemas relatados pelos usuários, testei as funcionalidades envolvidas e documentei os procedimentos para orientar o atendimento e o uso do sistema.",
        "I reproduced user-reported issues, tested the affected features and documented procedures to guide support staff and users.",
      ),
    ],
  },
];
export const education = [
  {
    institution: "Pontifícia Universidade Católica de Minas Gerais (PUC Minas)",
    dates: "2023 – 2025",
    course: pair(
      "Tecnólogo em Análise e Desenvolvimento de Sistemas",
      "Technology degree in Systems Analysis and Development",
    ),
  },
  {
    institution: "Universidade Federal Fluminense (UFF)",
    dates: "2022 – 2024",
    course: pair(
      "Ciências Contábeis · Bacharelado interrompido",
      "Accounting · Bachelor’s program discontinued",
    ),
  },
  {
    institution: "Traine – Centro Educacional Profissional",
    dates: "2021 – 2022",
    course: pair(
      "Formação Executiva em Administração, Gestão e Marketing · 160 h",
      "Executive training in Business Administration, Management and Marketing · 160 hours",
    ),
  },
];
export const certificates: {
  title: string;
  issuer: string;
  year: string;
  url?: string;
}[] = [];
export const skills = [
  {
    id: "qa",
    title: pair("QA e automação de testes", "QA & test automation"),
    text: pair(
      "Testes funcionais, de regressão e E2E com Playwright MCP. Reprodução de bugs, coleta de evidências e reteste de correções.",
      "Functional, regression and end-to-end (E2E) testing with Playwright MCP. Bug reproduction, evidence capture and fix verification.",
    ),
  },
  {
    id: "ai-deployment",
    title: pair(
      "Implantação de SaaS e IA",
      "AI deployment & SaaS implementation",
    ),
    text: pair(
      "Implantação de CRM B2B e configuração de agentes de IA. Testes de integração antes do go-live e suporte em produção.",
      "B2B SaaS onboarding, CRM setup and AI agent deployment. Integration testing before go-live and post-launch support.",
    ),
  },
  {
    id: "technical-support",
    title: pair(
      "Suporte técnico e operações",
      "Technical support & operations",
    ),
    text: pair(
      "Triagem de incidentes no Zendesk e suporte N1/N2. Troubleshooting de falhas em aplicações SaaS, DNS e VPN.",
      "Zendesk incident triage and L1/L2 product support. Troubleshooting SaaS application errors, DNS issues and VPN connectivity.",
    ),
  },
  {
    id: "ai-operations",
    title: pair("IA aplicada e automação", "Applied AI & automation"),
    text: pair(
      "Automação de fluxos com n8n e Make. Integração de agentes baseados em LLMs ao WhatsApp e validação das respostas.",
      "Workflow automation with n8n and Make. Integration of LLM agents with WhatsApp and response validation against business rules.",
    ),
  },
  {
    id: "apis",
    title: pair("APIs REST e SQL", "REST APIs & SQL"),
    text: pair(
      "Análise de requisições HTTP e respostas JSON no Chrome DevTools. Integração via webhooks e consultas SQL com JOIN.",
      "HTTP request and JSON response analysis in Chrome DevTools. Webhook integrations and SQL queries using JOINs.",
    ),
  },
  {
    id: "dev",
    title: pair("Desenvolvimento web", "Web development"),
    text: pair(
      "Interfaces em React e TypeScript. Autenticação e persistência de dados no Firebase, revisão com Codex e versionamento com Git.",
      "React and TypeScript interfaces, Firebase authentication and data storage. Code review with Codex and version control with Git.",
    ),
  },
];
