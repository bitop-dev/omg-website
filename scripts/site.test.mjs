import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import ts from "typescript";

const root = new URL("../", import.meta.url);
const read = (path) => readFileSync(new URL(path, root), "utf8");
const { outputText } = ts.transpileModule(read("lib/site.ts"), {
  compilerOptions: { module: ts.ModuleKind.ESNext },
});
const { site } = await import(`data:text/javascript;base64,${Buffer.from(outputText).toString("base64")}`);

test("current source and release links use the transferred repositories", () => {
  assert.equal(site.repoUrl, "https://github.com/bitop-dev/open-model-gateway");
  assert.equal(site.websiteRepoUrl, "https://github.com/bitop-dev/omg-website");
  assert.equal(site.currentImageRepository, "ghcr.io/bitop-dev/open-model-gateway");
  for (const key of [
    "releaseNotesUrl", "releasesUrl", "changelogUrl", "upgradeNotesUrl", "licenseUrl",
    "securityUrl", "roadmapUrl", "stagingUrl", "operationsUrl", "kubernetesUrl",
    "composeUrl", "inferenceOpenApiUrl",
  ]) {
    assert.ok(site[key].startsWith(`${site.repoUrl}/`), `${key} uses the current source repository`);
  }
});

test("the featured v0.22.0 image and signature are the organization's", () => {
  assert.equal(site.version, "v0.22.0");
  assert.equal(site.releaseDate, "2026-12-01");
  assert.equal(site.previousVersion, "v0.10.0");
  assert.equal(site.upgradeNotesUrl, `${site.repoUrl}/blob/v0.22.0/docs/releases/v0.22.0.md#upgrade`);
  assert.equal(site.docsReleaseUrl, "https://docs.omg.bitop.dev/docs/releases/v0-22-0");
  // From the GitHub release's open-model-gateway-v0.22.0.digest.txt asset.
  assert.deepEqual(site.image, {
    repository: "ghcr.io/bitop-dev/open-model-gateway",
    tag: "v0.22.0",
    digest: "sha256:01ced072cf808d902ab7c43035a62fe5a5d0bccfbaa3b5026889e2ea34348f19",
    ref: "ghcr.io/bitop-dev/open-model-gateway:v0.22.0@sha256:01ced072cf808d902ab7c43035a62fe5a5d0bccfbaa3b5026889e2ea34348f19",
    cosignIdentity: "https://github.com/bitop-dev/open-model-gateway/.github/workflows/image.yml@refs/tags/v0.22.0",
    cosignIssuer: "https://token.actions.githubusercontent.com",
  });
  assert.equal(site.image.repository, site.currentImageRepository);
});

test("no page source names the pre-transfer image path or signing identity", () => {
  for (const path of ["lib/site.ts", "app/page.tsx", "app/layout.tsx", "README.md"]) {
    assert.ok(!read(path).includes("ncecere/open-model-gateway"), `${path} names the old path`);
  }
});

test("website publishing and OCI source metadata target the new organization", () => {
  const workflow = read(".github/workflows/publish.yaml");
  assert.ok(workflow.includes("ghcr.io/bitop-dev/omg-website:${{ github.sha }}"));
  assert.ok(workflow.includes("ghcr.io/bitop-dev/omg-website:latest"));
  assert.ok(!workflow.includes("ghcr.io/ncecere/"));
  assert.ok(workflow.includes("if: github.event_name != 'pull_request' && github.ref == 'refs/heads/main'"));
  assert.ok(workflow.includes("platforms: linux/amd64,linux/arm64"));
  assert.ok(read("Dockerfile").includes('org.opencontainers.image.source="https://github.com/bitop-dev/omg-website"'));
});
