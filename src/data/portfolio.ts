/**
 * Everything the site says lives in this file.
 *
 * To fill a gap, replace the whole "[PLACEHOLDER: ...]" string with your own text.
 * `npm run dev` shows every placeholder. The published build leaves out any list entry
 * that still has one, so a half-written slot can never go live.
 */

import type { StaticImageData } from "next/image";
import portrait from "./portrait.webp";

/* ------------------------------------------------------------------ Types */

export type Domain = "FX trading" | "Payments";

export type Layer = "Coordination" | "Messaging" | "Persistence" | "Execution" | "Integration" | "Configuration";

export type CaseId =
  | "clustering"
  | "persistence"
  | "payment-notifications"
  | "order-recovery"
  | "position-hedging"
  | "altpay"
  | "passive-hedging"
  | "merchant-onboarding"
  | "drift-detection"
  | "unified-gateway";

export type SkillId =
  | "java"
  | "spring-boot"
  | "vertx"
  | "groovy"
  | "sql"
  | "cpp"
  | "helix"
  | "zookeeper"
  | "disruptor"
  | "microservices"
  | "event-driven"
  | "high-availability"
  | "fault-tolerance"
  | "idempotency"
  | "consistency"
  | "kafka"
  | "rabbitmq"
  | "fix"
  | "rest"
  | "mongodb"
  | "mysql"
  | "redis"
  | "cassandra"
  | "hazelcast"
  | "slos"
  | "on-call"
  | "fault-injection"
  | "grafana"
  | "prometheus"
  | "splunk"
  | "kubernetes"
  | "docker"
  | "jenkins"
  | "junit"
  | "mockito"
  | "spock";

export interface Portfolio {
  profile: Profile;
  about: About;
  /** Three or four work best. */
  metrics: Metric[];
  caseStudies: CaseStudy[];
  skillGroups: SkillGroup[];
  roles: Role[];
  notes: Note[];
  beyondWork: BeyondWork;
}

export interface Profile {
  name: string;
  title: string;
  headline: string;
  positioning: string;
  location: string;
  email: string;
  links: { label: string; url: string }[];
  /** File name inside /public. */
  resume: string;
  /** Address of the live site, used for link previews. */
  site: string;
}

export interface About {
  /** Optional. To change it, replace src/data/portrait.webp and update the description. */
  portrait?: { image: StaticImageData; alt: string };
  /** One entry per paragraph. */
  summary: string[];
  /** Oldest first. The trail climbs from one stop to the next, and starts on the last. */
  journey: Stop[];
}

export interface Stop {
  year: string;
  /** Short enough to fit on the trail. */
  name: string;
  title: string;
  period: string;
  place: string;
  story: string;
  numbers: { value: string; label: string }[];
  cases: CaseId[];
}

export interface Metric {
  value: string;
  label: string;
  caseId: CaseId;
}

/** Links a skill to the work that proves it. `use` says what it did there. */
export interface SkillUse {
  id: SkillId;
  use?: string;
}

export interface CaseStudy {
  id: CaseId;
  title: string;
  company: string;
  domain: Domain;
  layers: Layer[];
  /** One sentence for the card. */
  outcome: string;
  metric?: { value: string; label: string };
  results: string[];
  skills: SkillUse[];
  problem: string;
  constraints: string[];
  diagram?: Diagram;
  decisions: Decision[];
  failures: Failure[];
}

export interface Diagram {
  caption: string;
  nodes: DiagramNode[];
  edges: DiagramEdge[];
}

export interface DiagramNode {
  id: string;
  label: string;
  /** Second line in the box, such as "Kafka" or "Java service". */
  kind: string;
  /** Systems you didn't build get a dashed outline. */
  external?: boolean;
  /** Step counts from 0 along the flow. Lane is 0, 0.5 or 1 across it. */
  at: [step: number, lane: number];
  detail: string;
}

export interface DiagramEdge {
  from: string;
  to: string;
  label: string;
  detail?: string;
  /** Arrows at both ends. */
  both?: boolean;
  /** "corner" turns once; "over" and "under" run around the outside. */
  route?: "corner" | "over" | "under";
}

export interface Option {
  name: string;
  gives: string;
  costs: string;
}

export interface Decision {
  question: string;
  chosen: Option;
  because: string;
  alternatives: (Option & { wouldWinIf: string })[];
}

export interface Failure {
  when: string;
  then: string;
}

export interface SkillGroup {
  name: string;
  skills: { id: SkillId; label: string }[];
}

export interface Role {
  title: string;
  company: string;
  place: string;
  period: string;
  scope: string;
  highlights: string[];
  skills: SkillUse[];
}

export interface Note {
  kind: "Award" | "Design memo" | "RFC" | "Talk";
  title: string;
  where: string;
  summary: string;
  url?: string;
}

export interface BeyondWork {
  projects: SideProject[];
  activities: Activity[];
}

export interface SideProject {
  name: string;
  summary: string;
  url: string;
  /** Drawn in components/Drawings.tsx. */
  drawing: "btree" | "uml" | "wheel";
}

export interface Activity {
  name: string;
  /** Drawn in components/Drawings.tsx. */
  icon: "shuttlecock" | "dumbbell" | "pot" | "bicycle" | "mountain" | "suitcase";
}

/* ---------------------------------------------------------------- Content */

const profile: Profile = {
  name: "Nikhil Chhabra",
  title: "Senior Software Engineer",
  headline: "Low-latency, high-availability systems for FX trading and global payments.",
  positioning:
    "Senior Software Engineer at Integral in Bengaluru, previously at Visa, with 4.5+ years in Java and Spring Boot. I lead design reviews and delivery for a small squad, mentor engineers and handle production on-call.",
  location: "Bengaluru, India",
  email: "nikhilchhabra2508@gmail.com",
  links: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/nikkhil-chhabra" },
    { label: "GitHub", url: "https://github.com/nikhil2580" },
  ],
  resume: "Nikhil_Chhabra_Resume.pdf",
  site: "https://nikhil2580.github.io/nikhilchhabra.dev/",
};

