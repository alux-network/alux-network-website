const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");
const dropdownTrigger = document.querySelector('[aria-controls="learn-menu"]');
const navDropdowns = document.querySelectorAll(".nav-dropdown");
const langButtons = document.querySelectorAll(".lang-button");
const langDropdown = document.querySelector(".lang-dropdown");
const langSwitch = document.querySelector(".lang-switch");
const cookieBanner = document.querySelector(".cookie-banner");
const cookieAccept = document.querySelector(".cookie-accept");
const pageContent = document.querySelector("#page-content");
const currentPage = document.body.dataset.page || "home";
const homeHref = window.location?.protocol === "file:" ? "index.html" : "/";
document.querySelectorAll('.brand, [data-nav="home"]').forEach((anchor) => {
  anchor.setAttribute("href", homeHref);
});
const memoryStore = {};
let staticRoadmapHTML = null;
const mobileQuery = window.matchMedia("(max-width: 1180px)");

const ui = {
  en: {
    roadmapSort: { label: "Roadmap order", newest: "Newest", oldest: "Oldest" },
    languageLabel: "Language",
    primaryNavigationLabel: "Primary navigation",
    menuToggleLabel: "Toggle navigation menu",
    nav: {
      home: "Home",
      vs: "For AI Agents",
      learn: "Learn",
      devs: "Devs",
      tools: "Tools",
      more: "More",
      community: "Community",
      media: "Media",
      learnGlvm: "GLVM",
      blog: "Blog",
      learnAlux: "ALUX VS Others",
      learnPcc: "Runtime Lab",
      team: "Team",
      roadmap: "Roadmap",
      explorer: "Explorer",
      cta: "Contact Us"
    },
    footer: {
      copyright: "Copyright © 2026 Foundation ALUX"
    },
    cookie: {
      title: "This site uses cookies.",
      text: "Cookies may be used to improve the site experience.",
      button: "Accept"
    }
  }
};

// Language names are autonyms, not translated product copy.
const visibleLanguageNames = Object.fromEntries(window.ALUX_LOCALES.map(locale => [locale.code, locale.name]));
const supportedLanguages = new Set(window.ALUX_LOCALES.map(locale => locale.code));

const homeHeroActions = {
  en: [
    { label: "Read the Thesis →", href: "alux-vs-others.html", variant: "primary" },
    { label: "Start Building →", href: "developers.html", variant: "secondary" }
  ]
};

const homeFaqItems = {
  en: [
    ["Is ALUX just another faster L1?", "No. Faster L1s accelerate the same abstraction: one-shot state updates that happen within one block. ALUX is a decentralized concurrent runtime for Long Transactions that can wait, resume, join across multiple channels, or select whichever channel becomes ready first; their state updates are no longer constrained by a block boundary. Through its GLVM architecture—Virtual Machine Abstraction—the same logical transaction is designed to extend beyond block boundaries toward shard and system boundaries."],
    ["What becomes possible on ALUX that ordinary smart contracts cannot do?", "ALUX extends the smart-contract model into a decentralized durable execution engine for long-running jobs. A workflow can run concurrent processes, suspend across blocks, wait for external tools or people, resume, and join results without exposing half-completed state. Runtime-mediated external channels can interact with supported off-chain services without separate oracle-and-relayer choreography. The architecture is designed to extend the same atomic model horizontally, so cross-shard effects commit or abort together; cross-shard execution remains on the roadmap."],
    ["Why is ALUX built for AI agents?", "An on-chain agent is naturally a Long Transaction. Calling an LLM or a tool takes time; waiting for a human response also takes time. The workflow cannot be forced into an instant, one-block call. ALUX lets it preserve execution context, suspend, resume when inputs arrive, coordinate concurrent agents, and finalize through replayable execution."],
    ["What is Object Capability (OCAP)?", "Object Capability (OCAP) is a security model where the only way a piece of code can access a resource is by being explicitly given a reference (a capability) to that resource. In an OCAP system, the same object reference both identifies a resource (designation) and grants permission to use it (authorization)."],
    ["How does ALUX keep Long Transactions deterministic?", "ReplayTrie records the non-deterministic COMM choices that affect execution, enabling bit-exact deterministic replay inside the ALUX runtime so validators can reproduce the same execution outcome."],
    ["Can existing smart contract developers use it?", "TVM runs EVM bytecode inside isolated sandboxes, so most EVM contracts can be migrated to ALUX with minimal changes. ALUX also presents an Ethereum-compatible view through a set of commonly used eth_* JSON-RPC methods."],
    ["Some other chains also claim to support cross-block transactions. How is ALUX different?", "<strong>The keyword is atomicity.</strong><br><br><strong>Compensation / Saga:</strong> <code>commit → commit → ✗ fail → run compensating undo</code><br>Each step commits locally, intermediate states are visible, compensation can also fail, and external effects cannot always be reversed. This is eventual consistency. Some asynchronous chains, including ICP and Rialo, lean on this model. It is easier to implement, but unsuitable for applications that require stronger ACID guarantees.<br><br><strong>ALUX all-or-nothing:</strong> <code>stage → stage → ✗ fail → discard everything</code><br>Nothing commits until the whole transaction commits. On abort, uncommitted effects are discarded and no partial state becomes observable. That is true ACID atomicity across block heights."],
    ["Why is OCAP a stronger and composable security model?", "Object Capability (OCAP) is a stronger security model because authority is represented by explicit, unforgeable capabilities rather than global identities or access control lists. It follows the principle that designation is authorization: possessing a capability both identifies a resource and grants permission to use it, eliminating ambient authority and reducing the attack surface. Because capabilities can be safely delegated, attenuated, and revoked, security policies become local to the objects involved instead of being scattered across a centralized permission system. This makes OCAP naturally composable, allowing complex applications, smart contracts, and AI agent workflows to be built from independently secure components while preserving the principle of least privilege."],
    ["What does it mean for OCAP to be natively supported in ALUX?", "ALUX’s Tuple-Space Virtual Machine (TVM) implements the Object Capability (OCAP) model directly at the bytecode level. The instruction set contains no operations for forging or constructing arbitrary object references, ensuring that capabilities can only be acquired through explicit delegation. This guarantees that all authority is both unforgeable and explicitly transferred."]
  ]
};

const developerDiscordUrl = "https://discord.gg/6RRUKmfBCm";

const pageData = {
  home: {
    metaTitle: "ALUX — Building the Global VM",
    metaDescription: "GLVM is ALUX's architecture for one logical execution layer across physically distributed TVMs, coordinating concurrency, replay, authority, finalization, replication, and consensus.",
    hero: {
      eyebrow: "ALUX Network",
      title: "Building the global VM",
      loop: "",
      text: "Imagine one logical virtual machine that runs everywhere—across public blockchains, private clusters, and client environments such as phones and browsers—while abstracting the underlying state, threads, replication, and consensus. Developers write one concurrent program; where it runs becomes a configuration choice rather than an architectural constraint. Its parts still commit together as one atomic result. That is Virtual Machine Abstraction, and ALUX is building it."
    },
    sections: [
      {
        type: "architecture",
        eyebrow: "Virtual Machine Abstraction",
        title: "One logical execution layer<br>Physically distributed",
        text: "GLVM gives developers one concurrent execution model above many TVMs. The ALUX chain runtime is the current foundation; private cloud is the next integration surface, while client-device deployment remains on the roadmap.",
        architecture: {
          world: {
            title: "World Operating System",
            items: [
              "Service/Agent<br>Registration & Finding",
              "Service/Agent Orchestration",
              "Programmable Capability"
            ]
          },
          runtime: {
            title: "ALUX — Decentralized Concurrent Runtime",
            vm: "GLVM",
            controls: ["State + Threads", "Replication", "Consensus"],
            tvms: ["TVM", "TVM", "TVM"],
            caption: "Each machine runs one TVM; together they form GLVM."
          },
          infrastructure: {
            title: "Physical Infrastructure",
            groups: [
              ["Public Blockchain", "Blockchain Nodes"],
              ["Private Cluster", "Cloud / Enterprise Nodes"],
              ["Client Hardware", "Phones / Browsers"]
            ]
          }
        }
      },
      {
        id: "home-agent-runtime",
        type: "removed"
      },
      {
        type: "capabilityMap",
        eyebrow: "Capability Map",
        title: "ALUX Runtime Capability Map",
        mapKicker: "",
        mapTitle: "ALUX Capability Map",
        mapIntro: "Drag modules into ALUX Runtime to see how they compose inside one GLVM model.\nDouble-click any card for the deeper note.",
        text: "Drag modules into ALUX Runtime to see how they compose inside one GLVM model.\nDouble-click any card for the deeper note.",
        guideSteps: ["Drag into ALUX Runtime", "Double-click for detail"],
        comboLabel: "Runtime Connection",
        comboTitle: "Connect a module to ALUX",
        comboDefault: "Drop a module onto ALUX Runtime to see how it composes inside GLVM.",
        inspectorLabel: "Module Trace",
        inspectorTitle: "Open a module",
        inspectorDefault: "Double-click a card to flip it into a short note on what it does, why it matters, and where it touches real services.",
        featuredClusterIds: ["execution", "authority", "transaction", "consensus", "build", "data"],
        core: {
          label: "Virtual Machine Abstraction",
          title: "ALUX Runtime",
          text: "GLVM brings concurrent TVM execution, native OCAP support, cross-block atomicity, and BlockGit finality together as one logical execution layer.",
          items: ["One Logical Layer", "Concurrent Runtime", "Atomic Commit"],
          detailTitle: "One logical model across environments",
          detailTechnical: "ALUX abstracts the state, threads, replication, and consensus beneath a single concurrent execution model.",
          detailBusiness: "Developers target one concurrent model while the runtime coordinates execution across an expanding set of environments.",
          runtimeLabel: "ALUX Runtime",
          runtimeTitle: "One logical execution layer",
          runtimeTechnical: "TVM execution, Native OCAP Support, cross-block commit logic, and BlockGit finality meet inside one runtime abstraction.",
          runtimeBusiness: "The architecture keeps one developer model across chain, private cloud, and future client-device execution surfaces."
        },
        clusters: [
          {
            id: "execution",
            label: "Tuple-Space Virtual Machine",
            title: "TVM Bytecode VM",
            text: "The Tuple-Space Virtual Machine executes bytecode processes that fork, wait, resume, and communicate through typed channels.",
            items: ["Bytecode VM", "Tuple Space", "Typed Channels", "Wait / Resume"],
            detailTitle: "Services pause and resume",
            detailTechnical: "TVM bytecode processes communicate through typed tuple-space channels. They can wait on input, resume later, and keep their execution context.",
            detailBusiness: "Agents, reservations, approvals, and workflows can run as live services instead of one-shot transactions.",
            runtimeLabel: "Tuple-Space Virtual Machine",
          runtimeTitle: "TVM runs bytecode services",
          runtimeTechnical: "Tolang compiles into TVM bytecode. Processes fork, wait, resume, and communicate through typed tuple-space channels without shared memory.",
          runtimeBusiness: "This lets ALUX run live services rather than only one-shot transactions."
          },
          {
            id: "authority",
            label: "Object Capability Security",
            title: "Native OCAP Support",
            text: "Unforgeable references make authority explicit: a process can use only capabilities it created or was passed, and those capabilities can be scoped, attenuated, and constrained by runtime rules.",
            items: ["Namespaces", "Delegation", "Attenuation", "Lifecycle Types"],
            detailTitle: "Scoped authority",
            detailTechnical: "OCAP represents authority as unforgeable channel references. A process can use only references it created or was explicitly passed; capabilities can then be attenuated and constrained by channel usage and lifecycle rules.",
            detailBusiness: "Each task receives only the capabilities it needs; authority unrelated to the task never enters its execution context.",
            runtimeLabel: "Native OCAP Support",
            runtimeTitle: "OCAP is native\nto\u00A0the\u00A0VM",
          runtimeTechnical: "OCAP channel references are unforgeable. Each process starts only with capabilities explicitly introduced into its environment; namespaces, attenuation, and lifecycle rules narrow what each holder can do.",
          runtimeBusiness: "Prompt injection may influence a process, but it cannot invoke capabilities that were never passed into that process."
          },
          {
            id: "transaction",
            label: "Transaction Layer",
            title: "Vertical Atomicity",
            text: "A Long Transaction can suspend at a block boundary, resume in a later block, and still finalize as one ALUX transaction. Its ALUX state changes remain staged until commit; on abort, uncommitted effects are discarded.",
            items: ["Cross-Block", "Suspend / Resume", "Atomic Finalization", "Replay Evidence"],
            detailTitle: "One transaction across many block heights",
            detailTechnical: "Segments and partitions preserve progress at suspension points. ReplayTrie, isolation, and commit rules let validators resume and reproduce the same transaction across later blocks.",
            detailBusiness: "Wait for approvals, external data, or another service without exposing a chain of partially committed ALUX states.",
            runtimeLabel: "Transaction Layer",
          runtimeTitle: "Vertical atomicity\nacross block heights",
          runtimeTechnical: "Segments, partitions, ReplayTrie, isolation, and commit rules preserve one transaction across suspension and later-block resumption.",
          runtimeBusiness: "Long-running workflows can wait without exposing partially committed ALUX state."
          },
          {
            id: "framework",
            label: "Service Orchestration",
            title: "Segments + Fringe",
            text: "Framework services turn execution traces into partitions, route replay, and build fringes without blocking live work.",
            items: ["Segment Pool", "Fringe Builder", "Dependency DAG", "Actor Services"]
          },
          {
            id: "consensus",
            label: "Consensus Layer",
            title: "BlockGit Finality",
            text: "BlockGit finalizes concurrent blocks as DAG fringes; weak links and block merge keep finality coherent without a single queue.",
            items: ["DAG Blocks", "Weak Links", "Block Merge", "Fringes"],
            detailTitle: "Parallel work finalizes",
            detailTechnical: "BlockGit arranges concurrent blocks as DAG fringes. Strong and weak links plus merge rules decide which effects become final.",
            detailBusiness: "The network keeps service progress concurrent without forcing every workflow into one global queue.",
            runtimeLabel: "Consensus Layer",
            runtimeTitle: "BlockGit finalizes\nconcurrent\u00A0work",
          runtimeTechnical: "Validators produce DAG blocks. Strong and weak links plus block merge decide which effects become part of the next coherent fringe.",
          runtimeBusiness: "The network can keep progress concurrent without forcing everything through one sequential queue."
          },
          {
            id: "build",
            label: "Compatibility Layer",
            title: "Heterogeneous VM Sandbox",
            text: "Supported EVM workloads run in isolated sandboxes today and coordinate with the concurrent TVM through TSAC adapters. The same compatibility layer is designed to host additional guest VMs; WASM remains on the roadmap.",
            items: ["EVM Today", "Isolated Sandboxes", "TSAC Adapters", "WASM Planned"],
            detailTitle: "Sequential VMs, concurrent coordination",
            detailTechnical: "Each EVM instance keeps its own stack and memory. Reads, writes, and contract calls that touch global state pass through TSAC, where TVM can coordinate them with other live processes.",
            detailBusiness: "Bring supported EVM contracts into ALUX while the runtime handles concurrency at the coordination layer.",
            runtimeLabel: "Compatibility Layer",
          runtimeTitle: "Guest VMs run\nin isolated sandboxes",
          runtimeTechnical: "Supported EVM instances keep their own stack and memory while TSAC routes global-state operations into concurrent TVM coordination. Additional guest VMs remain an expansion path.",
          runtimeBusiness: "Builders can bring supported EVM contracts into ALUX today; WASM remains on the roadmap."
          },
          {
            id: "node",
            label: "Node Network",
            title: "Full Node + RPC",
            text: "The node layer exposes RPC, P2P, storage context, and static service surfaces around the runtime.",
            items: ["eth_* RPC", "P2P Gossip", "Storage Context", "Static Site"]
          },
          {
            id: "proof",
            label: "Validator Proof",
            title: "Replay + Trace",
            text: "Branch identifiers and replay logs let validators reproduce non-deterministic COMM events deterministically.",
            items: ["BranchId", "COMM Events", "Replay Log", "Deterministic Replay"]
          },
          {
            id: "tooling",
            label: "Developer Tooling",
            title: "LSP + Playground",
            text: "Compiler diagnostics, expand, format, and playground runs make service logic visible before it reaches a live node.",
            items: ["Diagnostics", "Expand", "Compiler Format", "Run / Simulate"]
          },
          {
            id: "data",
            label: "Roadmap · Sharding",
            title: "Horizontal Atomicity",
            text: "Design target: extend the same all-or-nothing transaction boundary across shards. Every shard-local effect commits together or none does, and unrelated transactions should never observe a partial cross-shard result.",
            items: ["Cross-Shard", "One Transaction", "All-or-Nothing", "No Partial State"],
            detailTitle: "One transaction across many shards — Roadmap",
            detailTechnical: "The target model stages updates on every participating shard behind one transaction boundary. If any shard-local call fails, all staged updates are discarded before becoming observable. Cross-shard execution is not implemented in the current runtime.",
            detailBusiness: "Scale horizontally without asking applications to repair partially committed state with Saga compensation.",
            runtimeLabel: "Architecture Target",
          runtimeTitle: "Horizontal atomicity\nacross shards",
          runtimeTechnical: "The design requires all participating shard-local effects to commit together or abort together, while tentative intermediate state remains unobservable. Cross-shard execution remains on the roadmap.",
          runtimeBusiness: "Horizontal scale should not force applications to recover from half-completed shard interactions."
          }
        ],
        combinations: [
          {
            nodes: ["execution", "authority"],
            label: "Autonomous Service",
            title: "Long-lived agents with scoped authority",
            technical: "A process can wait, resume, and delegate only the capabilities it was explicitly given.",
            business: "Replaces shared API keys with explicitly passed, attenuated authority; budget and time-window policy remain product-layer targets."
          },
          {
            nodes: ["execution", "transaction"],
            label: "Workflow Primitive",
            title: "Cross-block service workflows",
            technical: "Wait/resume execution combines with commit points, isolation, rollback, and ReplayTrie evidence.",
            business: "Supports reservations, escrow, settlement, supply-chain handoffs, and other workflows that cannot finish in one block."
          },
          {
            nodes: ["authority", "build"],
            label: "Capability App Direction",
            title: "Programmable permission services",
            technical: "Tolang and TSAC expose channel-based authority that can be passed and attenuated; richer audit and market policy belong to the product layer.",
            business: "Provides a foundation for scoped data access, agent actions, enterprise approvals, and reusable service rights."
          },
          {
            nodes: ["transaction", "consensus"],
            label: "Concurrent Finality",
            title: "More work, bounded conflicts",
            technical: "BlockGit DAG finality and block merge select a coherent result while long transactions remain replayable and verifiable.",
            business: "Makes high-throughput service execution practical without forcing every workflow into a synchronous queue."
          },
          {
            nodes: ["transaction", "framework"],
            label: "Cross-Block Scheduler",
            title: "Services keep moving across block boundaries",
            technical: "Segments, partitions, and fringe building preserve partial progress while replay keeps validation deterministic.",
            business: "Lets service work pause for real-world inputs, resume later, and still settle as one replayable atomic result."
          },
          {
            nodes: ["execution", "framework"],
            label: "Process Orchestration",
            title: "Join and select across channels",
            technical: "Concurrent TVM processes can fork, wait, join multiple channel results, or select the first event that becomes ready.",
            business: "Complex applications coordinate many live processes without being reduced to a chain of one-shot transactions."
          },
          {
            nodes: ["execution", "proof"],
            label: "Verifiable Async",
            title: "Asynchronous work validators can replay",
            technical: "COMM events, BranchId, and replay logs turn concurrent execution into deterministic validation evidence.",
            business: "AI/API workflows can run asynchronously while producing replay evidence that validators can reproduce."
          },
          {
            nodes: ["build", "node"],
            label: "Ethereum Entry",
            title: "Ethereum-facing entry into the service runtime",
            technical: "Implemented eth_* RPC methods, Solidity entry points, and TSAC adapters route supported EVM workloads into ALUX services.",
            business: "Lets builders evaluate familiar EVM tooling where the current RPC and EVM surface is supported."
          },
          {
            nodes: ["framework", "consensus"],
            label: "Block Production Loop",
            title: "Execution evidence becomes finalizable work",
            technical: "Framework services collect sealed segments, build candidate blocks, and hand coherent fringes to BlockGit.",
            business: "Connects live service execution to validator economics without turning every service into a single monolithic transaction."
          },
          {
            nodes: ["build", "tooling"],
            label: "Builder Loop",
            title: "From source to runnable services",
            technical: "Tolang compiler APIs, LSP diagnostics, expand, format, playground runs, and TSAC adapters shorten the loop from source to runtime behavior.",
            business: "Makes ALUX easier to evaluate: teams can inspect, test, and iterate on service logic before wiring a full production node."
          }
        ],
        outcome: {
          label: "ALUX OpenClaw",
          title: "Open Capability Layer",
          text: "The OpenClaw direction is to make scoped capabilities discoverable, delegated, composable, and auditable across agents, apps, and organizations.",
          items: ["Discover", "Delegate", "Compose", "Audit"],
          runtimeLabel: "ALUX OpenClaw",
          runtimeTitle: "OpenClaw is the capability surface",
          runtimeTechnical: "The current OCAP foundation supplies unforgeable references, explicit passing, and attenuation; discovery and broader audit policy remain product-layer work.",
          runtimeBusiness: "This is the product-facing direction for programmable authority in decentralized services."
        }
      },
      {
        id: "home-core-capabilities",
        type: "removed"
      },
      {
        id: "home-composability-middleware",
        type: "removed"
      },
      {
        id: "home-how-it-works",
        type: "removed"
      },
      {
        type: "cards",
        eyebrow: "Use Cases",
        title: "What You Can\nBuild on ALUX",
        text: "Build workflows that keep their context while they wait, coordinate parallel work, and settle as one result. Current capabilities and roadmap targets are labeled separately.",
        items: [
          ["Long-Running AI Agents on Chain", "A workflow starts several agents in parallel. Some call the Claude API, while other steps wait for user input. The main agent continues only after every branch finishes, even when the workflow runs for about 30 minutes. Claude and user input connect at the application layer; ALUX provides durable fork, wait, join, capability passing, and replayable execution."],
          ["BTC Price Aggregation from Three Exchanges", "A contract starts three parallel processes through configured external-I/O adapters to read BTC prices from Binance, Coinbase, and Kraken. A fourth process waits for all three, joins their results, normalizes the quotes, computes the median, and then continues. ALUX makes the execution reproducible; the selected endpoints still determine source truth."],
          ["Cross-Shard Atomic Execution", "Contract a on Shard A stages payment for a ticket managed by contract b on Shard B. If b fails because the ticket is already sold, a's payment is rolled back. Only when both steps succeed do payment and ticket ownership commit together; other transactions see neither partial state. Cross-shard atomic execution is a roadmap target, not a live capability today."],
          ["Programmable Money with Composable Rules", "Alice gives Bob a purse containing 1 ALUX and adds a rule: the funds must be used within 10 days. When Bob gives the same purse to Carole, he adds a second rule: it may be used only to buy books. Carole must satisfy both rules, and passing the purse does not duplicate the funds. The time limit and spending rule are enforced by application logic."]
        ],
        demos: [
          { type: "workflow", label: "durable-agent.tox", status: "RUNTIME + APP INTEGRATION", steps: ["Fork agents", "Call Claude", "Wait for human", "Join all", "Continue"] },
          { type: "parallel", label: "btc-median.tox", status: "SUPPORTED I/O PATH", lanes: ["BINANCE", "COINBASE", "KRAKEN"], core: "JOIN → MEDIAN" },
          { type: "systems", label: "ticket settlement", status: "ROADMAP", nodes: ["PAYMENT / A", "ATOMIC LINK", "TICKET / B"], footer: "Both commit or both abort" },
          { type: "capability", label: "Purse containing 1 ALUX", status: "APPLICATION POLICY", rows: [["Alice", "Use within 10 days"], ["Bob", "Books only"], ["Carole", "Both rules apply"]] }
        ],
        cta: {
          eyebrow: "Build beyond the one-shot transaction",
          title: "Explore the runtime primitives behind long-running workflows.",
          text: "Use Runtime Lab to inspect fork, wait, join, external input, replay, and atomic finalization across the ALUX execution model.",
          label: "Open Runtime Lab"
        }
      },
      {
        type: "removed"
      },
      {
        type: "removed"
      },
      {
        type: "faq",
        eyebrow: "Frequently Asked Questions",
        title: "FAQ",
        hint: "Click a question to view the answer",
        faqOrder: [1, 2, 0, 6, 4, 3, 7, 8, 5],
        items: homeFaqItems.en
      },
      {
        type: "links",
        eyebrow: "Learn More",
        title: "Channels",
        itemOrder: [2, 1, 3, 0, 5, 6, 4, 7],
        items: [
          ["GitHub", "https://github.com/alux-network"],
          ["Telegram", "community.html#telegram"],
          ["X", "https://x.com/alux_network"],
          ["Discord", "https://discord.gg/HTBcp4ehDy"],
          ["Instagram", "https://www.instagram.com/alux.network/"],
          ["YouTube", "https://www.youtube.com/@alux.network"],
          ["LinkedIn", "https://www.linkedin.com/company/foundation-alux/"],
          ["Facebook", "https://www.facebook.com/alux.network"]
        ]
      }
    ]
  },
  aluxVsOthers: {
    metaTitle: "ALUX VS Others | ALUX Network",
    metaDescription: "How ALUX extends short VM calls into replayable long transactions, with EVM compatibility today and broader cross-runtime composition on the roadmap.",
    brandLetters: ["a", "l", "u", "x", ".", "n", "e", "t", "w", "o", "r", "k"],
    title: "ALUX Network - A Distributed Runtime<br>to Unify Web 2 &amp; 3",
    article: {
      kicker: "ALUX Network",
      title: "A Distributed Runtime to Unify Web 2 & 3",
      text: "Blockchains are essentially state transition machines. ALUX expands the model from short, isolated VM calls into replayable long transactions: cross-block execution and verifiable Web 2 I/O today, with cross-runtime and cross-shard composition as the broader architecture.",
      summaryLabel: "Core difference",
      summaryAria: "Article summary",
      summary: [
        ["Most chains", "Short, isolated VM calls"],
        ["ALUX", "Replayable long transactions"],
        ["Execution", "Parallel and concurrent today; composite is the target model"],
        ["Transaction semantics", "ACID-style semantics for long transactions"]
      ],
      navLabel: "In this article",
      navTitle: "In this article",
      nav: [
        { label: "The Problem", id: "problem" },
        { label: "Long Transactions", id: "universal" },
        { label: "Execution Model", id: "execution" },
        { label: "Composite & Compatibility", id: "compatibility" }
      ],
      stateTransitionLabels: [
        "Common Web 2 workflow transitions",
        "ALUX Runtime",
        "ALUX target execution model"
      ],
      figureOneCaption: "Figure 1. ALUX extends the Web3 execution model from short updates toward replayable long transactions.",
      figureTwoCaption: "Figure 2. ALUX supports parallel and concurrent state transitions today and models composite transitions as the target architecture.",
      figureThreeCaption: "Figure 3. The composite-transition architecture connects on-chain work with Web 2 services; cross-shard composition remains on the roadmap.",
      figures: {
        stateTakeaway: "<strong>Takeaway:</strong> many chains center on short state updates; ALUX adds replayable long transactions.",
        typesTakeaway: "<strong>Takeaway:</strong> parallelism advances independent work, concurrency enables wait and resume, and composition defines how related effects should settle together.",
        compositeTakeaway: "<strong>Takeaway:</strong> ALUX supports cross-block execution and replayable Web 2 I/O today; cross-shard composition remains planned."
      },
      problemTitle: "The Problem We Are Solving",
      problemText: "Many blockchain VMs focus on short, ordered state updates. ALUX extends that model for workflows that need to wait, resume, coordinate, or cross block boundaries.",
      universalTitle: "ALUX as a Distributed Runtime for Long Transactions",
      universalText: "Instead of treating every transaction as a short isolated state update, ALUX models execution as a runtime that can coordinate parallel, concurrent, and composite transitions.",
      executionTitle: "Execution Model",
      compatibilityTitle: "Composite Transitions and Compatibility",
      closingText: "In short, ALUX does not force every workflow into a short transaction. It makes long transactions that cross blocks and connect to Web 2 replayable today, while cross-shard and broader cross-runtime composition remain part of the architecture and roadmap."
    },
    diagrams: {
      state: {
        aria: "State transition model diagram",
        web2Title: "Web 2 state transitions",
        web3Title: "ALUX target execution model",
        otherTitle: "Other blockchain projects",
        runtimeTitle: "ALUX Runtime",
        shortLabel: "Short transitions",
        longLabel: "Long transitions",
        longDetail: "Composite transitions",
        unsupportedLabel: "short, bounded transitions",
        supportedLabel: "long-transaction model"
      },
      types: {
        aria: "Parallel, concurrent, and composite transition diagram",
        items: [
          {
            label: "Parallel",
            title: "Parallel execution",
            text: "Independent VM instances run side by side when their state does not conflict."
          },
          {
            label: "Concurrent",
            title: "Coroutine execution",
            text: "A transaction can pause, wait, resume, and interleave with other live work."
          },
          {
            label: "Composite",
            title: "Composite transition",
            text: "One workflow can coordinate several execution contexts or external systems; cross-shard composition is planned."
          }
        ]
      },
      composite: {
        aria: "Composite transaction runtime diagram",
        shardOne: "Shard 1",
        shardTwo: "Shard 2",
        web2Service: "Web2 service",
        txA: "TX 2.a",
        txB: "TX 2.b",
        txC: "TX 2.c",
        txD: "TX 2.d",
        crossShardTx: "Cross-shard TX",
        httpGet: "HTTP GET",
        acidGuarantee: "Target ACID boundary",
        request: "request",
        response: "response"
      }
    },
    what: {
      eyebrow: "What is ALUX?",
      title: "ALUX is composability middleware for decentralized services.",
      text: "ALUX is the layer between execution, permissions, commit logic, and consensus. It lets smart contracts and agents pause, wait, resume, coordinate, and carry scoped authority across trust boundaries.",
      items: [
        ["Not a faster database", "Most chains optimize ordered state updates. ALUX gives decentralized services a runtime that stays alive across time."],
        ["A concurrent runtime", "Processes can interleave, suspend, resume, and coordinate through tuple-space messaging instead of forcing every workflow into one block."],
        ["A capability layer", "OCAP-style references make authority explicit and unforgeable, so processes can pass and attenuate what they are allowed to do."]
      ]
    },
    problem: {
      heading: "The Problem We Are Solving:",
      bullets: [
        "Blockchains are essentially state transition machines.",
        "Many current blockchain VMs focus on a narrower class of short, ordered transitions."
      ]
    },
    universal: {
      heading: "ALUX as a Distributed Runtime for Long Transactions:",
      text: "ALUX models parallel, concurrent, and composite transition patterns beyond one-shot state updates."
    },
    execution: [
      {
        shortLabel: "Parallel",
        heading: "Parallel Execution:",
        text: "Isolated <span class=\"alux-vs-accent\">EVM</span> instances can run in parallel today. WASM belongs to the planned heterogeneous-VM direction."
      },
      {
        shortLabel: "Concurrent",
        heading: "Concurrent Execution:",
        text: "ALUX allows TXs to execute as <span class=\"alux-vs-accent\">coroutines</span>, which can be suspended, awakened, and interleaved with each other. Nondeterministically executed, but deterministically replayed."
      }
    ],
    composite: {
      shortLabel: "Composite",
      heading: "Composite Transitions:",
      text: "TXs can span block heights and coordinate on-chain work with replayable HTTPS effects while preserving isolation and <span class=\"alux-vs-accent\">atomic settlement</span> inside the ALUX transaction boundary. Cross-shard composition remains part of the architecture and roadmap."
    },
    compatibility: {
      heading: "Compatibility:",
      text: "ALUX exposes an <span class=\"alux-vs-accent\">EVM</span> path today through its sandbox and Ethereum JSON-RPC. WASM and broader heterogeneous-VM composition are planned; the current baseline does not ship them."
    }
  },
  parallelConcurrentComposable: {
    metaTitle: "ALUX Runtime Lab | ALUX Network",
    metaDescription: "A visual guide to ALUX's current parallel and message-driven execution, plus its target model for atomic composition across system boundaries.",
    hero: {
      eyebrow: "Learn / Runtime Lab",
      title: "Runtime Lab",
      subtitle: "Parallel / Concurrent / Composable",
      text: "ALUX supports replayable long transactions: independent tasks run together and transactions coordinate through messages. The booking scenario illustrates the target model for settling related cross-system effects as one atomic result.",
      visual: {
        src: "assets/parallel-concurrent-composable/alux-runtime.webp?v=20260708-heroimg1",
        alt: "A premium technical illustration of the ALUX runtime connecting nodes, cloud services, devices, agents, capability tokens, and commit rails."
      },
      hotspots: {
        parallel: "Open parallel lanes",
        concurrent: "Open message-driven concurrency",
        composable: "Open composable workflow"
      },
      signals: [
        ["Positioning", "Decentralized concurrent runtime"],
        ["Execution", "Run, interact, wait, settle"],
        ["Boundary", "Capability-scoped workflows"]
      ]
    },
    intro: {
      eyebrow: "The simple difference",
      title: "Three words, three very different runtime jobs",
      text: "Parallel runs independent transactions at the same time. Concurrency lets transactions interact through channels: one transaction can wait for a matching message from another, then continue. Composability binds state transitions from different systems into one auditable atomic transition.",
      claim: "In the current ALUX runtime, independent work can run in parallel, transactions coordinate through messages, and execution can resume across blocks. Atomic composition across independent systems remains an architecture target."
    },
    factLabels: {
      what: "What it means",
      how: "How ALUX does it",
      enables: "What it enables"
    },
    lab: {
      eyebrow: "Try the whole runtime",
      title: "Model one atomic booking",
      text: "Use four actions to explore the target composition model: start reservation and payment checks, leave a room-availability wait, deliver the hotel's matching message, then model a joint confirmation.",
      playLabel: "Play it in order",
      scoreLabel: "State",
      checkpoint: "Booking confirmed",
      checkpointWaiting: "Awaiting both",
      matchLabel: "Message matched",
      lanes: ["Reservation state", "Hotel message", "Payment state", "Booking confirmation"],
      steps: [
        { state: "parallel", label: "01", title: "Start both checks", text: "Reservation and payment checks advance independently." },
        { state: "paused", label: "02", title: "Wait for a room", text: "The reservation leaves an availability condition in the channel." },
        { state: "resumed", label: "03", title: "Hotel replies", text: "The matching message activates the booking continuation." },
        { state: "settled", label: "04", title: "Confirm together", text: "Room hold and payment authorization commit as one result." }
      ],
      actions: {
        parallel: "1. Start both checks",
        pause: "2. Wait for a room",
        resume: "3. Send hotel reply",
        settle: "4. Confirm booking",
        reset: "Reset"
      },
      messages: {
        idle: "Start with step 1. Reservation and payment are managed separately inside the same runtime.",
        parallel: "Parallel: reservation and payment checks advance at the same time without sharing state.",
        paused: "Concurrent wait: the reservation leaves a room-availability condition in the channel; payment work can keep moving.",
        resumed: "Message matched: the hotel replies with availability. ALUX activates the booking continuation; if several matches were possible, ReplayTrie fixes the chosen one.",
        settled: "Composition target: the room hold and payment authorization close together as one all-or-nothing booking result."
      },
      benefits: [
        { state: "parallel", label: "Parallel", title: "Two checks run together", text: "Independent work does not wait behind one global queue." },
        { state: "paused", label: "Concurrent", title: "The booking waits for the hotel", text: "The dependency lives in a channel instead of blocking the runtime." },
        { state: "resumed", label: "Message match", title: "The reply creates the next step", text: "The COMM creates the continuation; ReplayTrie records the choice only when the match is non-deterministic." },
        { state: "settled", label: "Composable", title: "Room and payment confirm together", text: "The target is one all-or-nothing result with reproducible settlement evidence." }
      ]
    },
    modes: [
      {
        id: "parallel",
        label: "Parallel",
        title: "Flight, hotel, transfer, and insurance<br>search at the same time",
        cue: "Four travel searches finish independently",
        image: "assets/parallel-concurrent-composable/parallel.svg?v=20260812-motion-restore4",
        alt: "Multiple isolated execution rails moving forward at the same time.",
        what: "Parallel execution means independent jobs run at the same time. A travel agent can search flights, rooms, transfers, and insurance without making one search wait behind another.",
        how: "Parallel execution is native to ALUX's process calculus: transactions share no memory, and any interaction is confined to tuple-space channels. Independent transactions therefore advance in separate TVM lanes, while Block Merge resolves state overlap at commit time.",
        enables: "More independent work finishes in the same amount of time. But parallelism alone cannot make those jobs exchange messages or let a long transaction wait and continue.",
        conclusion: "Parallelism finds several answers at once. It does not make those jobs interact."
      },
      {
        id: "concurrent",
        label: "Concurrent",
        title: "A booking waits for availability<br>and continues when the reply arrives",
        cue: "The booking waits; a hotel agent replies; the next step begins",
        image: "assets/parallel-concurrent-composable/concurrent.svg?v=20260812-motion-restore4",
        alt: "Two transactions interact through a tuple-space channel: one waits for a matching message, the other sends it, and the waiting continuation resumes while unrelated work keeps moving.",
        what: "Concurrency begins when jobs interact. A booking can leave a waiting condition in a channel, and a hotel service can satisfy it later by sending the matching availability message.",
        how: "The waiting consume is stored as a resource in tuple space. A produce from another transaction matches it, triggering a COMM event that spawns the continuation and moves the Execution Context from Inactive back to Running. If more than one match is possible, ReplayTrie records the chosen COMM for deterministic replay.",
        enables: "A travel agent can keep one long transaction alive across blocks: it waits for room availability, an API response, or a user decision, then continues without blocking unrelated work.",
        conclusion: "Concurrency turns a reply into the next step: the match creates a new continuation instead of merely restarting a stopped lane."
      },
      {
        id: "composable",
        label: "Composable",
        title: "The room and payment<br>confirm together",
        cue: "The booking confirms only when reservation and payment both succeed",
        image: "assets/parallel-concurrent-composable/composable.svg?v=20260812-motion-restore4",
        alt: "A room reservation and payment authorization arrive from different systems. Only after both are ready does one booking confirmation leave the atomic boundary.",
        what: "Composition is not ordinary bundling. The target in this example is to commit the room hold and payment authorization together, or commit neither one.",
        how: "The current runtime provides tuple-space coordination, scoped OCAP references, cross-block continuation, ReplayTrie, and Block Merge. End-to-end atomic composition across independent external systems remains a design target built from those primitives.",
        enables: "The intended result is to avoid a half-finished booking such as money charged without a room, or a room held without payment.",
        conclusion: "The target composition model gives different systems one all-or-nothing result; concurrency carries the messages that lead up to that shared commit."
      }
    ],
    foundations: {
      eyebrow: "Runtime path",
      title: "What keeps a service alive",
      text: "A long-running service stays coherent because every step can run, interact, carry explicit authority, replay deterministically, and settle along one verifiable atomic path.",
      items: [
        ["Run", "TVM process lifecycle", "A process can fork, wait in one block, and resume in a later block without restarting its local execution context."],
        ["Interact", "Tuple space + COMM", "A waiting consume meets another transaction's produce. The match activates the continuation while unrelated work keeps moving."],
        ["Authorize", "OCAP boundaries", "Unforgeable capability references are passed explicitly, so each step receives only the authority it needs; identity does not automatically bring unrelated authority into scope."],
        ["Replay", "ReplayTrie", "Only the non-deterministic COMM choices that matter are recorded, so validators can reproduce the same execution."],
        ["Settle", "BlockGit + Block Merge", "Concurrent work enters verified fringes, where overlaps are classified as accepted, rejected, or undecided before finality."]
      ]
    },
    glvmBridge: {
      eyebrow: "Next layer",
      title: "One logical runtime across many environments",
      text: "Runtime Lab shows current parallel and message-driven execution, then illustrates the target atomic composition model. GLVM describes the broader architecture for extending that logical model across blockchain nodes, cloud services, and personal devices.",
      label: "Explore GLVM",
      href: "glvm.html#architecture"
    },
    close: {
      eyebrow: "Why it matters",
      title: "Not faster blocks. Long-running services.",
      text: "Parallelism handles independent execution. Concurrency handles message-driven interaction and wait/resume. ALUX implements those runtime foundations today and is building toward atomic composition across system boundaries.",
      points: [
        ["Only parallel", "More throughput, but no transaction dependency or message matching."],
        ["Only concurrent", "Transactions can interact and wait, but cross-system effects may still settle separately."],
        ["Only composable", "An atomic boundary exists, but without interaction and waiting it cannot carry long-running dependencies."]
      ],
      links: [
        ["Back to ALUX VS Others", "alux-vs-others.html"],
        ["For AI Agents", "for-ai-agents.html"]
      ]
    }
  },
  team: {
    metaTitle: "Team",
    metaDescription: "Team page content.",
    hero: {
      eyebrow: "Team",
      title: "Team",
      loop: "Team",
      text: "Lead Developers."
    },
    sections: [
      {
        type: "paragraph",
        eyebrow: "About",
        title: "Lead Developers",
        text: "Lead Developers."
      },
      {
        type: "cards",
        eyebrow: "Lead Developers",
        title: "Profiles",
        items: [
          ["Frank He (Atticbee)", "Frank He is a blockchain researcher and entrepreneur. His research includes concurrent virtual machine design and implementation. Prior to ConcurSys, he has been working for more than 15 years as a senior quantitative analyst/developer for Bloomberg, Lehman Brothers and Barclays Capital, building highly scalable risk computation systems. GitHub: github.com/atticbee | X: twitter.com/atticbeeus"],
          ["Tomislav Grospić", "I thrive on thinking outside the box, completely immersing myself in every project. I'm fueled by the innovative spirit of those who push the boundaries of technology and make it a force for good. My first attempt at a cardboard calculator at 5 might not have crunched numbers, but it sparked a lifelong fascination with computation. By 10, that fascination evolved into serious fun with assembly language programming on the C64c. For over a decade, I delved into the world of electronics. The past two decades have seen me become a polyglot programmer, fluent in languages ranging from JavaScript to the esoteric elegance of Haskell. Now, I'm on a mission to unlock the potential of concurrency with process calculus, aiming to revolutionize the ever-evolving blockchain landscape. GitHub: github.com/tgrospic | X: twitter.com/grospic | LinkedIn: linkedin.com/in/tgrospic"],
          ["Tom Yi", "Tom Yi is a blockchain developer, focusing on consensus protocol research. Previously he has been working in the IPC industry for about ten years, responsible for system architecture design, and application development of various platforms, including: DApp, Android&iOS app, cloud service, website and desktop applicaton. His main development languages including C#, Java, Html, JS, OC, TS, C, C++, Solidity and Rust. GitHub: github.com/tom-yi-alux"]
        ]
      }
    ]
  },
  roadmap: {
    metaTitle: "Roadmap | ALUX Network",
    metaDescription: "ALUX Network development roadmap: quarterly milestones for the TVM runtime, BlockGit consensus, the Tolang toolchain, and EVM compatibility from 2023 through 2027.",
    hero: { hidden: true },
    sections: []
  }
};

