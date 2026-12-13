# Daniel Dutra de Aguiar

Portfólio e currículo bilíngue em Astro 5, TypeScript e CSS. As páginas são geradas na compilação e usam fontes, imagens e PDFs locais. O site não precisa de banco, autenticação ou servidor de aplicação.

## Executar

Use Node.js 24 LTS e npm. Extraia o ZIP, entre na pasta com `package.json` e execute os comandos abaixo.

```sh
npm ci
npm run dev
```

Abra o endereço indicado pelo Astro. Para conferir a versão de publicação, execute `npm run build` e depois `npm run preview`. A saída estática é a pasta `dist/`.

- `npm run check` verifica Astro e TypeScript.
- `npm test` verifica tipos, compila e abre o Chrome instalado em modo headless. Usa a porta local 5479, testa as dez rotas, o layout das páginas principais em 27 larguras, a navegação, os downloads, os detalhes e a impressão. Inclui a verificação automatizada do axe-core em português e inglês. O teste automatizado não substitui a revisão de acessibilidade por pessoas.
- `npm run format` formata os arquivos em `src/`.

## Editar conteúdo

| Arquivo | Conteúdo |
| --- | --- |
| `src/data/profile.ts` | Nome, contatos, apresentação, disponibilidade, experiências, competências, formação, certificações, mídias e arquivos de currículo |
| `src/data/projects.ts` | Estudos de caso, tecnologias, contribuição, evidências, status e links |
| `src/pages/[...path].astro` | Seções, idiomas, URLs de campanhas e metadados |
| `src/ui.ts` | Interações, impressão, UTM e integração de métricas |
| `src/style.css` | Tipografia, cores, espaçamentos, responsividade e impressão |
| `public/` | Imagens, marcas, retrato, PDFs e capas sociais |

Os campos bilíngues usam `pair("Português", "English")`. Edite os dois textos juntos. A ordem de `jobs` determina a exibição. As datas usam AAAA-MM. Deixe o término vazio para a função atual. Ao alterar o número de experiências, atualize a verificação correspondente em `test.cjs`.

Para incluir um projeto, acrescente um objeto à lista `projects`. Defina o tipo em `kind` e o estágio em `status`. Salve a captura em `public/` e indique o nome em `image`. Os campos `repository` e `demo` só mostram links quando preenchidos com URLs públicas.