const about: About = {
  portrait: {
    image: portrait,
    alt: "Graffiti-style portrait of Nikhil Chhabra, smiling, in glasses and a suit, with curly braces sprayed on either side",
  },
  summary: [
    "I'm Nikhil, a backend engineer in Bengaluru. Most of what I've built is about what happens when something breaks: servers that take over from each other, trades that still get saved, and payment webhooks that can safely arrive twice.",
    "Away from work, it's badminton, the gym, cooking, bike rides, trekking and travel.",
  ],
  journey: [
    {
      year: "2018",
      name: "NSIT",
      title: "Campus",
      period: "2018 – 2022",
      place: "Delhi",
      story:
        "Four years of Information Technology at Netaji Subhas Institute of Technology. On the side, I wrote a bot that signed in and joined Google Meet classes on schedule.",
      numbers: [{ value: "8.39", label: "CGPA out of 10" }],
      cases: [],
    },
    {
      year: "2021",
      name: "Intern",
      title: "First summer at Visa",
      period: "May – Jul 2021",
      place: "Bengaluru",
      story:
        "An internship building tools for other developers: a framework that turns custom rules into checks on every Jenkins build, and automated SDK generation.",
      numbers: [
        { value: "100", label: "development days saved" },
        { value: "6", label: "platforms with generated SDKs" },
      ],
      cases: [],
    },
    {
      year: "2022",
      name: "Visa",
      title: "Payments at scale",
      period: "Jun 2022 – Dec 2025",
      place: "Bengaluru",
      story:
        "Back at Visa full time, building payment orchestration, provider gateways, webhooks and merchant setup. Along the way came the Star Award, the Exceptional Achievers Award and 9th place out of 190 teams in the company hackathon.",
      numbers: [
        { value: "150+", label: "payment methods" },
        { value: "40%", label: "less code per integration" },
        { value: "4", label: "engineers mentored" },
      ],
      cases: ["payment-notifications", "altpay", "merchant-onboarding", "unified-gateway"],
    },
    {
      year: "2025",
      name: "Integral",
      title: "Leading in FX trading",
      period: "Dec 2025 – now",
      place: "Bengaluru",
      story:
        "Now I work on the risk and hedging platform behind FX trading. I lead design and delivery for a squad of three or four engineers, and handle production on-call.",
      numbers: [
        { value: "10K+", label: "risk warehouses" },
        { value: "250+", label: "automated tests" },
        { value: "2", label: "engineers mentored" },
      ],
      cases: ["clustering", "persistence", "order-recovery", "position-hedging", "passive-hedging", "drift-detection"],
    },
  ],
};

const metrics: Metric[] = [
  {
    value: "6,000 TPS",
    label: "at 10–20 ms on the FX trade path",
    caseId: "persistence",
  },
  {
    value: "Near zero",
    label: "upgrade downtime, down from 2 hours",
    caseId: "clustering",
  },
  {
    value: "2,500+ TPS",
    label: "of payment webhooks at Visa",
    caseId: "payment-notifications",
  },
  {
    value: "15 minutes",
    label: "to set up a merchant at Visa, down from days",
    caseId: "merchant-onboarding",
  },
];

