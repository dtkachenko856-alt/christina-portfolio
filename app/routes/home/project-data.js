export const projectFilters = [
  'All',
  'SaaS',
  'AI/ML',
  'Benchmark',
  'Model Evaluation',
  'AI Projects',
  'Finance',
  'Security',
  'Enterprise',
  'EdTech',
];

export const projects = [
  {
    id: 'lunch-money',
    title: 'Lunch Money',
    category: 'Finance',
    tags: ['SaaS'],
    productUrl: 'https://my.lunchmoney.app/',
    description:
      'Personal budgeting app for categorizing transactions, tracking spending, and managing multiple currencies.',
    goal: 'Give users a current view of spending and balances across accounts and currencies.',
    approach:
      'Import account activity, review categorization rules, and compare spending totals with the budget.',
    risks: [
      {
        risk: 'Delayed imports or duplicate matches can misstate spending.',
        mitigation:
          'Show each account?s last update, reconcile against statements, and review manual entries that overlap imported transactions.',
      },
      {
        risk: 'Currency conversions can make trends misleading when the reporting rate changes.',
        mitigation:
          'Display original amounts alongside converted values and make the reporting currency and date explicit.',
      },
    ],
    success:
      'Users can trace budget totals to the underlying transactions and explain differences from their statements.',
  },
  {
    id: 'pocketsmith',
    title: 'PocketSmith',
    category: 'Finance',
    tags: ['SaaS'],
    productUrl: 'https://my.pocketsmith.com/',
    description:
      'Personal finance app for reviewing account activity, planning budgets, and forecasting cash flow.',
    goal: 'Help users see how expected income and spending could affect future balances.',
    approach:
      'Bring account activity together, schedule recurring items, and compare cash-flow scenarios.',
    risks: [
      {
        risk: 'Irregular expenses or outdated assumptions can make forecasts look more certain than they are.',
        mitigation:
          'Show the assumptions behind each scenario and compare the forecast with actual results periodically.',
      },
      {
        risk: 'A failed account feed can leave recent spending out of the forecast.',
        mitigation:
          'Display feed status and keep a way to reconcile manually with a recent statement.',
      },
    ],
    success:
      'A user can explain which scheduled items drive the forecast and correct it when actual balances differ.',
  },
  {
    id: 'invoice-ninja',
    title: 'Invoice Ninja',
    category: 'Finance',
    tags: ['SaaS'],
    productUrl: 'https://invoiceninja.com/',
    description:
      'Invoicing app for small businesses that need quotes, invoices, and payment tracking.',
    goal: 'Help a small business follow an invoice from the initial quote through payment.',
    approach:
      'Create a quote, convert it to an invoice, share it through the client portal, and reconcile received payments.',
    risks: [
      {
        risk: 'Partial payments, refunds, or duplicate events can leave an invoice in the wrong state.',
        mitigation:
          'Check those scenarios with sample records and reconcile processor totals against invoice balances.',
      },
      {
        risk: 'An invoice or client portal can reveal information to the wrong recipient.',
        mitigation:
          'Review recipients before sending and verify that each sample client can access only their own records.',
      },
    ],
    success:
      'A sample quote becomes an invoice whose outstanding balance stays correct through partial payment and refund.',
  },
  {
    id: 'ente-auth',
    title: 'Ente Auth',
    category: 'Security',
    tags: ['SaaS'],
    productUrl: 'https://ente.com/auth/',
    description:
      'Authenticator app for generating sign-in codes and backing them up with end-to-end encryption.',
    goal: 'Make a second sign-in factor usable across devices with a recovery path if a device is lost.',
    approach:
      'Enroll supported accounts, use time-based codes for sign-in, and set up and test account recovery.',
    risks: [
      {
        risk: 'A lost device and missing recovery information can lock users out of multiple accounts.',
        mitigation:
          'Store recovery codes separately and verify restoration using sample accounts and a replacement device.',
      },
      {
        risk: 'A phishing prompt can still trick someone into sharing a temporary code.',
        mitigation:
          'Verify the sign-in destination and use phishing-resistant passkeys where available.',
      },
    ],
    success:
      'A user can sign in with a second factor and regain access in a simulated device-loss scenario.',
  },
  {
    id: 'heylogin',
    title: 'heylogin',
    category: 'Security',
    tags: ['SaaS'],
    productUrl: 'https://www.heylogin.com/en',
    description:
      'Password manager that lets users confirm desktop sign-ins from a paired phone.',
    goal: 'Reduce friction around unique passwords and give teams a way to manage shared sign-in access.',
    approach:
      'Pair a browser and mobile device, store credentials, and confirm supported sign-in requests on the phone.',
    risks: [
      {
        risk: 'A missing or replaced phone can disrupt access to stored credentials.',
        mitigation:
          'Set up a recovery process and test it on a spare device before rolling out to a team.',
      },
      {
        risk: 'Shared access can persist after someone leaves a team.',
        mitigation:
          'Review shared logins, revoke access during offboarding, and rotate credentials when prior access cannot be ruled out.',
      },
    ],
    success:
      'Users can approve a sign-in and the team can remove or restore access through a tested process.',
  },
  {
    id: 'fibery',
    title: 'Fibery',
    category: 'Enterprise',
    tags: ['SaaS'],
    productUrl: 'https://fibery.com/',
    description:
      'Team workspace that connects project records, documents, and related workflows.',
    goal: 'Help teams connect decisions and supporting information to the work they track.',
    approach:
      'Define record types and relationships, create views for different roles, and configure automations for routine handoffs.',
    risks: [
      {
        risk: 'Duplicated records or inconsistent definitions can make reports disagree.',
        mitigation:
          'Agree on record owners and field definitions, and test reports against a shared set of sample records.',
      },
      {
        risk: 'A misconfigured automation can move or update more records than intended.',
        mitigation:
          'Test the rule on sample records and review its event history before expanding it to live work.',
      },
    ],
    success:
      'A team can trace a work item to its supporting decision and confirm that a handoff updates the expected records.',
  },
  {
    id: 'outline',
    title: 'Outline',
    category: 'Enterprise',
    tags: ['SaaS'],
    productUrl: 'https://app.getoutline.com/',
    description:
      'Collaborative knowledge base for team documents, policies, and internal guides.',
    goal: 'Give teams one searchable place to find the current version of shared knowledge.',
    approach:
      'Organize documents into collections, assign permissions, and use search and links to navigate related material.',
    risks: [
      {
        risk: 'Broad permissions or public sharing can expose internal notes.',
        mitigation:
          'Check access at the collection and document levels and review publicly shared material regularly.',
      },
      {
        risk: 'Outdated pages can remain easy to find after procedures change.',
        mitigation:
          'Give each key page an owner and review date, and archive or redirect superseded material.',
      },
    ],
    success:
      'A team member can find current instructions quickly and only see collections available to their role.',
  },
  {
    id: 'knowt',
    title: 'Knowt',
    category: 'EdTech',
    tags: [],
    productUrl: 'https://knowt.com/',
    description:
      'Study app for turning course material into flashcards, quizzes, and practice sessions.',
    goal: 'Help learners practice recall and identify topics that need more review.',
    approach:
      'Create or import study materials, review generated questions, and use practice results to choose what to revisit.',
    risks: [
      {
        risk: 'Generated cards may misstate the source or ask questions with ambiguous answers.',
        mitigation:
          'Review cards against the original notes and correct errors before sharing a study set.',
      },
      {
        risk: 'A high score on repeated questions can hide weak understanding.',
        mitigation:
          'Mix familiar questions with new examples and check whether learners can explain their answers.',
      },
    ],
    success:
      'A learner can identify weak topics and apply what they studied to a question they have not seen before.',
  },
  {
    id: 'artificial-analysis',
    title: 'Artificial Analysis',
    category: 'AI/ML',
    tags: ['AI Projects', 'Benchmark', 'Model Evaluation'],
    industryFocus: {
      industry: 'Cross-industry',
      scenario:
        'Compare models for a document extraction workflow using representative samples, then weigh reported benchmark scores against the cost and latency of your own runs.',
      measurement:
        'Compare field-level accuracy, cost per completed document, and p95 latency under the same settings.',
    },
    productUrl: 'https://artificialanalysis.ai/',
    description:
      'Interactive benchmark site for comparing AI models on capabilities, latency, and cost.',
    goal: 'Help users compare AI products using measured results and choose which options to evaluate on their own tasks.',
    approach:
      'Explore interactive charts and leaderboards, then compare models across benchmarks and operating metrics relevant to a use case.',
    risks: [
      {
        risk: 'A composite ranking can hide weaknesses that matter for a specific task.',
        mitigation:
          'Read the benchmark methodology, inspect results by task type, and validate the shortlist on representative work.',
      },
      {
        risk: 'Model revisions, pricing changes, and different test settings can make older comparisons misleading.',
        mitigation:
          'Check model versions and measurement dates, and compare results from tests with consistent settings.',
      },
    ],
    success:
      'A user can identify a shortlist and explain the measured trade-offs that justify it.',
  },
  {
    id: 'elicit',
    title: 'Elicit',
    category: 'AI/ML',
    tags: ['SaaS', 'AI Projects'],
    productUrl: 'https://elicit.com/',
    description:
      'AI research workspace for finding papers, extracting evidence, and reviewing cited summaries.',
    goal: 'Help researchers screen literature and trace findings back to the papers that support them.',
    approach:
      'Enter a research question, screen suggested papers, and check extracted findings against the source passages.',
    risks: [
      {
        risk: 'Automated screening can miss relevant work, and a summary can misstate a study result.',
        mitigation:
          'Read the cited passage in context and compare important claims with the original publication.',
      },
      {
        risk: 'Search results may miss newer, inaccessible, or differently indexed research.',
        mitigation:
          'Record the search criteria and date, and verify important conclusions in additional sources.',
      },
    ],
    success:
      'A reviewer can trace each material claim to a publication and distinguish supporting evidence from uncertainty.',
  },
  {
    id: 'terminal-bench',
    title: 'Terminal-Bench',
    category: 'AI/ML',
    tags: ['Benchmark', 'AI Projects'],
    industryFocus: {
      industry: 'Financial services',
      scenario:
        'Evaluate a terminal agent on back-office payment reconciliation. Give it synthetic payment and settlement files and ask it to report missing, duplicate, and mismatched records.',
      measurement:
        'Check that both exact-match totals and exception records agree with the expected results, including repeated imports and rounding cases.',
    },
    productUrl: 'https://www.tbench.ai/',
    illustrationAlt:
      'A terminal window surrounded by isolated test environments and outcome indicators',
    description:
      'Benchmark for evaluating how agents complete practical tasks in a terminal.',
    goal: 'Measure whether an agent can complete a command-line task and leave the environment in the expected state.',
    approach:
      'Run a task in an isolated environment and check the resulting files or system state with task-specific tests. Review the run log when a task fails.',
    risks: [
      {
        risk: 'Differences in environment versions, time limits, or agent permissions can make runs hard to compare.',
        mitigation:
          'Record the task and environment versions, standardize tool access and budgets, and report infrastructure failures separately.',
      },
      {
        risk: 'A check that covers only one expected solution can reject another valid result.',
        mitigation:
          'Write checks against the required outcome and test them against multiple valid and invalid examples.',
      },
    ],
    success:
      'A reviewer can reproduce a task run and determine whether the final state meets the stated requirements.',
  },
  {
    id: 'swe-bench',
    title: 'SWE-bench',
    category: 'AI/ML',
    tags: ['Benchmark', 'AI Projects'],
    industryFocus: {
      industry: 'Enterprise software',
      scenario:
        'Use a SWE-bench-style task to evaluate a patch for an order synchronization service that creates duplicate records when a connector retries a failed delivery.',
      measurement:
        'Verify that retrying the same event creates a single order record and that an ordinary first-time delivery still works.',
    },
    productUrl: 'https://www.swebench.com/',
    illustrationAlt:
      'An issue ticket flows through a proposed code patch to a row of test results',
    description:
      'Benchmark for evaluating coding agents on software issues from real repositories.',
    goal: 'Measure how often an agent can resolve a repository issue with a change that passes the benchmark tests.',
    approach:
      'Start from the specified repository snapshot, ask the agent to address the issue, and apply its proposed patch in the benchmark environment.',
    risks: [
      {
        risk: 'Public issue discussion and patches may already be familiar to a model, inflating measured performance.',
        mitigation:
          'Report the benchmark variant and model settings, and complement public scores with held-out tasks when judging performance on unseen work.',
      },
      {
        risk: 'A passing patch can still introduce a regression that the available tests do not cover.',
        mitigation:
          'Review the changes and check related behavior when drawing conclusions about software quality.',
      },
    ],
    success:
      'The patch passes the required checks and the recorded setup lets another evaluator reproduce the result.',
  },
  {
    id: 'inspect-model-evaluation',
    title: 'Model Evaluation with Inspect AI',
    category: 'AI/ML',
    tags: ['Benchmark', 'AI Projects', 'Model Evaluation'],
    industryFocus: {
      industry: 'Education technology',
      scenario:
        'Compare models that answer school IT support questions using a small set of approved help articles. Include questions that the supplied articles do not answer.',
      measurement:
        'Score answer accuracy, citation support, and the ability to acknowledge gaps in the source material.',
    },
    productUrl: 'https://inspect.aisi.org.uk/',
    illustrationAlt:
      'Model responses and sample cards pass through an evaluation prism into a comparison scorecard',
    description:
      'A model evaluation case study using a reusable task, dataset, and scoring workflow.',
    goal: 'Compare model behavior on representative tasks and collect enough evidence to explain differences in results.',
    approach:
      'Define labeled samples and scoring criteria, run candidate models under comparable settings, and review outputs and logs alongside aggregate scores.',
    risks: [
      {
        risk: 'Ambiguous prompts or an inconsistent scorer can reward the wrong behavior.',
        mitigation:
          'Test scoring rules against known examples and compare a sample of scores with human review.',
      },
      {
        risk: 'An average score can hide failures on a small set of important cases.',
        mitigation:
          'Report results by task type, inspect low-scoring samples, and record the model and dataset versions for repeat runs.',
      },
    ],
    success:
      'Reviewers can reproduce the comparison and trace surprising scores back to the sample, response, scoring rule, or environment.',
  },
];