const glvmPageEn = {
  metaTitle: "GLVM | ALUX Network",
  metaDescription: "Explore GLVM, ALUX's developer-facing logical execution model built on TVM concurrency, replay, object capabilities, atomic finalization, replication, and consensus.",
  hero: {
    eyebrow: "Learn / GLVM",
    title: "GLVM",
    fullName: "Global Logical Virtual Machine",
    tagline: "One logical execution layer, coordinated across many machines.",
    text: "GLVM is the developer-facing execution abstraction ALUX is building from its concurrent runtime. A TVM provides the concrete engine on each participating machine; the GLVM model brings execution state, processes, replay, replication, and consensus into one logical layer.",
    visual: {
      poster: "assets/glvm/20260712_GLVM_全局逻辑主视觉_4K.webp",
      video: "assets/glvm/20260712_GLVM_全局逻辑动效_1080P.mp4",
      alt: "A warm technical cutaway showing multiple physical machines connected beneath one GLVM execution layer."
    },
    signals: [
      ["Physical model", "One TVM per machine"],
      ["Logical model", "One GLVM above them"],
      ["Direction", "Chain to cloud to device"]
    ]
  },
  definition: {
    eyebrow: "The core definition",
    title: "One TVM per machine, coordinated through one logical execution model",
    text: "TVM is the bytecode execution engine on one machine. GLVM defines the system-level execution abstraction across participating TVMs. It is not another bytecode VM; developers target one logical model while deterministic replay, execution continuity, replication, finalization, and consensus are coordinated beneath the abstraction.",
    comparison: [
      {
        label: "TVM",
        title: "Tuple-space Virtual Machine",
        text: "The concrete ALUX execution engine. It runs Tolang bytecode, coordinates independent processes through channels and COMM events, and records the non-deterministic choices required for deterministic replay.",
        note: "One concrete engine inside a machine"
      },
      {
        label: "GLVM",
        title: "Global Logical Virtual Machine",
        text: "GLVM defines the developer-facing logical model across participating TVMs. It provides one boundary for execution state and processes while replay, replication, finalization, and consensus remain beneath the abstraction.",
        note: "One logical system above many machines"
      }
    ],
    axis: [
      ["VM abstraction", "Expanding"],
      ["Vertical atomicity", "Core runtime"],
      ["Horizontal atomicity", "Roadmap"],
      ["Composable security", "Core runtime"]
    ],
    payoff: {
      label: "Core idea",
      title: "One logical execution layer, not one physical machine",
      text: "Developers target one concurrent execution model while the runtime handles scheduling, replay, capability checks, replication, and finalization."
    }
  },
  architecture: {
    eyebrow: "Three-layer architecture",
    title: "Three layers, one developer-facing execution model",
    text: "Physical machines run TVMs; in the GLVM architecture, those engines participate in one shared logical execution model. A future World OS will organize that layer into discoverable, orchestrated services governed by explicit capabilities.",
    instruction: "Select any layer to update the detail panel.",
    layers: [
      {
        id: "world",
        index: "03",
        label: "Layer 3",
        title: "World Operating System",
        text: "The future service layer for agents and applications: registration and discovery, orchestration, and programmable capabilities. It makes services discoverable and collaboration rules explicit.",
        items: ["Service and agent discovery", "Orchestration", "Programmable capabilities"],
        status: "Roadmap"
      },
      {
        id: "runtime",
        index: "02",
        label: "Layer 2",
        title: "GLVM concurrent runtime",
        text: "The logical coordination layer. VM abstraction, concurrency control, object capabilities, deterministic replay, and finalization semantics form the shared execution model for participating TVMs.",
        items: ["GLVM abstraction", "Concurrency and replay", "Capability and finalization"],
        status: "Core runtime · expanding"
      },
      {
        id: "physical",
        index: "01",
        label: "Layer 1",
        title: "Physical infrastructure",
        text: "The machines that do the work. Public-chain nodes provide the current execution foundation. Private or cloud TVMs are the next integration surface; client-device TVMs remain a roadmap path toward local execution.",
        items: ["Public-chain TVM", "Private or cloud TVM", "Client-device TVM"],
        status: "Core · integration · roadmap"
      }
    ]
  },
  continuity: {
    eyebrow: "Execution and atomicity",
    title: "A transaction can wait across blocks, then settle as one",
    text: "Execution evolves from sequential and parallel work to concurrent processes that communicate, wait, and resume. Composite execution extends the model so multiple concurrent transactions can share a higher-level settlement boundary; cross-block continuity provides the vertical foundation for that direction.",
    modes: [
      { id: "sequential", label: "Sequential", text: "One transition follows another.", status: "Baseline" },
      { id: "parallel", label: "Parallel", text: "Independent transitions advance at the same time.", status: "Core runtime" },
      { id: "concurrent", label: "Concurrent", text: "Processes communicate, wait, and resume through channels.", status: "Core runtime" },
      { id: "composite", label: "Composite", text: "Multiple concurrent transactions share a higher-level atomic objective.", status: "Roadmap" }
    ],
    diagram: {
      laneA: "LANE A",
      laneB: "LANE B",
      laneC: "LANE C",
      merge: "MERGE",
      processA: "PROCESS A",
      processB: "PROCESS B",
      wait: "WAIT",
      comm: "COMM",
      send: "SEND",
      resume: "RESUME",
      atomicObjective: "ONE ATOMIC OBJECTIVE",
      ready: "READY",
      allOrNone: "ALL / NONE",
      oneCommit: "ONE COMMIT",
      roadmap: "ROADMAP",
      blockN: "BLOCK N",
      blockN1: "BLOCK N + 1",
      blockN2: "BLOCK N + 2",
      start: "START",
      contextPreserved: "CONTEXT PRESERVED",
      settle: "SETTLE",
      state01: "STATE 01",
      state02: "STATE 02",
      state03: "STATE 03",
      commit: "COMMIT"
    },
    atomicity: {
      label: "Vertical atomicity · core runtime",
      title: "Cross-block execution preserves one transaction context."
    },
    steps: [
      { label: "Start", title: "Begin once", text: "Start one transaction with one scoped set of capabilities." },
      { label: "Suspend", title: "Wait without partial settlement", text: "If an answer or channel match is missing, preserve the continuation instead of finalizing early." },
      { label: "Record", title: "Capture the choice", text: "ReplayTrie records the non-deterministic choice or authenticated response required to reproduce the path." },
      { label: "Resume", title: "Continue the same transaction", text: "A matching COMM event or recorded response wakes the preserved continuation in a later block." },
      { label: "Finalize", title: "Commit or discard", text: "At the finalization boundary, eligible state is committed; rejected tentative state is discarded." }
    ],
    notes: [
      { tone: "current", label: "Core execution path", text: "Concurrent TVM execution · COMM wait and resume · ReplayTrie · cross-block continuation and finalization" },
      { tone: "current", label: "Atomicity model", text: "Tentative intermediate state does not become confirmed state until finalization; a failed path is discarded instead of repaired later through compensating transactions." },
      { tone: "boundary", label: "Native off-chain read", text: "An authenticated HTTPS GET can suspend, record the response, replay, and resume. The data source still determines truth, and irreversible off-chain side effects remain outside rollback." },
      { tone: "roadmap", label: "Horizontal atomicity", text: "Cross-shard atomic execution and composition with independent external systems define the next expansion of the model." }
    ]
  },
  ocapStory: {
    eyebrow: "Object-capability security",
    title: "Give the task one key—not the user’s badge",
    text: "In the CEO–Bob example, identity-based access can carry the ambient authority represented by the CEO’s badge into the task. With object capabilities, the task receives only one key that names Bob’s record. The TVM enforces the reachable boundary at runtime. Without a capability reference to another pre-existing object, the task cannot name or reach it.",
    alt: "A CEO and Bob meet; the identity badge on the left represents broad access, while one OCAP key on the right names only Bob’s record.",
    caption: "CEO + Bob · OCAP key = unforgeable name, not a cryptographic key",
    comparison: [
      {
        tone: "ambient",
        label: "Broad identity authority",
        title: "The badge carries unrelated access into the task",
        text: "Even when the task concerns Bob alone, the identity authority represented by the CEO’s badge can still cover Financials and the records of Alice, Carol, and Bob."
      },
      {
        tone: "explicit",
        label: "Explicit object capability",
        title: "The task receives one key that names Bob’s record",
        text: "This key represents an unforgeable name that identifies Bob’s record. Without a capability reference to another pre-existing object, the task cannot name or reach it. The TVM checks that boundary at runtime."
      }
    ],
    takeaway: {
      label: "POLA · Principle of least authority",
      text: "Model safeguards can reduce unsafe behavior, but capability boundaries enforce least authority at runtime. If an agent has only the key that names Bob’s record, compromise stays within that object instead of expanding to all the identity authority represented by the CEO’s badge."
    },
    boundary: {
      label: "Terminology",
      text: "Here, “key” visually represents an OCAP unforgeable name—a capability reference. It is not a cryptographic key. This guarantee applies to TVM-native, capability-mediated interactions; hosted EVM permissions and external services need their own controls."
    }
  },
  journey: {
    eyebrow: "Workflow explorer",
    title: "Choose the execution surface by trust, response time, and data locality",
    text: "Consider a cross-company device repair: escrow needs independent verification, diagnostics need elastic compute, and the device owner should approve local access. In the GLVM model, each task maps to the execution surface that matches its trust, latency, and data boundary while authority remains explicit.",
    routeLabel: "Choose a requirement",
    routes: [
      {
        id: "trust",
        label: "Needs trust",
        title: "Public-chain TVM + EVM host",
        text: "Hold the warranty escrow and record its approval path where independent validators can verify the transition.",
        status: "Core runtime"
      },
      {
        id: "speed",
        label: "Needs speed",
        title: "Private or cloud TVM",
        text: "Run heavy diagnostics near elastic compute while keeping authority narrow and explicit.",
        status: "Integration"
      },
      {
        id: "locality",
        label: "Needs locality",
        title: "Client-device TVM",
        text: "Read local sensor data and request the owner’s confirmation without exporting every private input.",
        status: "Roadmap"
      }
    ],
    playLabel: "Follow the target flow",
    actions: { play: "Simulate the workflow", reset: "Reset" },
    railLabels: ["Replay", "Commit"],
    steps: [
      { id: "authorize", label: "01", title: "Scoped capability", text: "The repair agent receives only the rights required for this job." },
      { id: "dispatch", label: "02", title: "Plan the dispatch", text: "The workflow maps bounded subtasks to chain, private or cloud, and client-device TVMs." },
      { id: "wait", label: "03", title: "Wait / suspend", text: "On the chain runtime, a missing reply preserves the continuation instead of finalizing the transaction early." },
      { id: "match", label: "04", title: "COMM match", text: "A produced result meets the waiting continuation on a channel; the workflow resumes." },
      { id: "replay", label: "05", title: "Replay proof", text: "ReplayTrie records the choices needed for another validator to reproduce the run." },
      { id: "commit", label: "06", title: "Finalization boundary", text: "BlockGit and Block Merge converge verifiable chain-side results. Extending one atomic commit across every execution surface is the GLVM horizon." }
    ],
    messages: [
      "Ready. Start the simulation to see the target logical flow.",
      "Authority is scoped before work begins.",
      "Each execution surface receives a bounded task.",
      "The chain runtime preserves a waiting continuation.",
      "A matching message wakes the continuation.",
      "Replay evidence makes the path reproducible.",
      "Chain-side results converge; cross-surface atomic commit is the next horizon."
    ]
  },
  stack: {
    eyebrow: "Runtime anatomy",
    title: "Nine capability areas behind the GLVM abstraction",
    text: "GLVM is not a second bytecode VM. These nine architecture views—from TVM execution, object capabilities, and replay to BlockGit, guest VMs, and developer tooling—show the capability system behind its logical execution model.",
    items: [
      { status: "Core runtime", label: "Bytecode VM", title: "TVM · tuple space · COMM", text: "The concrete concurrent engine runs bytecode and lets independent processes exchange data and continuations through channels." },
      { status: "Core runtime", label: "Security", title: "Native object capabilities", text: "Unforgeable references make reachable authority explicit and let the runtime enforce least-authority boundaries." },
      { status: "Core runtime", label: "Atomicity", title: "Cross-block atomic execution", text: "Execution contexts can suspend across blocks, resume from preserved continuations, and reach a deferred finalization boundary." },
      { status: "Core runtime", label: "Finality", title: "BlockGit · fringe · merge", text: "A block DAG, deterministic leader rotation, and merge rules converge concurrent chain-side work without a permanent leader." },
      { status: "Core runtime", label: "Replay", title: "ReplayTrie · trace", text: "Recorded non-deterministic choices and execution traces let validators reproduce the accepted path." },
      { status: "Core runtime", label: "Network", title: "Peer and validator network", text: "The node layer carries proposals, blocks, state evidence, and validator coordination beneath the execution abstraction." },
      { status: "Core runtime", label: "Language", title: "Tolang → tolangc → .tox", text: "Tolang describes concurrent processes; the compiler lowers source into TVM-executable bytecode." },
      { status: "EVM core · WASM roadmap", label: "Guest VMs", title: "EVM host · WASM roadmap", text: "The EVM runs as a stateful guest through TSAC-style coordination. WASM extends the heterogeneous-VM direction." },
      { status: "Developer surface", label: "Tooling", title: "Compiler · LSP · playground", text: "The compiler, LSP, playground, test suite, and diagnostics bring the execution model into developer workflows." }
    ]
  },
  status: {
    eyebrow: "Build horizon",
    title: "The core runtime is taking shape as GLVM expands across environments",
    text: "GLVM grows outward from ALUX’s concurrent chain runtime. Private cloud is the next integration surface; client-device and cross-shard execution remain on the roadmap. The map below separates the core runtime, the surfaces now being extended, and the next architectural horizon.",
    groups: [
      {
        tone: "built",
        label: "Core runtime",
        items: ["Concurrent TVM and COMM", "ReplayTrie and execution traces", "Cross-block suspend / resume paths", "Native OCAP foundations", "EVM host path", "BlockGit DAG, fringe, and merge"]
      },
      {
        tone: "designed",
        label: "Expanding the system",
        items: ["Private or cloud engine deployment", "GLVM abstraction across deployment surfaces", "Production-scale hardening", "Richer policy and guarded-channel controls", "Runtime observability and operator tooling"]
      },
      {
        tone: "planned",
        label: "Roadmap",
        items: ["Cross-shard horizontal atomicity", "WASM guest VM", "Client-device TVM deployment", "Account abstraction and capability registry", "Peer resynchronization after failure and dynamic validator-set changes", "Programmable World OS layer"]
      }
    ]
  },
  close: {
    eyebrow: "Continue learning",
    title: "Explore the runtime, agent workloads, and system comparisons",
    text: "Runtime Lab explains the execution model. For AI Agents shows the workload pattern. ALUX VS Others compares architecture and capabilities across systems.",
    links: [["Runtime Lab", "runtime-lab.html"], ["For AI Agents", "for-ai-agents.html"], ["ALUX VS Others", "alux-vs-others.html"]]
  }
};

const telegramLanguages = [
  ["中文", "zh"], ["한국어", "ko"], ["日本語", "ja"], ["Español", "es"],
  ["العربية", "ar"], ["Русский", "ru"], ["Deutsch", "de"], ["Français", "fr"],
  ["Українська", "uk"], ["Tiếng Việt", "vi"]
];
const communityPage = {
  metaTitle: "Community | ALUX Network",
  metaDescription: "Find ALUX official channels and connect with the community.",
  hero: { title: "Community", text: "Find ALUX official channels and connect with the community." },
  sections: [{
    type: "telegramDirectory", aluxCommunity: "ALUX community", discordJoin: "Join",
    developerCommunity: "Developer community", discordServer: "Official server", announcements: "Official announcements", global: "Global community",
    languages: "Language communities", follow: "Follow channel", join: "Join community"
  }]
};
const mediaPage = {
  metaTitle: "Media | ALUX Network",
  metaDescription: "Find ALUX official media channels.",
  hero: { title: "Media" },
  sections: [{ type: "mediaDirectory" }]
};
const devsPage = {
  metaTitle: "Devs | ALUX Network",
  metaDescription: "Learn Tolang and find ALUX developer resources.",
  sections: [{
    type: "devsDirectory",
    eyebrow: "For developers",
    introTitle: "Build with Tolang",
    introText: "Tolang is an agent-native programming language: built for the long-running workflows AI agents run, and well suited to being written by agents.",
    guideAction: "Read the guide",
    discordAction: "Join the developer Discord",
    codeCaption: "A complete Tolang program: create a channel, send a value, receive it.",
    featuresTitle: "Built for agent workflows",
    featureOneTitle: "Orchestrate workflows",
    featureOneText: "Wait for several inputs to arrive together, or continue with whichever arrives first.",
    featureTwoTitle: "Capability security",
    featureTwoText: "Code can use only what it has been explicitly given, and capabilities cannot be forged.",
    featureThreeTitle: "Waiting is stored as data",
    featureThreeText: "A suspended program is saved as data, not held in memory, so it can wait as long as it needs.",
    featureFourTitle: "Resume on another machine",
    featureFourText: "A suspended program can continue on a different node of the network.",
    resourcesTitle: "Resources",
    guideTitle: "ALUX Programming",
    guideText: "How the ALUX codebase is designed: define what a program means first, then how it runs.",
    discordTitle: "Developer Discord",
    discordText: "Ask questions and share what you build. Start in #getting-started.",
    githubTitle: "GitHub",
    githubText: "Public repositories, specifications and examples from the ALUX team."
  }]
};
const pages = {
  media: { en: mediaPage },
  devs: { en: devsPage },
  community: { en: communityPage },
  home: { en: pageData.home },
  vs: {},
  aluxVsOthers: { en: pageData.aluxVsOthers },
  parallelConcurrentComposable: { en: pageData.parallelConcurrentComposable },
  glvm: { en: glvmPageEn },
  team: { en: pageData.team },
  roadmap: { en: pageData.roadmap }
};

// Language selector badges remain fixed autonyms; all product UI copy comes from the generated catalog.
const visibleLanguageButtonLabels = visibleLanguageNames;

function clonePlainValue(value) {
  if (value === undefined) return undefined;
  return JSON.parse(JSON.stringify(value));
}

function mergeAluxVsDiagrams(baseDiagrams = {}, overrideDiagrams = {}) {
  return {
    ...baseDiagrams,
    ...overrideDiagrams,
    state: {
      ...(baseDiagrams.state || {}),
      ...((overrideDiagrams && overrideDiagrams.state) || {})
    },
    types: {
      ...(baseDiagrams.types || {}),
      ...((overrideDiagrams && overrideDiagrams.types) || {}),
      items: (overrideDiagrams && overrideDiagrams.types && overrideDiagrams.types.items)
        || (baseDiagrams.types && baseDiagrams.types.items)
        || []
    },
    composite: {
      ...(baseDiagrams.composite || {}),
      ...((overrideDiagrams && overrideDiagrams.composite) || {})
    }
  };
}

function setPathValue(target, path, value) {
  const parts = path.split(".");
  let cursor = target;

  parts.slice(0, -1).forEach((part, index) => {
    if (cursor[part] === undefined) {
      const nextPart = parts[index + 1];
      cursor[part] = Number.isInteger(Number(nextPart)) ? [] : {};
    }

    cursor = cursor[part];
  });

  cursor[parts[parts.length - 1]] = value;
}

function applyTranslationEntries(target, entries, prefix) {
  if (!target || !entries) return 0;
  let applied = 0;

  Object.entries(entries).forEach(([key, value]) => {
    if (!key.startsWith(prefix) || typeof value !== "string") return;
    setPathValue(target, key.slice(prefix.length), value);
    applied += 1;
  });

  return applied;
}

function getGeneratedI18nEntries(lang) {
  const bundle = window.ALUX_SITE_I18N || window.ALUX_HOME_I18N;
  if (!bundle || !bundle.entries) return null;
  return bundle.entries[lang] || null;
}

function getTextNodes(root) {
  if (!root || !document.createTreeWalker || typeof NodeFilter === "undefined") return [];
  const nodes = [];
  const walker = document.createTreeWalker(
    root,
    NodeFilter.SHOW_TEXT,
    {
      acceptNode(node) {
        return node.nodeValue.trim()
          ? NodeFilter.FILTER_ACCEPT
          : NodeFilter.FILTER_REJECT;
      }
    }
  );

  while (walker.nextNode()) {
    nodes.push(walker.currentNode);
  }

  return nodes;
}

function applyStaticTextTranslations(root, lang, prefix) {
  const entries = getGeneratedI18nEntries(lang);
  if (!entries) return;

  getTextNodes(root).forEach((node, index) => {
    const translated = entries[`${prefix}${index}`];
    if (typeof translated !== "string") return;

    const leading = node.nodeValue.match(/^\s*/)[0];
    const trailing = node.nodeValue.match(/\s*$/)[0];
    node.nodeValue = `${leading}${translated}${trailing}`;
  });
}

function prepareRoadmapQuarterLabels(root) {
  root.querySelectorAll(".roadmap-milestone-time[data-quarter]").forEach((node) => {
    const localizedLabel = node.textContent.trim();
    const spoken = document.createElement("span");
    spoken.className = "sr-only";
    spoken.textContent = localizedLabel;

    const visible = document.createElement("bdi");
    visible.className = "roadmap-quarter-visible";
    visible.dir = "ltr";
    visible.setAttribute("aria-hidden", "true");
    visible.textContent = node.dataset.quarter;

    node.replaceChildren(spoken, visible);
  });
}

function restoreHashScroll() {
  if (!window.location || !window.location.hash) return;

  const id = decodeURIComponent(window.location.hash.slice(1));
  if (!id) return;

  const target = document.getElementById(id);
  if (!target) return;

  setTimeout(() => {
    const top = target.getBoundingClientRect().top + window.pageYOffset - 104;
    const scrollTarget = Math.max(0, top);
    const scroller = document.scrollingElement || document.documentElement;

    if (scroller && typeof scroller.scrollTo === "function") {
      scroller.scrollTo({ top: scrollTarget, behavior: "auto" });
    } else if (typeof window.scrollTo === "function") {
      window.scrollTo({ top: scrollTarget, behavior: "auto" });
    }
  }, 80);
}