const caseStudies: CaseStudy[] = [
  {
    id: "clustering",
    title: "Clustering and automatic failover",
    company: "Integral",
    domain: "FX trading",
    layers: ["Coordination", "Messaging"],
    outcome:
      "Risk servers now share their work automatically. When one stops, the others take over its queues and nobody edits configuration.",
    metric: { value: "Near zero", label: "upgrade downtime, down from 2 hours" },
    results: [
      "Upgrade downtime went from 2 hours to near zero.",
      "100% of manual reconfiguration is gone.",
      "10K+ risk warehouses rebalance across servers on their own.",
    ],
    skills: [
      { id: "java" },
      { id: "spring-boot" },
      { id: "helix", use: "Decides which server owns each partition" },
      { id: "zookeeper", use: "Tracks which servers are alive" },
      { id: "rabbitmq", use: "Gives every partition its own queue" },
      { id: "high-availability", use: "Moves a lost server's work to the ones still running" },
      { id: "fault-tolerance", use: "Circuit breakers are built into the clustering framework" },
    ],
    problem:
      "Each risk server was tied to a fixed set of queues. When one stopped, its queues kept filling, no other server could read them, and someone had to move the work by hand.",
    constraints: [
      "Only one server may own a partition at a time.",
      "Messages within a partition must stay in order.",
      "Adding or losing a server should move as few partitions as possible.",
      "Going back to fixed assignment had to stay possible.",
    ],
    diagram: {
      caption: "Trades go from the publishers to the risk servers. The loop through ZooKeeper and Helix replaced the manual work.",
      nodes: [
        {
          id: "publishers",
          label: "Trade publishers",
          kind: "Upstream",
          external: true,
          at: [0, 1],
          detail: "Send each trade to a partition, so related trades stay together and in order.",
        },
        {
          id: "queues",
          label: "Partitioned queues",
          kind: "RabbitMQ",
          at: [1, 1],
          detail: "One queue per partition. If no server is reading, messages wait here.",
        },
        {
          id: "servers",
          label: "Risk servers",
          kind: "Java service",
          at: [2, 1],
          detail: "Each server owns some partitions. It starts reading a queue when it gains one and stops when it loses one.",
        },
        {
          id: "zookeeper",
          label: "ZooKeeper",
          kind: "Coordination",
          at: [3, 1],
          detail: "Keeps a live session with every server. When a session ends, that server counts as gone.",
        },
        {
          id: "helix",
          label: "Helix controller",
          kind: "Coordination",
          at: [3, 0],
          detail: "Works out who should own each partition and tells the servers, moving as few as it can.",
        },
      ],
      edges: [
        { from: "publishers", to: "queues", label: "trades" },
        { from: "queues", to: "servers", label: "one owner each" },
        { from: "servers", to: "zookeeper", label: "heartbeat" },
        { from: "zookeeper", to: "helix", label: "who is alive" },
        { from: "helix", to: "servers", label: "assigns partitions", route: "corner" },
      ],
    },
    decisions: [
      {
        question: "How should queues be assigned to servers?",
        chosen: {
          name: "A cluster that assigns them",
          gives: "Servers can join and leave freely, and partitions move on their own.",
          costs: "ZooKeeper has to be run and kept healthy, and work pauses briefly while partitions move.",
        },
        because: "Recovery no longer depends on someone noticing a stopped server and moving its queues by hand.",
        alternatives: [
          {
            name: "Fixed assignment",
            gives: "Nothing extra to run, and it is easy to reason about.",
            costs: "A stopped server's queues back up until someone moves them.",
            wouldWinIf: "One server could carry the whole load and a short outage were acceptable.",
          },
        ],
      },
    ],
    failures: [
      {
        when: "A server stops or crashes",
        then: "Its partitions go to the servers still running, which start reading those queues.",
      },
      { when: "Every server is down", then: "Messages wait in the queues until a server is back." },
      { when: "The cluster itself has to be switched off", then: "Fixed assignment is still there, behind a setting." },
    ],
  },
  {
    id: "persistence",
    title: "Saving trades without slowing them down",
    company: "Integral",
    domain: "FX trading",
    layers: ["Persistence", "Messaging"],
    outcome:
      "Database writes moved off the trade path and onto clustered servers, so a slow database can't hold up a trade.",
    metric: { value: "6,000 TPS", label: "at 10–20 ms on the trade path" },
    results: [
      "The trade path runs at 6,000 TPS with 10–20 ms latency.",
      "The design targets 99.9% of trades saved within 100 ms, with no trade notification lost.",
    ],
    skills: [
      { id: "java" },
      { id: "spring-boot" },
      { id: "rabbitmq", use: "Carries each trade from the trading server to its writer" },
      { id: "helix", use: "Gives every partition exactly one writer" },
      { id: "disruptor", use: "Keeps each writer's database work on a single thread" },
      { id: "event-driven", use: "Saving a trade is a separate step from processing it" },
      { id: "consistency", use: "Updates to one position are always saved in order" },
      { id: "slos", use: "Designed to a target of 99.9% of trades saved within 100 ms" },
    ],
    problem:
      "Every trade has to reach the database, but waiting for a write inside the trade path adds latency to all of them.",
    constraints: [
      "The trade path can't wait for the database.",
      "Updates to the same position must be saved in order.",
      "The target is 99.9% of trades saved within 100 ms, with no notification lost.",
    ],
    diagram: {
      caption: "The trading server's job ends at the queue. No trade waits for anything after it.",
      nodes: [
        {
          id: "trading",
          label: "Trading server",
          kind: "Java service",
          at: [0, 0.5],
          detail: "Updates positions in memory, hands the trade over and moves on.",
        },
        {
          id: "queue",
          label: "Partitioned queues",
          kind: "RabbitMQ",
          at: [1, 0.5],
          detail: "A position always maps to the same partition, which keeps its updates in order.",
        },
        {
          id: "writer-a",
          label: "Writer A",
          kind: "Web server",
          at: [2, 0],
          detail: "Saves trades in batches, but only for the partitions it owns.",
        },
        {
          id: "writer-b",
          label: "Writer B",
          kind: "Web server",
          at: [2, 1],
          detail: "Does the same for its own partitions. Adding a writer adds write capacity.",
        },
        {
          id: "database",
          label: "Database",
          kind: "Storage",
          at: [3, 0.5],
          detail: "Each row carries the position's version number, so a gap or a repeat is visible.",
        },
      ],
      edges: [
        { from: "trading", to: "queue", label: "trade to save" },
        { from: "queue", to: "writer-a", label: "its partitions" },
        { from: "queue", to: "writer-b", label: "its partitions" },
        { from: "writer-a", to: "database", label: "batched writes" },
        { from: "writer-b", to: "database", label: "batched writes" },
      ],
    },
    decisions: [
      {
        question: "Which server should write a trade to the database?",
        chosen: {
          name: "The one that owns its partition",
          gives: "Writes scale with the number of servers, and a position always goes to the same writer.",
          costs: "It changes the most routing, and a new owner starts cold when a writer dies.",
        },
        because: "It is the only option where adding a server adds write capacity.",
        alternatives: [
          {
            name: "Everyone receives it, one writes",
            gives: "No change to how messages are routed.",
            costs: "Every server still handles every message, and resizing risks a double write or a missed one.",
            wouldWinIf: "The routing couldn't be changed.",
          },
          {
            name: "A single active writer",
            gives: "The simplest to build and run.",
            costs: "One server's speed is the limit.",
            wouldWinIf: "The goal were only to stop duplicate work, not to write faster.",
          },
        ],
      },
      {
        question: "What should happen when a batch of writes fails?",
        chosen: {
          name: "Retry it row by row",
          gives: "One conflicting row costs one row, not the whole batch.",
          costs: "The retry is slower than the batch it replaces.",
        },
        because: "A conflict usually means another writer already saved that row, so the rest should still go in.",
        alternatives: [
          {
            name: "Retry the whole batch",
            gives: "Less code, and fast when the failure was temporary.",
            costs: "One bad row keeps failing everything saved with it.",
            wouldWinIf: "The rows had to be saved together or not at all.",
          },
        ],
      },
    ],
    failures: [
      {
        when: "A partition moves to another server",
        then: "The old owner stops reading, writes out what it is still holding, then lets go.",
      },
      { when: "One row in a batch conflicts", then: "The batch is retried row by row, so only that row is affected." },
      {
        when: "A trade arrives but is never saved",
        then: "Reconciliation compares what arrived with what was stored and flags anything missing for recovery.",
      },
    ],
  },
  {
    id: "payment-notifications",
    title: "One entry point for payment webhooks",
    company: "Visa",
    domain: "Payments",
    layers: ["Integration", "Messaging"],
    outcome:
      "Every payment provider's webhooks arrive through one service that checks them, routes them and keeps payment status in sync.",
    metric: { value: "2,500+ TPS", label: "of sustained webhook traffic" },
    results: ["Sustains 2,500+ TPS with at-least-once, idempotent delivery."],
    skills: [
      { id: "java" },
      { id: "spring-boot" },
      { id: "kafka", use: "Sits between receiving a webhook and processing it" },
      { id: "idempotency", use: "Handling the same webhook twice changes nothing" },
      { id: "event-driven", use: "Receiving and processing are separate steps" },
      { id: "microservices", use: "One receiver, plus a processor for each provider" },
    ],
    problem:
      "Each payment provider reports results through its own webhooks. They needed one entry point that could validate them, route them and keep up with the volume.",
    constraints: [
      "Sustain 2,500+ transactions per second.",
      "Delivery is at least once, so a repeat must be harmless.",
      "[PLACEHOLDER: one more hard limit, such as how fast a provider needs an answer]",
    ],
    diagram: {
      caption: "The receiver only checks and routes. Processing happens after Kafka, with one processor per provider.",
      nodes: [
        {
          id: "providers",
          label: "Payment providers",
          kind: "Upstream",
          external: true,
          at: [0, 0],
          detail: "Send a webhook whenever a payment's status changes.",
        },
        {
          id: "receiver",
          label: "Notification Receiver",
          kind: "Java service",
          at: [1, 0],
          detail: "The single entry point. Validates each webhook at the edge, then routes it by provider.",
        },
        {
          id: "kafka",
          label: "Kafka",
          kind: "Queue",
          at: [2, 0],
          detail: "Holds validated notifications until the right processor reads them.",
        },
        {
          id: "processors",
          label: "Notification processors",
          kind: "One per provider",
          at: [3, 0],
          detail: "Each handles one provider's notifications and applies a repeat only once.",
        },
        {
          id: "orchestrator",
          label: "AltPay Orchestrator",
          kind: "Java service",
          at: [3, 1],
          detail: "Holds the state of the payment. The processors keep it up to date.",
        },
      ],
      edges: [
        { from: "providers", to: "receiver", label: "webhooks" },
        { from: "receiver", to: "kafka", label: "once validated" },
        { from: "kafka", to: "processors", label: "by provider" },
        { from: "processors", to: "orchestrator", label: "payment status" },
      ],
    },
    decisions: [
      {
        question: "[PLACEHOLDER: a choice you had to make, such as one receiver or one per provider]",
        chosen: {
          name: "[PLACEHOLDER: what you picked]",
          gives: "[PLACEHOLDER: what it gave you]",
          costs: "[PLACEHOLDER: what it cost you]",
        },
        because: "[PLACEHOLDER: why, in one sentence]",
        alternatives: [
          {
            name: "[PLACEHOLDER: what you turned down]",
            gives: "[PLACEHOLDER: what it had going for it]",
            costs: "[PLACEHOLDER: why it lost]",
            wouldWinIf: "[PLACEHOLDER: what would have changed your mind]",
          },
        ],
      },
    ],
    failures: [
      { when: "The same webhook arrives twice", then: "Processing is idempotent, so the second one changes nothing." },
      { when: "[PLACEHOLDER: something else that can go wrong]", then: "[PLACEHOLDER: how the system copes]" },
    ],
  },
  {
    id: "order-recovery",
    title: "Getting open orders back after a restart",
    company: "Integral",
    domain: "FX trading",
    layers: ["Coordination", "Execution"],
    outcome:
      "After a restart or failover, a trading server rebuilds its live hedge orders from copies on the web servers instead of cancelling them all.",
    results: [
      "Live orders are rebuilt and checked after a restart, not thrown away.",
      "Open orders can be watched live over REST and WebSocket.",
    ],
    skills: [
      { id: "java" },
      { id: "spring-boot" },
      { id: "rabbitmq", use: "Sends every order change to every web server" },
      { id: "fix", use: "Asks the execution system which orders are still live" },
      { id: "rest", use: "Serves the live view of open orders, alongside WebSocket" },
      { id: "high-availability", use: "Lets another trading server take over with the orders intact" },
      { id: "idempotency", use: "Applying the same status answer twice changes nothing" },
    ],
    problem:
      "A trading server kept its open hedge orders only in memory. After a restart it couldn't know what was still live, so the safe move was to cancel everything.",
    constraints: [
      "No database write when an order changes.",
      "The execution system has the final say on what is still live.",
      "New hedges wait during recovery, so that wait needs a limit.",
    ],
    diagram: {
      caption: "The line around the outside is used only after a restart. Everything else is normal running.",
      nodes: [
        {
          id: "execution",
          label: "Execution system",
          kind: "Downstream",
          external: true,
          at: [0, 0.5],
          detail: "Works the orders. After a restart it is asked about each one, and its answer wins.",
        },
        {
          id: "trading",
          label: "Trading server",
          kind: "Java service",
          at: [1, 0.5],
          detail: "Places hedges and publishes every order change. After a restart it rebuilds its orders before placing new ones.",
        },
        {
          id: "events",
          label: "Order events",
          kind: "RabbitMQ",
          at: [2, 0.5],
          detail: "Each message holds the whole order and a version, so the newest copy always wins.",
        },
        {
          id: "web-a",
          label: "Web server A",
          kind: "In-memory copy",
          at: [3, 0],
          detail: "Keeps every open order in memory and serves the live view.",
        },
        {
          id: "web-b",
          label: "Web server B",
          kind: "In-memory copy",
          at: [3, 1],
          detail: "Keeps the same copy, so losing one web server doesn't matter.",
        },
      ],
      edges: [
        { from: "trading", to: "execution", label: "orders and fills", both: true },
        { from: "trading", to: "events", label: "every change" },
        { from: "events", to: "web-a", label: "full copy" },
        { from: "events", to: "web-b", label: "full copy" },
        { from: "web-a", to: "trading", label: "copy after a restart", route: "over" },
      ],
    },
    decisions: [
      {
        question: "How should a restarted server get its open orders back?",
        chosen: {
          name: "From copies on the web servers",
          gives: "No database write per order, and a live view of open orders comes with it.",
          costs: "At least one web server must hold a complete copy.",
        },
        because: "The execution system settles any doubt, so the copy only has to say which orders to ask about.",
        alternatives: [
          {
            name: "Cancel everything and start again",
            gives: "Always safe, and simple.",
            costs: "Every restart throws away orders that were still good.",
            wouldWinIf: "No complete copy arrives in time. It is still the fallback.",
          },
          {
            name: "Save every order to a database",
            gives: "Orders survive even if every server goes down at once.",
            costs: "A database write on every order change.",
            wouldWinIf: "Orders had to survive a full outage.",
          },
        ],
      },
    ],
    failures: [
      { when: "No web server has a complete copy", then: "The server falls back to cancelling every open order." },
      { when: "The copy missed a fill", then: "The execution system is asked about each order, and its answer wins." },
      {
        when: "A server that lost ownership keeps publishing",
        then: "Each takeover raises a number carried on every message, so an older owner is ignored.",
      },
      { when: "An answer never comes", then: "The wait is capped, and orders still unanswered are cancelled." },
    ],
  },
  {
    id: "position-hedging",
    title: "Hedging from live positions",
    company: "Integral",
    domain: "FX trading",
    layers: ["Execution"],
    outcome:
      "Client hedging works from one live source of positions, and a pluggable rule picks which exposure to hedge.",
    results: [
      "The service no longer keeps its own copy of every client's position.",
      "New ways to choose a position can be added without touching the rest.",
    ],
    skills: [
      { id: "java" },
      { id: "spring-boot" },
      { id: "idempotency", use: "Version checks stop a second order for the same request" },
      { id: "fault-tolerance", use: "Backs off after repeated failures, then tries again" },
    ],
    problem:
      "The hedging service worked out every client's position itself, repeating what a central position service already did. It could only hedge everything at once, not the exposure that mattered most.",
    constraints: [
      "Hedge from the position as it stands now.",
      "Losses in different currencies have to be comparable.",
      "One request must never place the same hedge twice.",
    ],
    diagram: {
      caption: "Positions are read when a request arrives, so there is no second copy to keep in step.",
      nodes: [
        {
          id: "request",
          label: "Hedge request",
          kind: "Upstream",
          external: true,
          at: [0, 0.5],
          detail: "Asks for one client to be hedged, for a single currency pair or for all of them.",
        },
        {
          id: "handler",
          label: "Hedge handler",
          kind: "Java service",
          at: [1, 0.5],
          detail: "Runs a request from start to finish. It is kept apart from the selection rule so each can be tested alone.",
        },
        {
          id: "positions",
          label: "Position service",
          kind: "Source of truth",
          external: true,
          at: [2, 0],
          detail: "Owns every position. It is asked when a request arrives and never copied.",
        },
        {
          id: "selection",
          label: "Selection strategy",
          kind: "Pluggable rule",
          at: [2, 1],
          detail: "Converts profit and loss into one currency, then ranks the positions.",
        },
        {
          id: "execution",
          label: "Execution system",
          kind: "Downstream",
          external: true,
          at: [3, 1],
          detail: "Places the hedge and reports the result.",
        },
      ],
      edges: [
        { from: "request", to: "handler", label: "hedge this client" },
        { from: "handler", to: "positions", label: "live positions", both: true },
        { from: "handler", to: "selection", label: "which one?" },
        { from: "selection", to: "execution", label: "chosen position" },
      ],
    },
    decisions: [
      {
        question: "Where should the hedging service get positions from?",
        chosen: {
          name: "Ask the position service on each request",
          gives: "One source of truth, and no positions to hold in memory.",
          costs: "Each request waits for a query, and the answer is a snapshot.",
        },
        because: "Keeping a second copy meant two systems doing the same calculation.",
        alternatives: [
          {
            name: "Keep a running copy from trades",
            gives: "Positions are already in memory when a request arrives.",
            costs: "It repeats the position service's work, and grows with every client and currency pair.",
            wouldWinIf: "Hedges had to fire on every trade instead of on request.",
          },
        ],
      },
    ],
    failures: [
      { when: "The same request arrives twice", then: "A version check stops the second order." },
      { when: "Orders keep failing", then: "The service waits, then tries again with a clean count." },
      { when: "A position has no current price", then: "It is left out of the ranking instead of being read as zero loss." },
    ],
  },
  {
    id: "altpay",
    title: "Orchestrating 150+ payment methods",
    company: "Visa",
    domain: "Payments",
    layers: ["Integration", "Messaging"],
    outcome:
      "One service checks a merchant's configuration and sends each payment securely to the right gateway, across 150+ payment methods.",
    metric: { value: "150+", label: "payment methods" },
    results: ["Supports 150+ payment methods.", "Saving data no longer sits inside the payment flow."],
    skills: [
      { id: "java" },
      { id: "spring-boot" },
      { id: "kafka", use: "Takes saving data out of the payment flow" },
      { id: "event-driven", use: "The redirect and the write happen separately" },
      { id: "microservices", use: "Runs as its own high-concurrency service" },
    ],
    problem:
      "Merchants needed many alternative payment methods behind one flow, each with configuration to check before a payment could go to a gateway.",
    constraints: [
      "Handle many payments at the same time.",
      "Saving data must not hold up the payment.",
      "[PLACEHOLDER: one more hard limit, such as a latency budget or a security rule]",
    ],
    diagram: {
      caption: "Saving goes through Kafka, so the redirect never waits for the database.",
      nodes: [
        {
          id: "merchant",
          label: "Merchant payment",
          kind: "Upstream",
          external: true,
          at: [0, 0.5],
          detail: "A payment that uses one of 150+ alternative methods.",
        },
        {
          id: "orchestrator",
          label: "AltPay Orchestrator",
          kind: "Java service",
          at: [1, 0.5],
          detail: "Checks the merchant's configuration, then redirects to the right gateway.",
        },
        {
          id: "gateways",
          label: "Payment gateways",
          kind: "Downstream",
          external: true,
          at: [2, 0],
          detail: "Take over once the payment has been redirected securely.",
        },
        {
          id: "kafka",
          label: "Kafka",
          kind: "Queue",
          at: [2, 1],
          detail: "Separates saving a payment from processing it.",
        },
        { id: "store", label: "Database", kind: "Storage", at: [3, 1], detail: "Written from Kafka, outside the payment flow." },
      ],
      edges: [
        { from: "merchant", to: "orchestrator", label: "payment" },
        { from: "orchestrator", to: "gateways", label: "secure redirect" },
        { from: "orchestrator", to: "kafka", label: "data to save" },
        { from: "kafka", to: "store", label: "writes" },
      ],
    },
    decisions: [
      {
        question: "[PLACEHOLDER: a choice you had to make, such as Kafka or writing to the database directly]",
        chosen: {
          name: "[PLACEHOLDER: what you picked]",
          gives: "[PLACEHOLDER: what it gave you]",
          costs: "[PLACEHOLDER: what it cost you]",
        },
        because: "[PLACEHOLDER: why, in one sentence]",
        alternatives: [
          {
            name: "[PLACEHOLDER: what you turned down]",
            gives: "[PLACEHOLDER: what it had going for it]",
            costs: "[PLACEHOLDER: why it lost]",
            wouldWinIf: "[PLACEHOLDER: what would have changed your mind]",
          },
        ],
      },
    ],
    failures: [{ when: "[PLACEHOLDER: something that can go wrong]", then: "[PLACEHOLDER: how the system copes]" }],
  },
  {
    id: "passive-hedging",
    title: "A venue model for passive hedging",
    company: "Integral",
    domain: "FX trading",
    layers: ["Execution", "Integration", "Configuration"],
    outcome:
      "New trading venues plug in with little code: each one is described as data, and its settings screen builds itself.",
    results: [
      "New venues plug in with minimal code.",
      "Each client gets its own venues, limits and FIX 4.4 session.",
    ],
    skills: [
      { id: "java" },
      { id: "spring-boot" },
      { id: "fix", use: "Runs a separate FIX 4.4 session for each client" },
      { id: "fault-tolerance", use: "Pauses when a venue keeps rejecting orders" },
    ],
    problem:
      "Passive hedging was built around a single venue with its own settings and rules. Each new venue would have meant writing all of that again.",
    constraints: [
      "Clients may only use the venues they are entitled to.",
      "Never hold more in the market than the risk needs.",
      "A resting order must not fill at a worse price than its limit.",
    ],
    diagram: {
      caption: "Adding a venue mostly means new entries in the catalog and the entitlements.",
      nodes: [
        {
          id: "catalog",
          label: "Venue catalog",
          kind: "Data",
          at: [0, 0],
          detail: "Describes what each venue needs. The settings screen is generated from the same data.",
        },
        {
          id: "entitlements",
          label: "Client entitlements",
          kind: "Data",
          at: [0, 1],
          detail: "Which venues each client may use, with feature flags to switch them on.",
        },
        {
          id: "engine",
          label: "Hedging engine",
          kind: "Java service",
          at: [1, 0.5],
          detail: "Applies the execution rules and keeps one resting order at a time, always inside its price limit.",
        },
        {
          id: "sessions",
          label: "Client sessions",
          kind: "FIX 4.4",
          at: [2, 0.5],
          detail: "One session per client, so clients' orders stay separate.",
        },
        {
          id: "execution",
          label: "Execution system",
          kind: "Downstream",
          external: true,
          at: [3, 0.5],
          detail: "Routes each order to its venue and reports the fills.",
        },
      ],
      edges: [
        { from: "catalog", to: "engine", label: "venue rules" },
        { from: "entitlements", to: "engine", label: "who can use it" },
        { from: "engine", to: "sessions", label: "resting orders" },
        { from: "sessions", to: "execution", label: "orders and fills", both: true },
      ],
    },
    decisions: [
      {
        question: "How should a new trading venue be added?",
        chosen: {
          name: "Describe venues as data",
          gives: "A new venue is mostly configuration, and its settings screen builds itself.",
          costs: "It takes more design up front, and mistakes show up at run time instead of compile time.",
        },
        because: "The second venue would have repeated the work in the engine and again in the screens.",
        alternatives: [
          {
            name: "Write each venue in code",
            gives: "Simple to follow, and checked by the compiler.",
            costs: "Every venue repeats the same work.",
            wouldWinIf: "There would only ever be one venue.",
          },
        ],
      },
      {
        question: "How should a resting order be resized?",
        chosen: {
          name: "Cancel, wait for confirmation, then place",
          gives: "There is never more in the market than the risk needs.",
          costs: "For a moment nothing is resting.",
        },
        because: "Being over-hedged is worse than missing the market for a moment.",
        alternatives: [
          {
            name: "Place the new order first",
            gives: "There is always an order in the market.",
            costs: "Both orders can fill, which over-hedges.",
            wouldWinIf: "Missing the market cost more than being briefly over-hedged.",
          },
        ],
      },
    ],
    failures: [
      { when: "A venue keeps rejecting orders", then: "Passive hedging pauses for a while instead of retrying without end." },
      {
        when: "The market moves against a resting order",
        then: "A limit set when the order was placed stops it from filling at a worse price.",
      },
    ],
  },
  {
    id: "merchant-onboarding",
    title: "Self-service merchant setup",
    company: "Visa",
    domain: "Payments",
    layers: ["Configuration"],
    outcome: "Merchants set up payment methods themselves in real time, which cut onboarding from days to 15 minutes.",
    metric: { value: "15 minutes", label: "to set up a merchant, down from days" },
    results: [
      "Onboarding setup went from days to 15 minutes, a 99% gain.",
      "Dispute workflows were automated the same way, with 100% regional compliance.",
      "Manual audit preparation was cut by 50%.",
    ],
    skills: [
      { id: "java" },
      { id: "spring-boot" },
      { id: "microservices", use: "One service holds the configuration, another tracks what is switched on" },
    ],
    problem:
      "Setting up a merchant's payment methods took days, and dispute handling and audit preparation were done by hand.",
    constraints: ["Changes take effect in real time.", "Every region's compliance rules must be met."],
    // To add the Architecture tab, copy a `diagram` block from another case study and edit it.
    decisions: [
      {
        question: "[PLACEHOLDER: a choice you had to make, such as one service or two]",
        chosen: {
          name: "[PLACEHOLDER: what you picked]",
          gives: "[PLACEHOLDER: what it gave you]",
          costs: "[PLACEHOLDER: what it cost you]",
        },
        because: "[PLACEHOLDER: why, in one sentence]",
        alternatives: [
          {
            name: "[PLACEHOLDER: what you turned down]",
            gives: "[PLACEHOLDER: what it had going for it]",
            costs: "[PLACEHOLDER: why it lost]",
            wouldWinIf: "[PLACEHOLDER: what would have changed your mind]",
          },
        ],
      },
    ],
    failures: [{ when: "[PLACEHOLDER: something that can go wrong]", then: "[PLACEHOLDER: how the system copes]" }],
  },
  {
    id: "drift-detection",
    title: "Catching stale risk settings",
    company: "Integral",
    domain: "FX trading",
    layers: ["Coordination", "Configuration"],
    outcome: "Servers notice on their own when their risk settings are out of date, and repair only what changed.",
    results: ["Stale settings are found and repaired automatically.", "Three separate checks cover for each other."],
    skills: [
      { id: "java" },
      { id: "spring-boot" },
      { id: "rabbitmq", use: "Carries change broadcasts and version checks" },
      { id: "consistency", use: "Every snapshot lists the versions it was built from" },
    ],
    problem:
      "Risk settings are cached on every web server. If one missed an update, it kept using old settings and nothing showed that it had.",
    constraints: [
      "It has to work even when the change message itself is lost.",
      "The checks run all the time, so they must be cheap.",
      "Repair only what is stale, not everything.",
    ],
    diagram: {
      caption: "Three separate signals reach every web server. If one is lost, the other two still catch the problem.",
      nodes: [
        {
          id: "saver",
          label: "Settings saved",
          kind: "Web server",
          at: [0, 0],
          detail: "The server where someone saves a setting broadcasts the change straight away.",
        },
        {
          id: "trading",
          label: "Trading server",
          kind: "Java service",
          at: [0, 1],
          detail: "Reports the version of every setting it is using, on a timer and with each snapshot.",
        },
        { id: "bus", label: "Messages", kind: "RabbitMQ", at: [1, 0.5], detail: "Delivers broadcasts and version lists to every web server." },
        {
          id: "web",
          label: "Every web server",
          kind: "Cached settings",
          at: [2, 0.5],
          detail: "Compares the versions it receives with its own. If they differ, something is stale.",
        },
        {
          id: "rebuild",
          label: "Targeted rebuild",
          kind: "Repair",
          at: [3, 0.5],
          detail: "Rebuilds only the affected settings. One server asks for it, with a cooldown between requests.",
        },
      ],
      edges: [
        { from: "saver", to: "bus", label: "on save" },
        { from: "trading", to: "bus", label: "on a timer" },
        { from: "bus", to: "web", label: "versions" },
        { from: "web", to: "rebuild", label: "if they differ" },
        { from: "trading", to: "web", label: "with each snapshot", route: "under" },
      ],
    },
    decisions: [
      {
        question: "How should a server find out its settings are stale?",
        chosen: {
          name: "Three overlapping checks",
          gives: "Fast when the message arrives, and self-healing when it doesn't.",
          costs: "More moving parts, and a steady trickle of version messages.",
        },
        because: "Each check covers a way the others can fail.",
        alternatives: [
          {
            name: "Broadcast changes only",
            gives: "Immediate, and almost free.",
            costs: "A lost message leaves a server wrong, with nothing to show it.",
            wouldWinIf: "Every message were guaranteed to arrive.",
          },
          {
            name: "Compare on a timer only",
            gives: "Catches everything in the end.",
            costs: "Servers use old settings until the next check.",
            wouldWinIf: "Settings rarely changed and a short delay did no harm.",
          },
        ],
      },
    ],
    failures: [
      { when: "A change message is lost", then: "The next version check finds the mismatch and rebuilds what is stale." },
      { when: "Every server notices at once", then: "Only one asks for the rebuild, and not again until a cooldown has passed." },
      { when: "A snapshot was built from old settings", then: "It lists the versions it used, so the server receiving it can tell." },
    ],
  },
  {
    id: "unified-gateway",
    title: "One gateway for every payment provider",
    company: "Visa",
    domain: "Payments",
    layers: ["Integration"],
    outcome: "Shared request and response templates replaced one-off provider code, so each new integration needs 40% less of it.",
    metric: { value: "40%", label: "less code per new integration" },
    results: ["New provider integrations need 40% less code."],
    skills: [
      { id: "java" },
      { id: "spring-boot" },
      { id: "microservices", use: "One service talks to every payment provider" },
    ],
    problem:
      "Each payment provider has its own request and response format, so every integration repeated the same work.",
    constraints: ["[PLACEHOLDER: a hard limit, such as providers you couldn't ask to change]"],
    diagram: {
      caption: "The templates translate between one internal format and each provider's own.",
      nodes: [
        {
          id: "services",
          label: "Payment services",
          kind: "Upstream",
          external: true,
          at: [0, 0],
          detail: "Call the gateway in one standard way, whichever provider is behind it.",
        },
        {
          id: "gateway",
          label: "Unified Gateway",
          kind: "Java service",
          at: [1, 0],
          detail: "Handles all communication with payment providers.",
        },
        {
          id: "templates",
          label: "Templates",
          kind: "Reusable steps",
          at: [1, 1],
          detail: "Change, check and enrich each request and response.",
        },
        {
          id: "providers",
          label: "Payment providers",
          kind: "Downstream",
          external: true,
          at: [2, 0],
          detail: "Each one receives requests in its own format.",
        },
      ],
      edges: [
        { from: "services", to: "gateway", label: "one format" },
        { from: "templates", to: "gateway", label: "applied to every call" },
        { from: "gateway", to: "providers", label: "their format", both: true },
      ],
    },
    decisions: [
      {
        question: "[PLACEHOLDER: a choice you had to make, such as shared templates or code per provider]",
        chosen: {
          name: "[PLACEHOLDER: what you picked]",
          gives: "[PLACEHOLDER: what it gave you]",
          costs: "[PLACEHOLDER: what it cost you]",
        },
        because: "[PLACEHOLDER: why, in one sentence]",
        alternatives: [
          {
            name: "[PLACEHOLDER: what you turned down]",
            gives: "[PLACEHOLDER: what it had going for it]",
            costs: "[PLACEHOLDER: why it lost]",
            wouldWinIf: "[PLACEHOLDER: what would have changed your mind]",
          },
        ],
      },
    ],
    failures: [{ when: "[PLACEHOLDER: something that can go wrong]", then: "[PLACEHOLDER: how the system copes]" }],
  },
];

