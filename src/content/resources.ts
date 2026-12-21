import type { ResourceGroup } from './types';

// Free resources to read, watch or listen to. Tick them off on the Resources page.
// Checked Dec 20, 2026. Note: DeepJudge's public user guide (deepjudge.ai/test-guide-pages/...)
// was taken offline in Dec 2026, so it isn't listed.
export const resourceGroups: ResourceGroup[] = [
  {
    title: 'Start here',
    items: [
      { id: 'r-product', kind: 'guide', title: 'DeepJudge: Product overview', url: 'https://www.deepjudge.ai/product', minutes: 5, why: 'Knowledge Search, AI Workflows and deployment options in DeepJudge’s own words.' },
      { id: 'r-security', kind: 'guide', title: 'DeepJudge: Security', url: 'https://www.deepjudge.ai/security', minutes: 5, why: 'Permissions sync, ethical walls, hosting options, ISO 27001 and “we don’t train on your data.” Interview-ready talking points.' },
      { id: 'r-firm-case', kind: 'article', firmOnly: true, title: 'Thomson Reuters case study: CoCounsel and DeepJudge at the firm', url: 'https://legal.thomsonreuters.com/en/insights/case-studies/cocounsel-and-deepjudge-fuel-growth-at-a-law-firm', minutes: 8, why: 'Firm’s own story: shared-knowledge philosophy, the managing partner and the COO quotes, Am Law 200 growth.' },
      { id: 'r-customers', kind: 'video', title: 'DeepJudge customer stories and videos', url: 'https://www.deepjudge.ai/customers', minutes: 15, why: 'Short videos from firms using DeepJudge: how they describe the value.' },
      { id: 'r-firm-video', kind: 'video', firmOnly: true, title: 'the managing partner (Firm Managing Partner) customer video', url: 'https://www.deepjudge.ai/customers', minutes: 3, why: 'On the Customers page under “DeepJudge in Their Words.” Watch how Firm’s managing partner talks about the platform.' },
    ],
  },
  {
    title: 'Yannic Explains (short videos)',
    items: [
      { id: 'r-y-halluc', kind: 'video', title: 'Why Hallucinations Happen', url: 'https://www.deepjudge.ai/learn/yannic-explains-why-hallucinations-happen', minutes: 6, why: 'Plain-English reason AI answers must be checked against sources.' },
      { id: 'r-y-rot', kind: 'video', title: 'Context Rot', url: 'https://www.deepjudge.ai/learn/yannic-explains-context-rot', minutes: 11, why: 'Why bigger context windows don’t replace good search.' },
      { id: 'r-y-context-eng', kind: 'video', title: 'Context Engineering', url: 'https://www.deepjudge.ai/learn/yannic-explains-context-engineering', minutes: 4, why: 'Why the right context makes AI answers reliable.' },
      { id: 'r-y-training', kind: 'video', title: 'How are Large Language Models Trained?', url: 'https://www.deepjudge.ai/learn/yannic-explains-how-are-llms-trained', minutes: 7, why: 'Background for explaining AI to skeptical attorneys.' },
      { id: 'r-y-mcp', kind: 'video', title: 'MCPs and APIs', url: 'https://www.deepjudge.ai/learn/yannic-explains-mcps-and-apis', minutes: 8, why: 'How AI tools connect to other systems, relevant to integrations.' },
      { id: 'r-learn', kind: 'guide', title: 'DeepJudge Learn hub (all videos and webinars)', url: 'https://www.deepjudge.ai/learn', why: 'Everything else, including new releases.' },
    ],
  },
  {
    title: 'Webinars',
    items: [
      { id: 'r-w-patterns', kind: 'webinar', title: 'From Hidden Patterns to Cross-Matter Intelligence (recording)', url: 'https://www.deepjudge.ai/blog/recording-from-hidden-patterns-to-cross-matter-intelligence', why: 'SuperSearch and cross-matter insight.' },
      { id: 'r-w-strategy', kind: 'webinar', title: 'From Search to Strategy: Unlocking Firm Knowledge with AI (ILTA, with Thomson Reuters)', url: 'https://www.deepjudge.ai/learn/from-search-to-strategy-unlocking-firm-knowledge-with-ai', why: 'How DeepJudge and Thomson Reuters position firm knowledge.' },
      { id: 'r-w-agents', kind: 'webinar', title: 'Powering AI Agents with Institutional Intelligence', url: 'https://www.deepjudge.ai/learn/on-demand-webinar-powering-ai-agents-with-institutional-intelligence', why: 'Where AI agents and firm knowledge meet.' },
      { id: 'r-w-dec2026', kind: 'webinar', title: 'December 2026 Product Release Webinar', url: 'https://www.deepjudge.ai/event/december-2026-product-release-webinar', why: 'The newest features, the closest thing to a public demo. Good “what’s new” material for the interview.' },
    ],
  },
  {
    title: 'CoCounsel Legal integration',
    items: [
      { id: 'r-tr-use', kind: 'help', title: 'Thomson Reuters help: Use DeepJudge in CoCounsel Legal', url: 'https://www.thomsonreuters.com/en-us/help/cocounsel/legal/integrations/deepjudge-integration/use-deepjudge', minutes: 5, why: 'The current user flow: describe documents in chat, Refine in DeepJudge, up to 200 documents.' },
      { id: 'r-tr-blog', kind: 'article', title: 'CoCounsel Legal and DeepJudge integration brings firm knowledge into a 360 AI experience', url: 'https://legal.thomsonreuters.com/blog/cocounsel-legal-and-deepjudge-integration-brings-firm-knowledge-into-a-360-ai-experience/', minutes: 5, why: 'Thomson Reuters’ explanation of why the integration matters.' },
      { id: 'r-hron', kind: 'article', title: 'Thomson Reuters CTO Joel Hron on the DeepJudge deal (Artificial Lawyer, Jun 2026)', url: 'https://www.artificiallawyer.com/2026/06/23/thomson-reuters-cto-joel-hron-on-the-deepjudge-deal/', minutes: 8, why: 'Partnership since Oct 2025, sign-in and permissions, and what’s next (MCP).' },
    ],
  },
  {
    title: 'News and features',
    items: [
      { id: 'r-lawnext-wf', kind: 'article', title: 'DeepJudge introduces AI Workflows (LawNext, Mar 2025)', url: 'https://www.lawnext.com/2025/03/deepjudge-introduces-ai-workflows-connecting-gen-ai-to-enterprise-search-of-law-firms-internal-data.html', minutes: 6, why: 'Built-in workflows plus the low-code/no-code builder.' },
      { id: 'r-supersearch', kind: 'article', title: 'DeepJudge launches SuperSearch (Legal IT Insider, Mar 2026)', url: 'https://legaltechnology.com/deepjudge-launches-supersearch/', minutes: 4, why: 'Intent-based, cross-matter search with no tagging or setup.' },
      { id: 'r-agent-skills', kind: 'article', title: 'Agent Skills are now available in DeepJudge', url: 'https://www.deepjudge.ai/learn/agent-skills-available-in-deepjudge', minutes: 5, why: 'Turning firm best practices into repeatable AI workflows.' },
      { id: 'r-dyn-coll', kind: 'article', title: 'DeepJudge launches Dynamic Collections (Dec 2026)', url: 'https://www.deepjudge.ai/news/deepjudge-launches-dynamic-collections', minutes: 4, why: 'The newest release. Expect questions about it.' },
    ],
  },
  {
    title: 'Podcast',
    items: [
      { id: 'r-tgir', kind: 'podcast', title: 'The Geek in Review, Ep. 224: DeepJudge co-founders on unlocking institutional knowledge', url: 'https://www.geeklawblog.com/2023/10/paulina-grnarova-and-yannic-kilcher-from-deepjudge-ai-unlocking-institutional-knowledge-how-ai-is-transforming-legal-search-tgir-ep-224.html', minutes: 40, why: 'Paulina Grnarova and Yannic Kilcher on why they built it. Good while driving.' },
    ],
  },
];