O QA AI Agent estende o [Atomic CRM](https://github.com/marmelab/atomic-crm).

### Currículos

Substitua os PDFs em `public/cv/` mantendo os nomes abaixo, ou ajuste os nomes em `resumes`. Os originais em português foram preservados. Os currículos em inglês são adaptações do conteúdo fornecido, em uma coluna, com texto selecionável. Os PDFs são independentes dos dados do site.

| Área | Português | Inglês |
| --- | --- | --- |
| AI Deployment | Daniel_Dutra_AI_Deployment.pdf | Daniel_Dutra_AI_Deployment_EN.pdf |
| QA | Daniel_Dutra_QA.pdf | Daniel_Dutra_QA_EN.pdf |

Verifique a seleção de texto, os links internos do PDF e a ordem de leitura após cada troca. O ícone de impressão imprime o conteúdo do site com todas as experiências e o estudo de caso abertos.

### Elementos opcionais

- Para habilitar o WhatsApp profissional e a agenda, preencha `person.whatsapp` e `person.calendar` com URLs completas. O telefone recebido está configurado para chamadas.
- Para publicar o vídeo de apresentação, inclua o MP4 de 45 a 90 segundos em `public/`, a capa e as legendas WebVTT. Preencha `video.src`, `video.poster` e `video.captions` com caminhos iniciados por barra.
- Para adicionar certificados verificados, inclua em `certificates` o título, emissor, ano e, se houver, URL.

## Publicar

1. Importe a pasta do projeto em um repositório de sua escolha ou configure-a no provedor. Confira os dados pessoais que ficarão públicos, inclusive telefone e PDFs.
2. Na Vercel ou no Cloudflare Pages, use a raiz do projeto, Node 24, `npm ci` para instalar, `npm run build` para compilar e `dist` como saída estática.
3. Defina a variável de ambiente `SITE_URL` com a origem HTTPS do site, sem caminho. A configuração também aceita `VERCEL_PROJECT_PRODUCTION_URL` ou `CF_PAGES_URL` do provedor. O projeto espera publicação na raiz do domínio.
4. Para domínio próprio, associe o domínio ao projeto no provedor, aplique os registros DNS indicados e atualize `SITE_URL`. Recompile para gerar URLs absolutas de compartilhamento e de idioma. Confira o HTTPS, os downloads e a prévia das redes sociais.
5. Os arquivos `og-pt.jpg` e `og-en.jpg` têm 1200 × 630 px. Atualize essas capas ao alterar o retrato, o texto de apresentação ou a disponibilidade.

Consulte as instruções de implantação do [Astro na Vercel](https://docs.astro.build/en/guides/deploy/vercel/) ou do [Cloudflare Pages](https://developers.cloudflare.com/pages/framework-guides/deploy-an-astro-site/).

## Campanhas e privacidade

A raiz `/` usa português e `/en/` usa inglês. Os caminhos `/qa/`, `/technical-support/`, `/ai-deployment/` e `/ai-operations/` priorizam competências específicas. Use o prefixo `/en/` para as mesmas campanhas em inglês. Os dados profissionais são compartilhados e cada idioma tem sua página canônica.

Exemplo de link de campanha

```text
/en/qa/?utm_source=linkedin&utm_medium=message&utm_campaign=qa
```

A troca de idioma preserva âncora e parâmetros UTM válidos. Use apenas nomes de campanhas, sem identificação pessoal. O site não grava cookies nem usa pixels. A coleta de eventos vem desligada e exige tanto um endpoint do próprio domínio quanto consentimento. Para integrar um serviço de métricas, disponibilize o endpoint, configure `PUBLIC_ANALYTICS_PATH` com um caminho como `/events`, recompile e conecte seu gerenciador de consentimento depois de carregar a página.

```js
window.dispatchEvent(new CustomEvent("portfolio:analytics", {detail: true}))
// Ao revogar o consentimento
window.dispatchEvent(new CustomEvent("portfolio:analytics", {detail: false}))
```

O endpoint recebe POST em JSON com evento, caminho, domínio de referência e parâmetros de campanha válidos. Os eventos incluem visita, cliques nos currículos e ações de contato. A coleta respeita Do Not Track e Global Privacy Control e omite credenciais. A integração não inclui serviço de ingestão nem painel.

## Referências e materiais

O desenho combina retrato em preto e branco, tipografia Geist e Newsreader, controles de expansão e leitura cronológica. As referências de conteúdo foram [Kaan Balcı](https://kaanbalci.com/?role=applied-ai), [Guilherme Illescas](https://www.guilhermeillescas.dev/), [Benjamin Hoang](https://hoangben.com/), [Gabriel Mazer](https://gabrielmazer.tech/), [Anastasia Taushkanova](https://anastasia-qa.com/), [MargInData](https://margindata.pt/), [Dario Curjak](https://dariocuc.github.io/portfolio/) e [Adnan Labs](https://portofolioadnan.vercel.app/case-studies/portfolio-automation).

A direção visual partiu dos estudos de [currículo claro](https://dribbble.com/shots/27050710-Minimal-CV-Portfolio-Light-Mode-Website-Inspired-by-read-cv), [currículo escuro](https://dribbble.com/shots/27063944-Minimal-Dark-CV-Portfolio-Website-Clear-Work-Zero-Distraction), [engenharia de software](https://dribbble.com/shots/25339060-Personal-Website-Design-for-a-Software-Engineer), [portfólio minimalista](https://dribbble.com/shots/25258871-Minimalist-designer-portfolio-design) e das galerias [minimal developer portfolio](https://dribbble.com/search/minimal-developer-portfolio) e [Read.cv](https://dribbble.com/tags/readDOTcv).

Daniel forneceu o retrato e a marca da Channels. A DraFut usa o símbolo em destaque do logotipo do projeto local. As demais marcas vieram de [Magnet Customer](https://magnetcustomer.com/), [ZapiCRM](https://zapicrm.com.br/), [Live Fibra](https://livebrasiltelecom.com.br/) e [VR System](https://www.vrsystem.info/index). As marcas pertencem aos respectivos titulares.