/** A skill can be clicked once a case study or a role lists it. */
const skillGroups: SkillGroup[] = [
  {
    name: "Languages and frameworks",
    skills: [
      { id: "java", label: "Java" },
      { id: "spring-boot", label: "Spring Boot" },
      { id: "vertx", label: "Vert.x" },
      { id: "groovy", label: "Groovy" },
      { id: "sql", label: "SQL" },
      { id: "cpp", label: "C++" },
    ],
  },
  {
    name: "Distributed systems",
    skills: [
      { id: "helix", label: "Apache Helix" },
      { id: "zookeeper", label: "ZooKeeper" },
      { id: "disruptor", label: "LMAX Disruptor" },
      { id: "microservices", label: "Microservices" },
      { id: "event-driven", label: "Event-driven architecture" },
      { id: "high-availability", label: "High availability" },
      { id: "fault-tolerance", label: "Fault tolerance" },
      { id: "idempotency", label: "Idempotent processing" },
      { id: "consistency", label: "Data consistency" },
    ],
  },
  {
    name: "Data and messaging",
    skills: [
      { id: "kafka", label: "Kafka" },
      { id: "rabbitmq", label: "RabbitMQ" },
      { id: "fix", label: "FIX (QuickFIX/J)" },
      { id: "rest", label: "REST APIs" },
      { id: "mongodb", label: "MongoDB" },
      { id: "mysql", label: "MySQL" },
      { id: "redis", label: "Redis" },
      { id: "cassandra", label: "Cassandra" },
      { id: "hazelcast", label: "Hazelcast" },
    ],
  },
  {
    name: "Reliability and tooling",
    skills: [
      { id: "slos", label: "SLOs" },
      { id: "on-call", label: "On-call and incidents" },
      { id: "fault-injection", label: "Fault injection" },
      { id: "grafana", label: "Grafana" },
      { id: "prometheus", label: "Prometheus" },
      { id: "splunk", label: "Splunk" },
      { id: "kubernetes", label: "Kubernetes" },
      { id: "docker", label: "Docker" },
      { id: "jenkins", label: "Jenkins" },
      { id: "junit", label: "JUnit" },
      { id: "mockito", label: "Mockito" },
      { id: "spock", label: "Spock" },
    ],
  },
];

