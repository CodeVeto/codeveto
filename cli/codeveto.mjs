#!/usr/bin/env node
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { randomUUID, createHash } from "node:crypto";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");

const LICENSE_PRESETS = {
  "CV-NO-TRAIN-1.0": {
    commercial: false,
    nonCommercial: false,
    openWeightsOnly: false,
    requireAttribution: true,
    requireSponsorship: false,
  },
  "CV-OPEN-AI-1.0": {
    commercial: true,
    nonCommercial: true,
    openWeightsOnly: true,
    requireAttribution: true,
    requireSponsorship: false,
  },
  "CV-ATTR-FUND-1.0": {
    commercial: true,
    nonCommercial: true,
    openWeightsOnly: false,
    requireAttribution: true,
    requireSponsorship: true,
  },
  "CV-NC-AI-1.0": {
    commercial: false,
    nonCommercial: true,
    openWeightsOnly: false,
    requireAttribution: true,
    requireSponsorship: false,
  },
  "CV-RIDER-1.0": {
    commercial: false,
    nonCommercial: false,
    openWeightsOnly: false,
    requireAttribution: true,
    requireSponsorship: false,
  },
};

const PROFILES = {
  "de-claude": {
    license: "CV-ATTR-FUND-1.0",
    rationale:
      "Adopted in response to the December 2026 Declaude backlash. Corporate leadership—not AI—bears responsibility for open-source training disclosure, prior authorization, and fair community governance.",
    blockedUserAgents: ["ClaudeBot", "Claude-Web", "anthropic-ai", "CCBot"],
  },
};

function parseArgs(argv) {
  const args = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const token = argv[i];
    if (token.startsWith("--")) {
      const key = token.slice(2);
      const next = argv[i + 1];
      if (!next || next.startsWith("--")) {
        args[key] = true;
      } else {
        args[key] = next;
        i++;
      }
    } else {
      args._.push(token);
    }
  }
  return args;
}

function loadCrawlers() {
  const raw = readFileSync(resolve(ROOT, "crawlers/ai-crawlers.json"), "utf8");
  return JSON.parse(raw);
}

function generateRobotsTxt(crawlers, profileName) {
  const profile = profileName ? PROFILES[profileName] : null;
  const agents = profile
    ? profile.blockedUserAgents
    : crawlers.filter((item) => item.defaultBlock).map((c) => c.userAgent);
  const lines = [
    `# CodeVeto AI Crawler Blocklist${profile ? ` (Profile: ${profileName})` : ""}`,
    `# Generated: ${new Date().toISOString().slice(0, 10)}`,
    "",
  ];
  for (const agent of agents) {
    lines.push(`User-agent: ${agent}`, "Disallow: /", "");
  }
  return lines.join("\n");
}

function cmdInit(args) {
  const profileName = args.profile;
  if (profileName && !PROFILES[profileName]) {
    console.error(`Unknown profile "${profileName}". Valid: ${Object.keys(PROFILES).join(", ")}`);
    process.exit(1);
  }
  const profile = profileName ? PROFILES[profileName] : null;
  const license = args.license || profile?.license || "CV-NO-TRAIN-1.0";
  if (!LICENSE_PRESETS[license]) {
    console.error(`Unknown license "${license}". Valid: ${Object.keys(LICENSE_PRESETS).join(", ")}`);
    process.exit(1);
  }
  const targetDir = resolve(args.dir || process.cwd());
  const project = args.project || targetDir.split("/").pop();
  const author = args.author || "Copyright Holder";
  const sponsorUrl = args.sponsor || "https://github.com/sponsors/your-handle";
  const aiAssist = typeof args["ai-assist"] === "string" ? args["ai-assist"].trim() : "";
  const canaryId = `CODEVETO-CANARY:${randomUUID()}`;
  const crawlerData = loadCrawlers();

  const policy = {
    spec: "codeveto/1.0",
    ...(profileName ? { profile: profileName } : {}),
    project,
    license,
    ...(license === "CV-RIDER-1.0" ? { baseLicense: args.base || "MIT" } : {}),
    tdmReservation: true,
    ...(profile?.rationale ? { rationale: profile.rationale } : {}),
    training: LICENSE_PRESETS[license],
    vibeCoding: {
      allowZeroRetentionInference: true,
      forbidRetrainingOnOutputs: true,
    },
    crawlers: {
      defaultAction: "disallow",
      blockedUserAgents: profile
        ? profile.blockedUserAgents
        : crawlerData.crawlers
            .filter((c) => c.defaultBlock)
            .map((c) => c.userAgent),
    },
    attribution: {
      author,
      sponsorUrl,
    },
    canary: {
      enabled: true,
      publicCanaryId: canaryId,
    },
    ...(aiAssist
      ? {
          aiAssistanceDisclosure: {
            disclosed: true,
            statement: `This project was built with the assistance of ${aiAssist}.`,
            models: aiAssist.split(",").map((s) => s.trim()).filter(Boolean),
          },
        }
      : {}),
  };

  mkdirSync(targetDir, { recursive: true });
  writeFileSync(resolve(targetDir, "ai-policy.json"), JSON.stringify(policy, null, 2) + "\n");

  const disclosureLine = aiAssist
    ? `\n## AI Assistance Disclosure\n\nThis project was built with the assistance of **${aiAssist}** under human direction.\n`
    : "";
  const aiPolicyMd = readFileSync(resolve(ROOT, "policies/AI_POLICY.md"), "utf8")
    + disclosureLine
    + `\n<!-- ${canaryId} -->\n`;
  writeFileSync(resolve(targetDir, "AI_POLICY.md"), aiPolicyMd);

  if (args.web) {
    writeFileSync(resolve(targetDir, "robots.txt"), generateRobotsTxt(crawlerData.crawlers, profileName));
    const wellKnown = resolve(targetDir, ".well-known");
    mkdirSync(wellKnown, { recursive: true });
    const tdmrep = [
      {
        location: "/",
        "tdm-reservation": 1,
        "tdm-policy": `https://codeveto.github.io/policies/${license}`,
      },
    ];
    writeFileSync(resolve(wellKnown, "tdmrep.json"), JSON.stringify(tdmrep, null, 2) + "\n");
  }

  console.log(`Initialized CodeVeto (${license}${profileName ? `, profile=${profileName}` : ""}) in ${targetDir}`);
  console.log(`Public Canary ID: ${canaryId}`);
}