function initCapabilityMindmaps() {
  document.querySelectorAll(".capability-mindmap-viewport").forEach((viewport) => {
    const canvas = viewport.querySelector(".capability-mindmap-canvas");
    if (!canvas || viewport.dataset.mindmapReady === "true") return;
    viewport.dataset.mindmapReady = "true";

    const nodes = new Map(
      [...canvas.querySelectorAll("[data-node-id]")].map((node) => [node.dataset.nodeId, node])
    );
    const links = [...canvas.querySelectorAll("[data-link-from][data-link-to]")];
    const lineSvg = canvas.querySelector(".capability-mindmap-lines");
    const composer = viewport.querySelector(".capability-composer");
    const comboTemplates = new Map(
      [...viewport.querySelectorAll("[data-combo-key]")].map((template) => [
        decodeURIComponent(template.dataset.comboKey || ""),
        template
      ])
    );
    const coreNode = nodes.get("core");
    const nodeStates = [];

    const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
    const decodeData = (value = "") => {
      try {
        return decodeURIComponent(value);
      } catch {
        return value || "";
      }
    };
    const decodeItems = (value = "") => {
      try {
        return JSON.parse(decodeData(value));
      } catch {
        return [];
      }
    };
    const canvasCoordinateScale = () => {
      const canvasRect = canvas.getBoundingClientRect();
      return {
        x: canvasRect.width ? (canvas.clientWidth || canvasRect.width) / canvasRect.width : 1,
        y: canvasRect.height ? (canvas.clientHeight || canvasRect.height) / canvasRect.height : 1
      };
    };
    const canvasPoint = (node) => {
      const canvasRect = canvas.getBoundingClientRect();
      const nodeRect = node.getBoundingClientRect();
      const scale = canvasCoordinateScale();
      return {
        x: (nodeRect.left - canvasRect.left + nodeRect.width / 2) * scale.x,
        y: (nodeRect.top - canvasRect.top + nodeRect.height / 2) * scale.y
      };
    };

    const updateLinks = () => {
      const canvasWidth = canvas.clientWidth || 1040;
      const canvasHeight = canvas.clientHeight || 740;
      if (lineSvg) {
        lineSvg.setAttribute("viewBox", `0 0 ${canvasWidth} ${canvasHeight}`);
      }

      links.forEach((path) => {
        const from = nodes.get(path.dataset.linkFrom);
        const to = nodes.get(path.dataset.linkTo);
        if (!from || !to) return;

        const a = canvasPoint(from);
        const b = canvasPoint(to);
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const bend = Math.min(92, Math.max(42, Math.hypot(dx, dy) * 0.28));
        const c1x = a.x + dx * 0.34 + (dy > 0 ? 8 : -8);
        const c1y = a.y + dy * 0.34 - bend * Math.sign(dx || 1) * 0.08;
        const c2x = a.x + dx * 0.68 - (dy > 0 ? 8 : -8);
        const c2y = a.y + dy * 0.68 + bend * Math.sign(dx || 1) * 0.08;
        path.setAttribute("d", `M ${a.x.toFixed(1)} ${a.y.toFixed(1)} C ${c1x.toFixed(1)} ${c1y.toFixed(1)} ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`);
      });
    };

    const setText = (selector, value, root = viewport) => {
      const target = root.querySelector(selector);
      if (target) target.textContent = value || "";
    };

    const setList = (selector, items, root = viewport) => {
      const target = root.querySelector(selector);
      if (!target) return;
      target.innerHTML = "";
      (items || []).slice(0, 4).forEach((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        target.appendChild(li);
      });
    };

    const setFlipped = (node, flipped) => {
      const wasExpanded = node.classList.contains("is-expanded");
      if (flipped) {
        pinExpandedNodeSlot(node);
        node.classList.add("is-expanded");
        requestAnimationFrame(() => constrainExpandedNodeSlot(node));
      } else {
        node.classList.remove("is-expanded");
        if (wasExpanded) clearNodePosition(node);
      }
      node.setAttribute("aria-pressed", flipped ? "true" : "false");
      node.setAttribute("aria-expanded", flipped ? "true" : "false");
      const front = node.querySelector(".capability-card-face--front");
      const back = node.querySelector(".capability-card-face--back");
      front?.setAttribute("aria-hidden", flipped ? "true" : "false");
      back?.setAttribute("aria-hidden", flipped ? "false" : "true");
    };

    const toggleFlip = (node) => {
      const shouldFlip = !node.classList.contains("is-expanded");
      nodes.forEach((item) => {
        if (item !== node) setFlipped(item, false);
      });
      setFlipped(node, shouldFlip);
      requestAnimationFrame(updateLinks);
    };

    const collapseExpandedNodes = () => {
      nodes.forEach((item) => setFlipped(item, false));
    };

    const setFusingNodes = (...activeNodes) => {
      nodes.forEach((item) => item.classList.remove("is-fusing"));
      activeNodes.filter(Boolean).forEach((item) => item.classList.add("is-fusing"));
    };

    const resetComposerPosition = () => {
      if (!composer) return;
      composer.style.removeProperty("left");
      composer.style.removeProperty("top");
    };

    const scheduleLayoutRefresh = () => {
      requestAnimationFrame(() => {
        nodeStates.forEach((state) => state.captureHome());
        updateLinks();
      });
    };

    const clearMindmapState = ({ resetLayout = true } = {}) => {
      collapseExpandedNodes();
      setFusingNodes();
      composer?.classList.remove("is-active", "is-runtime-drop");
      resetComposerPosition();
      nodes.forEach((item) => item.classList.remove("is-active"));
      if (resetLayout) {
        nodeStates.forEach((state) => state.resetLayoutPosition());
        scheduleLayoutRefresh();
        return;
      }
      requestAnimationFrame(updateLinks);
    };

    const isStatusDotClick = (event, element) => {
      const rect = element?.getBoundingClientRect?.();
      if (!rect) return false;
      const y = event.clientY - rect.top;
      const x = event.clientX - rect.left;
      const dotSize = 58;
      const isRtl = document.documentElement.dir === "rtl";
      return y >= 0 && y <= dotSize && (isRtl ? x <= dotSize : x >= rect.width - dotSize);
    };

    const pairKey = (a, b) => [a, b].filter(Boolean).sort().join("+");
    const preferredRuntimePartners = {
      execution: ["transaction", "authority", "proof"],
      authority: ["execution", "build"],
      transaction: ["framework", "consensus", "execution"],
      framework: ["transaction", "consensus"],
      consensus: ["transaction", "framework"],
      build: ["node", "authority", "tooling"],
      node: ["build"],
      proof: ["execution"],
      tooling: ["build"]
    };
    const findRuntimeTemplate = (nodeId) => {
      const preferred = preferredRuntimePartners[nodeId] || [];
      for (const partner of preferred) {
        const template = comboTemplates.get(pairKey(nodeId, partner));
        if (template) return template;
      }

      for (const [key, template] of comboTemplates) {
        if (key.split("+").includes(nodeId)) return template;
      }

      return null;
    };
    const positionComposer = (activeNodes = []) => {
      if (!composer || activeNodes.length < 2) return;
      const points = activeNodes.map(canvasPoint);
      const x = (points[0].x + points[1].x) / 2;
      const y = (points[0].y + points[1].y) / 2;
      const width = composer.offsetWidth || 320;
      const height = composer.offsetHeight || 156;
      const left = clamp(x, width / 2 + 12, canvas.clientWidth - width / 2 - 12);
      const top = clamp(y - 64, height / 2 + 12, canvas.clientHeight - height / 2 - 12);
      composer.style.left = `${left.toFixed(1)}px`;
      composer.style.top = `${top.toFixed(1)}px`;
    };

    const showCombination = (key, activeNodes = []) => {
      const template = comboTemplates.get(key);
      if (!template || !composer) {
        setFusingNodes();
        return false;
      }

      setFusingNodes(...activeNodes);
      composer.classList.remove("is-runtime-drop");
      setText("[data-composer-label]", decodeData(template.dataset.comboLabel), composer);
      setText("[data-composer-title]", decodeData(template.dataset.comboTitle), composer);
      setText("[data-composer-technical]", decodeData(template.dataset.comboTechnical), composer);
      setText("[data-composer-business]", decodeData(template.dataset.comboBusiness), composer);
      positionComposer(activeNodes);
      composer.classList.add("is-active");
      return true;
    };

    const findRuntimeTarget = (node) => {
      const nodeId = node?.dataset?.nodeId;
      if (!coreNode || !nodeId || node === coreNode) return null;

      const nodeRect = node.getBoundingClientRect();
      const coreRect = coreNode.getBoundingClientRect();
      const pad = 8;
      const centerX = nodeRect.left + nodeRect.width / 2;
      const centerY = nodeRect.top + nodeRect.height / 2;
      const centerInsideCore =
        centerX >= coreRect.left - pad &&
        centerX <= coreRect.right + pad &&
        centerY >= coreRect.top - pad &&
        centerY <= coreRect.bottom + pad;

      return centerInsideCore ? coreNode : null;
    };

    const positionRuntimeComposer = (node) => {
      if (!composer || !coreNode) return;

      const width = composer.offsetWidth || 420;
      const height = composer.offsetHeight || 210;
      const centerX = canvas.clientWidth / 2;
      const centerY = canvas.clientHeight / 2;

      composer.style.left = `${clamp(centerX, width / 2 + 14, canvas.clientWidth - width / 2 - 14).toFixed(1)}px`;
      composer.style.top = `${clamp(centerY, height / 2 + 14, canvas.clientHeight - height / 2 - 14).toFixed(1)}px`;
    };

    const showRuntimeConnection = (node) => {
      if (!composer || !coreNode || node === coreNode) {
        setFusingNodes();
        return false;
      }

      collapseExpandedNodes();
      {
        const label = decodeData(node.dataset.nodeLabel) || "Runtime Module";
        const title = decodeData(node.dataset.nodeTitle) || "ALUX module";
        const detail = decodeData(node.dataset.nodeDetail);
        const runtimeLabel = decodeData(node.dataset.runtimeLabel) || label;
        const runtimeTitle = decodeData(node.dataset.runtimeTitle) || title;
        const runtimeTechnical = decodeData(node.dataset.runtimeTechnical) || detail;
        const runtimeBusiness = decodeData(node.dataset.runtimeBusiness);

        setFusingNodes(node, coreNode);
        setText("[data-composer-label]", runtimeLabel, composer);
        setText("[data-composer-title]", runtimeTitle, composer);
        setText("[data-composer-technical]", runtimeTechnical, composer);
        setText("[data-composer-business]", runtimeBusiness, composer);
        positionRuntimeComposer(node);
        composer.classList.add("is-active", "is-runtime-drop");
        if (touchModeQuery?.matches) {
          requestAnimationFrame(() => {
            composer.scrollIntoView({
              block: "center",
              inline: "nearest",
              behavior: "smooth"
            });
          });
        }
        return true;
      }
    };

    const updateCombinationFor = (node) => {
      const runtimeTarget = findRuntimeTarget(node);
      if (!runtimeTarget) {
        setFusingNodes();
        composer?.classList.remove("is-active", "is-runtime-drop");
        return false;
      }

      return showRuntimeConnection(node);
    };

    const getNodePosition = (node) => {
      const rect = node.getBoundingClientRect();
      const canvasRect = canvas.getBoundingClientRect();
      const scale = canvasCoordinateScale();
      return {
        left: (rect.left - canvasRect.left) * scale.x,
        top: (rect.top - canvasRect.top) * scale.y
      };
    };

    const setNodePosition = (node, left, top) => {
      node.style.setProperty("left", `${left.toFixed(1)}px`, "important");
      node.style.setProperty("top", `${top.toFixed(1)}px`, "important");
      node.style.setProperty("right", "auto", "important");
      node.style.setProperty("bottom", "auto", "important");
    };

    const clearNodePosition = (node) => {
      node.style.removeProperty("left");
      node.style.removeProperty("top");
      node.style.removeProperty("right");
      node.style.removeProperty("bottom");
      node.style.removeProperty("width");
      node.style.removeProperty("max-width");
      node.style.removeProperty("transform");
    };

    const constrainExpandedNodeSlot = (node) => {
      if (!node || node === coreNode || !node.classList.contains("is-expanded")) return;
      if (touchModeQuery?.matches) {
        clearNodePosition(node);
        return;
      }

      const rect = node.getBoundingClientRect();
      const canvasRect = canvas.getBoundingClientRect();
      const scale = canvasCoordinateScale();
      const backFace = node.querySelector(".capability-card-face--back");
      const backRect = backFace?.getBoundingClientRect?.();
      const top = (rect.top - canvasRect.top) * scale.y;
      const backHeight = (backRect?.height || rect.height) * scale.y;
      const canvasHeight = canvas.clientHeight || canvasRect.height * scale.y;
      const maxTop = Math.max(0, canvasHeight - backHeight - 2);
      if (top > maxTop) {
        node.style.setProperty("top", `${maxTop.toFixed(1)}px`, "important");
      }
    };

    const pinExpandedNodeSlot = (node) => {
      if (touchModeQuery?.matches) {
        clearNodePosition(node);
        return;
      }
      if (!node || node === coreNode) {
        clearNodePosition(node);
        return;
      }

      const rect = node.getBoundingClientRect();
      const canvasRect = canvas.getBoundingClientRect();
      const scale = canvasCoordinateScale();
      const width = rect.width * scale.x;
      const left = (rect.left - canvasRect.left) * scale.x;
      let top = (rect.top - canvasRect.top) * scale.y;
      const backFace = node.querySelector(".capability-card-face--back");
      const backRect = backFace?.getBoundingClientRect?.();
      const backHeight = (backRect?.height || rect.height) * scale.y;
      const canvasHeight = canvas.clientHeight || canvasRect.height * scale.y;
      const maxTop = Math.max(0, canvasHeight - backHeight - 2);
      top = Math.min(top, maxTop);

      node.style.setProperty("left", `${left.toFixed(1)}px`, "important");
      node.style.setProperty("top", `${top.toFixed(1)}px`, "important");
      node.style.setProperty("right", "auto", "important");
      node.style.setProperty("bottom", "auto", "important");
      node.style.setProperty("width", `${width.toFixed(1)}px`, "important");
      node.style.setProperty("max-width", `${width.toFixed(1)}px`, "important");
      node.style.setProperty("transform", "none", "important");
    };

    const touchModeQuery = window.matchMedia?.("(max-width: 760px)");
    nodes.forEach((node) => {
      let dragging = false;
      let moved = false;
      let startLeft = 0;
      let startTop = 0;
      let startX = 0;
      let startY = 0;
      let homeLeft = null;
      let homeTop = null;
      let returnFrame = 0;
      let keyReturnTimer = 0;
      let lastOpenTapAt = 0;
      let lastMobileTapAt = 0;
      let clickHandledFlip = false;

      const activate = () => {
        viewport.querySelectorAll("[data-node-id].is-active").forEach((activeNode) => {
          if (activeNode !== node) activeNode.classList.remove("is-active");
        });
        node.classList.add("is-active");
      };

      const captureHome = () => {
        const position = getNodePosition(node);
        homeLeft = position.left;
        homeTop = position.top;
        node.dataset.homeCenterX = (homeLeft + node.offsetWidth / 2).toFixed(1);
        node.dataset.homeCenterY = (homeTop + node.offsetHeight / 2).toFixed(1);
      };

      const cancelReturn = () => {
        window.clearTimeout(keyReturnTimer);
        keyReturnTimer = 0;
        if (returnFrame) {
          cancelAnimationFrame(returnFrame);
          returnFrame = 0;
        }
        node.classList.remove("is-returning");
      };

      const springHome = () => {
        if (homeLeft === null || homeTop === null) captureHome();
        cancelReturn();

        const from = getNodePosition(node);
        const dx = homeLeft - from.left;
        const dy = homeTop - from.top;
        const settleHome = () => {
          clearNodePosition(node);
          requestAnimationFrame(() => {
            captureHome();
            updateLinks();
          });
        };

        if (Math.abs(dx) + Math.abs(dy) < 0.8) {
          settleHome();
          return;
        }

        const startedAt = performance.now();
        const isExpandedReturn = node.classList.contains("is-expanded");
        const duration = isExpandedReturn ? 120 : 380;
        node.classList.add("is-returning");

        const tick = (now) => {
          const t = Math.min(1, (now - startedAt) / duration);
          const eased = isExpandedReturn
            ? 1 - Math.pow(1 - t, 4)
            : 1 - Math.exp(-7 * t) * Math.cos(t * Math.PI * 2.2);
          setNodePosition(node, from.left + dx * eased, from.top + dy * eased);
          updateLinks();

          if (t < 1) {
            returnFrame = requestAnimationFrame(tick);
            return;
          }

          returnFrame = 0;
          clearNodePosition(node);
          node.classList.remove("is-returning");
          requestAnimationFrame(() => {
            captureHome();
            updateLinks();
          });
        };

        returnFrame = requestAnimationFrame(tick);
      };

      const resetLayoutPosition = () => {
        dragging = false;
        moved = false;
        lastOpenTapAt = 0;
        lastMobileTapAt = 0;
        clickHandledFlip = false;
        cancelReturn();
        clearNodePosition(node);
        node.classList.remove("is-dragging", "is-returning", "is-fusing", "is-active");
      };

      nodeStates.push({ resetLayoutPosition, captureHome });

      node.querySelectorAll(".capability-card-close-dot").forEach((dot) => {
        dot.addEventListener("click", (event) => {
          event.preventDefault();
          event.stopPropagation();
          clearMindmapState();
          updateLinks();
        });
      });

      node.addEventListener("pointerdown", (event) => {
        if (event.button !== undefined && event.button !== 0) return;
        if (event.target.closest(".capability-card-close-dot")) return;
        if (touchModeQuery?.matches) return;
        event.preventDefault();
        event.stopPropagation();
        cancelReturn();
        const rect = node.getBoundingClientRect();
        const canvasRect = canvas.getBoundingClientRect();
        const scale = canvasCoordinateScale();
        dragging = true;
        moved = false;
        startLeft = (rect.left - canvasRect.left) * scale.x;
        startTop = (rect.top - canvasRect.top) * scale.y;
        startX = event.clientX;
        startY = event.clientY;
        activate();
        node.classList.add("is-dragging");
        node.setPointerCapture?.(event.pointerId);
      });

      node.addEventListener("pointermove", (event) => {
        if (touchModeQuery?.matches) return;
        if (!dragging) return;
        event.preventDefault();
        const pointerDx = event.clientX - startX;
        const pointerDy = event.clientY - startY;
        const scale = canvasCoordinateScale();
        const dx = pointerDx * scale.x;
        const dy = pointerDy * scale.y;
        moved = moved || Math.abs(pointerDx) + Math.abs(pointerDy) > 5;
        const maxLeft = Math.max(0, canvas.clientWidth - node.offsetWidth);
        const maxTop = Math.max(0, canvas.clientHeight - node.offsetHeight);
        setNodePosition(node, clamp(startLeft + dx, 0, maxLeft), clamp(startTop + dy, 0, maxTop));
        updateLinks();
        updateCombinationFor(node);
      });

      const stopDrag = (event) => {
        if (touchModeQuery?.matches) return;
        if (!dragging) return;
        dragging = false;
        node.classList.remove("is-dragging");
        if (event && event.pointerId !== undefined) node.releasePointerCapture?.(event.pointerId);
        updateCombinationFor(node);
        if (moved) springHome();
      };

      node.addEventListener("pointerup", stopDrag);
      node.addEventListener("pointercancel", stopDrag);
      node.addEventListener("click", (event) => {
        if (event.target.closest(".capability-card-close-dot")) return;
        if (moved) return;
        if (touchModeQuery?.matches) {
          event.preventDefault();
          event.stopPropagation();
          activate();
          const now = performance.now();
          const elapsed = now - lastMobileTapAt;
          const isDoubleTap = lastMobileTapAt > 0 && elapsed >= 40 && elapsed <= 460;
          if (isDoubleTap) {
            lastMobileTapAt = 0;
            if (node === coreNode) {
              nodes.forEach((item) => {
                if (item !== node) setFlipped(item, false);
              });
              setFlipped(node, true);
              requestAnimationFrame(updateLinks);
            } else {
              showRuntimeConnection(node);
            }
            return;
          }

          lastMobileTapAt = now;
          toggleFlip(node);
          return;
        }
        activate();
        const now = Date.now();
        const isSecondClick = event.detail === 2 || (now - lastOpenTapAt > 0 && now - lastOpenTapAt < 340);
        if (isSecondClick) {
          clickHandledFlip = true;
          lastOpenTapAt = 0;
          toggleFlip(node);
          return;
        }
        lastOpenTapAt = now;
      });
      node.addEventListener("dblclick", (event) => {
        event.preventDefault();
        if (touchModeQuery?.matches) return;
        activate();
        if (clickHandledFlip) {
          clickHandledFlip = false;
          return;
        }
        toggleFlip(node);
      });
      node.addEventListener("keydown", (event) => {
        const step = event.shiftKey ? 28 : 10;
        let dx = 0;
        let dy = 0;
        if (event.key === "ArrowLeft") dx = -step;
        else if (event.key === "ArrowRight") dx = step;
        else if (event.key === "ArrowUp") dy = -step;
        else if (event.key === "ArrowDown") dy = step;
        else if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          activate();
          toggleFlip(node);
          return;
        } else {
          return;
        }

        event.preventDefault();
        const maxLeft = Math.max(0, canvas.clientWidth - node.offsetWidth);
        const maxTop = Math.max(0, canvas.clientHeight - node.offsetHeight);
        cancelReturn();
        setNodePosition(node, clamp(node.offsetLeft + dx, 0, maxLeft), clamp(node.offsetTop + dy, 0, maxTop));
        activate();
        updateLinks();
        updateCombinationFor(node);
        keyReturnTimer = window.setTimeout(springHome, 280);
      });
    });

    let lastLayoutWidth = document.documentElement.clientWidth || window.innerWidth;
    let lastTouchMode = Boolean(touchModeQuery?.matches);
    const refreshLayout = () => {
      const nextLayoutWidth = document.documentElement.clientWidth || window.innerWidth;
      const nextTouchMode = Boolean(touchModeQuery?.matches);
      const widthChanged = Math.abs(nextLayoutWidth - lastLayoutWidth) > 1;
      const breakpointChanged = nextTouchMode !== lastTouchMode;
      lastLayoutWidth = nextLayoutWidth;
      lastTouchMode = nextTouchMode;

      if (widthChanged || breakpointChanged) {
        clearMindmapState();
        return;
      }

      requestAnimationFrame(updateLinks);
    };

    composer?.addEventListener("click", (event) => {
      if (!isStatusDotClick(event, composer)) return;
      event.preventDefault();
      event.stopPropagation();
      clearMindmapState();
    });

    const closeOnEmptyClick = (event) => {
      if (event.target.closest("[data-node-id], .capability-composer")) return;
      clearMindmapState();
    };

    viewport.addEventListener("click", closeOnEmptyClick);
    viewport.closest(".capability-map-section")?.addEventListener("click", closeOnEmptyClick);
    document.addEventListener("click", (event) => {
      if (viewport.contains(event.target)) return;
      if (event.target.closest("[data-node-id], .capability-composer")) return;
      clearMindmapState();
    });

    viewport.addEventListener("keydown", (event) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      clearMindmapState();
    });

    window.addEventListener("resize", () => requestAnimationFrame(refreshLayout));
    requestAnimationFrame(() => {
      nodeStates.forEach((state) => state.captureHome());
      updateLinks();
      requestAnimationFrame(updateLinks);
    });
    window.setTimeout(updateLinks, 260);
    document.fonts?.ready?.then(() => requestAnimationFrame(updateLinks));
  });
}

function applyGeneratedSiteI18n() {
  const bundle = window.ALUX_SITE_I18N || window.ALUX_HOME_I18N;
  if (!bundle || !bundle.entries) return;

  Object.entries(bundle.entries).forEach(([lang, entries]) => {
    if (lang === "en" || !supportedLanguages.has(lang)) return;

    [
      "home",
      "vs",
      "aluxVsOthers",
      "parallelConcurrentComposable",
      "glvm",
      "team",
      "roadmap", "community", "media", "devs"
    ].forEach((pageKey) => {
      const pageSet = pages[pageKey];
      if (!pageSet || !pageSet.en) return;

      const translatedPage = clonePlainValue(pageSet.en);
      const applied = applyTranslationEntries(translatedPage, entries, `${pageKey}.`);
      if (applied) pageSet[lang] = translatedPage;
    });

    [
      [ui, "ui"],
      [inlineUiLabels, "inlineUiLabels"],
      [capabilityFlowLabels, "capabilityFlowLabels"]
    ].forEach(([target, prefix]) => {
      const translated = clonePlainValue(target.en);
      const applied = applyTranslationEntries(translated, entries, `${prefix}.`);
      if (applied) target[lang] = translated;
    });

    const heroActions = clonePlainValue(homeHeroActions.en);
    const actionCount = applyTranslationEntries(heroActions, entries, "homeHeroActions.");
    if (actionCount) homeHeroActions[lang] = heroActions;
  });
}

function getStoredValue(key) {
  try {
    const value = localStorage.getItem(key);
    if (value !== null) return value;
  } catch (error) {}

  try {
    const value = sessionStorage.getItem(key);
    if (value !== null) return value;
  } catch (error) {}

  return memoryStore[key] ?? null;
}

function setStoredValue(key, value) {
  memoryStore[key] = value;

  try {
    localStorage.setItem(key, value);
  } catch (error) {}

  try {
    sessionStorage.setItem(key, value);
  } catch (error) {}
}

function detectLanguage() {
  const routed = window.ALUX_LANGUAGE?.language;
  return supportedLanguages.has(routed) ? routed : "en";
}

const forAiAgentsPage = {
  metaTitle: "For AI Agents | ALUX Network",
  metaDescription: "How ALUX gives production AI agents cross-block continuity, tuple-space coordination, native OCAP support, and an EVM path through TSAC.",
  hero: {
    hidden: true
  },
  sections: [
    {
      type: "agentPrinciple",
      showDemands: false,
      eyebrow: "For AI Agents",
      title: "<span class=\"title-line\">The Runtime Platform for</span><span class=\"title-line\">Persistent AI Agents</span>",
      text: "AI agents stop being simple calls once they enter production. They wait for APIs and people, coordinate with other agents, carry scoped authority, and need a record of what happened. ALUX gives that work a decentralized service runtime.",
      statement: "The capability runtime for production AI agents.",
      signals: [
        {
          label: "Execution model",
          value: "Cross-block continuity",
          text: "Work can suspend at a seam and resume in a later block."
        },
        {
          label: "Authority model",
          value: "Unforgeable OCAP",
          text: "A process uses only references it created or was explicitly passed."
        },
        {
          label: "Coordination model",
          value: "Tuple-space channels",
          text: "Produce and consume operations let concurrent processes wait and match."
        },
        {
          label: "EVM path",
          value: "TSAC into TVM",
          text: "EVM sandboxes reach shared resources through adapter contracts."
        }
      ],
      visual: {
        label: "Agent + ALUX",
        title: "One lifecycle, not a brittle call chain",
        stages: [
          ["Intent", "A user, app, or agent starts with scoped purpose."],
          ["Capability", "The runtime passes explicit authority instead of raw credentials."],
          ["Concurrent work", "Subtasks branch across agents, services, and systems."],
          ["Wait / resume", "Execution can pause for APIs, people, timers, or payments."],
          ["Replay", "Non-deterministic matches leave a record validators can reproduce."]
        ]
      },
      demands: [
        {
          title: "Persistent lifecycle",
          text: "Unfinished execution can cross block boundaries without discarding its context."
        },
        {
          title: "Capability-native rights",
          text: "Each task receives explicit, unforgeable capability references instead of inheriting ambient authority from a broad identity."
        },
        {
          title: "Async collaboration",
          text: "Processes coordinate by waiting and matching in tuple-space channels."
        },
        {
          title: "Bit-exact replay",
          text: "Non-deterministic communication choices are recorded for bit-exact deterministic replay inside the ALUX runtime."
        }
      ],
      footnote: ""
    },
    {
      type: "agentInfrastructure",
      eyebrow: "",
      title: "<span class=\"title-line\">Three Layers of </span><span class=\"title-line\">Agent Infrastructure</span>",
      text: "Once agent work can actually stay alive, ALUX gives it three platform layers: permissions, coordination, and accountability.",
      figure: {
        label: "ALUX",
        title: "Agent Service Runtime",
        text: "A runtime where agents wait, collaborate, carry rights, and remain accountable."
      },
      items: [
        {
          kicker: "Rights",
          title: "Capability Rights Infrastructure",
          text: "Authority is carried by unforgeable channel references: what a process may access, invoke, pass onward, or attenuate.",
          points: [
            "OCAP-native capability control",
            "Delegation and attenuation",
            "A foundation for scoped tool access"
          ]
        },
        {
          kicker: "Collaboration",
          title: "Agent Coordination Infrastructure",
          text: "Agent work is collaborative. ALUX supports multi-agent concurrency, async coordination, and workflows that continue across time.",
          points: [
            "Tuple space messaging for async coordination",
            "Cross-block wait and resume",
            "Composable services and shared tasks"
          ]
        },
        {
          kicker: "Accountability",
          title: "Reproducible Execution Evidence",
          text: "ReplayTrie records non-deterministic COMM choices for bit-exact deterministic replay inside the ALUX runtime; committed state transitions provide a foundation for higher-level audit and governance.",
          points: [
            "Validator-reproducible execution outcomes",
            "Committed capability and state transitions",
            "A foundation for governance and safety layers"
          ]
        }
      ],
      outro: "ALUX is not just AI on-chain. It is infrastructure for agent permissions, coordination, and traceable accountability."
    },
    {
      type: "agentWorkflow",
      eyebrow: "",
      title: "<span class=\"title-line\">How Agent Work </span><span class=\"title-line\">Lives on ALUX</span>",
      text: "An agent workflow does not need to collapse into one bounded call. It can enter with capability scope, branch into concurrent work, suspend at external waits, resume in a later block, and leave an accountable record.",
      steps: [
        {
          step: "01",
          label: "Scoped Intent",
          mini: "Scoped request enters the runtime",
          title: "Scoped intent enters",
          text: "Work starts with a request, delegated capability, or user intent. The runtime begins with explicit scope and context.",
          points: [
            "Capabilities are passed, never forged",
            "Scope defines purpose and boundaries"
          ]
        },
        {
          step: "02",
          label: "Concurrent Work",
          mini: "Tasks fan out and coordinate",
          title: "Concurrent branches",
          text: "Subtasks fan out across agents and services instead of squeezing through one linear path.",
          points: [
            "Tuple space enables async coordination",
            "Concurrency fits multi-step agent work"
          ]
        },
        {
          step: "03",
          label: "Wait for the World",
          mini: "Execution pauses for the world",
          title: "External wait",
          text: "Execution can pause for APIs, people, timers, payments, or other real-world events.",
          points: [
            "Waiting suspends cleanly",
            "Wait state stays in the runtime"
          ]
        },
        {
          step: "04",
          label: "Cross-Block Resume",
          mini: "Later blocks continue the work",
          title: "Cross-block resume",
          text: "When the world responds, the workflow continues in a later block with state, memory, and permissions intact.",
          points: [
            "Continuity survives long tasks",
            "Execution history stays intact"
          ]
        },
        {
          step: "05",
          label: "Accountable Record",
          mini: "The trail remains public",
          title: "Durable record",
          text: "Recorded COMM choices and committed state transitions remain reproducible to validators and available to higher-level audit systems.",
          points: [
            "Validators reproduce the same recorded execution outcome",
            "A foundation for governance and trust layers"
          ]
        }
      ],
      closing: "ALUX gives agent work a full lifecycle: scoped entry, concurrent execution, external waiting, cross-block continuation, and durable record."
    },
    {
      type: "agentContrast",
      eyebrow: "",
      title: "<span class=\"title-line\">Inside the ALUX Runtime</span>",
      text: "ALUX brings persistent execution, concurrent coordination, explicit authority, and EVM compatibility together in one runtime layer.",
      statement: "Four core mechanisms make long-running agent work native to the platform.",
      features: [
        {
          kind: "continuity",
          index: "01",
          title: "Cross-Block Continuity",
          text: "A transaction can suspend at a seam and resume in a later block when its dependencies resolve.",
          flow: ["Block N", "Suspend", "Block N+1"]
        },
        {
          kind: "authority",
          index: "02",
          title: "OCAP-Native Authority",
          text: "A process can use only references it created or was explicitly passed; arbitrary authority cannot be forged by an opcode.",
          flow: ["Creator", "Capability", "Process"]
        },
        {
          kind: "coordination",
          index: "03",
          title: "Tuple-Space Coordination",
          text: "Processes communicate through produce and consume channels. Unmatched work waits; non-deterministic matches are recorded for replay.",
          flow: ["Produce", "Tuple Space", "Consume"]
        },
        {
          kind: "adapter",
          index: "04",
          title: "EVM Through TSAC",
          text: "EVM sandboxes keep sequential execution while SLOAD, SSTORE, and CALL reach shared resources through Tuple-space Adapter Contracts.",
          flow: ["EVM", "TSAC", "TVM"]
        }
      ],
      closing: "Together, they keep continuity, coordination, and authority inside the runtime instead of rebuilding them in application code."
    },
    {
      type: "agentMachine",
      eyebrow: "RISC Agent Machine",
      title: "<span class=\"title-line\">Agents Need More</span><span class=\"title-line\">Than a Brain</span>",
      text: "Production-grade agents need a body, a brain, an immune system, and a social layer. Intelligence is only one part of the machine; the runtime must keep work alive, contain risk, and connect work across organizations.",
      statement: "Production-grade agents must be RISC. ALUX builds the machine.",
      specLabel: "RISC specification",
      visual: {
        src: "assets/optimized/agent-runtime-robot-ai.ed8bfc285235.webp",
        alt: "Line illustration of a production agent runtime machine",
        label: "ALUX runtime machine",
        tags: [
          "Runtime body",
          "Safety immune system",
          "Coordination layer"
        ]
      },
      systems: [
        {
          letter: "R",
          title: "Robust",
          role: "Body",
          keywords: ["cross-block", "durability", "replay", "reproducibility"],
          text: "Cross-block context preservation and deterministic replay keep long-running work reproducible as it resumes."
        },
        {
          letter: "I",
          title: "Intelligent",
          role: "Brain",
          keywords: ["LLM loop", "memory", "tools", "orchestration"],
          text: "Reasoning loops, memory, tool use, and task orchestration are where most agent frameworks compete today."
        },
        {
          letter: "S",
          title: "Secure",
          role: "Immune System",
          keywords: ["object capability", "policy", "rollback", "audit"],
          text: "Object capabilities, lifecycle constraints, rollback paths, and replay evidence limit which effects a process can attempt and make committed outcomes easier to examine."
        },
        {
          letter: "C",
          title: "Connected",
          role: "Social",
          keywords: ["cross-company delegation", "neutral ground", "session types"],
          text: "Designed session-type protocols give agents from different organizations a path to work together without remaining in private silos."
        }
      ]
    }
  ]
};

pages.vs.en = forAiAgentsPage;

const teamPageEn = {
  metaTitle: "Team | ALUX Network",
  metaDescription: "Meet the lead developers building ALUX's concurrent runtime, language, consensus, and blockchain systems stack.",
  hero: { hidden: true },
  sections: [
    {
      type: "teamGrid",
      eyebrow: "Lead Developers",
      title: "People building the runtime",
      stackLabel: "Team Stack",
      stackTags: ["TVM", "Tolang", "Rust", "OCAP", "BlockGit", "ACID"],
      items: [
        {
          name: "Frank He",
          handle: "Atticbee",
          role: "Founder / Concurrent Systems Architect",
          portrait: "frank",
          featured: true,
          bio: [
            "Frank is a concurrent systems architect. Before ALUX, he spent nearly 20 years at Lehman Brothers, Barclays Capital, and Bloomberg as a senior quant and derivatives engineer, building Wall Street-grade risk systems that had to stay correct under concurrency — across time zones, organizations, and milliseconds.",
            "That career left him with one conviction: the synchronous execution model has reached its end. ALUX is his answer. He led the design of its core stack:"
          ],
          highlights: [
            ["TVM tuple-space virtual machine", "Processes interact concurrently through channels; pattern matching is scheduling; capability credentials are authorization."],
            ["Tolang concurrent programming language", "Tolang encodes channel descriptors and behavioral types so some misuse can be caught early, while the runtime enforces lifecycle constraints."],
            ["OCAP object-capability security model", "A channel reference is unforgeable and transferable; scope and lifecycle rules limit authority without relying on address-based access alone."],
            ["BlockGit DAG consensus protocol", "Validators produce DAG blocks concurrently. BlockGit uses rotating leader selection for finality, while Block Merge resolves overlapping work."],
            ["Decentralized ACID transaction layer", "Segments, rollback, isolation rules, and commit points preserve ACID semantics for long-running and cross-block work."]
          ],
          closing: [
            "Virtual machine, language, and consensus interlock into one system where concurrent execution and composability finally hold together — a protocol layer built for an open, composable economy of AI agents."
          ],
          links: [
            ["GitHub", "https://github.com/atticbee"],
            ["X", "https://twitter.com/atticbeeus"]
          ],
          signals: ["Tuple Space", "Capability Security", "Risk Systems"]
        },
        {
          name: "Tomislav Grospić",
          role: "Concurrency Engineer",
          portrait: "tomislav",
          bio: [
            "Tomislav's path into computing started early: a cardboard calculator at five, assembly on a C64c by ten. A decade in electronics and two more as a polyglot programmer — from JavaScript to Haskell — taught him to think from the metal up.",
            "At ALUX he works where theory meets the runtime: using process calculus to make concurrency a first-class citizen, not an afterthought."
          ],
          links: [
            ["GitHub", "https://github.com/tgrospic"],
            ["X", "https://twitter.com/grospic"],
            ["LinkedIn", "https://linkedin.com/in/tgrospic"]
          ],
          signals: ["Process Calculus", "Haskell", "Electronics"]
        },
        {
          name: "Tom Yi",
          role: "Consensus Protocol Researcher",
          portrait: "tom",
          bio: [
            "Tom is a blockchain developer focused on consensus protocol research — at ALUX, that means BlockGit, the DAG consensus design that lets validators produce blocks concurrently without a permanent leader.",
            "Before ALUX he spent about ten years in the IPC industry, owning system architecture and shipping across DApps, mobile, cloud, web, and desktop — a range that now spans a dozen languages, from C and C++ to Solidity and Rust."
          ],
          links: [
            ["GitHub", "https://github.com/tom-yi-alux"]
          ],
          signals: ["Consensus", "System Architecture", "DApps"]
        }
      ]
    }
  ]
};

pageData.team = teamPageEn;
pages.team.en = teamPageEn;

function renderHomeHeroTitle(value = "", lang = "en") {
  const localizedLines = {
    en: value === "Building the global VM" ? ["Building the", "global VM"] : null,
    zh: value === "构建全局虚拟机" ? ["构建全局虚拟机"] : null,
    ko: value === "전역 VM 구축" ? ["전역 VM 구축"] : null,
    ja: value === "グローバル VM を構築する" ? ["グローバル VM を", "構築する"] : null,
    ru: value === "Создаём глобальную VM" ? ["Создаём", "глобальную VM"] : null,
    ar: value === "نبني الآلة الافتراضية العالمية" ? ["نبني الآلة", "الافتراضية العالمية"] : null
  };
  const lines = localizedLines[lang];

  if (lines) {
    return lines
      .map((line) => `<span class="hero-home-title-line">${escapeAttribute(line)}</span>`)
      .join(["ar", "ru"].includes(lang) ? " " : "");
  }

  return value.replace(/^ALUX\b/, '<span class="hero-home-brand">ALUX</span>');
}

function renderHomeHeroText(value = "", lang = "en") {
  const zhLines = [
    "全局逻辑虚拟机（GLVM）是 ALUX 面向开发者的统一执行抽象。",
    "每台机器运行一台 TVM，共同组成一个逻辑执行层。",
    "运行时在应用之下协调重放、权限、最终确认、复制与共识。",
    "链上运行时构成当前基础；私有云是下一步集成方向，",
    "客户端设备执行仍属于路线图。"
  ];

  if (lang === "zh" && zhLines.join("") === value) {
    return zhLines
      .map((line) => `<span class="home-hero-copy-line">${escapeAttribute(line)}</span>`)
      .join("");
  }

  return escapeAttribute(value).split(/\n+/).join("<br>");
}

function renderHero(hero, lang) {
  if (currentPage === "media") return `<h1 class="sr-only">${escapeAttribute(hero.title)}</h1>`;
  if (currentPage === "community") return `<h1 class="sr-only">${escapeAttribute(hero.title)}</h1>`;
  if (currentPage === "devs") return "";
  if (!hero || hero.hidden) return "";
  const renderHeroCopy = (value = "") => escapeAttribute(value).split(/\n+/).join("<br>");
  const loop = hero.loop ? `<p class="hero-loop">${renderHeroCopy(hero.loop)}</p>` : "";
  const heroText = currentPage === "home"
    ? renderHomeHeroText(hero.text || "", lang)
    : renderHeroCopy(hero.text || "");
  const text = hero.text ? `<p class="hero-text">${heroText}</p>` : "";
  const eyebrow = hero.eyebrow ? `<p class="eyebrow">${renderHeroCopy(hero.eyebrow)}</p>` : "";
  const title = currentPage === "home"
    ? renderHomeHeroTitle(hero.title, lang)
    : hero.title;
  if (currentPage === "home") {
    const titleClass = /^ALUX\b/.test(hero.title) ? "" : " class=\"hero-home-title--statement\"";
    const actions = (homeHeroActions[lang] || homeHeroActions.en)
      .map(({ label, href, variant }) => `<a class="button ${variant}" href="${href}" ${href.startsWith("http") ? 'target="_blank" rel="noreferrer"' : ""}>${label}</a>`)
      .join("");

    return `<section class="hero hero-home fade-in"><div class="hero-home-unified"><div class="lego-skyline" aria-hidden="true"><div class="sky-orb orb-sun"></div><div class="sky-orb orb-moon"></div><div class="lego-cloud cloud-a"></div><div class="lego-cloud cloud-b"></div><div class="floating-island island-a"><span class="stone-base"></span><span class="brick-tower tower-red"></span><span class="brick-tower tower-blue"></span><span class="brick-bridge bridge-a"></span></div><div class="floating-island island-b"><span class="stone-base"></span><span class="brick-tower tower-yellow"></span><span class="brick-tower tower-green"></span><span class="brick-bridge bridge-b"></span></div><div class="floating-island island-c"><span class="stone-base"></span><span class="brick-tower tower-purple"></span><span class="brick-tower tower-orange"></span></div><div class="loose-brick loose-a"></div><div class="loose-brick loose-b"></div><div class="loose-brick loose-c"></div></div><div class="hero-copy hero-home-copy">${eyebrow}<h1${titleClass}>${title}</h1>${loop}${text}<div class="hero-actions home-hero-actions">${actions}</div></div></div></section>`;
  }

  return `<section class="hero hero-simple fade-in"><div class="hero-copy">${eyebrow}<h1>${title}</h1>${text}</div></section>`;
}

function splitHtmlParagraphs(text) {
  if (!text) return [];
  return text
    .split(/<br\s*\/?>\s*<br\s*\/?>/gi)
    .map((part) => part.trim())
    .filter(Boolean);
}

const externalProjectNameReplacements = {
  en: [
    [/\bSolana\b/gi, "high-throughput state systems"],
    [/\bSui\s*\/\s*Aptos\b/gi, "object-state systems"],
    [/\bSui\b/gi, "object-state systems"],
    [/\bAptos\b/gi, "object-state systems"],
    [/\bMonad\b/gi, "parallel-execution systems"],
    [/\bMetaMask\b/gi, "standard wallet tooling"],
    [/\bHardhat\b/gi, "standard developer tooling"],
    [/\bOpenAI\b/gi, "frontier AI systems"],
    [/\bDeFi\b/g, "programmable finance"],
    [/\bBitcoin\b/gi, "scarce digital money"]
  ]
};

