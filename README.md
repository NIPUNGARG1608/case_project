# Praxis - Business & Legal Intelligence

Invite-only free beta. Thirteen source-linked precedents, mechanism search, legal and commercial context, evidence comparisons, rule-based stress tests, editable scenario models, and browser-isolated research workspaces. External results are discovery candidates, not verified precedents.

## Deploy to Cloudflare Workers

This is an independent Cloudflare Worker, not a ChatGPT Site. Connect this GitHub repository via Workers & Pages > Create application > Import a Git repository. Select main and repository root. Use Worker name **praxis-intelligence** (must match wrangler.jsonc). Build command can be left empty because Wrangler invokes npm run build; deployment command: npx wrangler deploy. No paid plan is required to try within free-tier limits. The D1 binding DB is declared for automatic resource provisioning. If provisioning fails, create a D1 database named praxis-beta in the dashboard, copy its database ID into wrangler.jsonc under d1_databases, and redeploy. The app creates both tables on its first authenticated database request.

After deployment, use Worker Settings > Variables and Secrets. Never commit actual values.

| Name | Type | Value / role |
|---|---|---|
| BETA_ACCESS_CODE | Secret | Generate a unique random code of 20+ characters. Required for private beta; no access until configured. |
| OPENALEX_API_KEY | Secret | Your OpenAlex key (free allowance). |
| SEC_CONTACT_EMAIL | Text or Secret | Public-project contact sent as SEC request User-Agent. |
| EXA_API_KEY | Secret | Your Exa key; never expose it. |
| EXA_MONTHLY_LIMIT | Text | Leave unset/0 until verified credit balance and spending controls; then choose a low limit, e.g. 30. |
| BRAVE_API_KEY | Secret | Optional; leave unset. |
| BRAVE_MONTHLY_LIMIT | Text | Leave unset/0 unless deliberately enabled. |

The global D1 usage cap is enforced per provider and UTC month, with default maxima of OpenAlex 150, GDELT 150, SEC 100, and Exa/Brave disabled until a positive cap is explicitly configured. These caps are not substitutes for provider billing controls. External provider calls are not activated or tested by committing this repository. SEC search matches US company ticker/name and links to filings; it does not search filing text. GDELT does not require an API key but is subject to provider availability. All-available search combines configured news, scholarly and web discovery providers; SEC company lookup is separate. OpenAlex metadata are reusable; Brave/Exa responses are discovery-only and not persisted by the app. Review provider licenses before expansion.

## Local development

Node.js 24+, no runtime npm dependencies. 
```sh
npm run build
npm test
npm run dev
```
Open http://127.0.0.1:4173 from your own machine. Local access code defaults to local-development-only-code, which is never accepted by production unless explicitly misconfigured. The local SQLite database is in memory.

## Privacy and limitations

A long private invite code signs a per-browser session cookie. This is not a production account or team system; sessions expire after 30 days, and clearing cookies or changing the code may unlink hosted workspaces. Export important work before doing so. Do not use on a shared browser or for confidential matters. We do not claim complete historical or legal coverage. Dedicated judgment search, automated extraction, semantic retrieval, current authority checks, and AI generation are future work. Consult original sources and a qualified professional before relying on legal conclusions.

## Research lab (v2)

The primary experience accepts arbitrary business or legal research questions, with an optional recommendation, jurisdiction and period. The original curated collection is a supplementary verified library. Each investigation asks GPT-OSS 120B on Groq to plan three search angles, retrieves fresh Exa excerpts, finds additional OpenAlex metadata, and uses Groq structured output to compare documented cases, patterns, frameworks, supporting evidence, counterarguments, legal flags, and next tests. Source IDs are validated; linkage does not prove a claim, and the user must examine original sources. No fixed topic whitelist or exhaustive internet coverage. The report is transient and may be exported by the user; raw Exa excerpts are not persisted.

Runtime secrets: GROQ_API_KEY (Secret); GROQ_MONTHLY_LIMIT (Text, initial 60, capped at 100 calls/month and 16/day); EXA_MONTHLY_LIMIT (Text, initial 90, capped at 400). On the free Starter plan use only a small cap and keep billing disabled. Do not enable or upgrade paid plans. Two model requests and up to three Exa Lite requests per investigation. Search sources may be disclosed to providers; never send confidential information. The comparison is AI-assisted analysis, not verified legal advice. Dedicated comprehensive legal databases and full historical archives are not integrated.
## Iterative research (v3)

Praxis now runs repeatable search rounds. Initial discovery plans up to four Exa Lite queries, requests ten results per query, joins available OpenAlex abstracts and GDELT news, and can fetch text for up to five discovered URLs through Exa Contents. When enabled, Tavily, Serper, and Brave join the search. For historical questions, a targeted Wayback snapshot check may recover inaccessible discovered URLs; it is not a full-text historical search. Exa excerpts and academic abstracts are kept in temporary browser memory only. Each analysis batch processes up to eleven new excerpts and several previously analysed excerpts, retaining unique cases and observations as rounds continue. The Sources tab distinguishes discovered documents, analysed excerpts, pending evidence and provider failures. A second round automatically follows specific leads generated by the first report; users can expand manually. Model rate-limit errors leave the evidence ready to resume without repeating searches. Signed, time-limited browser-only continuation prevents forged source state or cross-session use. The 240-document and 480 KB temporary session budgets prevent exceeding free-host and browser limits; no exhaustive coverage is claimed. Source text, academic abstracts and derived analyses remain unverified; only rely on original sources after checking them.

Additional optional server-side secrets and text settings: `TAVILY_API_KEY`, `TAVILY_MONTHLY_LIMIT` (default 0); `SERPER_API_KEY`, `SERPER_MONTHLY_LIMIT` (default 0). No paid service is enabled automatically. Existing Exa and Groq monthly limits remain in force. Groq model rate limits may interrupt automatic expansion; use Resume analysis. Archive lookups are capped at 40 per month. Older source library and workspace functions remain available. To maintain a zero-cost beta, enable additional connectors only after checking their free allowances, payment settings, restrictions and provider licensing terms.