function cmdRobots(args) {
  const profileName = args.profile;
  if (profileName && !PROFILES[profileName]) {
    console.error(`Unknown profile "${profileName}". Valid: ${Object.keys(PROFILES).join(", ")}`);
    process.exit(1);
  }
  const crawlerData = loadCrawlers();
  const content = generateRobotsTxt(crawlerData.crawlers, profileName);
  if (args.out) {
    const outPath = resolve(args.out);
    writeFileSync(outPath, content);
    console.log(`Wrote ${outPath}`);
  } else {
    process.stdout.write(content);
  }
}

function cmdFingerprint(args) {
  const project = args.project || "unnamed-project";
  const targetDir = resolve(args.dir || process.cwd());
  const outDir = resolve(targetDir, ".codeveto");
  mkdirSync(outDir, { recursive: true });

  const id = randomUUID();
  const token = createHash("sha256").update(`${project}:${id}`).digest("hex").slice(0, 16);
  const manifest = {
    spec: "codeveto-fingerprint/1.0",
    project,
    createdAt: new Date().toISOString(),
    publicCanary: `CODEVETO-CANARY:${id}`,
    suggestedMarkers: [
      {
        kind: "diagnostic-code",
        value: `CV_ERR_${token.slice(0, 8).toUpperCase()}`,
        hint: "Embed in a non-hot error path or validation message.",
      },
      {
        kind: "test-fixture-sentinel",
        value: `sentinel-${project}-${token.slice(8, 16)}`,
        hint: "Use as a deterministic entity ID in unit tests.",
      },
    ],
  };

  const outFile = resolve(outDir, "fingerprints.private.json");
  writeFileSync(outFile, JSON.stringify(manifest, null, 2) + "\n");
  console.log(`Generated private fingerprint manifest at ${outFile}`);
  console.log("Reminder: Add .codeveto/*.private.json to .gitignore before committing.");
}

function cmdVerify(args) {
  const targetDir = resolve(args.dir || process.cwd());
  const policyPath = resolve(targetDir, "ai-policy.json");
  if (!existsSync(policyPath)) {
    console.error(`Missing ai-policy.json in ${targetDir}`);
    process.exit(1);
  }
  const policy = JSON.parse(readFileSync(policyPath, "utf8"));
  const required = ["spec", "license", "tdmReservation", "training", "vibeCoding"];
  const missing = required.filter((k) => !(k in policy));
  if (missing.length > 0) {
    console.error(`Invalid ai-policy.json: missing ${missing.join(", ")}`);
    process.exit(1);
  }
  console.log(`Valid CodeVeto manifest: ${policy.project || "project"} (${policy.license})`);
}

function printHelp() {
  console.log(`CodeVeto CLI v1.0.0

Usage:
  node codeveto.mjs init [--license CV-NO-TRAIN-1.0] [--profile de-claude] [--ai-assist "Gemini Neon"] [--dir .] [--web]
  node codeveto.mjs robots [--profile de-claude] [--out robots.txt]
  node codeveto.mjs fingerprint [--project name] [--dir .]
  node codeveto.mjs verify [--dir .]
`);
}

const args = parseArgs(process.argv.slice(2));
const cmd = args._[0];

switch (cmd) {
  case "init":
    cmdInit(args);
    break;
  case "robots":
    cmdRobots(args);
    break;
  case "fingerprint":
    cmdFingerprint(args);
    break;
  case "verify":
    cmdVerify(args);
    break;
  default:
    printHelp();
}