const roles: Role[] = [
  {
    title: "Senior Software Engineer",
    company: "Integral Development Corp.",
    place: "Bengaluru, India",
    period: "Dec 2025 – Present",
    scope:
      "Lead design and delivery for a 3–4 engineer squad on the FX risk and hedging platform, and mentor two engineers.",
    highlights: [
      "Built clustering and failover for 10K+ risk warehouses, removing all manual reconfiguration.",
      "Led position-driven hedging and a venue model that lets new trading venues plug in with little code.",
      "Built a fault-injection framework that cut integration testing from hours to minutes, backed by 250+ automated tests.",
      "Handle production on-call and incidents, with SLO tracking in Grafana and Prometheus.",
      "Supported the Java 17 upgrade, and delivered a multi-book risk dashboard, percentage-based take-profit and stop-loss controls, and log-reconciliation tools.",
    ],
    skills: [
      { id: "fault-injection", use: "Adds delays and exceptions while the system runs, to test recovery" },
      { id: "slos", use: "Tracks targets as part of production on-call" },
      { id: "on-call", use: "Handles production incidents on the risk platform" },
      { id: "grafana", use: "Dashboards for SLO tracking" },
      { id: "prometheus", use: "Metrics behind the SLO dashboards" },
      { id: "junit", use: "Part of a 250+ test suite" },
      { id: "mockito", use: "Part of a 250+ test suite" },
      { id: "spock", use: "Workflow tests for the risk platform" },
      { id: "groovy", use: "The language those workflow tests are written in" },
    ],
  },
  {
    title: "Software Engineer",
    company: "Visa",
    place: "Bengaluru, India",
    period: "Jun 2022 – Dec 2025",
    scope:
      "Built payment orchestration, provider gateways, webhooks and merchant onboarding. Ran 3–4 services in production and mentored four engineers.",
    highlights: [
      "Designed the move of CTP processors to the Payments 2.0 architecture, with a zero-downtime cutover, modular routing and faster new integrations.",
      "Added PayPal as a payment processor, working mainly in Vert.x and Kafka.",
      "Made payment components able to switch between Kafka clusters without interrupting other applications.",
      "Managed a Java 17 migration and closed 100+ security findings across 5 components.",
      "Owned Kubernetes and Docker deployments, plus on-call, for 3–4 payment services.",
    ],
    skills: [
      { id: "vertx", use: "Used to add PayPal as a payment processor" },
      { id: "kafka", use: "Components could switch clusters without interrupting other applications" },
      { id: "kubernetes", use: "Ran 3–4 payment services" },
      { id: "docker", use: "Packaged and deployed the same services" },
      { id: "on-call", use: "Covered 3–4 payment services in production" },
    ],
  },
  {
    title: "Software Engineer Intern",
    company: "Visa",
    place: "Bengaluru, India",
    period: "May 2021 – Jul 2021",
    scope: "Automated checks and SDK generation for a developer team.",
    highlights: [
      "Built a framework that turns custom rules into validators and runs them in Jenkins builds.",
      "Automated SDK generation for 6 platforms, saving 100 development days.",
    ],
    skills: [{ id: "jenkins", use: "Ran custom rule checks in every build" }],
  },
  {
    title: "B.E., Information Technology",
    company: "Netaji Subhas Institute of Technology (NSIT), Delhi",
    place: "Delhi, India",
    period: "Aug 2018 – May 2022",
    scope: "CGPA 8.39 out of 10.",
    highlights: [],
    skills: [],
  },
];

