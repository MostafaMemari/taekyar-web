import { spawn } from "node:child_process";

const attempts = readPositiveInteger(process.env.BUILD_DATABASE_ATTEMPTS, 5);
const initialDelayMs = readPositiveInteger(process.env.BUILD_DATABASE_RETRY_DELAY_MS, 2000);
const npxCommand = process.platform === "win32" ? "npx.cmd" : "npx";

const steps = [
  {
    name: "Prisma migrate deploy",
    command: npxCommand,
    args: ["prisma", "migrate", "deploy"],
  },
  {
    name: "Reference seed",
    command: process.execPath,
    args: ["prisma/seed-techniques.ts"],
  },
];

try {
  for (const step of steps) {
    await runWithRetry(step);
  }
} catch (error) {
  console.error(`[build-database] ${error instanceof Error ? error.message : String(error)}`);
}

function readPositiveInteger(value, fallback) {
  const parsed = Number.parseInt(value ?? "", 10);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : fallback;
}

async function runWithRetry(step) {
  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    console.log(`[build-database] ${step.name}: attempt ${attempt}/${attempts}`);
    const result = await run(step);

    if (result.code === 0) {
      console.log(`[build-database] ${step.name}: completed`);
      return;
    }

    const reason = result.error
      ? result.error.message
      : `exit code ${result.code ?? "unknown"}${result.signal ? `, signal ${result.signal}` : ""}`;
    console.error(`[build-database] ${step.name}: failed (${reason})`);

    if (attempt === attempts) {
      process.exitCode = result.code && result.code > 0 ? result.code : 1;
      throw new Error(`${step.name} failed after ${attempts} attempts`);
    }

    const delayMs = initialDelayMs * 2 ** (attempt - 1);
    console.log(`[build-database] ${step.name}: retrying in ${delayMs / 1000}s`);
    await new Promise((resolve) => setTimeout(resolve, delayMs));
  }
}

function run(step) {
  return new Promise((resolve) => {
    const child = spawn(step.command, step.args, {
      env: process.env,
      stdio: "inherit",
    });

    child.on("error", (error) => resolve({ code: null, signal: null, error }));
    child.on("close", (code, signal) => resolve({ code, signal, error: null }));
  });
}
