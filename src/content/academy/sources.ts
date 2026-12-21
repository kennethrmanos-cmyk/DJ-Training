import type { Source } from '../types';

// Sources cited under lessons. Checked Dec 20, 2026.
export const S = {
  guide: {
    title: 'DeepJudge user guide (Search, Filters, AI Filters, Operators, Results, Relevance, FAQ, Workflows)',
    note: 'The public guide at deepjudge.ai/test-guide-pages/ was taken offline in Dec 2026. Content here comes from notes taken while it was live, cross-checked against search-engine snippets of those pages.',
  },
  product: { title: 'DeepJudge: Product', url: 'https://www.deepjudge.ai/product' },
  security: { title: 'DeepJudge: Security', url: 'https://www.deepjudge.ai/security' },
  learn: { title: 'DeepJudge Learn hub', url: 'https://www.deepjudge.ai/learn' },
  hallucinations: { title: 'Yannic Explains: Why Hallucinations Happen (video, 6 min)', url: 'https://www.deepjudge.ai/learn/yannic-explains-why-hallucinations-happen' },
  contextRot: { title: 'Yannic Explains: Context Rot (video, 11 min)', url: 'https://www.deepjudge.ai/learn/yannic-explains-context-rot' },
  agentSkills: { title: 'Agent Skills Are Now Available in DeepJudge', url: 'https://www.deepjudge.ai/learn/agent-skills-available-in-deepjudge' },
  dynamicCollections: { title: 'DeepJudge Launches Dynamic Collections (Dec 2026)', url: 'https://www.deepjudge.ai/news/deepjudge-launches-dynamic-collections' },
  supersearch: { title: 'DeepJudge launches SuperSearch (Legal IT Insider, Mar 2026)', url: 'https://legaltechnology.com/deepjudge-launches-supersearch/' },
  lawnextWorkflows: { title: 'DeepJudge introduces AI Workflows (LawNext, Mar 2025)', url: 'https://www.lawnext.com/2025/03/deepjudge-introduces-ai-workflows-connecting-gen-ai-to-enterprise-search-of-law-firms-internal-data.html' },
  trUse: { title: 'Thomson Reuters help: Use DeepJudge in CoCounsel Legal', url: 'https://www.thomsonreuters.com/en-us/help/cocounsel/legal/integrations/deepjudge-integration/use-deepjudge' },
  trSearchOld: {
    title: 'Thomson Reuters help: Search with DeepJudge (older version)',
    note: 'Page has moved; steps confirmed from search-engine snippets of the original page.',
  },
  hron: { title: 'Thomson Reuters CTO Joel Hron on the DeepJudge Deal (Artificial Lawyer, Jun 2026)', url: 'https://www.artificiallawyer.com/2026/06/23/thomson-reuters-cto-joel-hron-on-the-deepjudge-deal/' },
  tgir: { title: 'The Geek in Review, Ep. 224, with DeepJudge co-founders (Oct 2023)', url: 'https://www.geeklawblog.com/2023/10/paulina-grnarova-and-yannic-kilcher-from-deepjudge-ai-unlocking-institutional-knowledge-how-ai-is-transforming-legal-search-tgir-ep-224.html' },
  customers: { title: 'DeepJudge: Customers', url: 'https://www.deepjudge.ai/customers' },
  firmCase: { title: 'Thomson Reuters case study: CoCounsel and DeepJudge fuel growth at the firm', url: 'https://legal.thomsonreuters.com/en/insights/case-studies/cocounsel-and-deepjudge-fuel-growth-at-a-law-firm', firm: true },
  ecosystem: { title: 'DeepJudge: Ecosystem (connectors, AI platforms, MCP server, Agent Handoff Protocol)', url: 'https://www.deepjudge.ai/ecosystem' },
  workflowsNews: { title: 'DeepJudge unveils Legal AI Workflows (Mar 2025)', url: 'https://www.deepjudge.ai/news/deepjudge-unveils-legal-ai-workflows----the-first-to-seamlessly-connect-ai-to-the-full-scale-of-firms-internal-data' },
  adaptAgents: { title: 'DeepJudge blog: Adapting workflow agents to the specific needs of a firm', url: 'https://www.deepjudge.ai/blog/adapt-workflow-agents-to-specific-needs-of-my-firm' },
  trPartnership: { title: 'Thomson Reuters and DeepJudge: unified legal knowledge', url: 'https://legal.thomsonreuters.com/en/c/thomson-reuters-and-deepjudge-unified-legal-knowledge' },
  aba: { title: 'ABA Model Rules 1.1 (Comment 8) and 1.6', url: 'https://www.americanbar.org/groups/professional_responsibility/publications/model_rules_of_professional_conduct/' },
  entra: { title: 'Microsoft Learn: Assign users and groups to an enterprise application (Entra ID)', url: 'https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/assign-user-or-group-access-portal' },
  typicalSetup: { title: 'Typical enterprise SaaS administration practice', note: 'General practice for law firm platform admins, not a DeepJudge document. Confirm the exact setup with the firm.' },
  sali: { title: 'SALI Alliance (Standards Advancement for the Legal Industry)', url: 'https://www.sali.org/' },
} satisfies Record<string, Source>;