const notes: Note[] = [
  {
    kind: "Award",
    title: "Visa Star Award",
    where: "Visa",
    summary: "For cross-regional collaboration and high-impact delivery.",
  },
  {
    kind: "Award",
    title: "Exceptional Achievers Award",
    where: "Visa",
    summary: "For consistently delivering beyond expectations and meeting critical deadlines.",
  },
  {
    kind: "Award",
    title: "Hackathon finalist",
    where: "Company-wide challenge",
    summary: "Finished 9th out of 190 teams.",
  },
  {
    kind: "Design memo",
    title: "[PLACEHOLDER: title of a design memo you are allowed to share]",
    where: "[PLACEHOLDER: where it was published]",
    summary: "[PLACEHOLDER: the decision it argued for, in one sentence]",
  },
  {
    kind: "Talk",
    title: "[PLACEHOLDER: title of a talk]",
    where: "[PLACEHOLDER: event and date]",
    summary: "[PLACEHOLDER: what the audience learned, in one sentence]",
  },
];

const beyondWork: BeyondWork = {
  projects: [
    {
      name: "How a database works",
      summary: "Follow one SQL query through PostgreSQL, then play with simulators for joins, indexes, row versions and deadlocks.",
      url: "https://nikhil2580.github.io/How-Database-Works/",
      drawing: "btree",
    },
    {
      name: "Design Patterns",
      summary: "All 23 classic patterns, explained the way you'd say them out loud, each with a UML diagram and a short Java example.",
      url: "https://nikhil2580.github.io/design-patterns/",
      drawing: "uml",
    },
    {
      name: "Habit Wheel",
      summary: "A month of habits as one wheel, with a ring for each habit and a wedge for each day. Plain HTML, CSS and JavaScript.",
      url: "https://nikhil2580.github.io/habbit-wheel/",
      drawing: "wheel",
    },
  ],
  activities: [
    { name: "Badminton", icon: "shuttlecock" },
    { name: "Gym", icon: "dumbbell" },
    { name: "Cooking", icon: "pot" },
    { name: "Bike rides", icon: "bicycle" },
    { name: "Trekking", icon: "mountain" },
    { name: "Travelling", icon: "suitcase" },
  ],
};

export const portfolio: Portfolio = { profile, about, metrics, caseStudies, skillGroups, roles, notes, beyondWork };