function sanitizeExternalProjectNames(value = "", lang = "en") {
  if (lang !== "en") return String(value);
  const replacements = externalProjectNameReplacements.en;
  return replacements.reduce(
    (text, [pattern, replacement]) => text.replace(pattern, replacement),
    String(value)
  );
}

function escapeAttribute(value = "") {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function sanitizeRenderedExternalProjectNames(root, lang) {
  getTextNodes(root).forEach((node) => {
    node.nodeValue = sanitizeExternalProjectNames(node.nodeValue, lang);
  });
}

const LOCALIZED_UNBREAKABLE_PHRASES = /HTTPS GET|Block Merge|JSON-RPC|Tuple-space|ReplayTrie|BlockGit|Web (?:2(?:\.0)?|3)|\d+(?:\u202F)?天|客户虚拟机(?:（Guest VM）)?|受明确权限约束的服务|受权限约束的服务|应用边界之下|执行上下文之外|共同组成|系统边界|应用之下|字节码执行引擎|元组空间虚拟机|并发执行模型|数据本地性|执行载体|运行时模块|物理基础设施|客户端设备|面向开发者|能力检查|协调模型|执行机制|工作负载|AI 智能体|其他系统|指向 Bob 记录|必要的对象能力|身份权限|不可伪造能力引用|其他人员记录|其他资源|不可伪造的引用|不可伪造引用|基于身份的环境权限|采用对象能力后|端到端原子组合|非确定性选择|全局逻辑虚拟机|世界操作系统|系统继续扩展|生产规模部署|生产部署|访问权限|财务档案|模型层防御|控制机制|链下副作用|授权路径|后续执行|保留延续，?|永久领导者|完整系统|执行过程|状态变化|逻辑执行层|多台物理机器|逻辑世界|跨环境|部署范围|去中心化|并发运行时|执行环境|个人设备|确定性重放|显式对象能力|最小授权原则|跨底座产品化|跨分片执行|源码已包含|共同结算|最终状态|执行上下文|局部提交|提前完成最终确认。?|完成最终确认|最终确认|元组空间|区块链|对象能力|字节码|另一位|发动机|虚拟机|显式能力|环境权限|运行时能力|能力引用|架构扩展中|当前基础|不只需要|一个结果|服务原生公链|有边界的权限|原地重启|真正需要的权限|仍可能|复制|机制|具备|约束|之下|用户|人员|密钥|合并|引擎|ALUX|GLVM|TVM|COMM|OCAP|POLA|EVM|TSAC|WASM|CEO|Bob|Alice|Carol|旨在(?=把多个物理环境中的 TVM)|这些(?=执行转化为)|具体机制(?=，并明确标出)/g;

function protectChineseSemanticWords(root, lang) {
  if ((lang !== "zh" && lang !== "zh-hant") || typeof Intl?.Segmenter !== "function") return;

  const segmenter = new Intl.Segmenter(lang === "zh-hant" ? "zh-Hant" : "zh-CN", { granularity: "word" });

  getTextNodes(root).forEach((node) => {
    if (node.parentElement?.closest(".technical-token, .no-break-token")) return;

    const segments = [...segmenter.segment(node.nodeValue || "")].reduce((merged, part) => {
      // Keep "一个/一個" with the single character next to it: 另一个, 一个值.
      const prev = merged[merged.length - 1];
      const isHan = (value) => /^[\u3400-\u9fff]+$/u.test(value);
      const isOne = (value) => value === "一个" || value === "一個";
      if (prev && isHan(prev.segment) && isHan(part.segment) &&
        ((isOne(part.segment) && [...prev.segment].length === 1) || (isOne(prev.segment) && [...part.segment].length === 1))) {
        merged[merged.length - 1] = { segment: prev.segment + part.segment, isWordLike: true };
      } else {
        merged.push({ segment: part.segment, isWordLike: part.isWordLike });
      }
      return merged;
    }, []);
    const hasMultiCharacterWord = segments.some(({ segment, isWordLike }) =>
      isWordLike &&
      /[\u3400-\u9fff]/u.test(segment) &&
      [...segment].length > 1
    );
    if (!hasMultiCharacterWord) return;

    const fragment = document.createDocumentFragment();
    segments.forEach(({ segment, isWordLike }) => {
      if (
        isWordLike &&
        /[\u3400-\u9fff]/u.test(segment) &&
        [...segment].length > 1
      ) {
        const protectedWord = document.createElement("span");
        protectedWord.className = "technical-token";
        protectedWord.textContent = segment;
        fragment.append(protectedWord);
      } else {
        fragment.append(segment);
      }
    });

    node.replaceWith(fragment);
  });
}

function localizedTechnicalMatches(value) {
  return [...value.matchAll(LOCALIZED_UNBREAKABLE_PHRASES)].filter((match) => {
    const start = match.index ?? 0;
    const end = start + match[0].length;
    return !(
      (/^[A-Za-z0-9]/.test(match[0]) && /[A-Za-z0-9]/.test(value[start - 1] || "")) ||
      (/[A-Za-z0-9]$/.test(match[0]) && /[A-Za-z0-9]/.test(value[end] || ""))
    );
  });
}

function protectLocalizedTechnicalTokens(root, lang) {
  if (lang === "en") return;

  getTextNodes(root).forEach((node) => {
    if (node.parentElement?.closest(".technical-token, .no-break-token")) return;

    const value = node.nodeValue;
    const matches = localizedTechnicalMatches(value);
    if (!matches.length) return;

    const fragment = document.createDocumentFragment();
    let cursor = 0;

    matches.forEach((match) => {
      const start = match.index ?? 0;
      fragment.append(value.slice(cursor, start));

      const protectedToken = document.createElement(lang === "ar" ? "bdi" : "span");
      protectedToken.className = "technical-token";
      if (lang === "ar") protectedToken.dir = "ltr";
      protectedToken.textContent = match[0];
      fragment.append(protectedToken);
      cursor = start + match[0].length;
    });

    fragment.append(value.slice(cursor));
    node.replaceWith(fragment);
  });

}

const ARABIC_TECHNICAL_RUN = /\([^()\n]*[A-Za-z0-9][^()\n]*\)|[A-Za-z0-9]+(?:[+./:_-][A-Za-z0-9]+)*(?:[ \u00A0]+[A-Za-z0-9]+(?:[+./:_-][A-Za-z0-9]+)*)*/g;

function isolateArabicTechnicalRuns(root, lang) {
  if (lang !== "ar") return;

  root.querySelectorAll(".roadmap-bullet-list li, .agent-difference-node, .glvm-page p, .glvm-page h1, .glvm-page h2, .glvm-page h3, .glvm-page span, .glvm-page strong, .glvm-page small, .glvm-page li, .glvm-page code, .glvm-page a, .glvm-page button").forEach((scope) => {
    getTextNodes(scope).forEach((node) => {
      if (node.parentElement?.closest("bdi, [dir='ltr']")) return;

      const value = node.nodeValue;
      const matches = [...value.matchAll(ARABIC_TECHNICAL_RUN)];
      if (!matches.length) return;

      const fragment = document.createDocumentFragment();
      let cursor = 0;

      matches.forEach((match) => {
        const start = match.index ?? 0;
        fragment.append(value.slice(cursor, start));

        const isolated = document.createElement("bdi");
        isolated.dir = "ltr";
        isolated.textContent = match[0];
        fragment.append(isolated);
        cursor = start + match[0].length;
      });

      fragment.append(value.slice(cursor));
      node.replaceWith(fragment);
    });
  });
}

const inlineUiLabels = {
  en: {
    databaseFirstChains: "Database-first chains",
    databaseFirstNote: "Best at storing, updating, and synchronizing decentralized state.",
    bottomLine: "Bottom Line",
    modelShift: "Model Shift",
    serviceStack: "Service Stack",
    processTags: ["Most chains", "ALUX", "Runtime", "Consensus", "Language"],
    pastEra: "Past Era",
    nextEra: "Next Era",
    machine: "Physical Machine",
    tvm: "TVM",
    coreThesis: "Core Thesis",
    point: "Point",
    thesisTags: ["Agents", "Blockchains", "Web3", "ALUX"],
    whatAgentsNeed: "What Agents Need",
    whyItMatters: "Why It Matters",
    constraint: "Constraint",
    capability: "Capability",
    before: "Before",
    after: "After",
    shift: "Shift",
    runtimeNodes: ["Agents", "Messages", "Memory", "Resume"],
    capabilityMapMobileIntro: "Tap once to open a module’s deeper note.\nDouble-tap to connect it to ALUX Runtime and see its role inside the composed VM.",
    capabilityMapMobileTapDetail: "Tap once · View details",
    capabilityMapMobileTapConnect: "Double-tap · Connect to Runtime"
  }
};

const capabilityFlowLabels = {
  en: {
    closed: "Closed authority",
    open: "Open capability layer",
    today: "Today",
    openClaw: "OpenClaw",
    apiKeys: "API keys",
    platformAcls: "Platform ACLs",
    privateIntegrations: "Private integrations",
    namespace: "Namespace",
    delegation: "Delegation",
    expiry: "Expiry",
    budget: "Budget",
    agents: "Agents",
    apps: "Apps",
    organizations: "Organizations"
  }
};

applyGeneratedSiteI18n();

function getInlineUiLabels() {
  const lang = document.documentElement.lang || "en";
  return inlineUiLabels[lang] || inlineUiLabels.en;
}

function getCapabilityFlowLabels() {
  const lang = document.documentElement.lang || "en";
  return capabilityFlowLabels[lang] || capabilityFlowLabels.en;
}

function getHomeShowcaseKey(index) {
  const showcaseKeys = {
    3: "agents",
    4: "middleware",
    5: "process",
    6: "use-cases"
  };
  return showcaseKeys[index] || "feature";
}

function renderHomeShowcasePanel(section, index) {
  const labels = getInlineUiLabels();
  const showcaseKey = getHomeShowcaseKey(index);
  const renderShowcaseCopy = (value = "", { multiline = false, bidi = false } = {}) => {
    let html = escapeAttribute(value)
      .replace(/\b(\d+(?:[.,]\d+)?)\s+ALUX\b/g, '<bdi class="no-break-token asset-amount" dir="ltr">$1&nbsp;ALUX</bdi>')
      .replace(/\b(Shard|Contract)\s+([A-Za-z])\b/gi, '<bdi class="no-break-token" dir="ltr">$1&nbsp;$2</bdi>')
      .replace(/(分片|合约)\s+([A-Za-z])/g, '<bdi class="no-break-token" dir="ltr">$1&nbsp;$2</bdi>');
    if (multiline) {
      html = html
        .split(/\n+/)
        .filter(Boolean)
        .map((line) => `<span class="showcase-heading-line">${line}</span>`)
        .join("");
    }
    return bidi ? `<bdi dir="auto">${html}</bdi>` : html;
  };
  const introText = section.text ? `<p class="showcase-intro">${renderShowcaseCopy(section.text)}</p>` : "";
  const showcaseTitle = renderShowcaseCopy(section.title || "", { multiline: true });
  const headingClass = section.text
    ? "section-heading showcase-panel-heading showcase-panel-heading--split"
    : "section-heading showcase-panel-heading";
  const processGrid = index === 5;
  const useCaseGrid = index === 6;

  if (processGrid) {
    const processTags = labels.processTags;
    const renderProcessCards = (items, startIndex) => items.map(([title, text], itemIndex) => {
      const absoluteIndex = startIndex + itemIndex;
      return `<article class="showcase-card showcase-card--process-card showcase-card--process-${absoluteIndex + 1}"><div class="showcase-card-top"><span class="showcase-chip showcase-chip--semantic">${processTags[absoluteIndex]}</span><h3>${title}</h3></div><p>${text}</p></article>`;
    }).join("");

    return `<section class="section fade-in showcase-panel-section showcase-panel-section--${showcaseKey}"><div class="content-card showcase-panel showcase-panel--${showcaseKey}"><div class="${headingClass}"><p class="eyebrow">${section.eyebrow}</p><h2>${showcaseTitle}</h2>${introText}</div><div class="process-board"><div class="process-group"><span class="process-group-label">${labels.modelShift}</span><div class="showcase-grid showcase-grid--process-model">${renderProcessCards(section.items.slice(0, 2), 0)}</div></div><div class="process-group"><span class="process-group-label">${labels.serviceStack}</span><div class="showcase-grid showcase-grid--process-stack">${renderProcessCards(section.items.slice(2), 2)}</div></div></div></div></section>`;
  }

  if (useCaseGrid) {
    const renderDemoHead = (demo) => `<div class="showcase-demo-head"><span>${renderShowcaseCopy(demo.label)}</span><strong>${renderShowcaseCopy(demo.status)}</strong></div>`;
    const renderUseCaseDemo = (demo = {}) => {
      if (demo.type === "workflow") {
        return `<div class="showcase-demo showcase-demo--workflow">${renderDemoHead(demo)}<div class="showcase-demo-steps" style="--step-count:${demo.steps.length}">${demo.steps.map((step, stepIndex) => `<span style="--step-index:${stepIndex}">${renderShowcaseCopy(step)}</span>`).join("")}</div><div class="showcase-demo-progress"><span></span></div></div>`;
      }
      if (demo.type === "parallel") {
        return `<div class="showcase-demo showcase-demo--parallel">${renderDemoHead(demo)}<div class="showcase-demo-lanes">${demo.lanes.map((lane, laneIndex) => `<div><span>${renderShowcaseCopy(lane)}</span><i style="--lane-progress:${72 - laneIndex * 14}%"></i></div>`).join("")}</div><strong class="showcase-demo-runtime" dir="ltr"><bdi>${renderShowcaseCopy(demo.core)}</bdi></strong></div>`;
      }
      if (demo.type === "systems") {
        return `<div class="showcase-demo showcase-demo--systems">${renderDemoHead(demo)}<div class="showcase-demo-system-nodes" dir="ltr">${demo.nodes.map((node) => `<span>${renderShowcaseCopy(node, { bidi: true })}</span>`).join("")}</div><strong class="showcase-demo-footer">${renderShowcaseCopy(demo.footer, { bidi: true })}</strong></div>`;
      }
      if (demo.type === "capability") {
        return `<div class="showcase-demo showcase-demo--capability">${renderDemoHead(demo)}<div class="showcase-demo-capability-rows">${demo.rows.map(([label, value]) => `<div><span>${renderShowcaseCopy(label, { bidi: true })}</span><code>${renderShowcaseCopy(value, { bidi: true })}</code></div>`).join("")}</div></div>`;
      }
      return "";
    };
    const useCaseCards = section.items.map(([title, text], itemIndex) => `<article class="showcase-card showcase-card--use-case showcase-card--${itemIndex + 1}"><div class="showcase-use-case-copy"><div class="showcase-card-top"><span class="showcase-chip">${String(itemIndex + 1).padStart(2, "0")}</span><h3>${renderShowcaseCopy(title)}</h3></div><p>${renderShowcaseCopy(text)}</p></div>${renderUseCaseDemo(section.demos?.[itemIndex])}</article>`).join("");
    const cta = section.cta ? `<div class="showcase-use-cases-cta"><div><span>${section.cta.eyebrow}</span><h3>${section.cta.title}</h3><p>${section.cta.text}</p></div><a href="runtime-lab.html">${section.cta.label}<span aria-hidden="true">→</span></a></div>` : "";
    return `<section class="section fade-in showcase-panel-section showcase-panel-section--${showcaseKey}"><div class="content-card showcase-panel showcase-panel--${showcaseKey}"><div class="${headingClass}"><p class="eyebrow">${section.eyebrow}</p><h2>${showcaseTitle}</h2>${introText}</div><div class="showcase-grid showcase-grid--use-cases">${useCaseCards}</div>${cta}</div></section>`;
  }

  const gridClass = processGrid
    ? "showcase-grid showcase-grid--process"
    : "showcase-grid showcase-grid--feature";

  return `<section class="section fade-in showcase-panel-section showcase-panel-section--${showcaseKey}"><div class="content-card showcase-panel showcase-panel--${showcaseKey}"><div class="${headingClass}"><p class="eyebrow">${section.eyebrow}</p><h2>${showcaseTitle}</h2>${introText}</div><div class="${gridClass}">${section.items.map(([title, text], itemIndex) => `<article class="showcase-card showcase-card--${itemIndex + 1}"><div class="showcase-card-top"><span class="showcase-chip">${String(itemIndex + 1).padStart(2, "0")}</span><h3>${title}</h3></div><p>${text}</p></article>`).join("")}</div></div></section>`;
}

function renderHomeComparePanel(section) {
  const labels = getInlineUiLabels();
  const intro = section.text ? `<p class="compare-spotlight-intro">${section.text}</p>` : "";
  const databaseCards = (section.databaseCards || []).map(([label, title, text], index) => `<article class="compare-stage-item compare-stage-item--${index + 1}"><div class="compare-stage-item-top"><span class="compare-stage-item-chip">${label}</span><p class="compare-stage-item-title">${title}</p></div><p class="compare-stage-item-copy">${text}</p></article>`).join("");
  const aluxPoints = section.aluxCard && section.aluxCard.points && section.aluxCard.points.length
    ? `<ul class="compare-stage-points">${section.aluxCard.points.map((point) => `<li>${point}</li>`).join("")}</ul>`
    : "";
  const aluxOverline = section.aluxCard && section.aluxCard.overline
    ? `<p class="compare-stage-highlight-overline">${section.aluxCard.overline}</p>`
    : "";
  const aluxSubtitle = section.aluxCard && section.aluxCard.subtitle
    ? `<p class="compare-stage-highlight-subtitle">${section.aluxCard.subtitle}</p>`
    : "";
  const bottomLine = section.bottomLine
    ? `<div class="compare-stage-footer"><span class="compare-stage-footer-label">${labels.bottomLine}</span><p>${section.bottomLine}</p></div>`
    : "";

  return `<section class="section fade-in showcase-panel-section compare-showcase-section"><div class="content-card compare-stage"><div class="section-heading compare-stage-heading"><div class="compare-stage-title"><p class="eyebrow">${section.eyebrow}</p><h2>${section.title}</h2></div>${intro}</div><div class="compare-stage-shell"><aside class="compare-stage-context"><span class="compare-stage-context-label">${labels.databaseFirstChains}</span><div class="compare-stage-list">${databaseCards}</div><p class="compare-stage-context-note">${labels.databaseFirstNote}</p></aside><article class="compare-stage-highlight"><div class="compare-stage-highlight-head"><span class="compare-stage-highlight-chip">${section.aluxCard.label}</span><span class="compare-stage-highlight-kicker">${section.aluxCard.kicker}</span></div>${aluxOverline}<h3>${section.aluxCard.title}</h3>${aluxSubtitle}<p class="compare-stage-highlight-copy">${section.aluxCard.text}</p>${aluxPoints}</article></div>${bottomLine}</div></section>`;
}

function renderHomeCapabilityMapSection(section) {
  const clusters = section.clusters || [];
  const core = section.core || {};
  const outcome = section.outcome || {};
  const showOutcomeNode = section.showOutcomeNode === true;
  const fallbackIds = ["execution", "authority", "transaction", "framework", "consensus", "build", "node", "proof", "tooling"];
  const attr = (value = "") => encodeURIComponent(String(value));
  const escapeAttr = (value = "") =>
    String(value).replace(/[&<>"']/g, (char) => (
      { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]
    ));
  const renderInlineCopy = (value = "") => escapeAttr(value).split(/\n+/).join("<br>");
  const comboKey = (nodes = []) => nodes.slice().sort().join("+");
  const renderItems = (items = [], limit = 4) => items.slice(0, limit).map((item) => `<li>${item}</li>`).join("");
  const renderBackFace = ({
    title = "",
    text = "",
    detailTitle = "",
    detailTechnical = "",
    detailBusiness = ""
  }) => {
    const backTitle = detailTitle || title;
    const copyBlocks = [
      detailTechnical || text,
      detailBusiness
    ].filter(Boolean).map((copy, index) => (
      `<p class="capability-card-back-copy${index ? " capability-card-back-impact" : ""}">${renderInlineCopy(copy)}</p>`
    )).join("");

    return `<div class="capability-card-face capability-card-face--back" aria-hidden="true"><button type="button" class="capability-card-close-dot" aria-label="Close"></button><h3>${renderInlineCopy(backTitle)}</h3>${copyBlocks}</div>`;
  };
  const featuredClusterIds = new Set(section.featuredClusterIds || ["execution", "authority", "transaction", "consensus", "build"]);
  const nodeData = clusters.map((cluster, index) => {
    const id = cluster?.id || fallbackIds[index] || `module-${index + 1}`;
    return [id, cluster, `capability-mindmap-node--${id}`];
  }).filter(([id]) => featuredClusterIds.has(id));
  const renderNode = ([id, cluster, className]) => {
    if (!cluster) return "";
    const frontItems = renderItems(cluster.items);
    return `<article class="capability-mindmap-node ${className}" data-capability-node data-node-id="${id}" data-node-label="${attr(cluster.label)}" data-node-title="${attr(cluster.title)}" data-node-detail="${attr(cluster.text)}" data-node-items="${attr(JSON.stringify(cluster.items || []))}" data-runtime-label="${attr(cluster.runtimeLabel || cluster.label)}" data-runtime-title="${attr(cluster.runtimeTitle || cluster.title)}" data-runtime-technical="${attr(cluster.runtimeTechnical || cluster.text)}" data-runtime-business="${attr(cluster.runtimeBusiness || "")}" aria-pressed="false" aria-expanded="false" tabindex="0"><div class="capability-card-shell"><div class="capability-card-face capability-card-face--front"><span class="capability-mindmap-label">${cluster.label}</span><h3>${cluster.title}</h3>${frontItems ? `<ul>${frontItems}</ul>` : ""}</div>${renderBackFace(cluster)}</div></article>`;
  };
  const labels = getInlineUiLabels();
  const guideSteps = section.guideSteps || ["Drag to ALUX Runtime", "Double-click to See Why"];
  const guide = guideSteps.map((step) => `<span class="capability-map-guide-desktop">${escapeAttr(step)}</span>`).join("");
  const mobileGuide = [
    labels.capabilityMapMobileTapDetail,
    labels.capabilityMapMobileTapConnect
  ].filter(Boolean).map((step) => `<span class="capability-map-guide-mobile">${escapeAttr(step)}</span>`).join("");
  const mapIntro = section.mapIntro || section.text || "";
  const mobileMapIntro = labels.capabilityMapMobileIntro || "Tap once to open a module’s deeper note.\nDouble-tap to connect it to ALUX Runtime and see its role inside the composed VM.";
  const note = `<div class="capability-map-note">${guide}${mobileGuide}</div>`;
  const renderFrontCopy = (value = "") => renderInlineCopy(value)
    .replace(/capability authority/g, "capability&nbsp;authority")
    .replace(/BlockGit finality/g, "BlockGit&nbsp;finality")
    .replace(/one runtime/g, "one&nbsp;runtime");
  const coreText = core.text ? `<p>${renderFrontCopy(core.text)}</p>` : "";
  const coreItems = core.items || ["One Logical Layer", "Concurrent Runtime", "Atomic Commit"];
  const outcomeItems = outcome.items || ["Discover", "Delegate", "Compose", "Audit"];
  const outcomeChips = outcomeItems.map((item) => `<li>${item}</li>`).join("");
  const linkPaths = [
    ...nodeData.map(([id]) => `<path class="capability-mindmap-line capability-mindmap-line--${id}" data-link-from="core" data-link-to="${id}" />`),
    ...(showOutcomeNode ? [`<path class="capability-mindmap-line capability-mindmap-line--outcome" data-link-from="core" data-link-to="outcome" />`] : [])
  ].join("");
  const comboTemplates = (section.combinations || []).map((combo) => `<template data-combo-key="${attr(comboKey(combo.nodes || []))}" data-combo-label="${attr(combo.label)}" data-combo-title="${attr(combo.title)}" data-combo-technical="${attr(combo.technical)}" data-combo-business="${attr(combo.business)}"></template>`).join("");
  const comboLabel = section.comboLabel || "Runtime Connection";
  const comboTitle = section.comboTitle || "Connect a module to ALUX";
  const comboDefault = section.comboDefault || "Drag a capability card into ALUX Runtime to reveal its role inside GLVM.";
  const inspectorDefault = section.inspectorDefault || "Double-click a module for detail, or drag it into ALUX Runtime to connect it.";
  const ariaLabel = [
    section.mapKicker,
    section.mapTitle || section.title || section.eyebrow || "Capability Map",
    mapIntro
  ].filter(Boolean).join(". ");
  const headingTitle = section.mapTitle || section.title || section.eyebrow || "Capability Map";
  const headingKicker = Object.prototype.hasOwnProperty.call(section, "mapKicker")
    ? section.mapKicker
    : section.eyebrow;
  const headingKickerHtml = headingKicker && headingKicker !== headingTitle
    ? `<p class="capability-map-kicker">${escapeAttr(headingKicker)}</p>`
    : "";
  const headingIntro = mapIntro
    ? `<p class="capability-map-intro capability-map-intro--desktop">${renderInlineCopy(mapIntro)}</p><p class="capability-map-intro capability-map-intro--mobile">${renderInlineCopy(mobileMapIntro)}</p>`
    : "";
  const headingTitleParts = String(headingTitle).match(/^(ALUX)\s+(.+)$/u);
  const headingTitleHtml = headingTitleParts
    ? `<span class="capability-map-title-brand">${escapeAttr(headingTitleParts[1])}</span> <span class="capability-map-title-name">${escapeAttr(headingTitleParts[2])}</span>`
    : escapeAttr(headingTitle);
  const headingBlock = `<div class="capability-map-title-block">${headingKickerHtml}<h2>${headingTitleHtml}</h2>${headingIntro}${note}</div>`;
  const coreBack = renderBackFace({
    title: core.runtimeTitle || core.detailTitle || core.title || "ALUX Runtime",
    detailTechnical: core.runtimeTechnical || core.detailTechnical || core.text,
    detailBusiness: core.runtimeBusiness || core.detailBusiness || ""
  });
  const coreFront = `<article class="capability-mindmap-core" data-capability-node data-node-id="core" data-node-label="${attr(core.label)}" data-node-title="${attr(core.title || "ALUX Runtime")}" data-node-detail="${attr(core.text)}" data-node-items="${attr(JSON.stringify(coreItems))}" data-runtime-label="${attr(core.runtimeLabel || core.label)}" data-runtime-title="${attr(core.runtimeTitle || core.title || "ALUX Runtime")}" data-runtime-technical="${attr(core.runtimeTechnical || core.text)}" data-runtime-business="${attr(core.runtimeBusiness || "")}" aria-pressed="false" aria-expanded="false" tabindex="0"><div class="capability-card-shell"><div class="capability-card-face capability-card-face--front"><span class="capability-mindmap-label">${core.label || ""}</span><strong>${core.title || "ALUX Runtime"}</strong>${coreText}</div>${coreBack}</div></article>`;
  const outcomeFront = showOutcomeNode
    ? `<article class="capability-mindmap-outcome" data-capability-node data-node-id="outcome" data-node-label="${attr(outcome.label)}" data-node-title="${attr(outcome.title)}" data-node-detail="${attr(outcome.text)}" data-node-items="${attr(JSON.stringify(outcomeItems))}" data-runtime-label="${attr(outcome.runtimeLabel || outcome.label)}" data-runtime-title="${attr(outcome.runtimeTitle || outcome.title)}" data-runtime-technical="${attr(outcome.runtimeTechnical || outcome.text)}" data-runtime-business="${attr(outcome.runtimeBusiness || "")}" aria-pressed="false" aria-expanded="false" tabindex="0"><div class="capability-card-shell"><div class="capability-card-face capability-card-face--front"><span class="capability-mindmap-label">${outcome.label || ""}</span><h3>${outcome.title || ""}</h3>${outcomeChips ? `<ul>${outcomeChips}</ul>` : ""}</div>${renderBackFace({ ...outcome, items: outcomeItems })}</div></article>`
    : "";

  return `<section class="section fade-in capability-map-section"><article class="content-card capability-map-panel"><div class="capability-map-heading">${headingBlock}</div><div class="capability-map-body"><div class="capability-mindmap-viewport" tabindex="0" role="group" aria-label="${escapeAttr(ariaLabel)}"><div class="capability-combination-templates" hidden>${comboTemplates}</div><div class="capability-mindmap-canvas"><svg class="capability-mindmap-lines" viewBox="0 0 1040 740" preserveAspectRatio="none" aria-hidden="true">${linkPaths}</svg><div class="capability-composer" aria-live="polite"><span data-composer-label>${comboLabel}</span><strong data-composer-title>${comboTitle}</strong><p data-composer-technical>${comboDefault}</p><p data-composer-business>${inspectorDefault}</p></div>${nodeData.map(renderNode).join("")}${coreFront}${outcomeFront}</div></div></div></article></section>`;
}

function renderHomeArchitectureSection(section) {
  const architecture = section.architecture || {};
  const world = architecture.world || {};
  const runtime = architecture.runtime || {};
  const infrastructure = architecture.infrastructure || {};
  const labels = getInlineUiLabels();
  const stripBreaks = (value = "") => String(value).replace(/<br\s*\/?>/gi, " ");
  const renderInfrastructureIcon = (kind) => {
    const icons = {
      blockchain: `<svg viewBox="0 0 96 64" role="presentation" focusable="false"><path class="architecture-icon-link" d="M24 35H72M36 22l12 13 12-13"/><g transform="translate(12 27)"><path class="architecture-icon-top" d="M0 7 12 0l12 7-12 7Z"/><path class="architecture-icon-front" d="m0 7 12 7v13L0 20Z"/><path class="architecture-icon-side" d="m24 7-12 7v13l12-7Z"/></g><g transform="translate(36 10)"><path class="architecture-icon-top" d="M0 7 12 0l12 7-12 7Z"/><path class="architecture-icon-front" d="m0 7 12 7v13L0 20Z"/><path class="architecture-icon-side" d="m24 7-12 7v13l12-7Z"/></g><g transform="translate(60 27)"><path class="architecture-icon-top" d="M0 7 12 0l12 7-12 7Z"/><path class="architecture-icon-front" d="m0 7 12 7v13L0 20Z"/><path class="architecture-icon-side" d="m24 7-12 7v13l12-7Z"/></g></svg>`,
      cloud: `<svg viewBox="0 0 96 64" role="presentation" focusable="false"><g transform="translate(10 7)"><rect class="architecture-icon-shadow" x="9" y="8" width="62" height="43" rx="11"/><rect class="architecture-icon-server" x="6" y="3" width="62" height="18" rx="7"/><path class="architecture-icon-highlight" d="M16 8h35"/><circle class="architecture-icon-signal" cx="58" cy="12" r="2.8"/><rect class="architecture-icon-server architecture-icon-server--lower" x="6" y="27" width="62" height="18" rx="7"/><path class="architecture-icon-highlight" d="M16 32h35"/><circle class="architecture-icon-signal" cx="58" cy="36" r="2.8"/><path class="architecture-icon-foot" d="M25 47h24l5 6H20Z"/></g></svg>`,
      devices: `<svg viewBox="0 0 96 64" role="presentation" focusable="false"><g transform="translate(8 6)"><rect class="architecture-icon-screen" x="4" y="3" width="54" height="37" rx="7"/><rect class="architecture-icon-screen-inner" x="9" y="8" width="44" height="27" rx="4"/><path class="architecture-icon-base" d="M0 42h62l-7 8H8Z"/><path class="architecture-icon-highlight" d="M17 46h28"/><rect class="architecture-icon-phone" x="61" y="13" width="19" height="37" rx="6"/><rect class="architecture-icon-screen-inner" x="65" y="18" width="11" height="23" rx="3"/><circle class="architecture-icon-signal" cx="70.5" cy="45.5" r="1.8"/></g></svg>`
    };
    return `<span class="architecture-infra-icon architecture-infra-icon--${kind}" aria-hidden="true">${icons[kind] || icons.cloud}</span>`;
  };
  const overviewCards = [
    {
      key: "world",
      title: world.title,
      text: (world.items || []).map(stripBreaks).join(" / ")
    },
    {
      key: "runtime",
      title: runtime.title,
      text: [runtime.vm, ...(runtime.controls || [])].map(stripBreaks).join(" / ")
    },
    {
      key: "infra",
      title: infrastructure.title,
      text: (infrastructure.groups || []).map(([title]) => stripBreaks(title)).join(" / ")
    }
  ].map((item) => `<article class="architecture-overview-card architecture-overview-card--${item.key}"><h3>${item.title}</h3><p>${item.text}</p></article>`).join("");
  const worldItems = (world.items || []).map((item) => `<article class="architecture-box architecture-box--world">${item}</article>`).join("");
  const runtimeLanes = (runtime.controls || []).map((item, index) => `<article class="architecture-runtime-lane"><article class="architecture-box architecture-box--control">${item}</article><span class="architecture-runtime-lane-link" aria-hidden="true"></span><article class="architecture-tvm-node"><strong>${runtime.tvms?.[index] || labels.tvm}</strong><span></span></article></article>`).join("");
  const infraGroups = (infrastructure.groups || []).map(([title, label], groupIndex) => {
    const kind = ["blockchain", "cloud", "devices"][groupIndex] || "cloud";
    const machine = (machineIndex) => `<article class="architecture-machine" aria-label="${escapeAttribute(`${labels.machine} ${machineIndex + 1}`)}"><span aria-hidden="true">${String(machineIndex + 1).padStart(2, "0")}</span><small>${labels.tvm}</small></article>`;
    const moreMachines = `<span class="architecture-machine-more" aria-hidden="true"><i></i><i></i><i></i></span>`;
    return `<article class="architecture-infra-group architecture-infra-group--${kind}"><div class="architecture-infra-heading">${renderInfrastructureIcon(kind)}<div class="architecture-infra-copy"><span>${title}</span><h4>${label}</h4></div></div><div class="architecture-machine-row">${machine(0)}${machine(1)}${machine(2)}${moreMachines}</div></article>`;
  }).join("");
  const introParagraphs = splitHtmlParagraphs(section.text);
  const renderIntroParagraph = (paragraph, index) => {
    if (index !== 0) return `<p>${paragraph}</p>`;
    const semanticLines = String(paragraph).match(/^(.+?[:：])\s*(.+)$/);
    if (!semanticLines) return `<p>${paragraph}</p>`;
    return `<p class="home-architecture-definition"><span class="architecture-intro-line architecture-intro-line--definition">${semanticLines[1]}</span><span class="architecture-intro-line architecture-intro-line--layers">${semanticLines[2]}</span></p>`;
  };
  const introDensityClass = introParagraphs.length > 2 ? " home-architecture-intro--dense" : "";
  const introTitle = String(section.title || "")
    .split(/<br\s*\/?\s*>/i)
    .filter(Boolean)
    .map((line) => `<span class="home-architecture-title-line">${line}</span>`)
    .join(" ");
  const introCopy = `<div class="home-architecture-copy">${introParagraphs.map(renderIntroParagraph).join("")}</div>`;
  const intro = `<div class="home-architecture-head"><div class="home-architecture-intro${introDensityClass}"><h2>${introTitle}</h2>${introCopy}</div><div class="architecture-overview" aria-label="Architecture layers overview">${overviewCards}</div></div>`;

  return `<section class="section fade-in home-architecture-section"><article class="content-card home-architecture-panel">${intro}<div class="architecture-diagram" aria-label="ALUX layered architecture"><section class="architecture-diagram-layer architecture-diagram-layer--world"><h3>${world.title}</h3><svg class="architecture-lines architecture-lines--world" viewBox="0 0 1000 300" preserveAspectRatio="none" aria-hidden="true"><path d="M190 208 V244 H810 V208" /></svg><div class="architecture-world-row">${worldItems}</div></section><div class="architecture-layer-flow architecture-layer-flow--violet" aria-hidden="true"></div><section class="architecture-diagram-layer architecture-diagram-layer--runtime"><h3>${runtime.title}</h3><article class="architecture-world-vm">${runtime.vm}</article><svg class="architecture-runtime-branches" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true"><path d="M500 0 L150 100" /><path d="M500 0 V100" /><path d="M500 0 L850 100" /></svg><div class="architecture-runtime-lanes">${runtimeLanes}</div><p class="architecture-caption">${runtime.caption}</p></section><div class="architecture-layer-flow architecture-layer-flow--green" aria-hidden="true"></div><section class="architecture-diagram-layer architecture-diagram-layer--infra"><h3>${infrastructure.title}</h3><svg class="architecture-infra-branches" viewBox="0 0 1000 40" preserveAspectRatio="none" aria-hidden="true"><path d="M500 0 V14 M166.667 14 H833.333 M166.667 14 V40 M500 14 V40 M833.333 14 V40" /></svg><div class="architecture-infra-grid">${infraGroups}</div></section></div></article></section>`;
}

function renderHomeManifestoSection(section) {
  const labels = getInlineUiLabels();
  const paragraphs = splitHtmlParagraphs(section.text);
  const isCapabilityFlow = /OpenClaw/i.test(section.text || "")
    && !/Our Thesis/i.test(`${section.eyebrow || ""} ${section.title || ""}`);
  const isThesis = paragraphs.length >= 5 && !isCapabilityFlow;

  if (isThesis) {
    const coreItems = paragraphs.slice(0, -1);
    const closing = paragraphs[paragraphs.length - 1] || "";
    const tags = labels.thesisTags;

    return `<section class="section fade-in manifesto-section manifesto-section--thesis"><article class="content-card manifesto-panel manifesto-panel--thesis-board"><div class="section-heading manifesto-heading"><p class="eyebrow">${section.eyebrow}</p><h2>${section.title}</h2></div><div class="thesis-board">${coreItems.map((item, index) => `<article class="thesis-statement thesis-statement--${index + 1}"><div class="thesis-statement-head"><span class="thesis-statement-tag">${tags[index] || `${labels.point} ${index + 1}`}</span><span class="thesis-statement-index">${String(index + 1).padStart(2, "0")}</span></div><p>${item}</p></article>`).join("")}<article class="thesis-core-banner"><span class="thesis-core-label">${labels.coreThesis}</span><p>${closing}</p></article></div></article></section>`;
  }

  if (isCapabilityFlow) {
    const flowLabels = getCapabilityFlowLabels();
    const [lead = "", permission = "", claim = "", ...closingParts] = paragraphs;
    const closing = closingParts.join("<br><br>");
    const closedNodes = [flowLabels.apiKeys, flowLabels.platformAcls, flowLabels.privateIntegrations]
      .map((item) => `<span class="capability-flow-node">${item}</span>`)
      .join("");
    const capabilityNodes = [flowLabels.namespace, flowLabels.delegation, flowLabels.expiry, flowLabels.budget]
      .map((item) => `<span>${item}</span>`)
      .join("");
    const openNodes = [flowLabels.agents, flowLabels.apps, flowLabels.organizations]
      .map((item) => `<span class="capability-flow-node">${item}</span>`)
      .join("");

    return `<section class="section fade-in manifesto-section manifesto-section--capability"><article class="content-card manifesto-panel manifesto-panel--capability-flow"><div class="capability-flow-copy"><p class="eyebrow">${section.eyebrow}</p><h2>${section.title}</h2>${lead ? `<p class="capability-flow-lead">${lead}</p>` : ""}</div><div class="capability-flow-visual" aria-label="${flowLabels.open}"><div class="capability-flow-column capability-flow-column--closed"><span class="capability-flow-label">${flowLabels.closed}</span>${closedNodes}</div><div class="capability-flow-bridge" aria-hidden="true"></div><div class="capability-flow-core"><span class="capability-flow-core-kicker">ALUX</span><h3>${labels.capability}</h3><div class="capability-flow-core-grid">${capabilityNodes}</div></div><div class="capability-flow-bridge" aria-hidden="true"></div><div class="capability-flow-column capability-flow-column--open"><span class="capability-flow-label">${flowLabels.openClaw}</span>${openNodes}</div></div><div class="capability-flow-notes"><article class="capability-flow-note"><span>${labels.shift}</span><p>${permission}</p></article><article class="capability-flow-note capability-flow-note--claim"><span>${flowLabels.open}</span><p>${claim}</p></article><article class="capability-flow-note capability-flow-note--closing"><span>${flowLabels.openClaw}</span><p>${closing}</p></article></div></article></section>`;
  }

  const lead = paragraphs[0] || "";
  const narrative = paragraphs.slice(1, 3);
  const claim = paragraphs[3] || "";
  const closing = paragraphs[4] || "";

  return `<section class="section fade-in manifesto-section manifesto-section--vision"><article class="content-card manifesto-panel manifesto-panel--vision-essay"><div class="section-heading manifesto-heading"><p class="eyebrow">${section.eyebrow}</p><h2>${section.title}</h2></div><div class="manifesto-essay">${lead ? `<p class="manifesto-essay-lead">${lead}</p>` : ""}${narrative.map((item) => `<p class="manifesto-essay-body">${item}</p>`).join("")}${claim ? `<p class="manifesto-essay-claim">${claim}</p>` : ""}${closing ? `<p class="manifesto-essay-final">${closing}</p>` : ""}</div></article></section>`;
}

function renderAgentPrincipleSection(section) {
  const labels = getInlineUiLabels();
  const eyebrow = section.eyebrow ? `<p class="eyebrow">${section.eyebrow}</p>` : "";
  const visual = section.visual
    ? `<aside class="agent-principle-visual" aria-label="${section.visual.label}"><div class="agent-principle-visual-head"><span>${section.visual.label}</span><h3>${section.visual.title}</h3></div><div class="agent-lifecycle-mini">${section.visual.stages.map(([label, text], index) => `<article class="agent-lifecycle-mini-step agent-lifecycle-mini-step--${index + 1}"><span>${String(index + 1).padStart(2, "0")}</span><div><h4>${label}</h4><p>${text}</p></div></article>`).join("")}</div></aside>`
    : "";
  const signals = section.signals && section.signals.length
    ? `<div class="agent-principle-signal-grid">${section.signals.map((signal, index) => `<article class="agent-principle-signal agent-principle-signal--${index + 1}"><span>${signal.label}</span><strong>${signal.value}</strong><p>${signal.text}</p></article>`).join("")}</div>`
    : "";
  const claim = section.statement
    ? `<p class="agent-principle-claim">${section.statement}</p>`
    : "";
  const demands = section.showDemands !== false && section.demands && section.demands.length
    ? `<div class="agent-principle-demand-group"><span class="agent-principle-demand-label">${labels.whatAgentsNeed}</span><div class="agent-principle-demand-grid">${section.demands.map((item, index) => {
        const demand = typeof item === "string" ? { title: item, text: "" } : item;
        return `<article class="agent-principle-demand-card${index === 0 ? " agent-principle-demand-card--lead" : ""}"><span class="agent-principle-demand-card-tag">${String(index + 1).padStart(2, "0")}</span><h3>${demand.title}</h3>${demand.text ? `<p>${demand.text}</p>` : ""}</article>`;
      }).join("")}</div></div>`
    : "";
  const footnote = section.footnote
    ? `<div class="agent-principle-footnote"><p>${section.footnote}</p></div>`
    : "";
  const board = demands || footnote
    ? `<div class="agent-principle-board">${demands}${footnote}</div>`
    : "";

  return `<section class="section fade-in agent-principle-section" id="agent-overview"><div class="agent-principle-hero"><div class="section-heading agent-principle-heading">${eyebrow}<h1 class="agent-principle-title">${section.title}</h1><p class="agent-principle-intro">${section.text}</p>${claim}</div>${visual}</div>${signals}${board}</section>`;
}

function renderAgentMachineStatement(value) {
  const text = String(value || "").trim();
  const sentences = text.match(/[^.!?。！？]+[.!?。！？]+|[^.!?。！？]+$/g);
  if (!sentences || sentences.length < 2) return text;
  return sentences
    .map((sentence) => `<span class="agent-machine-statement-line">${sentence.trim()}</span>`)
    .join("\n");
}

function renderAgentMachineSection(section) {
  const eyebrow = section.eyebrow ? `<p class="eyebrow">${section.eyebrow}</p>` : "";
  const intro = section.text ? `<p class="agent-machine-intro">${section.text}</p>` : "";
  const statement = section.statement ? `<p class="agent-machine-statement">${renderAgentMachineStatement(section.statement)}</p>` : "";
  const summary = intro || statement ? `<div class="agent-machine-summary">${intro}${statement}</div>` : "";
  const specLabel = section.specLabel ? `<div class="agent-machine-spec-row"><p class="agent-machine-spec-label">${section.specLabel}</p></div>` : "";
  const systems = Array.isArray(section.systems)
    ? section.systems.map((item) => {
        const key = String(item.letter || "").toLowerCase();
        const keywords = Array.isArray(item.keywords) && item.keywords.length
          ? `<p class="agent-machine-keywords">${item.keywords.join(" · ")}</p>`
          : "";
        return `<article class="agent-machine-system agent-machine-system--${key}"><span class="agent-machine-letter">${item.letter}</span><div><h3>${item.title} <em>/ ${item.role}</em></h3>${keywords}<p>${item.text}</p></div></article>`;
      }).join("")
    : "";
  const visualNodes = Array.isArray(section.systems)
    ? section.systems.map((item) => {
        const key = String(item.letter || "").toLowerCase();
        return `<span class="agent-machine-node agent-machine-node--${key}" aria-hidden="true">${item.letter}</span>`;
      }).join("")
    : "";
  const visual = section.visual
    ? `<div class="agent-machine-visual"><figure class="agent-machine-figure"><div class="agent-machine-core"><div class="agent-machine-orbit" aria-hidden="true"></div><img src="${section.visual.src}" alt="${section.visual.alt || ""}" loading="lazy">${visualNodes}</div><figcaption>${section.visual.label || ""}</figcaption></figure></div>`
    : "";

  return `<section class="section fade-in agent-machine-section" id="agent-machine"><div class="agent-machine-panel"><div class="agent-machine-copy"><div class="section-heading agent-machine-heading">${eyebrow}<h2>${section.title}</h2>${summary}</div></div>${specLabel}<div class="agent-machine-map">${systems}${visual}</div></div></section>`;
}

function renderAgentWorkflowSection(section) {
  const labels = getInlineUiLabels();
  const eyebrow = section.eyebrow ? `<p class="eyebrow">${section.eyebrow}</p>` : "";
  const intro = section.text ? `<p class="agent-workflow-intro">${section.text}</p>` : "";
  const map = section.steps && section.steps.length
    ? `<div class="agent-workflow-map" aria-label="Agent workflow lifecycle"><div class="agent-workflow-track" aria-hidden="true"></div>${section.steps.map((step, index) => `<article class="agent-workflow-stage agent-workflow-stage--${index + 1}"><span class="agent-workflow-dot"><span>${step.step || String(index + 1).padStart(2, "0")}</span></span><div class="agent-workflow-stage-copy"><h3>${step.label || step.title}</h3>${step.mini ? `<p>${step.mini}</p>` : ""}</div></article>`).join("")}</div>`
    : "";
  const steps = section.steps && section.steps.length
    ? `<div class="agent-workflow-detail-grid">${section.steps.map((step, index) => {
        const points = step.points && step.points.length
          ? `<ul class="agent-workflow-points">${step.points.map((point) => `<li>${point}</li>`).join("")}</ul>`
          : "";

        return `<article class="agent-workflow-detail agent-workflow-detail--${index + 1}"><div class="agent-workflow-detail-head"><span class="agent-workflow-step">${step.step || String(index + 1).padStart(2, "0")}</span><h3>${step.title}</h3></div><p>${step.text}</p>${points}</article>`;
      }).join("")}</div>`
    : "";
  const closing = section.closing
    ? `<div class="agent-workflow-close"><p>${section.closing}</p></div>`
    : "";

  return `<section class="section fade-in agent-workflow-section" id="agent-workflow"><div class="section-heading agent-workflow-heading">${eyebrow}<h2>${section.title}</h2>${intro}</div>${map}${steps}${closing}</section>`;
}

function renderAgentContrastSection(section) {
  const labels = getInlineUiLabels();
  const eyebrow = section.eyebrow ? `<p class="eyebrow">${section.eyebrow}</p>` : "";
  const intro = section.text ? `<p class="agent-contrast-intro">${section.text}</p>` : "";
  const headingClass = "section-heading agent-contrast-heading";
  if (Array.isArray(section.features) && section.features.length) {
    const features = section.features.map((feature, index) => {
      const flow = Array.isArray(feature.flow)
        ? feature.flow.map((label, flowIndex) => `<span class="agent-difference-node agent-difference-node--${flowIndex + 1}">${label}</span>`).join('<span class="agent-difference-link" aria-hidden="true"></span>')
        : "";
      const kind = escapeAttribute(feature.kind || `feature-${index + 1}`);
      return `<article class="agent-difference-card agent-difference-card--${kind}"><div class="agent-difference-card-head"><span class="agent-difference-index">${feature.index || String(index + 1).padStart(2, "0")}</span><h3>${feature.title}</h3></div><div class="agent-difference-flow" aria-hidden="true">${flow}</div><p>${feature.text}</p></article>`;
    }).join("");
    const statement = section.statement ? `<p class="agent-difference-statement">${section.statement}</p>` : "";
    const closing = section.closing ? `<p class="agent-difference-closing">${section.closing}</p>` : "";

    return `<section class="section fade-in agent-contrast-section agent-difference-section" id="agent-contrast"><div class="${headingClass}">${eyebrow}<h2>${section.title}</h2>${intro}${statement}</div><div class="agent-difference-grid">${features}</div>${closing}</section>`;
  }
  const rows = section.left.items.map((leftItem, index) => {
    const rightItem = section.right.items[index];
    if (!rightItem) return "";

    return `<article class="agent-pair-row"><div class="agent-pair-card agent-pair-card--current"><div class="agent-pair-head"><h3>${leftItem[0]}</h3></div><p>${leftItem[1]}</p></div><div class="agent-pair-arrow" aria-hidden="true"><span></span></div><div class="agent-pair-card agent-pair-card--future"><div class="agent-pair-head"><h3>${rightItem[0]}</h3></div><p>${rightItem[1]}</p></div></article>`;
  }).join("");

  const runtimeNodes = labels.runtimeNodes;
  const visual = `<div class="agent-visual-compare"><article class="agent-visual-card agent-visual-card--current"><div class="agent-visual-card-head"><span class="agent-visual-chip">${section.left.chip || labels.before}</span><p class="eyebrow">${section.left.eyebrow}</p><h3>${section.left.title}</h3><p>${section.left.text}</p></div><div class="agent-visual-serial" aria-hidden="true"><span class="agent-serial-step">Tx 01</span><span class="agent-serial-step">Tx 02</span><span class="agent-serial-step">Tx 03</span></div></article><div class="agent-visual-divider" aria-hidden="true"><span class="agent-visual-divider-line"></span><span class="agent-visual-divider-line"></span></div><article class="agent-visual-card agent-visual-card--future"><div class="agent-visual-card-head"><span class="agent-visual-chip">${section.right.chip || labels.after}</span><p class="eyebrow">${section.right.eyebrow}</p><h3>${section.right.title}</h3><p>${section.right.text}</p></div><div class="agent-visual-runtime" aria-hidden="true"><span class="agent-runtime-node agent-runtime-node--a">${runtimeNodes[0]}</span><span class="agent-runtime-node agent-runtime-node--b">${runtimeNodes[1]}</span><span class="agent-runtime-node agent-runtime-node--c">${runtimeNodes[2]}</span><span class="agent-runtime-node agent-runtime-node--d">${runtimeNodes[3]}</span></div></article></div>`;
  const closing = section.closing
    ? `<div class="agent-bottom-line agent-bottom-line--footer"><div class="agent-bottom-inner"><div class="agent-bottom-track"><span class="agent-bottom-pill agent-bottom-pill--current">${section.closing.before}</span><span class="agent-bottom-arrow" aria-hidden="true"></span><span class="agent-bottom-pill agent-bottom-pill--future">${section.closing.after}</span></div><p>${section.closing.text}</p></div></div>`
    : "";

  return `<section class="section fade-in agent-contrast-section" id="agent-contrast"><div class="${headingClass}">${eyebrow}<h2>${section.title}</h2>${intro}</div><div class="agent-thesis-banner"><p>${section.statement}</p></div>${visual}<div class="agent-pair-list">${rows}</div>${closing}</section>`;
}

function renderAgentLimitsSection(section) {
  const labels = getInlineUiLabels();
  const bottomLine = section.bottomLine
    ? `<div class="agent-bottom-line agent-bottom-line--compact"><div class="agent-bottom-inner"><span class="agent-bottom-label">${labels.bottomLine}</span><div class="agent-bottom-track"><span class="agent-bottom-pill agent-bottom-pill--current">${section.bottomLine.before}</span><span class="agent-bottom-arrow" aria-hidden="true"></span><span class="agent-bottom-pill agent-bottom-pill--future">${section.bottomLine.after}</span></div><p>${section.bottomLine.text}</p></div></div>`
    : "";

  return `<section class="section fade-in agent-limits-section"><div class="section-heading agent-limits-heading"><p class="eyebrow">${section.eyebrow}</p><h2>${section.title}</h2><p class="agent-limits-intro">${section.text}</p></div>${bottomLine}<div class="agent-limits-grid">${section.items.map(([title, text], index) => `<article class="agent-limit-card"><div class="agent-limit-head"><span class="agent-limit-chip">0${index + 1}</span><h3>${title}</h3></div><p>${text}</p></article>`).join("")}</div><div class="agent-limits-note">${section.note}</div></section>`;
}

function renderAgentInfrastructureSection(section) {
  const eyebrow = section.eyebrow ? `<p class="eyebrow">${section.eyebrow}</p>` : "";
  const figure = section.figure
    ? `<div class="agent-infra-figure"><div class="agent-infra-diagram">${section.items.map((item, index) => `<span class="agent-infra-orbit agent-infra-orbit--${index + 1}">${item.kicker || item.title}</span>`).join("")}<div class="agent-infra-core"><div class="agent-infra-core-copy"><span class="agent-infra-core-label">${section.figure.label}</span><h3>${section.figure.title}</h3><p>${section.figure.text}</p></div></div></div></div>`
    : "";
  const cards = section.items.map((item, index) => {
    const entry = Array.isArray(item)
      ? { title: item[0], text: item[1], points: item[2] || [] }
      : item;
    const points = entry.points && entry.points.length
      ? `<ul class="agent-infra-points">${entry.points.map((point) => `<li>${point}</li>`).join("")}</ul>`
      : "";

    return `<article class="agent-infra-card agent-infra-card--${index + 1}"><div class="agent-infra-head"><span class="agent-infra-chip">${entry.kicker || `0${index + 1}`}</span><h3>${entry.title}</h3></div><p>${entry.text}</p>${points}</article>`;
  }).join("");

  return `<section class="section fade-in agent-infra-section" id="agent-infrastructure"><div class="section-heading agent-infra-heading">${eyebrow}<h2>${section.title}</h2><p class="agent-infra-intro">${section.text}</p></div>${figure}<div class="agent-infra-grid">${cards}</div><div class="agent-infra-outro">${section.outro}</div></section>`;
}

// Team LEGO-style minifig avatars.
// Design spec, geometry constants, color rules, and the guide for adding a
// new team member: assets/team/README.md (read it before editing).
// Per-member colors are CSS variables in styles.css (search "--lego-skin").
// Finalized static exports live in assets/team/*.svg — re-export after changes.
function renderTeamPortrait(member, index) {
  const portraitKey = member.portrait || "default";
  const initials = member.name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join("")
    .toUpperCase();
  const LEGO_YELLOW = "var(--lego-skin)";
  const INK = "#26364a";
  const CREAM = "#fffaf3";
  const LAPTOP_LID = "#34404e";
  const LAPTOP_BASE = "#4a5768";
  const legoBrick = (x, y, w, h, fill, opacity) => {
    const studW = 8;
    const gap = 4;
    const count = Math.max(1, Math.floor((w - gap) / (studW + gap)));
    let sx = x + (w - (count * studW + (count - 1) * gap)) / 2;
    let studs = "";
    for (let i = 0; i < count; i += 1) {
      studs += `<rect x="${sx}" y="${y - 4}" width="${studW}" height="4.5" rx="1.4" fill="${fill}" opacity="${opacity}" />`;
      sx += studW + gap;
    }
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2.5" fill="${fill}" opacity="${opacity}" />${studs}`;
  };
  const lidPrints = {
    frank: `<g fill="var(--lego-print)" opacity="0.95"><rect x="98" y="108" width="11" height="6.5" rx="1.5" /><rect x="111" y="108" width="11" height="6.5" rx="1.5" /><rect x="104.5" y="116.5" width="11" height="6.5" rx="1.5" /></g>`,
    tomislav: `<text x="110" y="117" text-anchor="middle" font-family="'IBM Plex Mono', monospace" font-size="10.5" font-weight="700" fill="var(--lego-print)">C64</text>`,
    tom: `<g stroke="var(--lego-print)" stroke-width="1.6" fill="none" opacity="0.95"><path d="M105 113.5 L115 108.5 M105 113.5 L115 118.5" /></g><g fill="var(--lego-print)" opacity="0.95"><circle cx="105" cy="113.5" r="2.6" /><circle cx="115" cy="108.5" r="2.6" /><circle cx="115" cy="118.5" r="2.6" /></g>`
  };
  const preLaptop = "";
  const headAccessories = {
    frank: `
      <path d="M87 55 C88 42 98 37 110 37 C122 37 132 42 133 55 L133 57 C127 50.5 93 50.5 87 57 Z" fill="#1f1a15" />
      <g fill="none" stroke="${INK}" stroke-width="1.9"><rect x="92.5" y="60" width="16" height="9.5" rx="2" /><rect x="111.5" y="60" width="16" height="9.5" rx="2" /><path d="M108.5 64 L111.5 64 M92.5 63 L87 61.5 M127.5 63 L133 61.5" /></g>`,
    tomislav: `
      <path d="M92 67 C92 87 128 87 128 67 L128 71 C128 84 120 88.5 110 88.5 C100 88.5 92 84 92 71 Z" fill="#8e9299" />
      <path d="M100 71.5 C104 68.5 116 68.5 120 71.5 C116 74.5 104 74.5 100 71.5 Z" fill="#8e9299" />
      <path d="M106 77.5 C108 79 112 79 114 77.5" stroke="#4a4640" stroke-width="2" stroke-linecap="round" fill="none" />
      <path d="M96 58 L106 58 M114 58 L124 58" stroke="#3a352e" stroke-width="2.8" stroke-linecap="round" />
      <circle cx="110" cy="29.5" r="6.2" fill="#3b342b" />
      <g stroke="#57503f" stroke-width="1.2" stroke-linecap="round" opacity="0.9"><path d="M106.5 27 L108 29.5 M111 25.5 L111.5 28.5 M114 28.5 L112.5 30.5 M107 32 L109 31.5" /></g>
      <path d="M84 57 C81.5 26.5 138.5 26.5 136 57 L136 59 L84 59 Z" fill="#23201c" />
      <rect x="84" y="55" width="52" height="7" rx="3.5" fill="#332e27" />
      <g stroke="${CREAM}" stroke-width="1.4" stroke-linecap="round" opacity="0.75"><path d="M93 41.5 L96.6 45.1 M96.6 41.5 L93 45.1" /><path d="M108.2 36.5 L111.8 40.1 M111.8 36.5 L108.2 40.1" /><path d="M123.4 41.5 L127 45.1 M127 41.5 L123.4 45.1" /></g>
      <rect x="84.5" y="61" width="7" height="15" rx="3.5" fill="#23201c" />
      <rect x="128.5" y="61" width="7" height="15" rx="3.5" fill="#23201c" />`,
    tom: `
      <path d="M87.5 73.5 C85.5 70 85 66 85.8 59 C85.5 35 134.5 35 134.2 59 C135 66 134.5 70 132.5 73.5 L130 63 C127.5 56 122.5 57.5 117 54.5 C110.5 51.5 102.5 53 97 55 C94 56 91.5 57.5 90 63 Z" fill="#3d4348" />
      <path d="M97 52 L99.5 47 M107 51 L109.5 46 M117 52 L119.5 47 M92 54 L94 49.5 M126 54 L128 49.5" stroke="#666e76" stroke-width="1.4" fill="none" stroke-linecap="round" />`
  };
  const smiles = {
    frank: `<path d="M98 73.5 C102 80.5 118 80.5 122 73.5" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round" />`,
    tom: `<path d="M103 77 C106 79.5 114 79.5 117 77" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round" />`
  };
  const smile = smiles[portraitKey] || "";

  const figure = `
    ${legoBrick(30, 70, 28, 13, "var(--portrait-a)", 0.45)}
    ${legoBrick(164, 116, 26, 12, "var(--portrait-b)", 0.5)}
    ${legoBrick(34, 190, 152, 14, "#a67951", 0.9)}
    <rect x="85" y="142" width="50" height="11" rx="2" fill="var(--lego-hip)" />
    <rect x="87" y="153" width="22" height="37" rx="2" fill="var(--lego-legs)" />
    <rect x="111" y="153" width="22" height="37" rx="2" fill="var(--lego-legs)" />
    <path d="M83 96 L137 96 L143 142 L77 142 Z" fill="var(--lego-torso)" />
    <rect x="101" y="88" width="18" height="8" fill="${LEGO_YELLOW}" />
    ${preLaptop}
    <rect x="85" y="128" width="50" height="6" rx="2.5" fill="var(--lego-laptop-dark)" />
    <path d="M93 102 L127 102 C129.5 102 131 103.5 131 106 L132.5 128 L87.5 128 L89 106 C89 103.5 90.5 102 93 102 Z" fill="var(--lego-laptop)" />
    <rect x="88" y="126.5" width="44" height="3" rx="1.5" fill="var(--lego-laptop-dark)" />
    ${lidPrints[portraitKey] || ""}
    <path d="M84 98 C75 103 73 113 75 124 L87 128 C85 118 86 107 91 102 Z" fill="var(--lego-torso)" />
    <path d="M136 98 C145 103 147 113 145 124 L133 128 C135 118 134 107 129 102 Z" fill="var(--lego-torso)" />
    <circle cx="87" cy="130" r="7.5" fill="${LEGO_YELLOW}" />
    <circle cx="133" cy="130" r="7.5" fill="${LEGO_YELLOW}" />
    <rect x="87" y="48" width="46" height="40" rx="10" fill="${LEGO_YELLOW}" />
    <circle cx="101" cy="65" r="2.7" fill="${INK}" /><circle cx="119" cy="65" r="2.7" fill="${INK}" />
    ${smile}
    ${headAccessories[portraitKey] || ""}`;

  return `<div class="team-portrait-wrap team-portrait-wrap--${portraitKey}"><svg class="team-portrait team-portrait--${portraitKey}" viewBox="0 0 220 220" role="img" aria-label="LEGO-style minifigure portrait for ${member.name}"><rect class="portrait-bg" x="10" y="10" width="200" height="200" rx="42" /><circle class="portrait-halo portrait-halo--one" cx="68" cy="62" r="50" /><circle class="portrait-halo portrait-halo--two" cx="154" cy="154" r="48" />${figure}</svg><span class="team-portrait-initials">${initials}</span></div>`;
}

function renderTeamLinks(member) {
  if (!member.links || !member.links.length) return "";
  return `<div class="team-links">${member.links.map(([label, href]) => `<a href="${href}" target="_blank" rel="noreferrer">${label}</a>`).join("")}</div>`;
}

function renderTeamMemberCard(member, index) {
  const handle = member.handle ? `<span class="team-handle">@${member.handle}</span>` : "";
  const signals = member.signals && member.signals.length
    ? `<div class="team-signal-list">${member.signals.map((signal) => `<span>${signal}</span>`).join("")}</div>`
    : "";
  const bio = member.bio && member.bio.length
    ? `<div class="team-bio">${member.bio.map((paragraph) => `<p>${paragraph}</p>`).join("")}</div>`
    : "";
  const highlights = member.highlights && member.highlights.length
    ? `<div class="team-highlight-list">${member.highlights.map(([title, text]) => `<div class="team-highlight-row"><h4>${title}</h4><p>${text}</p></div>`).join("")}</div>`
    : "";
  const closing = member.closing && member.closing.length
    ? `<div class="team-bio team-bio--closing">${member.closing.map((paragraph) => `<p>${paragraph}</p>`).join("")}</div>`
    : "";
  const cardClass = member.featured
    ? "team-member-card team-member-card--featured"
    : `team-member-card team-member-card--${index + 1}`;

  return `<article class="${cardClass}"><div class="team-member-visual">${renderTeamPortrait(member, index)}${signals}</div><div class="team-member-copy"><div class="team-member-head"><div><h3>${member.name}</h3>${handle}</div><p>${member.role}</p></div>${bio}${highlights}${closing}${renderTeamLinks(member)}</div></article>`;
}

function renderTeamStackRail(section) {
  if (!section.stackTags || !section.stackTags.length) return "";
  const label = section.stackLabel || "Team Stack";
  const tags = section.stackTags.map((tag) => `<span>${tag}</span>`).join("");

  return `<div class="team-stack-rail" aria-label="${label}"><span class="team-stack-label">${label}</span><div class="team-stack-tags">${tags}</div></div>`;
}

function renderTeamGridSection(section) {
  const stackRail = renderTeamStackRail(section);
  const cards = section.items.map((member, index) => renderTeamMemberCard(member, index)).join("");

  return `<section class="section fade-in team-grid-section">${stackRail}<div class="team-grid">${cards}</div></section>`;
}

function renderAluxVsNativeFigure(caption, className, ariaLabel, body, note = "") {
  const label = ariaLabel ? ` role="img" aria-label="${ariaLabel}"` : "";
  const figcaption = caption ? `<figcaption>${caption}</figcaption>` : "";
  const figureNote = note ? `<p class="alux-vs-figure-note">${note}</p>` : "";
  return `<figure class="alux-vs-native-figure ${className}"><div class="alux-vs-native-surface"${label}>${body}</div>${figcaption}${figureNote}</figure>`;
}

function renderStateTransitionDiagram(diagrams, caption, note) {
  const state = (diagrams && diagrams.state) || {};
  const body = `
    <div class="alux-vs-original-image alux-vs-original-image--state">
      <img src="assets/optimized/state-transitions-page-crop-transparent.0f12753d2c10.webp" alt="" width="2070" height="910" loading="lazy">
    </div>
  `;
  return renderAluxVsNativeFigure(caption, "alux-vs-native-figure--state", state.aria, body, note);
}

function renderTransitionTypesDiagram(diagrams, caption, note) {
  const types = (diagrams && diagrams.types) || {};
  return renderAluxVsNativeFigure(caption, "alux-vs-native-figure--types", types.aria, `<div class="alux-vs-original-image alux-vs-original-image--types"><img src="assets/optimized/transition-types-transparent.e5e4dd5437d5.webp" alt="" width="3634" height="1353" loading="lazy"></div>`, note);
}

function renderCompositeRuntimeDiagram(diagrams, caption, note) {
  const composite = (diagrams && diagrams.composite) || {};
  const body = `
    <div class="alux-vs-original-image alux-vs-original-image--composite">
      <img src="assets/optimized/composite-transitions-transparent.e45337a28246.webp" alt="" width="1570" height="1762" loading="lazy">
    </div>
  `;
  return renderAluxVsNativeFigure(caption, "alux-vs-native-figure--composite", composite.aria, body, note);
}

function renderAluxVsOthersCapability(block, index) {
  const labels = ["Parallel", "Concurrent", "Composite"];
  const label = block.shortLabel || block.label || labels[index] || block.heading.replace(/:$/, "");
  return `<article class="alux-vs-capability alux-vs-capability--${index + 1}"><span>${label}</span><div><h3>${block.heading.replace(/:$/, "")}</h3><p>${block.text}</p></div></article>`;
}

function protectGlvmPhrases(line = "", phrases = []) {
  const pattern = [...new Set(phrases)]
    .filter(Boolean)
    .sort((a, b) => b.length - a.length)
    .map((phrase) => phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .join("|");

  if (!pattern) return line;

  return line.replace(
    new RegExp(`(?:${pattern})(?:[，。；：！？、])?`, "g"),
    (phrase) => `<span class="glvm-keep">${phrase}</span>`
  );
}

function renderGlvmSemanticHeading(title = "", key = "", lang = "en") {
  if (lang !== "zh") return title;

  const keepPhrases = [
    "逻辑执行层",
    "多台机器",
    "一台 TVM",
    "多台 TVM",
    "同一逻辑模型",
    "逻辑执行模型",
    "三层架构",
    "面向开发者",
    "一笔交易",
    "跨区块等待",
    "跨区块",
    "一个整体",
    "一把钥匙",
    "交给任务，",
    "交给任务",
    "用户的工牌",
    "执行载体取决于",
    "信任要求、",
    "信任要求",
    "响应速度",
    "数据本地性",
    "核心运行时",
    "已初步成形",
    "更多执行环境",
    "正在接入"
  ];
  const linesByKey = {
    hero: ["一个逻辑执行层，", "跨多台机器协调执行"],
    definition: ["每台机器运行一台 TVM，", "多台 TVM 协同组成一个逻辑执行层"],
    architecture: ["三层架构，", "面向开发者呈现为一套执行模型"],
    continuity: ["一笔交易可以跨区块等待，", "随后作为一个整体结算"],
    ocap: ["只把一把钥匙交给任务，", "而不是用户的工牌"],
    journey: ["执行载体取决于信任要求、", "响应速度与数据本地性"],
    status: ["核心运行时已初步成形，", "更多执行环境正在接入"]
  };
  const lines = linesByKey[key];
  if (!lines || lines.join("") !== title) return title;

  return lines
    .map((line) => `<span class="glvm-semantic-line">${protectGlvmPhrases(line, keepPhrases)}</span>`)
    .join("");
}

function renderGlvmSemanticCopy(text = "", key = "", lang = "en") {
  if (lang !== "zh") return text;

  const keepPhrases = [
    "并发运行时",
    "执行抽象",
    "一台 TVM",
    "执行状态",
    "字节码执行引擎",
    "系统级执行抽象",
    "逻辑执行模型",
    "确定性重放",
    "最终确认",
    "共同参与一套逻辑执行模型",
    "可发现、可编排",
    "受显式能力约束的服务",
    "会将 CEO 工牌代表的环境权限",
    "CEO 工牌代表的环境权限",
    "工牌代表的环境权限",
    "会把 CEO 工牌所代表的环境权限",
    "CEO 工牌所代表的环境权限",
    "基于身份的访问",
    "工牌所代表的环境权限",
    "环境权限",
    "一并带入任务。",
    "一并带入任务",
    "CEO 的工牌",
    "采用对象能力后",
    "任务只获得",
    "对象能力只给任务",
    "对象能力",
    "只给任务",
    "一把指向 Bob 记录的钥匙",
    "指向 Bob 记录的钥匙",
    "没有指向其他既有对象的钥匙，",
    "没有指向其他既有对象的钥匙",
    "指向其他既有对象的钥匙",
    "一个不可伪造的名字：",
    "一个不可伪造的名字",
    "不可伪造的名字",
    "它只指向 Bob 的记录。",
    "它只指向 Bob 的记录",
    "其他既有对象",
    "命名或访问",
    "那些未被显式授予的对象",
    "未被显式授予的对象",
    "密码学密钥",
    "这条边界由 TVM 在运行时检查",
    "TVM 会在运行时",
    "检查这一边界",
    "运行时",
    "其他资源"
  ];
  const linesByKey = {
    hero: [
      "GLVM 是 ALUX 基于并发运行时构建的执行抽象。",
      "它面向开发者，每台参与执行的机器运行一台 TVM。",
      "GLVM 为跨机器的执行状态与进程提供统一逻辑边界；",
      "重放、复制、最终确认与共识在这一抽象之下协调。"
    ],
    status: [
      "GLVM 正从 ALUX 的链上并发运行时向更多执行环境扩展。",
      "本节区分已形成的核心能力、正在推进的系统扩展与后续路线图。"
    ],
    definition: [
      "TVM 是运行在单台机器上的字节码执行引擎；",
      "GLVM 定义跨多台 TVM 的系统级执行抽象。",
      "它不是另一种字节码虚拟机。开发者面向统一的逻辑执行模型，",
      "确定性重放、恢复、复制、最终确认与共识则在这一抽象之下协调。"
    ],
    architecture: [
      "物理机器运行 TVM；这些 TVM 共同参与一套逻辑执行模型。",
      "未来，World OS 将进一步把这一层组织为可发现、可编排且受显式能力约束的服务。"
    ],
    ocapIntro: [
      "基于身份的访问会把 CEO 工牌所代表的环境权限一并带入任务。",
      "对象能力则只交给任务一把指向 Bob 记录的钥匙，边界由 TVM 在运行时检查。",
      "没有相应能力引用，任务便无法命名或访问其他既有对象。"
    ],
    ocapExplicit: [
      "这把钥匙代表一个不可伪造的名字：它只指向 Bob 的记录。",
      "没有指向其他既有对象的钥匙，任务便无法命名或访问",
      "那些未被显式授予的对象。TVM 会在运行时检查这一边界。"
    ]
  };
  const lines = linesByKey[key];
  if (!lines || lines.join("") !== text) return protectGlvmPhrases(text, keepPhrases);

  return lines
    .map((line) => `<span class="glvm-semantic-copy-line">${protectGlvmPhrases(line, keepPhrases)}</span>`)
    .join("");
}

function renderGlvmContinuityScene(id, diagram = {}) {
  const labels = {
    laneA: "LANE A",
    laneB: "LANE B",
    laneC: "LANE C",
    merge: "MERGE",
    processA: "PROCESS A",
    processB: "PROCESS B",
    wait: "WAIT",
    comm: "COMM",
    send: "SEND",
    resume: "RESUME",
    atomicObjective: "ONE ATOMIC OBJECTIVE",
    ready: "READY",
    allOrNone: "ALL / NONE",
    oneCommit: "ONE COMMIT",
    roadmap: "ROADMAP",
    blockN: "BLOCK N",
    blockN1: "BLOCK N + 1",
    blockN2: "BLOCK N + 2",
    start: "START",
    contextPreserved: "CONTEXT PRESERVED",
    settle: "SETTLE",
    state01: "STATE 01",
    state02: "STATE 02",
    state03: "STATE 03",
    commit: "COMMIT",
    ...diagram
  };
  const label = (value) => `<bdi dir="auto">${escapeAttribute(value)}</bdi>`;
  const node = (value, tone = "") => `<span class="glvm-continuity-node${tone ? ` glvm-continuity-node--${tone}` : ""}">${label(value)}</span>`;

  if (id === "parallel") {
    return `
      <div class="glvm-continuity-scene glvm-continuity-scene--parallel" aria-hidden="true">
        <div><small>${label(labels.laneA)}</small>${node("TX A", "green")}</div>
        <div><small>${label(labels.laneB)}</small>${node("TX B", "blue")}</div>
        <div><small>${label(labels.laneC)}</small>${node("TX C", "purple")}</div>
        <i></i>
        ${node(labels.merge, "commit")}
      </div>
    `;
  }

  if (id === "concurrent") {
    return `
      <div class="glvm-continuity-scene glvm-continuity-scene--concurrent" aria-hidden="true">
        <div class="glvm-continuity-process">${node(labels.processA, "blue")}<i></i>${node(labels.wait, "muted")}</div>
        <div class="glvm-continuity-process">${node(labels.processB, "green")}<i></i>${node(labels.send, "green")}</div>
        <svg class="glvm-join" viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" stroke="currentColor" stroke-width="1.6">
          <path vector-effect="non-scaling-stroke" d="M0 25 C55 25 45 50 100 50"/>
          <path vector-effect="non-scaling-stroke" d="M0 75 C55 75 45 50 100 50"/>
        </svg>
        <span class="glvm-continuity-message">${label(labels.comm)}</span>
        <div class="glvm-continuity-resume">${node(labels.resume, "commit")}</div>
      </div>
    `;
  }

  if (id === "composite") {
    return `
      <div class="glvm-continuity-scene glvm-continuity-scene--composite" aria-hidden="true">
        <div class="glvm-composite-objective">
          <small>${label(labels.atomicObjective)}</small>
          <div class="glvm-composite-transactions">
            <span>${label("TX A")}<i></i>${label(labels.ready)}</span>
            <span>${label("TX B")}<i></i>${label(labels.wait)}</span>
            <span>${label("TX C")}<i></i>${label(labels.ready)}</span>
          </div>
        </div>
        <div class="glvm-composite-gate"><span></span><small>${label(labels.allOrNone)}</small></div>
        ${node(labels.oneCommit, "commit")}
      </div>
    `;
  }

  if (id === "crossBlock") {
    return `
      <div class="glvm-continuity-scene glvm-continuity-scene--cross-block" aria-hidden="true">
        <div class="glvm-continuity-block"><small>${label(labels.blockN)}</small>${node(labels.start, "brown")}</div>
        <div class="glvm-continuity-block"><small>${label(labels.blockN1)}</small>${node(labels.wait, "muted")}<span class="glvm-continuity-suspended">${label(labels.contextPreserved)}</span></div>
        <div class="glvm-continuity-block"><small>${label(labels.blockN2)}</small>${node(labels.resume, "green")}${node(labels.settle, "commit")}</div>
      </div>
    `;
  }

  return `
    <div class="glvm-continuity-scene glvm-continuity-scene--sequential" aria-hidden="true">
      ${node(labels.state01, "brown")}<i></i>${node(labels.state02, "blue")}<i></i>${node(labels.state03, "green")}<i></i>${node(labels.commit, "commit")}
    </div>
  `;
}

function renderGlvmContinuitySection(section = {}, lang = "en") {
  const modes = Array.isArray(section.modes) ? section.modes : [];
  const steps = Array.isArray(section.steps) ? section.steps : [];
  const notes = Array.isArray(section.notes) ? section.notes : [];
  if (!section.title || !modes.length) return "";
  const active = modes.find((item) => item.id === "concurrent") || modes[0];
  const introCopy = lang === "zh"
    ? protectGlvmPhrases(section.text || "", [
          "顺序、并行",
          "可通信、可等待、可恢复的并发进程",
          "多笔交易共享一个结算边界",
        "跨区块连续性",
        "后续区块"
      ])
    : (section.text || "");
  const modeIcons = {
    sequential: "M2 12h20M5 9v6m7-6v6m7-6v6",
    parallel: "M3 6h18M3 12h18M3 18h18",
    concurrent: "M2 6h4c6 0 5 12 11 12h5M2 18h4c6 0 5-12 11-12h5",
    composite: "M2 5h5c5 0 3 7 8 7h7M2 12h13M2 19h5c5 0 3-7 8-7"
  };
  const tabs = modes.map((item) => `
    <button class="glvm-continuity-tab${item.id === active.id ? " is-active" : ""}" type="button" role="tab" id="glvm-continuity-tab-${escapeAttribute(item.id)}" aria-controls="glvm-continuity-panel-${escapeAttribute(item.id)}" aria-selected="${item.id === active.id ? "true" : "false"}" tabindex="${item.id === active.id ? "0" : "-1"}" data-glvm-continuity="${escapeAttribute(item.id)}">
      <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.7" aria-hidden="true"><path d="${modeIcons[item.id] || ""}"/></svg>
      <strong>${item.label}</strong>
    </button>
  `).join("");
  const panels = modes.map((item) => `
    <article class="glvm-continuity-panel${item.id === active.id ? " is-active" : ""}" role="tabpanel" id="glvm-continuity-panel-${escapeAttribute(item.id)}" aria-labelledby="glvm-continuity-tab-${escapeAttribute(item.id)}" data-glvm-continuity-panel="${escapeAttribute(item.id)}"${item.id === active.id ? "" : " hidden"}>
      <div class="glvm-continuity-visual">${renderGlvmContinuityScene(item.id, section.diagram || {})}</div>
      <div class="glvm-continuity-panel-copy"><span>${item.status}</span><h3>${item.label}</h3><p>${item.text}</p></div>
    </article>
  `).join("");
  const stepRail = steps.map((item, index) => `
    <li>
      <span><b>${String(index + 1).padStart(2, "0")}</b>${item.label}</span>
      <strong>${item.title}</strong>
      <p>${item.text}</p>
    </li>
  `).join("");
  const noteCards = notes.map((item) => `
    <article class="glvm-continuity-note glvm-continuity-note--${escapeAttribute(item.tone || "")}">
      <span>${item.label}</span>
      <p>${item.text}</p>
    </article>
  `).join("");

  return `
    <section class="glvm-extension glvm-continuity fade-in" id="execution-continuity">
      <header class="glvm-extension-header">
        <div><p class="eyebrow">${section.eyebrow}</p><h2 class="glvm-semantic-heading">${renderGlvmSemanticHeading(section.title, "continuity", lang)}</h2></div>
        <p class="glvm-continuity-intro">${introCopy}</p>
      </header>
      <div class="glvm-continuity-frame">
        <div class="glvm-continuity-tabs" role="tablist" aria-label="${escapeAttribute(section.title)}">${tabs}</div>
        <div class="glvm-continuity-panels">${panels}</div>
        <div class="glvm-atomicity">
          ${section.atomicity ? `<div class="glvm-atomicity-heading"><span>${section.atomicity.label || ""}</span><strong>${section.atomicity.title || ""}</strong></div>` : ""}
          <ol class="glvm-atomicity-rail">${stepRail}</ol>
        </div>
      </div>
      <div class="glvm-continuity-notes">${noteCards}</div>
    </section>
  `;
}

function renderGlvmOcapStorySection(section = {}, lang = "en") {
  const comparison = Array.isArray(section.comparison) ? section.comparison : [];
  if (!section.title || !comparison.length) return "";
  const visuals = [
    "assets/glvm/20260731_GLVM_OCAP_身份权限.svg?v=20260812-neck2",
    "assets/glvm/20260731_GLVM_OCAP_对象能力.svg?v=20260812-neck2"
  ];
  const cards = comparison.map((item, index) => `
    <article class="glvm-ocap-card glvm-ocap-card--${escapeAttribute(item.tone || "")}">
      <div class="glvm-ocap-card-visual" aria-hidden="true">
        <img src="${visuals[index] || visuals[0]}" alt="" width="600" height="360" loading="lazy" decoding="async">
      </div>
      <div class="glvm-ocap-card-copy">
        <span>${item.label}</span>
        <h3>${item.title}</h3>
        <p>${renderGlvmSemanticCopy(item.text, index === 1 ? "ocapExplicit" : "", lang)}</p>
      </div>
    </article>
  `).join("");

  return `
    <section class="glvm-extension glvm-ocap-story fade-in" id="object-capability">
      <header class="glvm-extension-header">
        <div><p class="eyebrow">${section.eyebrow}</p><h2 class="glvm-semantic-heading">${renderGlvmSemanticHeading(section.title, "ocap", lang)}</h2></div>
        <p class="glvm-semantic-copy">${renderGlvmSemanticCopy(section.text, "ocapIntro", lang)}</p>
      </header>
      <div class="glvm-ocap-body">
        <div class="glvm-ocap-copy">
          <div class="glvm-ocap-compare">${cards}</div>
          <aside class="glvm-ocap-takeaway"><span>${section.takeaway?.label || ""}</span><p>${section.takeaway?.text || ""}</p></aside>
          <div class="glvm-ocap-boundary"><strong>${section.boundary?.label || ""}</strong><p>${section.boundary?.text || ""}</p></div>
        </div>
      </div>
    </section>
  `;
}

function renderGlvmPage(page, lang = "en") {
  const continuitySection = renderGlvmContinuitySection(page.continuity || {}, lang);
  const ocapStorySection = renderGlvmOcapStorySection(page.ocapStory || {}, lang);
  const heroSignals = (page.hero.signals || [])
    .map(([label, value]) => `<div class="glvm-signal"><span>${label}</span><strong>${value}</strong></div>`)
    .join("");
  const comparison = (page.definition.comparison || [])
    .map((item) => `
      <article class="glvm-comparison-card glvm-comparison-card--${item.label.toLowerCase()}">
        <div class="glvm-comparison-heading"><span>${item.label}</span><h3>${item.title}</h3></div>
        <p>${item.text}</p>
        <strong>${item.note}</strong>
      </article>
    `)
    .join("");
  const axes = (page.definition.axis || [])
    .map(([label, value]) => `<div class="glvm-axis-row"><span>${label}</span><strong>${value}</strong></div>`)
    .join("");
  const definitionPayoff = page.definition.payoff ? `
    <aside class="glvm-definition-payoff">
      <div class="glvm-definition-payoff-heading">
        <span>${page.definition.payoff.label || ""}</span>
        <h3>${page.definition.payoff.title || ""}</h3>
      </div>
      <p>${page.definition.payoff.text || ""}</p>
    </aside>
  ` : "";

  const layers = Array.isArray(page.architecture.layers) ? page.architecture.layers : [];
  const activeLayer = layers.find((layer) => layer.id === "runtime") || layers[0] || {};
  const layerButtons = layers
    .map((layer) => `
      <button class="glvm-layer glvm-layer--${escapeAttribute(layer.id)}${layer.id === activeLayer.id ? " is-active" : ""}" type="button" data-glvm-layer="${escapeAttribute(layer.id)}" data-layer-title="${escapeAttribute(layer.title)}" data-layer-text="${escapeAttribute(layer.text)}" data-layer-status="${escapeAttribute(layer.status)}" aria-pressed="${layer.id === activeLayer.id ? "true" : "false"}">
        <span class="glvm-layer-index">${layer.index}</span>
        <span class="glvm-layer-label">${layer.label}</span>
        <strong>${layer.title}</strong>
        <span class="glvm-layer-status">${layer.status}</span>
        <span class="glvm-layer-items">${(layer.items || []).map((item) => `<i>${item}</i>`).join("")}</span>
      </button>
    `)
    .join("");
  const layerInspectorItems = (activeLayer.items || []).map((item) => `<li>${item}</li>`).join("");

  const journey = page.journey || {};
  const railLabels = Array.isArray(journey.railLabels) ? journey.railLabels : ["Replay", "Commit"];
  const routes = Array.isArray(journey.routes) ? journey.routes : [];
  const activeRoute = routes[0] || {};
  const routeButtons = routes
    .map((route, index) => `
      <button class="glvm-route-button${index === 0 ? " is-active" : ""}" type="button" data-glvm-route="${escapeAttribute(route.id)}" data-route-title="${escapeAttribute(route.title)}" data-route-text="${escapeAttribute(route.text)}" data-route-status="${escapeAttribute(route.status)}" aria-pressed="${index === 0 ? "true" : "false"}">
        <span>${String(index + 1).padStart(2, "0")}</span>
        <strong>${route.label}</strong>
      </button>
    `)
    .join("");
  const routeNodes = routes
    .map((route) => `
      <div class="glvm-substrate glvm-substrate--${escapeAttribute(route.id)}${route.id === activeRoute.id ? " is-active" : ""}" data-glvm-route-node="${escapeAttribute(route.id)}">
        <span class="glvm-substrate-icon" aria-hidden="true"></span>
        <strong>${route.title}</strong>
        <small>${route.status}</small>
      </div>
    `)
    .join("");
  const journeySteps = (journey.steps || [])
    .map((step, index) => `
      <article class="glvm-journey-step${index === 0 ? " is-current" : ""}" data-glvm-step-card="${index + 1}">
        <span>${step.label}</span><h3>${step.title}</h3><p>${step.text}</p>
      </article>
    `)
    .join("");
  const journeyMessages = escapeAttribute(JSON.stringify(journey.messages || []));

  const stackGlyphs = [
    `<svg viewBox="0 0 120 72" aria-hidden="true"><rect x="10" y="21" width="25" height="30" rx="5"/><path d="M17 30h11M17 36h11M17 42h8"/><circle class="glvm-glyph-pulse" cx="60" cy="36" r="11"/><rect x="85" y="21" width="25" height="30" rx="5"/><path d="M92 30h11M92 36h11M92 42h8"/><path class="glvm-glyph-track" d="M35 36h14m22 0h14"/><path class="glvm-glyph-flow" d="M35 36h14m22 0h14"/></svg>`,
    `<svg viewBox="0 0 120 72" aria-hidden="true"><circle cx="17" cy="36" r="7"/><circle cx="17" cy="36" r="3"/><path d="M24 36h25m-8 0v7m-8-7v5"/><rect class="glvm-glyph-pulse" x="49" y="25" width="22" height="22" rx="6"/><circle cx="98" cy="36" r="8"/><circle cx="98" cy="36" r="3"/><path class="glvm-glyph-track" d="M24 36h25m22 0h19"/><path class="glvm-glyph-flow" d="M24 36h25m22 0h19"/></svg>`,
    `<svg viewBox="0 0 120 72" aria-hidden="true"><rect x="10" y="17" width="100" height="38" rx="12"/><path class="glvm-glyph-track" d="M20 36h25m30 0h25"/><path class="glvm-glyph-flow" d="M20 36h25m30 0h25"/><path class="glvm-glyph-pulse" d="M60 22l15 8v13l-15 8-15-8V30zM45 30l15 8 15-8M60 38v13"/></svg>`,
    `<svg class="is-planned" viewBox="0 0 120 72" aria-hidden="true"><circle cx="18" cy="22" r="5"/><circle cx="18" cy="50" r="5"/><path d="M55 26l11 10-11 10-11-10z"/><circle class="glvm-glyph-pulse" cx="98" cy="36" r="8"/><path d="m94 36 3 3 6-7"/><path class="glvm-glyph-track" d="M23 22l21 11M23 50l21-11m22-3h24"/><path class="glvm-glyph-flow" d="M23 22l21 11M23 50l21-11m22-3h24"/></svg>`,
    `<svg viewBox="0 0 120 72" aria-hidden="true"><circle cx="22" cy="45" r="5"/><circle cx="60" cy="45" r="5"/><circle class="glvm-glyph-pulse" cx="98" cy="45" r="5"/><path class="glvm-glyph-track" d="M27 45h28m10 0h28M98 37C94 14 31 14 22 37"/><path class="glvm-glyph-flow" d="M27 45h28m10 0h28M98 37C94 14 31 14 22 37"/><path d="m21 29 1 8 8-2"/></svg>`,
    `<svg viewBox="0 0 120 72" aria-hidden="true"><circle class="glvm-glyph-pulse" cx="60" cy="36" r="9"/><circle cx="22" cy="18" r="5"/><circle cx="98" cy="18" r="5"/><circle cx="22" cy="54" r="5"/><circle cx="98" cy="54" r="5"/><path class="glvm-glyph-track" d="M27 21l25 11M93 21 68 32M27 51l25-11m41 11L68 40"/><path class="glvm-glyph-flow" d="M27 21l25 11M93 21 68 32M27 51l25-11m41 11L68 40"/></svg>`,
    `<svg viewBox="0 0 120 72" aria-hidden="true"><rect x="10" y="24" width="26" height="24" rx="5"/><path d="M20 31l-5 5 5 5M27 31l5 5-5 5"/><rect class="glvm-glyph-pulse" x="47" y="24" width="26" height="24" rx="5"/><path d="M53 32h12m0 0-3-3m3 3-3 3M67 40H55m0 0 3-3m-3 3 3 3"/><rect x="84" y="24" width="26" height="24" rx="5"/><path d="M91 31h12M91 36h8M91 41h12"/><path class="glvm-glyph-track" d="M38 36h7m30 0h7"/><path class="glvm-glyph-flow" d="M38 36h7m30 0h7"/></svg>`,
    `<svg viewBox="0 0 120 72" aria-hidden="true"><rect x="9" y="12" width="102" height="48" rx="10"/><rect x="20" y="23" width="32" height="26" rx="6"/><rect x="68" y="23" width="32" height="26" rx="6"/><circle cx="36" cy="36" r="6"/><path d="M33 33l6 6M39 33l-6 6M78 31l5 10 5-10"/><path class="glvm-glyph-track" d="M52 36h16m32 0h7"/><path class="glvm-glyph-flow" d="M52 36h16m32 0h7"/><circle class="glvm-glyph-pulse" cx="60" cy="36" r="3"/></svg>`,
    `<svg viewBox="0 0 120 72" aria-hidden="true"><rect x="10" y="11" width="100" height="50" rx="8"/><path d="M10 25h100M20 18h3m7 0h3m7 0h3M24 35l7 6-7 6"/><path class="glvm-glyph-track" d="M40 47h50"/><path class="glvm-glyph-flow" d="M40 47h50"/><circle class="glvm-glyph-pulse" cx="97" cy="47" r="5"/></svg>`
  ];
  const stackState = (item = {}, index = 0) => {
    const normalized = String(item.status || "").toLowerCase();
    if (/planned|roadmap|规划|路线图|ロードマップ|計画|로드맵|계획|خارطة الطريق|مخطط/.test(normalized)) {
      return "planned";
    }
    if (/mixed|integration|混合|集成|整合|混在|統合|連携|혼합|통합|연동|مختلط|تكامل/.test(normalized)) {
      return "mixed";
    }
    // Keep guest VMs and tooling as the two integration-stage tail modules
    // in the shared runtime order across every locale.
    if (index >= 7) return "mixed";
    return "current";
  };

  const stackItems = (page.stack.items || [])
    .map((item, index) => `
      <li class="glvm-stack-item" data-stack-index="${index}" data-stack-state="${stackState(item, index)}" data-stack-status="${escapeAttribute(String(item.status || "").toLowerCase())}">
        <span class="glvm-stack-number">${String(index + 1).padStart(2, "0")}</span>
        <div class="glvm-stack-label"><span>${item.label}</span><strong>${item.status}</strong></div>
        <div class="glvm-stack-glyph">${stackGlyphs[index] || stackGlyphs[0]}</div>
        <div class="glvm-stack-copy"><h3>${item.title}</h3><p>${item.text}</p></div>
      </li>
    `)
    .join("");
  const stackFlow = (page.stack.items || [])
    .map((item, index) => `
      <button type="button" class="glvm-stack-flow-node" data-stack-index="${index}" data-flow-state="${stackState(item, index)}" data-flow-status="${escapeAttribute(String(item.status || "").toLowerCase())}" aria-pressed="${index === 0 ? "true" : "false"}" aria-label="${escapeAttribute(`${item.label}: ${item.title}`)}">
        <span>${String(index + 1).padStart(2, "0")}</span><strong>${item.label}</strong><small>${item.status}</small>
      </button>
    `)
    .join("");
  const statusGroups = (page.status.groups || [])
    .map((group) => `
      <article class="glvm-status-group glvm-status-group--${escapeAttribute(group.tone)}">
        <h3><span class="glvm-status-dot" aria-hidden="true"></span><span class="glvm-status-title">${group.label}</span></h3>
        <ul>${(group.items || []).map((item) => `<li>${item}</li>`).join("")}</ul>
      </article>
    `)
    .join("");
  const statusSummary = (page.status.groups || [])
    .map((group) => `
      <div class="glvm-status-summary-item glvm-status-summary-item--${escapeAttribute(group.tone)}" aria-label="${escapeAttribute(`${group.label}: ${(group.items || []).length}`)}">
        <span>${String((group.items || []).length).padStart(2, "0")}</span>
        <small>${group.label}</small>
      </div>
    `)
    .join("");
  const nextIcons = [
    '<path d="M9 3h6m-5 0v6L4 19a1.4 1.4 0 0 0 1.3 2h13.4a1.4 1.4 0 0 0 1.3-2L14 9V3M8 13h8"/><circle cx="11" cy="17" r=".8"/>',
    '<rect x="4" y="7" width="16" height="13" rx="4"/><path d="M12 7V3M2 13h2m16 0h2M9 12v2m6-2v2M10 17h4"/><circle cx="12" cy="3" r="1"/>',
    '<path d="M3 7h17m-4-4 4 4-4 4M21 17H4m4-4-4 4 4 4"/>'
  ];
  const closeLinks = page.close && Array.isArray(page.close.links)
    ? page.close.links
      .slice(0, 3)
      .map(([label, href], index) => `
        <a class="glvm-next-link glvm-next-link--${index === 0 ? "primary" : index === 1 ? "secondary" : "tertiary"}" href="${escapeAttribute(href)}">
          <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${nextIcons[index]}</svg>
          <span class="glvm-next-label">${label}</span>
          <span class="glvm-next-arrow" aria-hidden="true"></span>
        </a>
      `)
      .join("")
    : "";
  const closeText = page.close?.text
    ? (() => {
      let firstLine = "";
      let secondLine = "";

      if (lang === "zh") {
        const clauses = page.close.text.match(/[^；]+；?/g) || [page.close.text];
        firstLine = clauses.slice(0, 2).join("");
        secondLine = clauses.slice(2).join("");
      } else if (lang === "en") {
        return page.close.text;
      } else if (lang === "ja") {
        const sentences = page.close.text.match(/[^。]+。/g) || [page.close.text];
        [firstLine = "", secondLine = ""] = sentences;
      } else if (lang === "ko") {
        const sentences = page.close.text.match(/[^.]+\.(?:\s+|$)/g) || [page.close.text];
        [firstLine = "", secondLine = ""] = sentences.map((sentence) => sentence.trim());
      } else if (lang === "ar" && page.close.text.includes("، فيما")) {
        const parts = page.close.text.split("، فيما");
        firstLine = `${parts[0]}،`;
        secondLine = `فيما${parts.slice(1).join("، فيما")}`;
      } else {
        return page.close.text;
      }

      return secondLine
        ? `<span class="glvm-next-copy-line">${firstLine}</span><span class="glvm-next-copy-line">${secondLine}</span>`
        : `<span class="glvm-next-copy-line">${firstLine}</span>`;
    })()
    : "";
  const closeSection = page.close && closeLinks ? `
    <section class="glvm-next fade-in" aria-labelledby="glvm-next-title">
      <div class="glvm-next-copy">
        <h2 id="glvm-next-title">${page.close.title}</h2>
        ${closeText ? `<p>${closeText}</p>` : ""}
      </div>
      <nav class="glvm-next-links" aria-labelledby="glvm-next-title">${closeLinks}</nav>
    </section>
  ` : "";
  return `
    <article class="glvm-page" data-glvm-root data-glvm-step="0">
      <header class="glvm-hero fade-in">
        <div class="glvm-hero-copy">
          <p class="eyebrow">${page.hero.eyebrow}</p>
          <h1>${page.hero.title}</h1>
          <p class="glvm-full-name">${page.hero.fullName}</p>
          <p class="glvm-tagline glvm-semantic-heading">${renderGlvmSemanticHeading(page.hero.tagline, "hero", lang)}</p>
          <p class="glvm-hero-text glvm-semantic-copy">${renderGlvmSemanticCopy(page.hero.text, "hero", lang)}</p>
        </div>
        <figure class="glvm-hero-visual">
          <div class="glvm-hero-media">
            <img src="${escapeAttribute(page.hero.visual.poster)}" alt="" aria-hidden="true" class="glvm-hero-poster" fetchpriority="high" decoding="async">
            <video muted loop playsinline preload="none" poster="${escapeAttribute(page.hero.visual.poster)}" aria-label="${escapeAttribute(page.hero.visual.alt)}" data-glvm-video>
              <source src="${escapeAttribute(page.hero.visual.video)}" type="video/mp4">
            </video>
            <div class="glvm-hero-overlay" aria-hidden="true"><span></span><span></span><span></span></div>
          </div>
        </figure>
        <div class="glvm-hero-signals">${heroSignals}</div>
      </header>

      <section class="glvm-definition fade-in">
        <div class="section-heading glvm-section-heading">
          <p class="eyebrow">${page.definition.eyebrow}</p>
          <h2 class="glvm-semantic-heading">${renderGlvmSemanticHeading(page.definition.title, "definition", lang)}</h2>
          <p class="glvm-semantic-copy">${renderGlvmSemanticCopy(page.definition.text, "definition", lang)}</p>
        </div>
        <div class="glvm-comparison">${comparison}</div>
        <div class="glvm-axis">${axes}</div>
        ${definitionPayoff}
      </section>

      <section class="glvm-architecture fade-in" id="architecture">
        <div class="section-heading glvm-section-heading">
          <p class="eyebrow">${page.architecture.eyebrow}</p>
          <h2 class="glvm-semantic-heading">${renderGlvmSemanticHeading(page.architecture.title, "architecture", lang)}</h2>
          <p class="glvm-semantic-copy">${renderGlvmSemanticCopy(page.architecture.text, "architecture", lang)}</p>
        </div>
        <p class="glvm-layer-instruction">${page.architecture.instruction || ""}</p>
        <div class="glvm-architecture-stage">
          <div class="glvm-layer-stack" role="group" aria-label="${escapeAttribute(page.architecture.title)}">${layerButtons}</div>
          <aside class="glvm-layer-inspector" aria-live="polite">
            <span data-glvm-layer-status>${activeLayer.status || ""}</span>
            <h3 data-glvm-layer-title>${activeLayer.title || ""}</h3>
            <p data-glvm-layer-text>${activeLayer.text || ""}</p>
            <ul data-glvm-layer-items>${layerInspectorItems}</ul>
          </aside>
        </div>
      </section>

      ${continuitySection}
      ${ocapStorySection}

      <section class="glvm-journey fade-in">
        <div class="section-heading glvm-section-heading">
          <p class="eyebrow">${journey.eyebrow}</p>
          <h2 class="glvm-semantic-heading">${renderGlvmSemanticHeading(journey.title, "journey", lang)}</h2>
          <p>${lang === "zh" ? protectGlvmPhrases(journey.text, ["本地访问。"]) : journey.text}</p>
        </div>
        <div class="glvm-route-toolbar"><span>${journey.routeLabel}</span><div>${routeButtons}</div></div>
        <div class="glvm-journey-board" data-glvm-journey data-journey-messages="${journeyMessages}">
          <div class="glvm-route-map" aria-hidden="true">
            <div class="glvm-route-lines"><span></span><span></span><span></span></div>
            ${routeNodes}
            <div class="glvm-route-core"><span>GLVM</span><strong>TVM × N</strong><i aria-hidden="true"><b></b><b></b><b></b></i></div>
            <div class="glvm-route-packet glvm-route-packet--one"></div>
            <div class="glvm-route-packet glvm-route-packet--two"></div>
            <div class="glvm-route-packet glvm-route-packet--three"></div>
            <div class="glvm-commit-rail"><span>${railLabels[0]}</span><i></i><span>${railLabels[1]}</span></div>
          </div>
          <div class="glvm-route-detail" aria-live="polite">
            <span data-glvm-route-status>${activeRoute.status || ""}</span>
            <h3 data-glvm-route-title>${activeRoute.title || ""}</h3>
            <p data-glvm-route-text>${activeRoute.text || ""}</p>
          </div>
          <div class="glvm-journey-control">
            <div><span>${journey.playLabel}</span><strong data-glvm-progress>0 / ${journey.steps.length}</strong></div>
            <div><button type="button" data-glvm-action="play">${journey.actions.play}</button><button type="button" data-glvm-action="reset">${journey.actions.reset}</button></div>
            <p data-glvm-message aria-live="polite">${(journey.messages || [""])[0]}</p>
          </div>
          <div class="glvm-journey-steps">${journeySteps}</div>
        </div>
      </section>

      <section class="glvm-stack fade-in">
        <div class="section-heading glvm-section-heading">
          <p class="eyebrow">${page.stack.eyebrow}</p>
          <h2>${page.stack.title}</h2>
          <p>${lang === "zh" ? protectGlvmPhrases(page.stack.text, ["一路延伸到 BlockGit"]) : page.stack.text}</p>
        </div>
        <div class="glvm-stack-flow" aria-label="${escapeAttribute(page.stack.title)}">${stackFlow}</div>
        <ol class="glvm-stack-list">${stackItems}</ol>
      </section>

      <section class="glvm-status fade-in">
        <div class="section-heading glvm-section-heading">
          <p class="eyebrow">${page.status.eyebrow}</p>
          <h2 class="glvm-semantic-heading">${renderGlvmSemanticHeading(page.status.title, "status", lang)}</h2>
          <div class="glvm-status-intro">
            <p class="glvm-semantic-copy">${renderGlvmSemanticCopy(page.status.text, "status", lang)}</p>
            <div class="glvm-status-summary" aria-hidden="true">${statusSummary}</div>
          </div>
        </div>
        <div class="glvm-status-grid">${statusGroups}</div>
      </section>

      ${closeSection}
    </article>
  `;
}

function renderPccLabIntro(text, lang) {
  const value = String(text || "");
  const secondLineMarker = "，留下房态等待条件";
  const splitAt = lang === "zh" ? value.indexOf(secondLineMarker) : -1;
  if (splitAt < 0) return value;

  return `<span>${value.slice(0, splitAt + 1)}</span><span>${value.slice(splitAt + 1)}</span>`;
}

function renderPccIntroClaim(text, lang) {
  const value = String(text || "");
  if (lang !== "zh") return value;

  return value.replace(
    /独立(?:任务|系统)/g,
    (phrase) => `<span class="pcc-keep">${phrase}</span>`
  );
}

function renderParallelConcurrentComposablePage(page, lang = "en") {
  const modes = Array.isArray(page.modes) ? page.modes : [];
  const activeMode = modes[0] || {};
  const factLabels = {
    what: "What it means",
    how: "How ALUX does it",
    enables: "What it enables",
    ...(page.factLabels || {})
  };
  const heroSignals = (page.hero.signals || [])
    .map(([label, value]) => `<div class="pcc-signal"><span>${label}</span><strong>${value}</strong></div>`)
    .join("");
  const modeButtons = modes
    .map((mode, index) => `<button class="pcc-mode-button${index === 0 ? " is-active" : ""}" type="button" data-pcc-mode="${escapeAttribute(mode.id)}" aria-pressed="${index === 0 ? "true" : "false"}"><span>${String(index + 1).padStart(2, "0")}</span> ${mode.label}</button>`)
    .join("");
  const visuals = modes
    .map((mode, index) => `
      <figure class="pcc-mode-visual${index === 0 ? " is-active" : ""}" data-pcc-visual="${escapeAttribute(mode.id)}" aria-hidden="${index === 0 ? "false" : "true"}">
        <div class="pcc-image-frame">
          <img src="${escapeAttribute(mode.image)}" alt="${escapeAttribute(mode.alt)}" loading="${index === 0 ? "eager" : "lazy"}" data-pcc-image>
          <span class="pcc-image-fallback">${mode.alt}</span>
        </div>
        <figcaption class="pcc-mode-cue"><span>${mode.label}</span><strong>${mode.cue || mode.conclusion || ""}</strong></figcaption>
        <div class="pcc-mode-impact"><span>${factLabels.enables}</span><p>${mode.enables}</p><strong>${mode.conclusion}</strong></div>
      </figure>
    `)
    .join("");
  const panels = modes
    .map((mode, index) => `
      <article class="pcc-mode-panel${index === 0 ? " is-active" : ""}" data-pcc-panel="${escapeAttribute(mode.id)}" aria-hidden="${index === 0 ? "false" : "true"}">
        <p class="pcc-mode-kicker">${mode.label}</p>
        <h3>${mode.title}</h3>
        <dl class="pcc-mode-facts">
          <div><dt>${factLabels.what}</dt><dd>${mode.what}</dd></div>
          <div><dt>${factLabels.how}</dt><dd>${mode.how}</dd></div>
          <div class="pcc-mode-fact--transfer"><dt>${factLabels.enables}</dt><dd>${mode.enables}</dd></div>
        </dl>
        <p class="pcc-mode-conclusion pcc-mode-conclusion--transfer">${mode.conclusion}</p>
      </article>
    `)
    .join("");
  const lab = page.lab || {};
  const labLanes = (lab.lanes || [])
    .map((lane, index) => `
      <div class="pcc-lab-lane pcc-lab-lane--${index + 1}">
        <span class="pcc-lab-lane-label">${lane}</span>
        <span class="pcc-lab-rail" aria-hidden="true"></span>
        <span class="pcc-lab-pod pcc-lab-pod--${index + 1}" aria-hidden="true"><span class="pcc-lab-pod-icon"></span></span>
      </div>
    `)
    .join("");
  const labMessages = lab.messages || {};
  const labSteps = (lab.steps || [])
    .map((item) => `<article class="pcc-lab-step" data-pcc-step="${escapeAttribute(item.state || "")}"><span>${item.label}</span><strong>${item.title}</strong><p>${item.text}</p></article>`)
    .join("");
  const labBenefits = (lab.benefits || [])
    .map((item) => `<article class="pcc-lab-benefit" data-pcc-benefit="${escapeAttribute(item.state || "")}"><span>${item.label}</span><strong>${item.title}</strong><p>${item.text}</p></article>`)
    .join("");
  const checkpointWaiting = lab.checkpointWaiting || "Checkpoint";
  const checkpointDone = lab.checkpoint || checkpointWaiting;
  const foundations = page.foundations.items
    .map((item, index) => {
      const [kicker, title, text] = item.length > 2
        ? item
        : [String(index + 1).padStart(2, "0"), item[0], item[1]];
      return `<article class="pcc-foundation-item"><span>${kicker}</span><h3>${title}</h3><p>${text}</p></article>`;
    })
    .join("");
  const glvmBridge = page.glvmBridge ? `
    <section class="pcc-glvm-bridge fade-in">
      <div class="pcc-glvm-bridge-copy">
        <p class="eyebrow">${page.glvmBridge.eyebrow}</p>
        <h2>${page.glvmBridge.title}</h2>
        <p>${page.glvmBridge.text}</p>
      </div>
      <a class="button secondary pcc-glvm-bridge-link" href="${escapeAttribute(page.glvmBridge.href || "glvm.html#architecture")}">${page.glvmBridge.label}<span aria-hidden="true">→</span></a>
    </section>
  ` : "";
  const closeLinks = page.close.links
    .map(([label, href], index) => {
      const visibleLabel = label.replace(/ALUX\s+VS/g, "ALUX&nbsp;VS");
      return `<a class="button ${index === 0 ? "primary" : "secondary"}" href="${href}">${visibleLabel}</a>`;
    })
    .join("");
  const closePoints = (page.close.points || [])
    .map(([label, text]) => `<article class="pcc-close-point"><span>${label}</span><p>${text}</p></article>`)
    .join("");
  const introClaim = page.intro.claim ? `<p class="pcc-intro-claim">${renderPccIntroClaim(page.intro.claim, lang)}</p>` : "";

  return `
    <article class="pcc-page" data-pcc-root data-pcc-active="${escapeAttribute(activeMode.id || "")}">
      <header class="pcc-hero fade-in">
        <div class="pcc-hero-copy">
          <p class="eyebrow">${page.hero.eyebrow}</p>
          <h1>${page.hero.title}</h1>
          <p class="pcc-hero-subtitle">${page.hero.subtitle}</p>
          <p class="pcc-hero-text">${page.hero.text}</p>
          <div class="pcc-hero-signals" aria-label="Runtime signals">${heroSignals}</div>
        </div>
        <figure class="pcc-hero-visual">
          <div class="pcc-image-frame pcc-image-frame--hero">
            <img src="${escapeAttribute(page.hero.visual.src)}" alt="${escapeAttribute(page.hero.visual.alt)}" loading="eager" fetchpriority="high" data-pcc-image>
            <span class="pcc-image-fallback">${page.hero.visual.alt}</span>
          </div>
        </figure>
      </header>

      <section class="pcc-intro-section fade-in">
        <div class="section-heading pcc-section-heading">
          <p class="eyebrow">${page.intro.eyebrow}</p>
          <h2>${page.intro.title}</h2>
          <p>${page.intro.text}</p>
          ${introClaim}
        </div>
      </section>

      <section class="pcc-mode-section fade-in" aria-label="${escapeAttribute(page.intro.title)}">
        <div class="pcc-mode-toolbar" aria-label="Runtime mode selector">${modeButtons}</div>
        <div class="pcc-mode-stage">
          <div class="pcc-mode-visuals">${visuals}</div>
          <div class="pcc-mode-copy" aria-live="polite">${panels}</div>
        </div>
      </section>

      <section class="pcc-lab-section fade-in">
        <div class="section-heading pcc-section-heading">
          <p class="eyebrow">${lab.eyebrow}</p>
          <h2>${lab.title}</h2>
          <p class="pcc-lab-intro">${renderPccLabIntro(lab.text, lang)}</p>
        </div>
        <div class="pcc-lab-board" data-pcc-lab data-lab-state="idle" data-msg-idle="${escapeAttribute(labMessages.idle || "")}" data-msg-parallel="${escapeAttribute(labMessages.parallel || "")}" data-msg-paused="${escapeAttribute(labMessages.paused || "")}" data-msg-resumed="${escapeAttribute(labMessages.resumed || "")}" data-msg-settled="${escapeAttribute(labMessages.settled || "")}">
          <div class="pcc-lab-steps">${labSteps}</div>
          <div class="pcc-lab-runtime" aria-hidden="true">
            <div class="pcc-lab-lanes">${labLanes}<div class="pcc-lab-event" aria-hidden="true"><span>${lab.matchLabel || "Message matched"}</span></div></div>
            <div class="pcc-lab-checkpoint" data-pcc-lab-checkpoint data-checkpoint-idle="${escapeAttribute(checkpointWaiting)}" data-checkpoint-settled="${escapeAttribute(checkpointDone)}"><span>${checkpointWaiting}</span></div>
          </div>
          <div class="pcc-lab-side">
            <div class="pcc-lab-status">
              <span>${lab.scoreLabel}</span>
              <strong data-pcc-lab-score>0 / 4</strong>
            </div>
            ${lab.playLabel ? `<p class="pcc-lab-play-label">${lab.playLabel}</p>` : ""}
            <div class="pcc-lab-controls">
              <button type="button" data-pcc-action="parallel">${lab.actions.parallel}</button>
              <button type="button" data-pcc-action="pause" disabled>${lab.actions.pause}</button>
              <button type="button" data-pcc-action="resume" disabled>${lab.actions.resume}</button>
              <button type="button" data-pcc-action="settle" disabled>${lab.actions.settle}</button>
              <button type="button" data-pcc-action="reset">${lab.actions.reset}</button>
            </div>
            <p class="pcc-lab-message" data-pcc-lab-message>${labMessages.idle || ""}</p>
          </div>
          <div class="pcc-lab-benefits">${labBenefits}</div>
        </div>
      </section>

      <section class="pcc-foundation-section fade-in">
        <div class="section-heading pcc-section-heading">
          <p class="eyebrow">${page.foundations.eyebrow}</p>
          <h2>${page.foundations.title}</h2>
          <p>${page.foundations.text}</p>
        </div>
        <div class="pcc-foundation-grid">${foundations}</div>
      </section>

      ${glvmBridge}

      <section class="pcc-close-section fade-in">
        <div class="pcc-close-copy">
          <p class="eyebrow">${page.close.eyebrow || ""}</p>
          <h2>${page.close.title}</h2>
          <p>${page.close.text}</p>
        </div>
        <div class="pcc-close-points">${closePoints}</div>
        <div class="hero-actions pcc-close-actions">${closeLinks}</div>
      </section>
    </article>
  `;
}

function renderAluxVsOthersPage(page) {
  const sourceArticle = pageData.aluxVsOthers.article;
  const defaultArticle = {
    kicker: sourceArticle.kicker,
    title: sourceArticle.title,
    intro: sourceArticle.text,
    summaryAria: sourceArticle.summaryAria,
    summaryLabel: sourceArticle.summaryLabel,
    summary: sourceArticle.summary,
    navTitle: sourceArticle.navTitle || sourceArticle.navLabel,
    nav: sourceArticle.nav,
    sections: {
      problemTitle: sourceArticle.problemTitle,
      problemText: sourceArticle.problemText,
      universalTitle: sourceArticle.universalTitle,
      universalText: sourceArticle.universalText,
      executionTitle: sourceArticle.executionTitle,
      compatibilityTitle: sourceArticle.compatibilityTitle,
      closingText: sourceArticle.closingText
    },
    figures: {
      stateLabels: sourceArticle.stateTransitionLabels,
      stateCaption: sourceArticle.figureOneCaption,
      typesCaption: sourceArticle.figureTwoCaption,
      compositeCaption: sourceArticle.figureThreeCaption,
      ...sourceArticle.figures
    }
  };
  const article = {
    ...defaultArticle,
    ...(page.article || {}),
    intro: (page.article && (page.article.intro || page.article.text)) || defaultArticle.intro,
    navTitle: (page.article && (page.article.navTitle || page.article.navLabel)) || defaultArticle.navTitle,
    sections: {
      ...defaultArticle.sections,
      problemTitle: page.article && page.article.problemTitle ? page.article.problemTitle : defaultArticle.sections.problemTitle,
      problemText: page.article && page.article.problemText ? page.article.problemText : defaultArticle.sections.problemText,
      universalTitle: page.article && page.article.universalTitle ? page.article.universalTitle : defaultArticle.sections.universalTitle,
      universalText: page.article && page.article.universalText ? page.article.universalText : defaultArticle.sections.universalText,
      executionTitle: page.article && page.article.executionTitle ? page.article.executionTitle : defaultArticle.sections.executionTitle,
      compatibilityTitle: page.article && page.article.compatibilityTitle ? page.article.compatibilityTitle : defaultArticle.sections.compatibilityTitle,
      closingText: page.article && page.article.closingText ? page.article.closingText : defaultArticle.sections.closingText,
      ...((page.article && page.article.sections) || {})
    },
    figures: {
      ...defaultArticle.figures,
      stateLabels: page.article && page.article.stateTransitionLabels ? page.article.stateTransitionLabels : defaultArticle.figures.stateLabels,
      stateCaption: page.article && page.article.figureOneCaption ? page.article.figureOneCaption : defaultArticle.figures.stateCaption,
      typesCaption: page.article && page.article.figureTwoCaption ? page.article.figureTwoCaption : defaultArticle.figures.typesCaption,
      compositeCaption: page.article && page.article.figureThreeCaption ? page.article.figureThreeCaption : defaultArticle.figures.compositeCaption,
      ...((page.article && page.article.figures) || {})
    },
    nav: (page.article && page.article.nav) || defaultArticle.nav,
    summary: (page.article && page.article.summary) || defaultArticle.summary
  };
  const diagrams = mergeAluxVsDiagrams(pageData.aluxVsOthers.diagrams, page.diagrams);
  const normalizeNavItem = (item) => Array.isArray(item)
    ? item
    : [item.label, item.id];
  const problemBullets = page.problem.bullets.map((item) => `<li>${item}</li>`).join("");
  const capabilityCards = [...page.execution, page.composite]
    .map((block, index) => renderAluxVsOthersCapability(block, index))
    .join("");
  const [otherSummary, aluxSummary, ...aluxDetails] = article.summary;
  const articleSummary = `
    <section class="alux-summary-group alux-summary-group--other" aria-labelledby="summary-other-title">
      <h2 id="summary-other-title">${otherSummary[0]}</h2>
      <p>${otherSummary[1]}</p>
    </section>
    <section class="alux-summary-group alux-summary-group--alux" aria-labelledby="summary-alux-title">
      <h2 id="summary-alux-title">${aluxSummary[0]}</h2>
      <ul class="alux-summary-features">
        <li><p>${aluxSummary[1]}</p></li>
        ${aluxDetails.map(([term, description]) => `<li><dl><dt>${term}</dt><dd>${description}</dd></dl></li>`).join("")}
      </ul>
    </section>`;
  const articleNav = article.nav
    .map((item) => normalizeNavItem(item))
    .filter(([label, id]) => label && id && id !== "roadmap")
    .map(([label, id]) => `<a href="#${id}">${label}</a>`)
    .join("");
  const articleTitle = document.documentElement.lang === "zh"
    && article.title === "统一 Web 2 与 Web 3 的分布式运行时"
    ? article.title.replace("分布式运行时", '<span class="alux-vs-title-unit">分布式运行时</span>')
    : article.title;
  return `
    <article class="alux-vs-page alux-vs-article">
      <header class="alux-vs-article-header fade-in">
        <div class="alux-vs-article-lede">
          <h1>${articleTitle}</h1>
          <p>${article.intro}</p>
        </div>
        <aside class="alux-vs-article-summary" aria-label="${article.summaryAria}">
          <span>${article.summaryLabel}</span>
          ${articleSummary}
        </aside>
      </header>

      <div class="alux-vs-article-layout">
        <aside class="alux-vs-article-nav" aria-label="${article.navTitle}">
          <span>${article.navTitle}</span>
          ${articleNav}
        </aside>

        <div class="alux-vs-article-body">
          <section class="alux-vs-article-section fade-in" id="problem">
            <h2>${article.sections.problemTitle}</h2>
            <p>${article.sections.problemText}</p>
            <ul>${problemBullets}</ul>
            ${renderStateTransitionDiagram(diagrams, article.figures.stateCaption, article.figures.stateTakeaway)}
          </section>

          <section class="alux-vs-article-section fade-in" id="universal">
            <h2>${article.sections.universalTitle}</h2>
            <p>${page.universal.text}</p>
            <p>${article.sections.universalText}</p>
            ${renderTransitionTypesDiagram(diagrams, article.figures.typesCaption, article.figures.typesTakeaway)}
          </section>

          <section class="alux-vs-article-section fade-in" id="execution">
            <h2>${article.sections.executionTitle}</h2>
            <div class="alux-vs-capability-grid">${capabilityCards}</div>
          </section>

          <section class="alux-vs-article-section fade-in" id="compatibility">
            <h2>${article.sections.compatibilityTitle}</h2>
            <p>${page.composite.text}</p>
            <p>${page.compatibility.text}</p>
            ${renderCompositeRuntimeDiagram(diagrams, article.figures.compositeCaption, article.figures.compositeTakeaway)}
            ${article.sections.closingText ? `<p class="alux-vs-article-close">${article.sections.closingText}</p>` : ""}
          </section>
        </div>
      </div>
    </article>
  `;
}

// Official Discord symbol variants: https://discord.com/branding
const discordWhiteIcon = `<svg aria-hidden="true" width="64" height="48" viewBox="0 0 64 48" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M40.575 0C39.9562 1.09866 39.4006 2.2352 38.8954 3.397C34.0967 2.67719 29.2096 2.67719 24.3982 3.397C23.9057 2.2352 23.3374 1.09866 22.7186 0C18.2104 0.770324 13.8157 2.12155 9.64839 4.02841C1.38951 16.2652 -0.845688 28.1863 0.265599 39.9432C5.10222 43.517 10.5197 46.2447 16.2909 47.9874C17.5916 46.2447 18.7407 44.3883 19.7257 42.4562C17.8568 41.7616 16.0509 40.8903 14.3208 39.88C14.7755 39.5517 15.2175 39.2107 15.6468 38.8824C25.7873 43.6559 37.5316 43.6559 47.6847 38.8824C48.1141 39.236 48.5561 39.577 49.0107 39.88C47.2806 40.9029 45.4748 41.7616 43.5931 42.4688C44.5781 44.4009 45.7273 46.2573 47.028 48C52.7991 46.2573 58.2167 43.5422 63.0533 39.9684C64.3666 26.3299 60.8055 14.5099 53.6452 4.04104C49.4905 2.13418 45.0959 0.782952 40.5876 0.0252565L40.575 0ZM21.1401 32.7072C18.0209 32.7072 15.4321 29.8785 15.4321 26.3804C15.4321 22.8824 17.9199 20.041 21.1275 20.041C24.3351 20.041 26.886 22.895 26.8354 26.3804C26.7849 29.8658 24.3224 32.7072 21.1401 32.7072ZM42.1788 32.7072C39.047 32.7072 36.4834 29.8785 36.4834 26.3804C36.4834 22.8824 38.9712 20.041 42.1788 20.041C45.3864 20.041 47.9246 22.895 47.8741 26.3804C47.8236 29.8658 45.3611 32.7072 42.1788 32.7072Z" fill="white"/></svg>`;
const socialChannelIcons = {
  Facebook: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M14 22v-9h3l.5-4H14V6.5c0-1.2.4-2 2.1-2H18V1.1A25 25 0 0 0 15.2 1C12.4 1 10 2.7 10 6v3H7v4h3v9h4Z"/></svg>`,
  GitHub: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .7a11.3 11.3 0 0 0-3.57 22c.57.1.78-.25.78-.55V20c-3.18.69-3.85-1.35-3.85-1.35-.52-1.32-1.27-1.67-1.27-1.67-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.68 1.25 3.34.96.1-.74.4-1.25.73-1.54-2.54-.29-5.22-1.27-5.22-5.66 0-1.25.45-2.27 1.18-3.07-.12-.29-.51-1.45.11-3.03 0 0 .96-.31 3.11 1.17a10.8 10.8 0 0 1 5.67 0c2.16-1.48 3.11-1.17 3.11-1.17.62 1.58.23 2.74.11 3.03.74.8 1.18 1.82 1.18 3.07 0 4.4-2.68 5.36-5.23 5.65.41.36.78 1.06.78 2.14v3.17c0 .3.2.66.79.55A11.3 11.3 0 0 0 12 .7Z"/></svg>`,
  Telegram: `<img src="/assets/social/icons/telegram.svg" alt="" aria-hidden="true" width="40" height="40">`,
  X: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.451-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z"/></svg>`,
  Discord: `<svg aria-hidden="true" width="64" height="48" viewBox="0 0 64 48" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M40.9051 0C40.2863 1.09866 39.7306 2.2352 39.2255 3.397C34.4268 2.67719 29.5396 2.67719 24.7283 3.397C24.2358 2.2352 23.6675 1.09866 23.0487 0C18.5404 0.770324 14.1458 2.12155 9.97847 4.02841C1.71959 16.2652 -0.51561 28.1863 0.595677 39.9432C5.4323 43.517 10.8498 46.2447 16.6209 47.9874C17.9216 46.2447 19.0708 44.3883 20.0558 42.4562C18.1868 41.7616 16.381 40.8903 14.6509 39.88C15.1055 39.5517 15.5475 39.2107 15.9769 38.8824C26.1174 43.6559 37.8617 43.6559 48.0148 38.8824C48.4441 39.236 48.8861 39.577 49.3407 39.88C47.6107 40.9029 45.8048 41.7616 43.9232 42.4688C44.9082 44.4009 46.0574 46.2573 47.3581 48C53.1292 46.2573 58.5467 43.5422 63.3834 39.9684C64.6967 26.3299 61.1355 14.5099 53.9753 4.04104C49.8206 2.13418 45.426 0.782952 40.9177 0.0252565L40.9051 0ZM21.4702 32.7072C18.351 32.7072 15.7622 29.8785 15.7622 26.3804C15.7622 22.8824 18.25 20.041 21.4576 20.041C24.6651 20.041 27.216 22.895 27.1655 26.3804C27.115 29.8658 24.6525 32.7072 21.4702 32.7072ZM42.5089 32.7072C39.3771 32.7072 36.8135 29.8785 36.8135 26.3804C36.8135 22.8824 39.3013 20.041 42.5089 20.041C45.7164 20.041 48.2547 22.895 48.2042 26.3804C48.1537 29.8658 45.6912 32.7072 42.5089 32.7072Z" fill="black"/></svg>`,
  Instagram: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4.1" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.4" cy="6.7" r="1.25" fill="currentColor"/></svg>`,
  YouTube: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M22 8.1a3 3 0 0 0-2.1-2.12C18.05 5.5 12 5.5 12 5.5s-6.05 0-7.9.48A3 3 0 0 0 2 8.1 31 31 0 0 0 1.5 12 31 31 0 0 0 2 15.9a3 3 0 0 0 2.1 2.12c1.85.48 7.9.48 7.9.48s6.05 0 7.9-.48A3 3 0 0 0 22 15.9a31 31 0 0 0 .5-3.9 31 31 0 0 0-.5-3.9Z"/><path class="social-icon-cutout" d="m10 15.5 5.2-3.5L10 8.5v7Z"/></svg>`,
  LinkedIn: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM3.86 9h2.96v11.45H3.86V9Zm5.49 0h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9Z"/></svg>`
};

function renderSocialChannelIcon(label) {
  return socialChannelIcons[label] || `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M10 13a5 5 0 0 0 7.54.54l2-2a5 5 0 0 0-7.07-7.07l-1.15 1.15M14 11a5 5 0 0 0-7.54-.54l-2 2a5 5 0 0 0 7.07 7.07l1.15-1.15"/></svg>`;
}

function renderSection(section, index = -1) {
  if (section.type === "devsDirectory") {
    const e = escapeAttribute;
    const guideUrl = "https://alux-network.github.io/alux-programming/";
    const bookIcon = `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5zM4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/></svg>`;
    const resources = [
      [guideUrl, bookIcon, section.guideTitle, section.guideText],
      [developerDiscordUrl, renderSocialChannelIcon("Discord"), section.discordTitle, section.discordText],
      ["https://github.com/alux-network", renderSocialChannelIcon("GitHub"), section.githubTitle, section.githubText]
    ];
    const features = [
      [section.featureOneTitle, section.featureOneText],
      [section.featureTwoTitle, section.featureTwoText],
      [section.featureThreeTitle, section.featureThreeText],
      [section.featureFourTitle, section.featureFourText]
    ];
    const code = [
      `<span class="tk">let</span> x;               <span class="tc">// a channel</span>`,
      `x <span class="to">!</span> <span class="tn">43434</span>;           <span class="tc">// send a value</span>`,
      `<span class="to">?</span> (y <span class="to">&lt;-</span> x) y.<span class="tf">log</span>()   <span class="tc">// receive and log it</span>`
    ].join("\n");
    return `<div class="devs-page"><section class="devs-hero"><div class="devs-hero-copy"><span class="devs-eyebrow">${e(section.eyebrow)}</span><h1>${e(section.introTitle)}</h1><p>${e(section.introText)}</p><div class="devs-actions"><a class="devs-btn devs-btn--solid" href="${guideUrl}" target="_blank" rel="noreferrer">${e(section.guideAction)}</a><a class="devs-btn devs-btn--ghost" href="${developerDiscordUrl}" target="_blank" rel="noreferrer">${e(section.discordAction)}</a></div></div><figure class="devs-code"><div class="devs-code-bar" dir="ltr"><span class="devs-code-dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="devs-code-file">channels.to</span></div><pre dir="ltr" translate="no"><code>${code}</code></pre><figcaption>${e(section.codeCaption)}</figcaption></figure></section><section class="devs-features"><h2>${e(section.featuresTitle)}</h2><div class="devs-feature-grid">${features.map(([title, text], i) => `<article class="devs-feature"><span class="devs-feature-num">0${i + 1}</span><h3>${e(title)}</h3><p>${e(text)}</p></article>`).join("")}</div></section><section class="devs-resources"><h2>${e(section.resourcesTitle)}</h2><div class="devs-grid">${resources.map(([href, icon, title, text]) => `<a class="devs-card" href="${href}" target="_blank" rel="noreferrer"><span class="devs-card-icon">${icon}</span><span class="devs-card-copy"><strong><bdi>${e(title)}</bdi></strong><span>${e(text)}</span></span><span class="devs-card-arrow" aria-hidden="true">↗</span></a>`).join("")}</div></section></div>`;
  }
  if (section.type === "mediaDirectory") {
    const channels = pageData.home.sections.find(item => item.type === "links");
    const names = ["X", "YouTube", "WeChat Channels", "Instagram", "Facebook", "LinkedIn"];
    return `<section class="media-directory"><div class="media-grid">${names.map(name => {
      if (name === "WeChat Channels") {
        const lang = document.documentElement.lang;
        const label = lang === "zh" ? "微信视频号" : lang === "zh-hant" ? "微信視頻號" : name;
        return `<div class="media-entry media-wechat"><span class="media-entry-main"><span class="media-icon"><svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M19.1937 3.18117C20.3555 2.71123 21.3487 3.16205 21.8663 4.45774C23.2592 7.94366 19.9988 21.1333 17.4407 21.1333C16.6131 21.1333 15.7836 20.4447 14.8173 19.2068C14.3818 18.6489 13.9272 17.9838 13.4597 17.2333C13.0858 16.6328 12.7182 16.0015 12.3651 15.3626L12.0001 14.6901L11.9825 14.722C11.5257 15.5772 11.0385 16.4327 10.5399 17.2333C10.0725 17.9838 9.61783 18.6489 9.18231 19.2068C8.21598 20.4447 7.38653 21.1333 6.55888 21.1333C4.00086 21.1333 0.740407 7.94366 2.13327 4.45778C2.6509 3.16204 3.64414 2.71123 4.80589 3.18117C5.6482 3.5219 6.57782 4.3366 7.61665 5.55703C8.23486 6.28331 8.88155 7.14336 9.54718 8.11022C10.2842 9.18072 11.0062 10.3255 11.6841 11.4699L12.0002 12.0085L12.3156 11.4699C12.8578 10.5544 13.4284 9.63861 14.0123 8.76083L14.4524 8.11022C15.1181 7.14336 15.7648 6.28331 16.383 5.55703C17.4218 4.3366 18.3514 3.5219 19.1937 3.18117ZM4.32415 4.35258C3.83357 4.15413 3.58079 4.26886 3.31915 4.92382C2.86195 6.06804 3.05394 8.9514 3.73172 12.1871L3.89027 12.9114L4.06441 13.6438C4.91993 17.1047 6.15077 19.8682 6.55888 19.8682C6.83822 19.8682 7.44795 19.362 8.17369 18.4323C8.57863 17.9136 9.00904 17.284 9.45462 16.5685C9.8163 15.9877 10.1733 15.3745 10.5167 14.7531L10.9319 13.9859L11.2802 13.315L10.916 12.6774L10.5842 12.1107C9.91996 10.9892 9.21275 9.86797 8.49374 8.82358C7.85084 7.88975 7.22921 7.06302 6.64196 6.37311C5.72617 5.29724 4.92611 4.59608 4.32415 4.35258ZM20.6804 4.92377C20.4188 4.26886 20.1661 4.15413 19.6755 4.35258C19.0735 4.59608 18.2735 5.29724 17.3577 6.37311C16.7704 7.06302 16.1488 7.88975 15.5059 8.82358C14.9307 9.6591 14.363 10.5438 13.8189 11.4384L13.2452 12.3998L12.7184 13.315L12.8991 13.6647L13.1443 14.1298C13.5889 14.9621 14.0628 15.7941 14.545 16.5685C14.9906 17.284 15.421 17.9136 15.8259 18.4323C16.5517 19.362 17.1614 19.8682 17.4407 19.8682C17.8488 19.8682 19.0797 17.1047 19.9352 13.6438L20.1094 12.9114C20.9137 9.3881 21.1715 6.1528 20.6804 4.92377Z"/></svg></span><span class="media-account"><strong>${label}</strong><small dir="ltr">ALUX-Network</small></span></span></div>`;
      }
      const [, href] = channels.items.find(([label]) => label === name);
      const slug = href.split("/").filter(Boolean).at(-1);
      const account = name === "LinkedIn" ? "Foundation ALUX" : "@" + slug.replace(/^@/, "");
      return `<a class="media-entry" href="${href}" target="_blank" rel="noreferrer"><span class="media-entry-main"><span class="media-icon">${renderSocialChannelIcon(name)}</span><span class="media-account"><strong>${name}</strong><small dir="ltr">${escapeAttribute(account)}</small></span></span><span aria-hidden="true">↗</span></a>`;
    }).join("")}</div></section>`;
  }
  if (section.type === "telegramDirectory") {
    const link = (name, handle, action) => `<a class="telegram-card" href="https://t.me/${handle}" target="_blank" rel="noreferrer"><span class="telegram-card-copy"><strong dir="auto">${name}</strong><small dir="ltr">@${handle}</small></span><span class="telegram-card-action" aria-label="${escapeAttribute(action)}"><span aria-hidden="true">↗</span></span></a>`;
    const discord = pageData.home.sections.find(item => item.type === "links").items.find(([label]) => label === "Discord")[1];
    const discordEntry = (url, title, subtitle) => `<a class="discord-entry" href="${url}" target="_blank" rel="noreferrer"><span class="discord-title"><strong>${escapeAttribute(title)}</strong><small dir="auto">${escapeAttribute(subtitle)}</small></span><span class="platform-action">${section.discordJoin} <span aria-hidden="true">↗</span></span></a>`;
    return `<div class="community-directory"><section class="community-platform discord-platform"><div class="platform-heading"><span class="platform-icon">${discordWhiteIcon}</span><h2>Discord</h2></div><div class="discord-entries">${discordEntry(discord, section.aluxCommunity, section.discordServer)}${discordEntry(developerDiscordUrl, section.developerCommunity, "#getting-started")}</div></section><section id="telegram" class="community-platform telegram-platform"><div class="platform-heading"><span class="platform-icon">${renderSocialChannelIcon("Telegram")}</span><h2>Telegram</h2></div><div class="telegram-featured"><div><h3>${section.announcements}</h3>${link("ALUX", "alux_network", section.follow)}</div><div><h3>${section.global}</h3>${link("ALUX Network", "alux_en", section.join)}</div></div><h3 class="telegram-language-title">${section.languages}</h3><div class="telegram-grid">${telegramLanguages.map(([name, code]) => link(name, "alux_" + code, section.join)).join("")}</div></section></div>`;
  }
  if (currentPage === "team" && section.type === "teamGrid") {
    return renderTeamGridSection(section);
  }
  if (currentPage === "vs" && section.type === "agentPrinciple") {
    return renderAgentPrincipleSection(section);
  }
  if (currentPage === "vs" && section.type === "agentMachine") {
    return renderAgentMachineSection(section);
  }
  if (currentPage === "vs" && section.type === "agentWorkflow") {
    return renderAgentWorkflowSection(section);
  }
  if (currentPage === "vs" && section.type === "agentContrast") {
    return renderAgentContrastSection(section);
  }
  if (currentPage === "vs" && section.type === "agentLimits") {
    return renderAgentLimitsSection(section);
  }
  if (currentPage === "vs" && section.type === "agentInfrastructure") {
    return renderAgentInfrastructureSection(section);
  }
  if (section.type === "split") {
    return `<section class="section intro-grid fade-in"><article class="content-card"><p class="eyebrow">${section.eyebrow}</p><h2>${section.title}</h2><p>${section.text}</p></article><article class="content-card"><p class="eyebrow">${section.asideTitle}</p><h2>${section.asideTitle}</h2><p>${section.asideText}</p><div class="hero-actions">${section.actions.map(([label, href]) => `<a class="button primary" href="${href}">${label}</a>`).join("")}</div></article></section>`;
  }
  if (currentPage === "home" && section.type === "architecture") {
    return renderHomeArchitectureSection(section);
  }
  if (currentPage === "home" && section.type === "capabilityMap") {
    return renderHomeCapabilityMapSection(section);
  }
  if (section.type === "cards") {
    const introText = section.text ? `<p class="hero-text" style="margin-top:-8px;margin-bottom:24px;">${section.text}</p>` : "";
    if (currentPage === "home" && index === 1) {
      return `<section class="section fade-in problem-panel-section"><div class="content-card problem-panel"><div class="section-heading problem-panel-heading"><p class="eyebrow">${section.eyebrow}</p><h2>${section.title}</h2>${introText}</div><div class="problem-panel-grid">${section.items.map(([title, text], itemIndex) => `<article class="problem-column"><div class="problem-column-top"><span class="problem-kicker">${String(itemIndex + 1).padStart(2, "0")}</span><h3>${title}</h3></div><p>${text}</p></article>`).join("")}</div></div></section>`;
    }
    if (currentPage === "home" && [3, 4, 5, 6].includes(index)) {
      return renderHomeShowcasePanel(section, index);
    }
    return `<section class="section fade-in"><div class="section-heading"><p class="eyebrow">${section.eyebrow}</p><h2>${section.title}</h2>${introText}</div><div class="card-grid">${section.items.map(([title, text]) => `<article class="info-card"><h3>${title}</h3><p>${text}</p></article>`).join("")}</div></section>`;
  }
  if (section.type === "compare") {
    if (currentPage === "home" && index === 2) {
      return renderHomeComparePanel(section);
    }
    return `<section class="section compare-section fade-in"><div class="section-heading"><p class="eyebrow">${section.eyebrow}</p><h2>${section.title}</h2></div><div class="compare-grid"><article class="compare-card"><h3>${section.left[0]}</h3><p>${section.left[1]}</p></article><article class="compare-card"><h3>${section.right[0]}</h3><p>${section.right[1]}</p></article></div><div class="content-card reasons-card"><h3>${section.title}</h3><ul class="bullet-list">${section.bullets.map((item) => `<li>${item}</li>`).join("")}</ul></div></section>`;
  }
  if (section.type === "faq") {
    const faqHintByLang = {
      en: "Click a question to view the answer",
      zh: "\u70b9\u51fb\u95ee\u9898\u67e5\u770b\u7b54\u6848",
      ko: "\uc9c8\ubb38\uc744 \ud074\ub9ad\ud574 \ub2f5\ubcc0 \ubcf4\uae30",
      ja: "\u8cea\u554f\u3092\u30af\u30ea\u30c3\u30af\u3057\u3066\u56de\u7b54\u3092\u8868\u793a",
      ar: "\u0627\u0646\u0642\u0631 \u0639\u0644\u0649 \u0633\u0624\u0627\u0644 \u0644\u0639\u0631\u0636 \u0627\u0644\u0625\u062c\u0627\u0628\u0629"
    };
    const lang = document.documentElement.lang || "en";
    const faqOrder = section.faqOrder || section.items.map((_, itemIndex) => itemIndex);
    const faqItems = faqOrder.map((itemIndex) => section.items[itemIndex]).filter(Boolean);
    const faqHint = faqHintByLang[lang] || section.hint || faqHintByLang.en;
    return `<section class="section faq-section fade-in"><div class="section-heading faq-heading"><div class="faq-heading-title"><p class="eyebrow">${section.eyebrow}</p><h2>${section.title}</h2></div><p class="faq-hint">${faqHint}</p></div><div class="faq-list">${faqItems.map(([q, a], index) => `<details class="faq-item"${index === 0 ? " open" : ""}><summary><span class="faq-question-text">${q}</span><span class="faq-toggle-icon" aria-hidden="true"></span></summary><div class="faq-body">${a}</div></details>`).join("")}</div></section>`;
  }
  if (section.type === "links") {
    const orderedItems = section.itemOrder
      ? section.itemOrder.map(itemIndex => section.items[itemIndex])
      : section.items;
    return `<section class="section community-section fade-in"><div class="community-card"><div class="community-copy"><p class="eyebrow">${section.eyebrow}</p><h2>${section.title}</h2></div><div class="social-links">${orderedItems.map(([label, href]) => `<a class="social-link" data-brand="${escapeAttribute(label.toLowerCase())}" href="${href}" ${href.startsWith("http") ? 'target="_blank" rel="noreferrer"' : ""}><span class="social-link-main"><span class="social-link-icon" aria-hidden="true">${label === "Telegram" ? `<svg viewBox="0 0 1000 1000" aria-hidden="true"><circle cx="500" cy="500" r="500" class="home-telegram-circle"/><path d="M226.328419,494.722069 C372.088573,431.216685 469.284839,389.350049 517.917216,369.122161 C656.772535,311.36743 685.625481,301.334815 704.431427,301.003532 C708.567621,300.93067 717.815839,301.955743 723.806446,306.816707 C728.864797,310.92121 730.256552,316.46581 730.922551,320.357329 C731.588551,324.248848 732.417879,333.113828 731.758626,340.040666 C724.234007,419.102486 691.675104,610.964674 675.110982,699.515267 C668.10208,736.984342 654.301336,749.547532 640.940618,750.777006 C611.904684,753.448938 589.856115,731.588035 561.733393,713.153237 C517.726886,684.306416 492.866009,666.349181 450.150074,638.200013 C400.78442,605.66878 432.786119,587.789048 460.919462,558.568563 C468.282091,550.921423 596.21508,434.556479 598.691227,424.000355 C599.00091,422.680135 599.288312,417.758981 596.36474,415.160431 C593.441168,412.561881 589.126229,413.450484 586.012448,414.157198 C581.598758,415.158943 511.297793,461.625274 375.109553,553.556189 C355.154858,567.258623 337.080515,573.934908 320.886524,573.585046 C303.033948,573.199351 268.692754,563.490928 243.163606,555.192408 C211.851067,545.013936 186.964484,539.632504 189.131547,522.346309 C190.260287,513.342589 202.659244,504.134509 226.328419,494.722069 Z" class="home-telegram-plane"/></svg>` : renderSocialChannelIcon(label)}</span><span class="social-link-label">${label}</span></span><span class="social-link-arrow" aria-hidden="true">→</span></a>`).join("")}</div></div></section>`;
  }
  if (section.type === "paragraph") {
    if (currentPage === "home" && [7, 8].includes(index)) {
      return renderHomeManifestoSection(section);
    }
    return `<section class="section fade-in"><article class="content-card article-card"><p class="eyebrow">${section.eyebrow}</p><h2>${section.title}</h2><p>${section.text}</p></article></section>`;
  }
  if (section.type === "timeline") {
    const introText = section.text ? `<p class="section-copy">${section.text}</p>` : "";
    return `<section class="section fade-in"><div class="section-heading"><p class="eyebrow">${section.eyebrow}</p><h2>${section.title}</h2>${introText}</div><div class="timeline">${section.items.map(([title, text]) => `<article class="timeline-item"><div class="timeline-dot"></div><div class="timeline-card"><h3>${title}</h3><p>${text}</p></div></article>`).join("")}</div></section>`;
  }
  return "";
}

function orderHomeSections(sections = []) {
  const hiddenHomeSectionIds = new Set(["open-capability-layer", "our-thesis", "home-how-it-works"]);
  return sections
    .map((section, index) => ({ ...section, __renderIndex: index }))
    .filter((section) => section.type !== "removed" && !hiddenHomeSectionIds.has(section.id));
}

function setupGlvmPage() {
  if (!pageContent) return;
  const root = pageContent.querySelector("[data-glvm-root]");
  if (!root) return;
  const language = document.documentElement.lang || "en";
  const reapplyLocalizedProtection = (...nodes) => {
    nodes.filter(Boolean).forEach((node) => {
      protectLocalizedTechnicalTokens(node, language);
      isolateArabicTechnicalRuns(node, language);
    });
  };

  if (Array.isArray(window.__glvmTimers)) {
    window.__glvmTimers.forEach((timer) => window.clearTimeout(timer));
  }
  const timers = [];
  window.__glvmTimers = timers;
  const replayMotion = (node, className) => {
    if (!node) return;
    node.classList.remove(className);
    // Force one local style flush so clicking the active option replays the demonstration.
    void node.offsetWidth;
    node.classList.add(className);
  };
  let resetJourneyState = () => {};

  const layerButtons = Array.from(root.querySelectorAll("[data-glvm-layer]"));
  const layerTitle = root.querySelector("[data-glvm-layer-title]");
  const layerText = root.querySelector("[data-glvm-layer-text]");
  const layerStatus = root.querySelector("[data-glvm-layer-status]");
  const layerItems = root.querySelector("[data-glvm-layer-items]");

  const activateLayer = (button, focus = false) => {
    if (!button) return;
    layerButtons.forEach((candidate) => {
      const active = candidate === button;
      candidate.classList.toggle("is-active", active);
      candidate.setAttribute("aria-pressed", String(active));
    });
    root.dataset.glvmActiveLayer = button.dataset.glvmLayer || "";
    if (layerTitle) layerTitle.textContent = button.dataset.layerTitle || "";
    if (layerText) layerText.textContent = button.dataset.layerText || "";
    if (layerStatus) layerStatus.textContent = button.dataset.layerStatus || "";
    if (layerItems) {
      const labels = Array.from(button.querySelectorAll(".glvm-layer-items i")).map((item) => item.textContent || "");
      layerItems.innerHTML = labels.map((label) => `<li>${label}</li>`).join("");
    }
    reapplyLocalizedProtection(layerStatus, layerTitle, layerText, layerItems);
    if (focus) button.focus();
  };

  layerButtons.forEach((button, index) => {
    button.addEventListener("click", () => activateLayer(button));
    button.addEventListener("keydown", (event) => {
      const inlineStep = document.documentElement.dir === "rtl" ? -1 : 1;
      const keyMap = {
        ArrowDown: (index + 1) % layerButtons.length,
        ArrowRight: (index + inlineStep + layerButtons.length) % layerButtons.length,
        ArrowUp: (index - 1 + layerButtons.length) % layerButtons.length,
        ArrowLeft: (index - inlineStep + layerButtons.length) % layerButtons.length,
        Home: 0,
        End: layerButtons.length - 1
      };
      if (!(event.key in keyMap)) return;
      event.preventDefault();
      activateLayer(layerButtons[keyMap[event.key]], true);
    });
  });

  const routeButtons = Array.from(root.querySelectorAll("[data-glvm-route]"));
  const routeNodes = Array.from(root.querySelectorAll("[data-glvm-route-node]"));
  const routeTitle = root.querySelector("[data-glvm-route-title]");
  const routeText = root.querySelector("[data-glvm-route-text]");
  const routeStatus = root.querySelector("[data-glvm-route-status]");

  const activateRoute = (button, focus = false) => {
    if (!button) return;
    const id = button.dataset.glvmRoute || "";
    root.dataset.glvmActiveRoute = id;
    routeButtons.forEach((candidate) => {
      const active = candidate === button;
      candidate.classList.toggle("is-active", active);
      candidate.setAttribute("aria-pressed", String(active));
    });
    routeNodes.forEach((node) => node.classList.toggle("is-active", node.dataset.glvmRouteNode === id));
    if (routeTitle) routeTitle.textContent = button.dataset.routeTitle || "";
    if (routeText) routeText.textContent = button.dataset.routeText || "";
    if (routeStatus) routeStatus.textContent = button.dataset.routeStatus || "";
    reapplyLocalizedProtection(routeStatus, routeTitle, routeText);
    replayMotion(root.querySelector("[data-glvm-journey]"), "is-route-changing");
    resetJourneyState();
    if (focus) button.focus();
  };

  routeButtons.forEach((button, index) => {
    button.addEventListener("click", () => activateRoute(button));
    button.addEventListener("keydown", (event) => {
      const inlineStep = document.documentElement.dir === "rtl" ? -1 : 1;
      const keyMap = {
        ArrowRight: (index + inlineStep + routeButtons.length) % routeButtons.length,
        ArrowDown: (index + 1) % routeButtons.length,
        ArrowLeft: (index - inlineStep + routeButtons.length) % routeButtons.length,
        ArrowUp: (index - 1 + routeButtons.length) % routeButtons.length,
        Home: 0,
        End: routeButtons.length - 1
      };
      if (!(event.key in keyMap)) return;
      event.preventDefault();
      activateRoute(routeButtons[keyMap[event.key]], true);
    });
  });

  const continuityTabs = Array.from(root.querySelectorAll("[data-glvm-continuity]"));
  const continuityPanels = Array.from(root.querySelectorAll("[data-glvm-continuity-panel]"));
  const activateContinuity = (tab, focus = false) => {
    if (!tab) return;
    const id = tab.dataset.glvmContinuity || "";
    continuityTabs.forEach((candidate) => {
      const active = candidate === tab;
      candidate.classList.toggle("is-active", active);
      candidate.setAttribute("aria-selected", String(active));
      candidate.tabIndex = active ? 0 : -1;
    });
    let activePanel = null;
    continuityPanels.forEach((panel) => {
      const active = panel.dataset.glvmContinuityPanel === id;
      panel.classList.toggle("is-active", active);
      panel.hidden = !active;
      if (active) activePanel = panel;
    });
    replayMotion(activePanel, "is-demonstrating");
    if (focus) tab.focus();
  };
  continuityTabs.forEach((tab, index) => {
    tab.addEventListener("click", () => activateContinuity(tab));
    tab.addEventListener("keydown", (event) => {
      const inlineStep = document.documentElement.dir === "rtl" ? -1 : 1;
      let nextIndex = index;
      if (event.key === "ArrowRight") nextIndex = index + inlineStep;
      if (event.key === "ArrowLeft") nextIndex = index - inlineStep;
      if (event.key === "ArrowDown") nextIndex = index + 1;
      if (event.key === "ArrowUp") nextIndex = index - 1;
      if (event.key === "Home") nextIndex = 0;
      if (event.key === "End") nextIndex = continuityTabs.length - 1;
      if (nextIndex === index) return;
      event.preventDefault();
      activateContinuity(continuityTabs[(nextIndex + continuityTabs.length) % continuityTabs.length], true);
    });
  });

  const journey = root.querySelector("[data-glvm-journey]");
  const stepCards = Array.from(root.querySelectorAll("[data-glvm-step-card]"));
  const progress = root.querySelector("[data-glvm-progress]");
  const message = root.querySelector("[data-glvm-message]");
  const playButton = root.querySelector('[data-glvm-action="play"]');
  const resetButton = root.querySelector('[data-glvm-action="reset"]');
  let messages = [];
  try {
    messages = JSON.parse(journey?.dataset.journeyMessages || "[]");
  } catch (_) {
    messages = [];
  }

  const clearJourneyTimers = () => {
    while (timers.length) window.clearTimeout(timers.pop());
  };
  const setJourneyStep = (step) => {
    const normalized = Math.max(0, Math.min(stepCards.length, Number(step) || 0));
    root.dataset.glvmStep = String(normalized);
    stepCards.forEach((card, index) => {
      const rank = index + 1;
      card.classList.toggle("is-complete", normalized >= rank);
      card.classList.toggle("is-current", normalized === rank || (normalized === 0 && rank === 1));
    });
    if (progress) progress.textContent = `${normalized} / ${stepCards.length}`;
    if (message) message.textContent = messages[normalized] || messages[0] || "";
    reapplyLocalizedProtection(progress, message);
    const running = normalized > 0 && normalized < stepCards.length;
    const complete = stepCards.length > 0 && normalized === stepCards.length;
    journey?.classList.toggle("is-running", running);
    journey?.classList.toggle("is-complete", complete);
    journey?.setAttribute("aria-busy", String(running));
    if (playButton) playButton.disabled = stepCards.length === 0 || running;
  };

  resetJourneyState = () => {
    clearJourneyTimers();
    setJourneyStep(0);
    if (playButton) playButton.disabled = false;
  };

  playButton?.addEventListener("click", () => {
    clearJourneyTimers();
    setJourneyStep(0);
    stepCards.forEach((_, index) => {
      const timer = window.setTimeout(() => {
        setJourneyStep(index + 1);
        replayMotion(journey, "is-step-advancing");
        replayMotion(routeButtons.find((button) => button.classList.contains("is-active")), "is-route-confirmed");
        if (index === stepCards.length - 1 && playButton) playButton.disabled = false;
      }, 260 + index * 860);
      timers.push(timer);
    });
  });
  resetButton?.addEventListener("click", () => {
    resetJourneyState();
  });

  const stackFlowNodes = Array.from(root.querySelectorAll(".glvm-stack-flow-node"));
  const stackCards = Array.from(root.querySelectorAll(".glvm-stack-item"));
  if (window.__glvmStackTimer) {
    window.clearInterval(window.__glvmStackTimer);
    window.__glvmStackTimer = 0;
  }
  const activateStack = (index, focus = false) => {
    const normalized = Math.max(0, Math.min(stackCards.length - 1, Number(index) || 0));
    stackFlowNodes.forEach((node, nodeIndex) => {
      const active = nodeIndex === normalized;
      node.classList.toggle("is-active", active);
      node.setAttribute("aria-pressed", String(active));
      if (active && focus) node.focus();
    });
    stackCards.forEach((card, cardIndex) => card.classList.toggle("is-active", cardIndex === normalized));
  };
  const stopStackAuto = () => {
    if (!window.__glvmStackTimer) return;
    window.clearInterval(window.__glvmStackTimer);
    window.__glvmStackTimer = 0;
  };
  const replayStackStep = (card) => {
    stackCards.forEach((candidate) => candidate.classList.remove("is-stack-stepping"));
    replayMotion(card, "is-stack-stepping");
    window.setTimeout(() => card?.classList.remove("is-stack-stepping"), 700);
  };
  const startStackAuto = () => {
    stopStackAuto();
    if (!stackCards.length) return;
    let stackAutoIndex = 0;
    activateStack(stackAutoIndex);
    replayStackStep(stackCards[stackAutoIndex]);
    window.__glvmStackTimer = window.setInterval(() => {
      stackAutoIndex = (stackAutoIndex + 1) % stackCards.length;
      activateStack(stackAutoIndex);
      replayStackStep(stackCards[stackAutoIndex]);
    }, 1150);
  };
  stackFlowNodes.forEach((node, index) => {
    node.addEventListener("click", () => {
      stopStackAuto();
      activateStack(index);
    });
    node.addEventListener("keydown", (event) => {
      const inlineStep = document.documentElement.dir === "rtl" ? -1 : 1;
      const keyMap = {
        ArrowRight: (index + inlineStep + stackFlowNodes.length) % stackFlowNodes.length,
        ArrowDown: (index + 1) % stackFlowNodes.length,
        ArrowLeft: (index - inlineStep + stackFlowNodes.length) % stackFlowNodes.length,
        ArrowUp: (index - 1 + stackFlowNodes.length) % stackFlowNodes.length,
        Home: 0,
        End: stackFlowNodes.length - 1
      };
      if (!(event.key in keyMap)) return;
      event.preventDefault();
      stopStackAuto();
      activateStack(keyMap[event.key], true);
    });
  });
  stackCards.forEach((card, index) => card.addEventListener("pointerenter", () => activateStack(index)));

  const stackSection = root.querySelector(".glvm-stack");
  if (window.__glvmStackObserver) window.__glvmStackObserver.disconnect();
  if (stackSection && "IntersectionObserver" in window) {
    window.__glvmStackObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          stopStackAuto();
          stackSection.classList.remove("is-motion-active");
          return;
        }
        stackSection.classList.remove("is-motion-active");
        void stackSection.offsetWidth;
        stackSection.classList.add("is-motion-active");
        startStackAuto();
      });
    }, { threshold: 0.08 });
    window.__glvmStackObserver.observe(stackSection);
  }

  const video = root.querySelector("[data-glvm-video]");
  if (video) {
    const media = video.closest(".glvm-hero-media");
    video.addEventListener("error", () => media?.classList.add("is-video-missing"), { once: true });
    let inView = false;
    let pageLoaded = document.readyState === "complete";
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePlayback = () => {
      if (!pageLoaded || !inView || document.hidden || motion.matches || navigator.connection?.saveData) {
        video.pause();
        return;
      }
      const attempt = video.play();
      if (attempt && typeof attempt.catch === "function") attempt.catch(() => media?.classList.add("is-video-missing"));
    };
    new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      updatePlayback();
    }).observe(video);
    window.addEventListener("load", () => { pageLoaded = true; updatePlayback(); }, { once: true });
    document.addEventListener("visibilitychange", updatePlayback);
    motion.addEventListener("change", updatePlayback);
  }

  const initialLayer = layerButtons.find((button) => button.classList.contains("is-active")) || layerButtons[0];
  const initialRoute = routeButtons.find((button) => button.classList.contains("is-active")) || routeButtons[0];
  const initialContinuity = continuityTabs.find((tab) => tab.classList.contains("is-active")) || continuityTabs[0];
  activateLayer(initialLayer);
  activateRoute(initialRoute);
  activateContinuity(initialContinuity);
  activateStack(0);
  setJourneyStep(0);
}

function setupParallelConcurrentComposablePage() {
  if (!pageContent) return;
  const root = pageContent.querySelector("[data-pcc-root]");
  if (!root) return;

  const buttons = Array.from(root.querySelectorAll("[data-pcc-mode]"));
  const panels = Array.from(root.querySelectorAll("[data-pcc-panel]"));
  const visuals = Array.from(root.querySelectorAll("[data-pcc-visual]"));
  const lab = root.querySelector("[data-pcc-lab]");
  const labScore = root.querySelector("[data-pcc-lab-score]");
  const labMessage = root.querySelector("[data-pcc-lab-message]");
  const labCheckpoint = root.querySelector("[data-pcc-lab-checkpoint]");
  const actionControls = Array.from(root.querySelectorAll("[data-pcc-action]"));
  const benefitCards = Array.from(root.querySelectorAll("[data-pcc-benefit]"));
  const stepCards = Array.from(root.querySelectorAll("[data-pcc-step]"));
  const stateRank = { idle: 0, parallel: 1, paused: 2, resumed: 3, settled: 4 };
  const actionState = { parallel: "parallel", pause: "paused", resume: "resumed", settle: "settled" };
  const actionMode = { parallel: "parallel", pause: "concurrent", resume: "concurrent", settle: "composable" };
  let checkpointTimer = null;

  const activate = (id, focusButton = false) => {
    root.dataset.pccActive = id;
    buttons.forEach((button) => {
      const isActive = button.dataset.pccMode === id;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
      if (isActive && focusButton) button.focus();
    });
    panels.forEach((panel) => {
      const isActive = panel.dataset.pccPanel === id;
      panel.classList.toggle("is-active", isActive);
      panel.setAttribute("aria-hidden", String(!isActive));
    });
    visuals.forEach((visual) => {
      const isActive = visual.dataset.pccVisual === id;
      visual.classList.toggle("is-active", isActive);
      visual.setAttribute("aria-hidden", String(!isActive));
    });
  };

  const setLabState = (state, options = {}) => {
    const normalizedState = stateRank[state] === undefined ? "idle" : state;
    if (checkpointTimer) {
      window.clearTimeout(checkpointTimer);
      checkpointTimer = null;
    }
    root.dataset.labState = normalizedState;
    if (lab) lab.dataset.labState = normalizedState;
    if (labScore) labScore.textContent = `${stateRank[normalizedState]} / 4`;
    if (labMessage && lab) {
      const key = normalizedState;
      labMessage.textContent = lab.dataset[`msg${key.charAt(0).toUpperCase()}${key.slice(1)}`] || lab.dataset.msgIdle || "";
    }
    if (labCheckpoint) {
      const isSettled = normalizedState === "settled";
      const applyCheckpointState = () => {
        const checkpointLabel = isSettled ? labCheckpoint.dataset.checkpointSettled : labCheckpoint.dataset.checkpointIdle;
        const checkpointText = labCheckpoint.querySelector("span");
        if (checkpointText) checkpointText.textContent = checkpointLabel || "";
        labCheckpoint.classList.toggle("is-verified", isSettled);
      };
      if (isSettled) {
        labCheckpoint.classList.remove("is-verified");
        checkpointTimer = window.setTimeout(applyCheckpointState, 720);
      } else {
        applyCheckpointState();
      }
    }
    stepCards.forEach((card) => {
      const cardState = card.dataset.pccStep;
      const cardRank = stateRank[cardState] || 0;
      const isActive = stateRank[normalizedState] > 0 && cardRank <= stateRank[normalizedState];
      const isCurrent = cardRank === stateRank[normalizedState];
      card.classList.toggle("is-active", isActive);
      card.classList.toggle("is-current", isCurrent);
      if (isCurrent) card.setAttribute("aria-current", "step");
      else card.removeAttribute("aria-current");
    });
    benefitCards.forEach((card) => {
      const cardState = card.dataset.pccBenefit;
      const isActive = stateRank[normalizedState] > 0 && stateRank[cardState] <= stateRank[normalizedState];
      const isCurrent = stateRank[normalizedState] > 0 && stateRank[cardState] === stateRank[normalizedState];
      card.classList.toggle("is-active", isActive);
      card.classList.toggle("is-current", isCurrent);
      if (isCurrent) card.setAttribute("aria-current", "step");
      else card.removeAttribute("aria-current");
    });

    actionControls.forEach((control) => {
      const action = control.dataset.pccAction;
      if (action === "reset") {
        control.disabled = false;
        return;
      }
      if (action === "parallel") control.disabled = stateRank[normalizedState] >= 1;
      if (action === "pause") control.disabled = stateRank[normalizedState] < 1 || stateRank[normalizedState] >= 2;
      if (action === "resume") control.disabled = stateRank[normalizedState] < 2 || stateRank[normalizedState] >= 3;
      if (action === "settle") control.disabled = stateRank[normalizedState] < 3 || stateRank[normalizedState] >= 4;
    });

    if (options.activateMode !== false) {
      const nextMode = options.mode || actionMode[options.action];
      if (nextMode) activate(nextMode, options.focusMode || false);
    }
  };

  buttons.forEach((button, index) => {
    button.addEventListener("click", () => {
      const id = button.dataset.pccMode;
      activate(id);
    });
    button.addEventListener("keydown", (event) => {
      const keyMap = {
        ArrowRight: (index + 1) % buttons.length,
        ArrowDown: (index + 1) % buttons.length,
        ArrowLeft: (index - 1 + buttons.length) % buttons.length,
        ArrowUp: (index - 1 + buttons.length) % buttons.length,
        Home: 0,
        End: buttons.length - 1
      };
      if (!(event.key in keyMap)) return;
      event.preventDefault();
      const next = buttons[keyMap[event.key]];
      if (next) {
        activate(next.dataset.pccMode, true);
      }
    });
  });

  actionControls.forEach((control) => {
    control.addEventListener("click", () => {
      const action = control.dataset.pccAction;
      if (action === "reset") {
        setLabState("idle", { activateMode: false });
        activate("parallel");
        return;
      }
      const targetMode = control.dataset.pccTargetMode || actionMode[action];
      setLabState(actionState[action], { action, mode: targetMode });
    });
  });

  root.querySelectorAll("[data-pcc-image]").forEach((image) => {
    image.addEventListener("error", () => {
      const frame = image.closest(".pcc-image-frame");
      if (frame) frame.classList.add("is-missing");
    }, { once: true });
  });

  setLabState("idle", { activateMode: false });
}

function updateActiveNavigation() {
  const activeHrefByPage = {
    home: homeHref,
    vs: "for-ai-agents.html",
    aluxVsOthers: "alux-vs-others.html",
    parallelConcurrentComposable: "runtime-lab.html",
    glvm: "glvm.html",
    team: "team.html",
    roadmap: "roadmap.html",
    community: "community.html", media: "media.html", devs: "developers.html"
  };
  const activeHref = activeHrefByPage[currentPage];
  const learnPages = new Set(["glvm", "aluxVsOthers", "parallelConcurrentComposable"]);

  document.querySelectorAll(".site-nav a").forEach((anchor) => {
    const destination = new URL(anchor.href, window.location.href);
    const pathname = destination.pathname;
    const parts = pathname.split('/').filter(Boolean);
    if (supportedLanguages.has(parts[0]) && parts[0] !== 'en') parts.shift();
    const normalized = ('/'+parts.join('/')).replace(/\.html$/, "") || "/";
    const isActive = destination.origin === new URL(window.location.href).origin && (normalized === activeHref.replace(/\.html$/, "").replace(/^(?!\/)/, "/"));
    anchor.classList.toggle("active-link", isActive);
    if (isActive) {
      anchor.setAttribute("aria-current", "page");
    } else {
      anchor.removeAttribute("aria-current");
    }
  });

  if (dropdownTrigger) {
    dropdownTrigger.classList.toggle("active-link", learnPages.has(currentPage));
  }
}

function renderPage(lang, { restoreAnchor = true } = {}) {
  const chrome = ui[lang] || ui.en;
  const visibleChrome = chrome;
  let page = (pages[currentPage] && pages[currentPage][lang]) || (pages[currentPage] && pages[currentPage].en);
  const isStaticRoadmap = currentPage === "roadmap" && pageContent && pageContent.dataset.static === "true";
  if (!page || !pageContent) return;

  if (currentPage === "home") {
    page = (pages.home && pages.home[lang]) || pageData.home;
  }

  if (currentPage === "vs") {
    page = (pages.vs && pages.vs[lang]) || forAiAgentsPage;
  }
  if (currentPage === "roadmap" && !isStaticRoadmap) {
    const timelineSection = page.sections.find((section) => section.type === "timeline");
    const updatedSection = page.sections.find((section) => section.type === "paragraph");
    page = {
      ...page,
      hero: { hidden: true },
      sections: timelineSection
        ? [
            {
              ...timelineSection,
              text: timelineSection.text || (updatedSection ? updatedSection.text : "")
            }
          ]
        : page.sections
    };
  }
  const orderedSections = currentPage === "glvm" || currentPage === "aluxVsOthers" || currentPage === "parallelConcurrentComposable"
    ? []
    : currentPage === "vs"
    ? [...page.sections].sort((a, b) => {
        const order = ["agentPrinciple", "agentMachine", "agentWorkflow", "agentInfrastructure", "agentContrast"];
        const aIndex = order.indexOf(a.type);
        const bIndex = order.indexOf(b.type);
        return (aIndex === -1 ? 999 : aIndex) - (bIndex === -1 ? 999 : bIndex);
      })
    : currentPage === "home"
    ? orderHomeSections(page.sections)
    : page.sections;

  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.title = sanitizeExternalProjectNames(page.metaTitle, lang);

  if (siteNav) {
    siteNav.setAttribute("aria-label", visibleChrome.primaryNavigationLabel || ui.en.primaryNavigationLabel);
  }
  if (menuToggle) {
    menuToggle.setAttribute("aria-label", visibleChrome.menuToggleLabel || ui.en.menuToggleLabel);
  }

  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute("content", sanitizeExternalProjectNames(page.metaDescription, lang));

  document.querySelectorAll("[data-nav]").forEach((node) => {
    node.textContent = visibleChrome.nav[node.dataset.nav] || ui.en.nav[node.dataset.nav] || node.textContent;
  });
  updateActiveNavigation();

  document.querySelectorAll("[data-lang-label]").forEach((node) => {
    node.textContent = visibleChrome.languageLabel || ui.en.languageLabel;
  });

  document.querySelectorAll("[data-lang-current]").forEach((node) => {
    node.textContent = visibleLanguageNames[lang] || visibleLanguageNames.en;
  });

  // The stored year is the static fallback; it only ever moves forward.
  document.querySelectorAll("[data-footer='copyright']").forEach((node) => {
    node.textContent = chrome.footer.copyright.replace(/\d{4}/, (year) => Math.max(year, new Date().getFullYear()));
  });

  document.querySelectorAll("[data-cookie='title']").forEach((node) => {
    node.textContent = chrome.cookie.title;
  });
  document.querySelectorAll("[data-cookie='text']").forEach((node) => {
    node.textContent = chrome.cookie.text;
  });
  document.querySelectorAll("[data-cookie='button']").forEach((node) => {
    node.textContent = chrome.cookie.button;
  });

  // Every language route arrives with its own complete initial content.
  const reusePrerender = pageContent.dataset.prerendered === lang;
  delete pageContent.dataset.prerendered;
  if (!reusePrerender) {
    if (currentPage === "glvm") {
      pageContent.innerHTML = renderGlvmPage(page, lang);
    } else if (currentPage === "aluxVsOthers") {
      pageContent.innerHTML = renderAluxVsOthersPage(page);
    } else if (currentPage === "parallelConcurrentComposable") {
      pageContent.innerHTML = renderParallelConcurrentComposablePage(page, lang);
    } else if (!isStaticRoadmap) {
      pageContent.innerHTML = renderHero(page.hero, lang) + orderedSections.map((section, index) => renderSection(section, section.__renderIndex ?? index)).join("");
    }
  }

  if (isStaticRoadmap && !reusePrerender) {
    if (staticRoadmapHTML === null) staticRoadmapHTML = pageContent.innerHTML;
    pageContent.innerHTML = staticRoadmapHTML;
    applyStaticTextTranslations(pageContent, lang, "roadmapStatic.");
    prepareRoadmapQuarterLabels(pageContent);
    if (lang === "en") {
      pageContent.querySelectorAll(".roadmap-bullet-list li").forEach((node) => {
        node.innerHTML = node.innerHTML.replace(/\((Completed|Planned|In Progress|In Review|WIP)\)/g, "<strong>($1)</strong>");
      });
    }
  }

  sanitizeRenderedExternalProjectNames(pageContent, lang);
  protectLocalizedTechnicalTokens(pageContent, lang);
  // Developers page: Chinese lines wrap between words, never inside one.
  if (currentPage === "devs") {
    pageContent.querySelectorAll(".devs-page :is(h1, h2, h3, p, figcaption, .devs-card-copy span)").forEach((node) => protectChineseSemanticWords(node, lang));
  }
  isolateArabicTechnicalRuns(pageContent, lang);
  document.querySelectorAll("a[href]").forEach((link) => {
    const targetLanguage = link.dataset.lang || lang;
    if (window.ALUX_LANGUAGE) link.href = window.ALUX_LANGUAGE.urlFor(link.href, targetLanguage);
  });
  updateActiveNavigation();
  initRoadmapOrder();
  initCapabilityMindmaps();
  setupGlvmPage();
  setupParallelConcurrentComposablePage();

  langButtons.forEach((button) => {
    button.textContent = visibleLanguageButtonLabels[button.dataset.lang] || (button.dataset.lang || "").toUpperCase();
    button.classList.toggle("active", button.dataset.lang === lang);
    button.setAttribute("aria-checked", String(button.dataset.lang === lang));
  });

  if (restoreAnchor) restoreHashScroll();
}

function initHashNavigation() {
  // Smooth scrolling belongs to a deliberate anchor click, not history restore.
  document.addEventListener("click", (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest?.("a[href]");
    if (!link || link.hasAttribute("download") || (link.target && link.target !== "_self")) return;
    const destination = new URL(link.href, window.location.href);
    if (destination.origin !== window.location.origin || destination.pathname !== window.location.pathname || destination.search !== window.location.search || !destination.hash) return;
    let id;
    try {
      id = decodeURIComponent(destination.hash.slice(1));
    } catch {
      return;
    }
    const target = document.getElementById(id);
    if (!target) return;
    event.preventDefault();
    if (window.location.hash !== destination.hash) {
      window.history.pushState(window.history.state, "", destination.hash);
    }
    target.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
    });
  });
}

function initMenu() {
  if (!menuToggle || !siteNav) return;

  const blogLinks = [...document.querySelectorAll('a[data-nav="blog"]')];
  const syncBlogNavigation = () => {
    blogLinks.forEach((link) => {
      if (mobileQuery.matches) {
        link.removeAttribute("target");
      } else {
        link.setAttribute("target", "_blank");
      }
    });
  };

  syncBlogNavigation();
  mobileQuery.addEventListener?.("change", syncBlogNavigation);

  menuToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    if (!isOpen) closeNavDropdowns();
  });

  siteNav.addEventListener("click", (event) => {
    const link = event.target.closest("a[href]");
    if (!link || !mobileQuery.matches) return;
    siteNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    closeNavDropdowns();
  });
}

function closeNavDropdowns(except = null) {
  navDropdowns.forEach(menu => {
    if (menu === except) return;
    menu.classList.remove("open");
    menu.querySelector('.nav-dropdown-trigger')?.setAttribute('aria-expanded', 'false');
  });
}

function initDropdown() {
  navDropdowns.forEach(navDropdown => {
    const trigger = navDropdown.querySelector('.nav-dropdown-trigger');
    if (!trigger) return;

    const openDropdown = () => {
      closeNavDropdowns(navDropdown);
      langDropdown?.classList.remove('open');
      langSwitch?.setAttribute('aria-expanded', 'false');
      navDropdown.classList.add("open");
      trigger.setAttribute("aria-expanded", "true");
    };

    const closeDropdown = () => {
      navDropdown.classList.remove("open");
      trigger.setAttribute("aria-expanded", "false");
    };

    navDropdown.addEventListener("mouseenter", () => {
      if (!mobileQuery.matches) openDropdown();
    });

    navDropdown.addEventListener("mouseleave", () => {
      if (!mobileQuery.matches && !navDropdown.contains(document.activeElement)) closeDropdown();
    });

    trigger.addEventListener("click", (event) => {
      if (!mobileQuery.matches) {
        event.preventDefault();
        openDropdown();
        return;
      }

      event.preventDefault();
      event.stopPropagation();
      if (navDropdown.classList.contains('open')) closeDropdown();
      else openDropdown();
    });

    trigger.addEventListener('keydown', event => {
      if (event.key !== 'ArrowDown') return;
      event.preventDefault();
      openDropdown();
      navDropdown.querySelector('.nav-dropdown-menu a')?.focus();
    });
    navDropdown.addEventListener('keydown', event => {
      if (event.key !== 'Escape') return;
      event.preventDefault();
      closeDropdown();
      trigger.focus();
    });
    navDropdown.addEventListener('focusout', event => {
      // Focus can reach a sibling trigger before its pointer click fires.
      // That trigger owns the switch; leaving the dropdown groups closes all.
      if (!navDropdown.contains(event.relatedTarget) && !event.relatedTarget?.closest?.('.nav-dropdown')) closeNavDropdowns();
    });

    const closeOnOutsideInteraction = (event) => {
      // Let compact-navigation clicks settle before collapsing a sibling:
      // closing Learn on pointerdown moves Tools before the tap completes.
      if (!navDropdown.contains(event.target) && !(mobileQuery.matches && siteNav?.contains(event.target))) {
        closeDropdown();
      }
    };
    // WebKit background taps need pointer handling; click covers synthesized activation.
    document.addEventListener('pointerdown', closeOnOutsideInteraction, true);
    document.addEventListener('click', closeOnOutsideInteraction, true);
  });
}

function initLanguage() {
  const initial = detectLanguage();
  // Initial HTML already contains the anchor targets. Native navigation handles
  // deep links and restores refresh/history positions after this render.
  renderPage(initial, { restoreAnchor: false });

  langButtons.forEach((button) => {
    button.addEventListener("click", (event) => {
      const lang = button.dataset.lang;
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      setStoredValue("alux-lang", lang);
      window.location.assign(window.ALUX_LANGUAGE.urlFor(window.location.href, lang));
      if (langDropdown && langSwitch) {
        langDropdown.classList.remove("open");
        langSwitch.setAttribute("aria-expanded", "false");
      }
    });
  });
}

function initRoadmapOrder() {
  if (currentPage !== "roadmap") return;
  const controls = pageContent.querySelectorAll("[data-roadmap-order]");
  controls.forEach((button) => {
    button.addEventListener("click", () => {
      const ascending = button.dataset.roadmapOrder === "oldest";
      const direction = ascending ? 1 : -1;
      const years = [...pageContent.querySelectorAll(".roadmap-year-section")];
      years.sort((a, b) => direction * (Number(a.dataset.year) - Number(b.dataset.year)));
      years.forEach((section) => {
        const grid = section.querySelector(".roadmap-milestone-grid");
        [...grid.querySelectorAll(".roadmap-milestone")]
          .sort((a, b) => direction * (Number(a.dataset.quarter) - Number(b.dataset.quarter)))
          .forEach((milestone) => grid.append(milestone));
        pageContent.append(section);
      });
      controls.forEach((control) => control.setAttribute("aria-pressed", String(control === button)));
    });
  });
}

function initLanguageDropdown() {
  if (!langDropdown || !langSwitch) return;

  const openLanguageMenu = () => {
    langDropdown.classList.add('open');
    langSwitch.setAttribute('aria-expanded', 'true');
    closeNavDropdowns();
    siteNav?.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  };

  langDropdown.addEventListener('keydown', event => {
    const buttons = [...langButtons];
    const index = buttons.indexOf(document.activeElement);
    let target;
    const navigationKeys = ['ArrowDown', 'ArrowUp', 'ArrowRight', 'ArrowLeft', 'Home', 'End'];
    if (navigationKeys.includes(event.key)) {
      openLanguageMenu();
    }
    const rows = getComputedStyle(langDropdown.querySelector('.lang-menu')).gridTemplateRows.split(/\s+/).length;
    const rtl = document.documentElement.dir === 'rtl';
    if (event.key === 'ArrowDown') target = buttons[index < 0 ? 0 : (index + 1) % buttons.length];
    if (event.key === 'ArrowUp') target = buttons[index < 0 ? buttons.length - 1 : (index + buttons.length - 1) % buttons.length];
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      const step = (event.key === 'ArrowRight') !== rtl ? rows : -rows;
      target = buttons[index < 0 ? 0 : (index + buttons.length + step) % buttons.length];
    }
    if (event.key === 'Home') target = buttons[0];
    if (event.key === 'End') target = buttons[buttons.length - 1];
    if (target) {
      event.preventDefault();
      target.focus({preventScroll: true});
    }
    if (event.key === 'Escape') {
      langDropdown.classList.remove('open');
      langSwitch.setAttribute('aria-expanded', 'false');
      langSwitch.focus();
    }
  });

  langSwitch.addEventListener("click", () => {
    if (!langDropdown.classList.contains('open')) {
      openLanguageMenu();
    } else {
      langDropdown.classList.remove('open');
      langSwitch.setAttribute('aria-expanded', 'false');
    }
  });

  langDropdown.addEventListener('focusout', event => {
    if (!langDropdown.contains(event.relatedTarget)) {
      langDropdown.classList.remove('open');
      langSwitch.setAttribute('aria-expanded', 'false');
    }
  });

  const closeOnOutsideInteraction = (event) => {
    if (!langDropdown.contains(event.target)) {
      langDropdown.classList.remove("open");
      langSwitch.setAttribute("aria-expanded", "false");
    }
  };
  // Keep background-touch dismissal independent of synthesized click events.
  document.addEventListener('pointerdown', closeOnOutsideInteraction, true);
  document.addEventListener('click', closeOnOutsideInteraction, true);
}

function initCookieBanner() {
  if (!cookieBanner || !cookieAccept) return;
  if (getStoredValue("alux-cookie-accepted") !== "true") {
    cookieBanner.hidden = false;
  }
  cookieAccept.addEventListener("click", () => {
    setStoredValue("alux-cookie-accepted", "true");
    cookieBanner.hidden = true;
    cookieBanner.style.display = "none";
    cookieBanner.remove();
  });
}

function initReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".fade-in").forEach((element) => observer.observe(element));
}

initMenu();
initDropdown();
initLanguage();
initLanguageDropdown();
initCookieBanner();
initHashNavigation();
setTimeout(initReveal, 0);
