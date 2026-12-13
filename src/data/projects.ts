import { pair } from "./profile";
type Localized = ReturnType<typeof pair>;
type Project = {
  name: string;
  kind: Localized;
  status: Localized;
  summary: Localized;
  problem: Localized;
  contribution: Localized;
  flow: Localized;
  evidence: Localized;
  tools: string;
  image?: string;
  repository?: string;
  demo?: string;
};
export const projects: Project[] = [
  {
    name: "QA AI Agent",
    kind: pair("Projeto pessoal", "Personal project"),
    status: pair("Em produção", "In production"),
    summary: pair(
      "Um agente de IA que investiga chamados no navegador e reúne evidências para a equipe de QA.",
      "An AI agent that investigates support tickets in the browser and collects evidence for QA reviewers.",
    ),
    problem: pair(
      "Um formulário pode confirmar uma alteração e ainda assim exibir o valor antigo quando o cadastro é reaberto. Como distinguir uma falha de gravação de um problema na interface?",
      "A form can confirm a change and still show the old value when reopened. How can a reviewer tell whether the issue is in the interface or in the saved data?",
    ),
    contribution: pair(
      "Adaptei o Atomic CRM, da Marmelab, e implementei o quadro de chamados, a investigação com Playwright MCP e a revisão humana dos resultados.",
      "I extended Marmelab’s Atomic CRM with a ticket board, Playwright MCP investigations and a human review step.",
    ),
    flow: pair(
      "Ao iniciar uma investigação, o agente lê o relato e seleciona as ações de teste. No caso do telefone, ele edita o contato, verifica a resposta HTTP e reabre o cadastro para conferir o que ficou salvo.",
      "When an investigation starts, the agent reads the report and selects test actions. For a phone number update, it edits the contact, checks the HTTP response and reopens the record to verify the stored value.",
    ),
    evidence: pair(
      "O relatório em Markdown reúne os passos executados e os resultados observados. A equipe pode conferir as capturas disponíveis e revisar casos inconclusivos antes de encaminhá-los.",
      "A Markdown report records the test steps and observed results. Reviewers can inspect available screenshots and assess inconclusive cases before escalation.",
    ),
    tools: "TypeScript, React, Playwright MCP, LLMs, Supabase",
    image: "qa-agent.webp",
  },
];
