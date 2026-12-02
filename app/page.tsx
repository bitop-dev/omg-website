import type { ReactNode } from "react";
import { ArrowRight, BookOpen, EyeOff, Github, Key, Layers, Scale, Server, Shield, Wallet } from "@/components/icons";
import { Screenshot, type SlotName } from "@/components/Screenshot";
import { ButtonLink, CheckList, CodeBlock, Eyebrow, Note, SectionHeading, Strong, TextLink } from "@/components/ui";
import { site } from "@/lib/site";

/*
 * Every claim here is checked against Open Model Gateway v0.22.0 (tag v0.22.0 of
 * github.com/bitop-dev/open-model-gateway): README.md, CHANGELOG.md,
 * docs/roadmap.md, docs/architecture.md, docs/kubernetes.md, docs/operations.md,
 * docs/protocol-matrix.md, docs/guardrails-design.md, docs/threat-model.md,
 * docs/releases/v0.10.1.md to v0.22.0.md, and the feature docs in docs/, with UI
 * names from apps/web/src. Keep it that way: shipped behaviour only, and planned
 * work only as planned (docs/roadmap.md). No capacity or throughput numbers
 * belong on this page: there is no certified capacity number (docs/roadmap.md,
 * "certified capacity (#132/#149)" under still not delivered).
 */

export default function Home() {
  return (
    <>
      <Hero />
      <Problem />
      <HowItWorks />
      <Features />
      <Operations />
      <Screenshots />
      <WhatsNew />
      <SelfHost />
      <OpenSource />
    </>
  );
}

/* ---------------------------------------------------------------- Hero */

const heroExample = `import os
from openai import OpenAI

client = OpenAI(
    base_url="https://gateway.example.edu/v1",
    api_key=os.environ["GATEWAY_KEY"],  # a workspace key
)

reply = client.chat.completions.create(
    model="campus/chat",  # a model from your catalog
    max_completion_tokens=512,
    messages=[{"role": "user", "content": "Hello"}],
)`;

function Hero() {
  return (
    <section aria-labelledby="hero-title" className="hero-glow relative overflow-hidden border-b border-brand-border">
      <div className="container-page grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-[1.05fr_1fr] lg:py-24">
        <div className="min-w-0">
          <a
            href={site.releaseNotesUrl}
            className="inline-flex max-w-full items-center gap-2 rounded-full border border-brand-border-emphasis bg-brand-surface px-3 py-1 text-xs font-medium text-brand-muted hover:text-brand-text"
          >
            <span className="rounded-full bg-brand-primary-subtle px-2 py-0.5 text-brand-primary-subtle-text">{site.version}</span>
            <span>Open source, MIT licensed</span>
            <ArrowRight className="size-3.5 shrink-0" />
          </a>
          <p className="mt-6 text-base font-semibold text-brand-text">{site.name}</p>
          <h1 id="hero-title" className="mt-2 text-4xl font-semibold tracking-tight text-brand-text sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]">
            One governed API for every AI model
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-brand-muted">
            Open Model Gateway ({site.shortName}) puts your cloud providers and self-hosted models behind one
            OpenAI- and Anthropic-compatible API, with the workspaces, budgets, sign-in and audit trail your
            organisation needs.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={site.docsUrl}>
              <BookOpen className="size-4" />
              Read the docs
            </ButtonLink>
            <ButtonLink href={site.repoUrl} variant="secondary">
              <Github className="size-4" />
              View on GitHub
            </ButtonLink>
          </div>
          <p className="mt-6 max-w-xl text-sm text-brand-subtle">
            Built for IT and platform teams at universities, research organisations and companies that run AI for many
            people and have to answer for who used what, and what it cost.
          </p>
        </div>
        <div className="min-w-0">
          <CodeBlock label="Your existing OpenAI SDK, pointed at the gateway">{heroExample}</CodeBlock>
          <p className="mt-3 text-sm text-brand-muted">
            The key decides the workspace, the models and the limits. Nothing in the request can pick another
            workspace.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------- The problem */

const problems: { icon: ReactNode; title: string; body: string }[] = [
  {
    icon: <Key className="size-5" />,
    title: "Keys everywhere",
    body: "Provider keys sit in scripts, notebooks and shared vaults. Nobody can say who holds one, or take it back from one person without breaking everyone else.",
  },
  {
    icon: <Wallet className="size-5" />,
    title: "Costs nobody can see",
    body: "Each provider sends its own bill after the fact. Splitting it by team, project or person is guesswork, and nothing stops a runaway script before the month ends.",
  },
  {
    icon: <Shield className="size-5" />,
    title: "No governance",
    body: "There is no one place to decide which models a group may use, how much, under which sign-in, or to see afterwards what happened.",
  },
];

function Problem() {
  return (
    <section aria-labelledby="problem-title" className="py-20 sm:py-24">
      <div className="container-page">
        <SectionHeading id="problem-title" eyebrow="The problem" title="AI use grows faster than the controls around it">
          <p>
            Every team wants a different model from a different provider, and some run their own. Without a gateway,
            each of them is a separate account, a separate bill and a separate set of keys.
          </p>
        </SectionHeading>
        <ul className="mt-12 grid gap-4 md:grid-cols-3">
          {problems.map((p) => (
            <li key={p.title} className="rounded-card border border-brand-border bg-brand-surface p-6">
              <span className="flex size-9 items-center justify-center rounded-md bg-brand-primary-subtle text-brand-primary-subtle-text">
                {p.icon}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-brand-text">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-muted">{p.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* --------------------------------------------------------- How it works */

function Chip({ children }: { children: ReactNode }) {
  return (
    <li className="rounded-control border border-brand-border-emphasis bg-brand-surface px-3 py-2 text-sm font-medium text-brand-text">
      {children}
    </li>
  );
}

/** Points right on wide screens, down when the diagram stacks. Decorative. */
function FlowArrow() {
  return (
    <div aria-hidden="true" className="flex items-center justify-center text-brand-subtle">
      <svg viewBox="0 0 24 24" className="size-6 rotate-90 lg:rotate-0" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" focusable="false">
        <path d="M4 12h16M14 6l6 6-6 6" />
      </svg>
    </div>
  );
}

const gatewaySteps: { title: string; body: string }[] = [
  { title: "Identify", body: "The API key names one workspace. Revoked, expired or orphaned keys stop here." },
  { title: "Authorise", body: "The model must be in the workspace's catalog and allowed for this key." },
  { title: "Check", body: "Guardrails, if set, look for secrets, personal data and your own patterns; a blocked request reserves nothing." },
  { title: "Reserve", body: "Every applicable limit and budget is checked, and the worst-case cost is held." },
  { title: "Route", body: "Priority, weight and residency pick the deployment; fallbacks only if you allow them." },
  { title: "Settle", body: "The provider's reported usage is priced exactly. Unknown usage keeps its hold." },
];

function HowItWorks() {
  return (
    <section id="how-it-works" aria-labelledby="how-title" className="scroll-mt-16 border-t border-brand-border bg-brand-surface-sunken py-20 sm:py-24">
      <div className="container-page">
        <SectionHeading id="how-title" eyebrow="How it works" title="One API in front, every model behind it">
          <p>
            Applications call one endpoint with one kind of key. The gateway decides whether the request may run,
            where it goes and what it cost, and keeps the record.
          </p>
        </SectionHeading>

        <figure className="mt-12">
          <div className="grid items-stretch gap-4 lg:grid-cols-[1fr_auto_1.5fr_auto_1fr]">
            <div className="rounded-card border border-brand-border bg-brand-surface p-5">
              <p className="text-sm font-semibold text-brand-subtle">Your apps and people</p>
              <ul className="mt-4 space-y-2">
                <Chip>OpenAI SDKs</Chip>
                <Chip>Anthropic SDKs</Chip>
                <Chip>Any HTTP client</Chip>
                <Chip>The dashboard, with SSO</Chip>
              </ul>
            </div>

            <FlowArrow />

            <div className="rounded-card border-2 border-brand-primary bg-brand-surface p-5 shadow-brand-2">
              <p className="text-sm font-semibold text-brand-text">{site.name}</p>
              <ol className="mt-4 space-y-3">
                {gatewaySteps.map((s, i) => (
                  <li key={s.title} className="flex gap-3">
                    <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-primary-subtle text-xs font-semibold text-brand-primary-subtle-text">
                      {i + 1}
                    </span>
                    <span className="text-sm text-brand-muted">
                      <Strong>{s.title}.</Strong> {s.body}
                    </span>
                  </li>
                ))}
              </ol>
              <p className="mt-4 border-t border-brand-border pt-3 text-xs text-brand-subtle">
                State in PostgreSQL · files in an encrypted store
              </p>
            </div>

            <FlowArrow />

            <div className="grid gap-4">
              <div className="rounded-card border border-brand-border bg-brand-surface p-5">
                <p className="text-sm font-semibold text-brand-subtle">Cloud providers</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  <Chip>OpenAI</Chip>
                  <Chip>Anthropic</Chip>
                  <Chip>AWS Bedrock</Chip>
                  <Chip>OpenRouter</Chip>
                </ul>
              </div>
              <div className="rounded-card border border-brand-border bg-brand-surface p-5">
                <p className="text-sm font-semibold text-brand-subtle">Self-hosted models</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  <Chip>vLLM</Chip>
                  <Chip>SGLang</Chip>
                  <Chip>Ollama</Chip>
                  <Chip>OpenAI-compatible</Chip>
                </ul>
              </div>
            </div>
          </div>
          <figcaption className="mt-4 text-sm text-brand-muted">
            Every request takes the same path. Provider credentials stay on the server; the caller&apos;s key is never
            sent upstream.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ Features */

function FeatureCard({
  id,
  icon,
  eyebrow,
  title,
  lead,
  bullets,
  note,
  wide = false,
}: {
  id: string;
  icon?: ReactNode;
  eyebrow: string;
  title: string;
  lead: ReactNode;
  bullets: ReactNode[];
  note?: ReactNode;
  wide?: boolean;
}) {
  return (
    <article
      aria-labelledby={id}
      className={`flex min-w-0 flex-col rounded-card border border-brand-border bg-brand-surface p-6 sm:p-8 ${wide ? "lg:col-span-2" : ""}`}
    >
      <div className="flex items-center gap-3">
        {icon ? (
          <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-brand-primary-subtle text-brand-primary-subtle-text">
            {icon}
          </span>
        ) : null}
        <Eyebrow>{eyebrow}</Eyebrow>
      </div>
      <h3 id={id} className="mt-3 text-xl font-semibold tracking-tight text-brand-text sm:text-2xl">
        {title}
      </h3>
      <div className="mt-3 space-y-3 leading-relaxed text-brand-muted">{lead}</div>
      <CheckList items={bullets} columns={wide} />
      {note ? <Note>{note}</Note> : null}
    </article>
  );
}

const endpoints: { path: string; what: string }[] = [
  { path: "/v1/chat/completions", what: "Chat, with streaming and function tools" },
  { path: "/v1/responses", what: "Responses, stateless" },
  { path: "/v1/messages", what: "Anthropic Messages, and token counting" },
  { path: "/v1/embeddings", what: "Embeddings" },
  { path: "/v1/images/*", what: "Image generation and edits" },
  { path: "/v1/videos", what: "Video generation, stored by the gateway" },
  { path: "/v1/audio/*", what: "Transcription and speech" },
  { path: "/v1/realtime", what: "Realtime audio over WebSocket" },
  { path: "/v1/files", what: "Files, encrypted at rest" },
  { path: "/v1/batches", what: "Batches, for any model" },
  { path: "/v1/rerank", what: "Rerank" },
  { path: "/v1/systemone", what: "System One, for classification" },
];

function Features() {
  return (
    <section id="features" aria-labelledby="features-title" className="scroll-mt-16 border-t border-brand-border py-20 sm:py-24">
      <div className="container-page">
        <SectionHeading id="features-title" eyebrow="Features" title="Everything a platform team needs between people and models">
          <p>
            {site.shortName} is one installation for one organisation. Workspaces are the security boundary;
            platform administrators set the rules, and workspace administrators work within them.
          </p>
        </SectionHeading>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {/* APIs: README "Inference and accounting", docs/protocol-matrix.md, realtime.md, files-api.md, batches.md */}
          <article aria-labelledby="feature-apis" className="flex min-w-0 flex-col rounded-card border border-brand-border bg-brand-surface p-6 sm:p-8 lg:col-span-2">
            <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-12">
              <div className="min-w-0">
                <Eyebrow>APIs</Eyebrow>
                <h3 id="feature-apis" className="mt-3 text-xl font-semibold tracking-tight text-brand-text sm:text-2xl">
                  OpenAI and Anthropic compatible, with images, video, files and batches
                </h3>
                <div className="mt-3 space-y-3 leading-relaxed text-brand-muted">
                  <p>
                    Keep the SDKs your developers already use. Change the base URL and the key; the gateway speaks
                    each protocol natively. Every public route is listed in a checked-in inventory, and every route
                    an official OpenAI or Anthropic SDK covers is run through those SDKs in CI.
                  </p>
                </div>
                <CheckList
                  items={[
                    <>
                      <Strong>Streaming everywhere it matters:</Strong> Chat Completions, Responses and Anthropic
                      Messages send text to the client as the model writes it.
                    </>,
                    <>
                      <Strong>Images in, images out:</Strong> base64 images on Chat Completions, Responses and
                      Messages for routes you enable, uploaded images, PDFs and text files referenced by{" "}
                      <code>file_id</code>, and image edits on OpenAI image models.
                    </>,
                    <>
                      <Strong>Video</Strong> on servers of the OpenAI video contract and on OpenRouter, with finished
                      videos stored encrypted by the gateway. <Strong>Realtime audio</Strong> sessions over WebSocket,
                      with the budget reserved and settled per response.
                    </>,
                    <>
                      <Strong>Batches for any model:</Strong> on the provider&apos;s own batch API for OpenAI and
                      Anthropic, otherwise run line by line by the gateway, each line with its own reservation. Inputs
                      are checked first, with a report by line number.
                    </>,
                    <>
                      <Strong>Claude Code</Strong> works through <code>/v1/messages</code> on Anthropic,
                      OpenAI-style and self-hosted routes, including its mid-conversation system messages, prompt
                      caching, thinking, images and token counting, within a documented subset.
                    </>,
                    <>
                      <Strong>Anything unsupported fails clearly.</Strong> Options the gateway can&apos;t honour are
                      rejected; the few it drops by design are listed in the protocol matrix.
                    </>,
                  ]}
                />
                <Note>
                  Each endpoint supports a documented subset of its protocol, published as an{" "}
                  <TextLink href={site.inferenceOpenApiUrl}>OpenAPI 3.1 contract</TextLink> that is checked against
                  the gateway itself, and an SDK inventory says what happens to every field the official SDKs
                  document. Responses and translated Messages stream text as it&apos;s generated, but deliver tool
                  calls whole, after the text. Image URLs and audio input are refused. Bedrock refuses the thinking
                  controls and cache hints Claude Code sends by default, and no certified Claude Code run has been
                  done.
                </Note>
              </div>
              <div className="min-w-0 self-start overflow-x-auto rounded-card border border-brand-border-emphasis bg-brand-surface-sunken">
                <table className="w-full text-left text-sm">
                  <caption className="sr-only">Inference endpoints</caption>
                  <thead>
                    <tr className="border-b border-brand-border text-xs text-brand-subtle">
                      <th scope="col" className="py-2 pr-2 pl-3 font-medium sm:pr-3 sm:pl-4">
                        Endpoint
                      </th>
                      <th scope="col" className="py-2 pr-3 pl-2 font-medium sm:pr-4 sm:pl-3">
                        For
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {endpoints.map((e) => (
                      <tr key={e.path} className="border-b border-brand-border last:border-0">
                        <td className="py-2 pr-2 pl-3 font-mono sm:pr-3 sm:pl-4 text-xs whitespace-nowrap text-brand-text sm:text-[0.8125rem]">{e.path}</td>
                        <td className="py-2 pr-3 pl-2 text-brand-muted sm:pr-4 sm:pl-3">{e.what}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </article>

          {/* Providers: docs/provider-adapters.md, routing.md, bedrock.md */}
          <FeatureCard
            id="feature-providers"
            icon={<Server className="size-5" />}
            eyebrow="Providers and routing"
            title="Cloud providers and your own GPUs, side by side"
            lead={
              <p>
                Connect OpenAI, Anthropic, AWS Bedrock and OpenRouter, and self-hosted vLLM, SGLang, Ollama or other
                OpenAI-compatible servers. One model name can route to several deployments.
              </p>
            }
            bullets={[
              <>
                <Strong>Bedrock</Strong> with the server&apos;s AWS identity, a named profile or an assumed role.
                <Strong> OpenRouter</Strong> with data collection denied unless you allow it.
              </>,
              <>
                <Strong>Self-hosted endpoints</Strong> must be approved in server configuration, pinned to fixed
                addresses, with redirects and proxies off.
              </>,
              <>
                <Strong>Routing</Strong> by priority and weight, with residency labels re-checked at admission and a
                cooldown for failing deployments, after which one real request tests the route before traffic
                returns. Up to three attempts, only when you allow it, and never after a stream has started.
              </>,
              <>
                <Strong>Drains</Strong> take a route or a whole connection out of service, with a reason and an
                optional end, while requests already running finish.
              </>,
              // docs/batches.md#scheduling-on-self-hosted-models
              <>
                <Strong>Batches wait for capacity</Strong> on self-hosted models: a per-route limit, yielding to live
                traffic, an optional server load signal (also behind an authenticating proxy) and time window.
              </>,
            ]}
          />

          {/* Scale: docs/kubernetes.md, postgresql-ha.md, operations.md (connection bounds), releases/v0.4.0.md, v0.5.0.md, v0.9.3.md, v0.20.0.md, v0.21.0.md, v0.22.0.md */}
          <FeatureCard
            id="feature-scale"
            icon={<Layers className="size-5" />}
            eyebrow="Scale-out"
            title="Add replicas as load grows"
            lead={
              <p>
                Scoped admission locks a workspace&apos;s and a key&apos;s own budget rows instead of one
                installation-wide row, so replicas of different workspaces run in parallel. Monthly history
                partitions, hourly usage rollups and operator archival keep old requests from slowing down new ones.
              </p>
            }
            bullets={[
              <>
                <Strong>A one-step Kubernetes install (beta).</Strong> One <code>helm install</code> with{" "}
                <code>--set migrations.run=true</code> brings up the gateway, an optional CloudNativePG-managed
                PostgreSQL cluster and pooler, and the schema: the migration job waits for the database, and gateway pods wait for the schema instead of crash-looping. Backups
                can go through CloudNativePG&apos;s Barman Cloud plugin.
              </>,
              <>
                <Strong>A dashboard that stays fast at scale.</Strong> With tens of thousands of users, workspaces
                and keys, admin lists page and search on the server, and one slow list never holds up other requests.
              </>,
              <>
                <Strong>Failover without losing track of money, if you choose it.</Strong> An opt-in CloudNativePG
                policy (three instances, required synchronous commits, failover quorum) lost no acknowledged
                accounting writes in a measured primary failover, at the cost of writes pausing for about half a
                minute. The chart&apos;s two-instance default can lose some.
              </>,
              <>
                <Strong>Per-replica caches</Strong> stay current within about a second through PostgreSQL
                <code> LISTEN</code>/<code>NOTIFY</code>, while admission always re-checks authorization live.
              </>,
              <>
                <Strong>An admission-ceiling alert</Strong> tells platform admins when one workspace or key, not the
                installation as a whole, is nearing the request rate a single scope can sustain. A request stalled
                behind its own workspace&apos;s rows is shed with a retryable <code>503</code> instead of queueing,
                and waiting workspaces share each replica fairly.
              </>,
              <>
                <Strong>Bounded connections:</Strong> each replica times out slow and idle clients and caps open
                connections, and Kubernetes asks liveness on a separate port, so a busy pod leaves rotation without
                being restarted.
              </>,
            ]}
            note={<>There is no certified capacity number yet, and the chart&apos;s default database size is too small for real load. See the Kubernetes docs for what is validated so far.</>}
          />

          {/* Workspaces: docs/architecture.md, enterprise-rebuild.md, enterprise-costs.md */}
          <FeatureCard
            id="feature-workspaces"
            icon={<Layers className="size-5" />}
            eyebrow="Workspaces and catalogs"
            title="Teams, projects and private spaces"
            lead={
              <p>
                Teams and Projects are shared workspaces with their own owners, admins and members. Everyone with
                access also gets a personal workspace that only they can see into.
              </p>
            }
            bullets={[
              <>
                <Strong>Catalogs</Strong> decide which models each kind of workspace can use, with per-workspace
                overrides and direct assignments.
              </>,
              <>
                <Strong>Keys</Strong> belong to one workspace, are shown once, and can be limited to chosen models.
                Rotate, disable or revoke them; a revoked key never comes back. How many keys a person and a
                workspace can create or rotate in 24 hours is limited too.
              </>,
              <>
                <Strong>Access requests:</Strong> people can ask to join a Team or Project that is open to requests,
                and members can ask for a model from its catalog. Its owners and admins decide. Approvers see pending
                requests in their notifications, and requesters see their own decided ones.
              </>,
              <>
                <Strong>Workspace templates:</Strong> a Team or Project with its owner, members, catalogs, models and
                limits, created in one step from a template a second platform admin has approved.
              </>,
              <>
                <Strong>Service accounts</Strong> give applications keys that don&apos;t depend on one employee.
              </>,
              <>
                <Strong>Cost centers</Strong> tag a workspace&apos;s future spend for internal allocation.
              </>,
            ]}
          />

          {/* Budgets: docs/governance.md, cache-pricing.md, cost-reporting.md */}
          <FeatureCard
            id="feature-budgets"
            icon={<Wallet className="size-5" />}
            eyebrow="Budgets, limits and costs"
            title="Stacked budgets, exact costs, and unknown is never zero"
            wide
            lead={
              <p>
                Budgets and limits apply at every layer at once: the workspace type&apos;s defaults, a platform
                override for one workspace, the workspace itself and each key. Whichever runs out first stops the
                request, before it reaches the provider. An optional, non-blocking installation spend alert watches
                total spend across every workspace and only notifies &mdash; it never denies a request.
              </p>
            }
            bullets={[
              <>
                <Strong>Budgets</Strong> per UTC day, ISO week, month or lifetime, several at once. Lower layers can
                only tighten; raising a limit never resets what was spent. What&apos;s left is shown per period, and
                only when the accounting is complete.
              </>,
              <>
                <Strong>Limits</Strong> on requests and tokens per minute, requests at once, batch and video jobs at
                once, and file storage. Shared across replicas through PostgreSQL.
              </>,
              <>
                <Strong>Exact costs</Strong> in integer micro-dollars from versioned prices, pinned when each request is
                admitted, in an append-only ledger. Cached tokens are priced without double counting.
              </>,
              <>
                <Strong>Unknown is never zero.</Strong> If a provider doesn&apos;t report usage, the request keeps its
                hold and shows as unknown until someone resolves it with evidence. Requests whose cost can&apos;t be
                bounded are refused where a budget applies.
              </>,
            ]}
            note={
              <>
                Costs use the prices you configure. They are estimates, not provider invoices; keep provider-side
                spending limits where you need a hard cap on a bill.
              </>
            }
          />

          {/* Records: docs/dashboard.md, alerts.md, key-safety.md, cost-reporting.md (scheduled reports) */}
          <FeatureCard
            id="feature-records"
            icon={<Scale className="size-5" />}
            eyebrow="Logs, usage and alerts"
            title="See what happened, and hear about it early"
            lead={
              <p>
                Workspace members see their own activity; workspace admins see their workspace; platform staff see
                Teams and Projects, and personal spending only as totals.
              </p>
            }
            bullets={[
              <>
                <Strong>Logs</Strong> by request, generation and session: model, provider, status, tokens, time to first
                token and cost.
              </>,
              <>
                <Strong>Usage and costs</Strong> by workspace, model and key, with settled, held and unknown amounts
                kept apart, and CSV export.
              </>,
              <>
                <Strong>Alerts</Strong> for budget thresholds, spend spikes, error rates, failing connections, an
                admission ceiling, installation spend, failed or stalled batches, keys about to expire and costs left
                unknown too long: in the app, by email with retries, and for platform alerts to signed webhooks.
              </>,
              <>
                <Strong>Scheduled cost reports</Strong>, weekly or monthly, for the installation, a cost center, a
                Team or Project, or your own workspace: emailed as a link, with an aggregate CSV.
              </>,
              <>
                <Strong>Key safety</Strong> finds keys with no expiry, no limits, a holder who has left, or no recent
                use, and offers the fix.
              </>,
            ]}
          />

          {/* Identity: docs/identity.md, scim.md, settings.md, operations.md */}
          <FeatureCard
            id="feature-identity"
            icon={<Shield className="size-5" />}
            eyebrow="Sign-in and audit"
            title="Your identity provider decides who gets in"
            lead={
              <p>
                People sign in with OpenID Connect. Signing in is not access: platform roles (User, Auditor, Admin)
                come from manual grants or your directory groups.
              </p>
            }
            bullets={[
              <>
                <Strong>Group mappings</Strong> grant platform roles and workspace membership from signed group
                claims, with a preview of who gains or loses access before you save.
              </>,
              <>
                <Strong>Admin API tokens</Strong> for scripts: Platform Admins only, scoped, expiring within 90 days,
                optionally limited to address ranges, and audited.
              </>,
              <>
                <Strong>SCIM 2.0</Strong> provisioning: a deactivated person loses access and keys at once, and the last
                platform admin can&apos;t be removed by accident.
              </>,
              <>
                <Strong>Access reviews,</Strong> once or monthly, quarterly or yearly: each Team&apos;s and
                Project&apos;s owners and admins keep or remove its members and keys, platform admins review the
                Admin and Auditor roles, and a removal takes effect at once.
              </>,
              <>
                <Strong>Auditors</Strong> can open every admin page except Admin API tokens, and change nothing.
              </>,
              <>
                <Strong>Sign-in limits and sessions:</Strong> sign-in is rate-limited per address, dashboard
                sessions end after an idle and an absolute limit, and people can see and end their own sessions.
                Admins can sign someone out everywhere.
              </>,
              <>
                <Strong>An audit log</Strong> records every administrative change, without credentials, and can
                stream to your SIEM: a signed HTTPS webhook, syslog over TLS or OpenTelemetry (OTLP) logs. Every
                event is numbered, so the receiver can spot a lost event or a silent export.
              </>,
            ]}
          />

          {/* Security: docs/operations.md (Outbound connections, Credential allowlists), threat-model.md, releases/v0.6.0.md, v0.7.0.md */}
          <FeatureCard
            id="feature-security"
            icon={<Shield className="size-5" />}
            eyebrow="Security"
            title="Locked down by default, with the threats written down"
            lead={
              <p>
                Controls on where the gateway may connect, who may reach each route, how people sign in, and what
                can be undone by hand.
              </p>
            }
            bullets={[
              <>
                <Strong>One outbound address policy</Strong> for providers, sign-in, storage, email and audit
                export: cloud metadata and reserved addresses are always refused, private networks only when you
                list them.
              </>,
              <>
                <Strong>Every route has an explicit authorization policy;</Strong> a management route without one is
                denied, even to platform admins.
              </>,
              <>
                <Strong>Gateway-owned secrets stay put:</Strong> names like the database URL can&apos;t be listed as
                provider or email credentials, and startup refuses if they are.
              </>,
              <>
                <Strong>Security headers</Strong> on every response: the dashboard can&apos;t be framed and runs
                only its own scripts.
              </>,
              <>
                <Strong>Revocations are final</Strong> in the database itself, and while the old database can still
                be read, a restore can reapply every revocation made after the backup.
              </>,
              <>
                <Strong>A published threat model</Strong> maps each threat to the code and tests that address it,
                and lists what is still open.
              </>,
            ]}
          />

          {/* Guardrails: docs/guardrails-design.md, releases/v0.20.0.md, v0.21.0.md */}
          <FeatureCard
            id="feature-guardrails"
            icon={<Shield className="size-5" />}
            eyebrow="Guardrails"
            title="Keep secrets and personal data from leaving"
            lead={
              <p>
                Guardrail rules look at what people send, and optionally at what comes back, before it reaches the
                provider or the client. They are set in layers, like limits: a workspace can only make them stricter.
              </p>
            }
            bullets={[
              <>
                <Strong>Pattern rules</Strong> for built-in secret shapes, six kinds of personal data (validated, such
                as card check digits) and your own patterns.
              </>,
              <>
                <Strong>Monitor, block or redact</Strong> a request; monitor or block a response, or stop it
                mid-stream.
              </>,
              <>
                <Strong>Model rules</Strong> send the checked text to the System One model or LLM judge you choose
                from your catalog, as a billed, linked request. Platform admins can allow only detectors that keep
                text inside the gateway.
              </>,
              <>
                <Strong>Decisions are recorded</Strong> with the rule and a count, never the matched text, and shown
                in Logs.
              </>,
            ]}
            note={<>Guardrails don&apos;t read images, PDFs, audio or realtime events, and a model rule can be steered. External detection services are planned, not built.</>}
          />

          {/* Data controls: docs/settings.md (retention), identity.md (cleanup), releases/v0.6.0.md */}
          <FeatureCard
            id="feature-data-controls"
            icon={<Scale className="size-5" />}
            eyebrow="Data controls"
            title="Answer for people's data"
            lead={
              <p>
                For data-protection requests and investigations, without giving anyone more access than they
                already have.
              </p>
            }
            bullets={[
              <>
                <Strong>Download your data:</Strong> anyone can export their own record as one file; admins can
                export what admins already see about a person.
              </>,
              <>
                <Strong>Remove personal data now</Strong> for a suspended person, instead of waiting for the
                scheduled cleanup.
              </>,
              <>
                <Strong>Legal holds</Strong> stop the gateway&apos;s own removal of a person&apos;s or a team&apos;s
                data while they are in place.
              </>,
              <>
                <Strong>A documented retention period</Strong> for every kind of data, and what removes it.
              </>,
            ]}
          />

          {/* Privacy: docs/settings.md (Data & privacy), architecture.md, file-storage.md */}
          <FeatureCard
            id="feature-privacy"
            icon={<EyeOff className="size-5" />}
            eyebrow="Privacy"
            title="Prompts are not stored"
            wide
            lead={
              <p>
                {site.shortName} does not store or log prompts or responses. Logs keep metadata only, and you choose
                how long even that is kept.
              </p>
            }
            bullets={[
              <>
                <Strong>Files are encrypted</Strong> by the gateway before they reach disk or S3-compatible storage,
                each with its own key: uploads, batch results and finished videos. File storage is off until you
                turn it on, with retention per kind of file.
                Master keys can be rotated and retired while the gateway serves.
              </>,
              <>
                <Strong>Files, batches and videos are per user</Strong> in Teams and Projects by default: a
                member&apos;s keys see only what that member created, unless the workspace chooses to share them.
              </>,
              <>
                <Strong>Provider credentials</Strong> are references to server-side secrets or workload identity, never
                stored in the database or shown in the browser.
              </>,
              <>
                <Strong>Personal workspaces stay personal:</Strong> not even platform admins can see another
                person&apos;s keys or requests.
              </>,
              <>
                <Strong>Metrics carry no</Strong> workspace, key, user or request identifiers.
              </>,
            ]}
          />
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------- Operations */

const opsExample = `# explicit, checked migrations: serve never migrates
open-model-gateway migrate

# reapply the runtime role's grants after every migrate, then check them
open-model-gateway grants apply
open-model-gateway grants verify

# compare maintained budget totals with a full scan
open-model-gateway budget verify

# retire an old file-store master key, while serving
open-model-gateway files rekey --from k2026a --to k2027a

# encrypted as it's taken; "upload" copies it off the host
python3 scripts/backup.py backup --out-dir /secure/backups --encrypt-to age1...`;

function Operations() {
  return (
    <section id="operations" aria-labelledby="operations-title" className="scroll-mt-16 border-t border-brand-border bg-brand-surface-sunken py-20 sm:py-24">
      <div className="container-page grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="min-w-0">
          <SectionHeading id="operations-title" eyebrow="Operations" title="One Rust binary and PostgreSQL">
            <p>
              The gateway is a single Rust service that serves the API and the dashboard. No Node.js at runtime and no
              Redis.
            </p>
          </SectionHeading>
          <CheckList
            items={[
              <>
                <Strong>PostgreSQL 17</Strong> holds identity, configuration, limits and accounting, so every replica
                enforces the same budgets.
              </>,
              <>
                <Strong>A locked-down container:</Strong> a signed, distroless image for linux/amd64 and
                linux/arm64 with no shell, non-root, a read-only root filesystem and a built-in health check, plus a
                separate runtime database role with explicit grants. Prices, the ledger and the audit log are
                append-only to it, and the database refuses any change to a settled cost.
              </>,
              <>
                <Strong>Health and telemetry:</Strong> liveness and readiness endpoints, Prometheus metrics on their
                own listener with example alert rules and a Grafana dashboard, a counted cause for each database
                accounting failure, and opt-in OpenTelemetry traces, metrics and operational logs.
              </>,
              <>
                <Strong>Backups</Strong> with checksums, lineage checks and restores only into an empty database. Never
                over live data. They can be encrypted as they&apos;re taken and copied to S3-compatible storage off
                the host.
              </>,
              <>
                <Strong>Load-tested</Strong> with a harness in the repository that checks the ledger to the
                micro-dollar after every run, on a multi-replica stack behind PgBouncer and on a multi-node
                Kubernetes cluster through database failovers.
              </>,
            ]}
          />
          <Note>
            Admission locks a workspace&apos;s and a key&apos;s own budget rows, not an installation-wide row, so
            replicas of different workspaces run in parallel; one workspace or key still serializes its own requests
            on purpose, to keep its budgets exact. Backups are logical dumps, not point-in-time recovery.
          </Note>
        </div>
        <div className="min-w-0 space-y-6">
          <CodeBlock label="Day-to-day operator commands">{opsExample}</CodeBlock>
          <div className="rounded-card border border-brand-border bg-brand-surface p-6">
            <p className="text-sm font-semibold text-brand-text">Upgrades are deliberate</p>
            <ul className="mt-3 space-y-2 text-sm text-brand-muted">
              <li>The service never migrates its own database; readiness fails until the schema matches the binary.</li>
              <li>Stop every older replica first: old and new versions never share a schema.</li>
              <li>Apply the runtime grants before the new version starts.</li>
              <li>Migrations check the existing schema before changing anything.</li>
              <li>There are no down migrations: roll back by restoring the pre-upgrade backup.</li>
            </ul>
            <p className="mt-4 text-sm">
              <TextLink href={site.operationsUrl}>Operations runbook</TextLink>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------- Screenshots */

const gallery: SlotName[] = [
  "admin-usage",
  "admin-limits",
  "workspace-models",
  "workspace-keys",
  "workspace-logs",
  "admin-connections",
  "admin-key-safety",
  "batch-detail",
];

function Screenshots() {
  return (
    <section id="screenshots" aria-labelledby="screenshots-title" className="scroll-mt-16 border-t border-brand-border py-20 sm:py-24">
      <div className="container-page">
        <SectionHeading id="screenshots-title" eyebrow="The dashboard" title="A dashboard for workspaces and administrators">
          <p>
            Workspace admins manage their keys, models and spending. Platform admins manage connections, catalogs,
            limits and people. Auditors see the same pages read-only, except Admin API tokens.
          </p>
        </SectionHeading>
        <div className="mt-12 grid gap-x-8 gap-y-12 md:grid-cols-2">
          {gallery.map((slot) => (
            <Screenshot key={slot} slot={slot} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ What's new */

/*
 * A themed summary of everything since site.previousVersion, not one card per
 * release: on a new release, fold its changes into these themes (and the
 * feature cards above) and move previousVersion only when the summary is
 * rewritten. Sources: docs/releases/v0.10.1.md to v0.22.0.md.
 */
const docsPage = (path: string) => `${site.docsUrl}/docs/${path}`;

const themes: { icon: ReactNode; title: string; body: ReactNode; href: string; link: string }[] = [
  {
    icon: <Shield className="size-5" />,
    title: "Guardrails",
    body: (
      <>
        Policies that monitor, block or redact secrets, personal data and your own patterns in requests, and
        monitor, block or stop responses. Rules can also ask a System One model or an LLM judge. They are layered
        like limits, and their decisions are recorded without the matched text.
      </>
    ),
    href: docsPage("administration/guardrails"),
    link: "Guardrails",
  },
  {
    icon: <Key className="size-5" />,
    title: "Access you can govern",
    body: (
      <>
        Access reviews of members, keys and the Admin and Auditor roles, once or on a schedule. Reviewed
        workspace templates create a Team or Project in one step. Members can request a model for their
        workspace. Route changes apply only at the revision you reviewed, can be restored, and up to 50 routes can
        be disabled at once.
      </>
    ),
    href: docsPage("administration/access-reviews"),
    link: "Access reviews",
  },
  {
    icon: <Server className="size-5" />,
    title: "More of the APIs, checked against the SDKs",
    body: (
      <>
        Video on OpenAI-contract servers and OpenRouter, stored by the gateway. Inline images on every protocol,
        image edits, and uploaded files referenced by <code>file_id</code>. Messages token counting, and Claude
        Code&apos;s current requests on Anthropic, OpenAI-style and self-hosted routes. Every public route is
        listed in an SDK inventory, and every route an official OpenAI or Anthropic SDK covers is run through it.
      </>
    ),
    href: docsPage("api/sdk-compatibility"),
    link: "SDK compatibility",
  },
  {
    icon: <Layers className="size-5" />,
    title: "Steadier under load and failure",
    body: (
      <>
        Stalled admissions are shed instead of queueing, and workspaces share each replica fairly. Routes recover
        through one probe request and can be drained. The gateway bounds its own connections. Batch runners are
        fenced, finished requests settle after a client disconnects, and each database accounting failure has a
        counted cause.
      </>
    ),
    href: docsPage("self-hosting/scaling"),
    link: "Scaling",
  },
];

function WhatsNew() {
  return (
    <section id="whats-new" aria-labelledby="whats-new-title" className="scroll-mt-16 border-t border-brand-border py-20 sm:py-24">
      <div className="container-page">
        <SectionHeading id="whats-new-title" eyebrow="What's new" title={`What changed since ${site.previousVersion}`}>
          <p>
            The releases up to {site.version} add guardrails, access governance, more of the inference APIs and a
            steadier gateway. From v0.19.0 releases are published under the bitop-dev organization. Each release
            has its own notes, with the upgrade steps.
          </p>
        </SectionHeading>
        <ul className="mt-12 grid gap-4 md:grid-cols-2">
          {themes.map((t) => (
            <li key={t.title} className="flex flex-col rounded-card border border-brand-border bg-brand-surface p-6">
              <span className="flex size-9 items-center justify-center rounded-md bg-brand-primary-subtle text-brand-primary-subtle-text">
                {t.icon}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-brand-text">{t.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-brand-muted">{t.body}</p>
              <p className="mt-4 text-sm">
                <TextLink href={t.href}>{t.link} docs</TextLink>
              </p>
            </li>
          ))}
        </ul>

        {/* Breaking changes: releases/v0.11.0.md to v0.22.0.md (Upgrade sections) */}
        <div className="mt-8 rounded-card border border-brand-border-emphasis bg-brand-surface-sunken p-6 sm:p-8">
          <h3 className="text-lg font-semibold text-brand-text">Upgrading from {site.previousVersion}</h3>
          <p className="mt-2 text-sm text-brand-muted">
            Read each release&apos;s upgrade notes in order. The changes operators most often need to act on:
          </p>
          <CheckList
            columns
            items={[
              <>
                <Strong>Migrations 0069 to 0107.</Strong> Back up, stop every old replica and batch runner, then run{" "}
                <code>migrate</code>, <code>grants apply</code> and <code>grants verify</code> before the new version
                starts. Several migrations scan or index large tables (request history, reservations, jobs): plan a
                maintenance window. There are no down migrations.
              </>,
              <>
                <Strong>A new image path:</Strong> from v0.19.0, <code>{site.currentImageRepository}</code> with
                a new signing identity. Change the image repository, not just the tag.
              </>,
              <>
                <Strong>Startup refuses more:</Strong> <code>GATEWAY_ADMISSION_MODE=global</code>, a local
                endpoint path containing <code>^</code>, and a connection cap not above the concurrency limit. Each
                replica now opens its whole database pool before it&apos;s ready: check your connection budget.
              </>,
              <>
                <Strong>Connections and probes:</Strong> cleartext HTTP/2 is refused, your proxy&apos;s idle timeout
                must be under 120 seconds, and the Helm chart asks liveness on the metrics port.
              </>,
              <>
                <Strong>Video needs storage:</Strong> from v0.21.0, turn on video outputs, with a file store,
                before anyone creates a video.
              </>,
              <>
                <Strong>The staging script is stricter:</Strong> from v0.17.0, <code>scripts/staging.py</code>{" "}
                refuses a <code>staging.env</code> that sets a key twice or has CRLF line endings.
              </>,
            ]}
          />
          <p className="mt-6 text-sm text-brand-muted">
            <TextLink href={docsPage("self-hosting/upgrades")}>Upgrade guide</TextLink>
            {" · "}
            <TextLink href={site.docsReleasesUrl}>Release notes</TextLink>
            {" · "}
            <TextLink href={site.changelogUrl}>Changelog</TextLink>
          </p>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ Self-host */

const quickStart = `git clone ${site.repoUrl}.git
cd open-model-gateway
python3 scripts/staging.py init     # private secrets
python3 scripts/staging.py build    # gateway image
python3 scripts/staging.py db       # PostgreSQL 17
python3 scripts/staging.py migrate  # schema + grants
python3 scripts/staging.py up       # behind HTTPS
python3 scripts/staging.py verify`;

const verifyImage = `cosign verify ${site.image.repository}@${site.image.digest} \\
  --certificate-identity ${site.image.cosignIdentity} \\
  --certificate-oidc-issuer ${site.image.cosignIssuer}`;

const composeExcerpt = `# deploy/staging/compose.yaml (excerpt)
services:
  postgres:  # PostgreSQL 17, pinned by digest
    image: \${STAGING_POSTGRES_IMAGE:-mirror.gcr.io/library/postgres@sha256:…}
  gateway:
    image: \${GATEWAY_IMAGE:-open-model-gateway:staging}
    read_only: true
    cap_drop: [ALL]
    environment:
      DATABASE_URL_FILE: /run/secrets/runtime_database_url
      GATEWAY_ENV: production
      GATEWAY_LISTEN: 0.0.0.0:8080
      GATEWAY_WEB_DIR: /app/web
      GATEWAY_PUBLIC_URL: \${GATEWAY_PUBLIC_URL:-https://localhost:18443}
      GATEWAY_METRICS_ADDR: \${GATEWAY_METRICS_ADDR:-}
    secrets: [runtime_database_url]
  ingress:  # Caddy, pinned by digest
    image: \${STAGING_CADDY_IMAGE:-mirror.gcr.io/library/caddy@sha256:…}`;

const requirements = [
  "Docker with Compose v2, Python 3 and curl on the host",
  "An OpenID Connect provider (authorization code with PKCE, verified email)",
  "PostgreSQL 17: included in the Compose file, or your own with TLS",
  "S3-compatible storage or a local disk, if you want files, batches and video",
  "Credentials for at least one provider, or an approved self-hosted endpoint",
];

function SelfHost() {
  return (
    <section id="self-host" aria-labelledby="self-host-title" className="scroll-mt-16 border-t border-brand-border bg-brand-surface-sunken py-20 sm:py-24">
      <div className="container-page">
        <SectionHeading id="self-host-title" eyebrow="Self-host" title="Run it on your own infrastructure">
          <p>
            The repository ships a Compose deployment: PostgreSQL, the gateway and an HTTPS front end, with separate
            database roles and secrets in files. A helper script runs each step.
          </p>
          <p>
            Releases publish a signed image to <code>{site.currentImageRepository}</code> for linux/amd64 and
            linux/arm64: distroless, with no shell or package manager, running as a non-root user. Verify it with
            cosign, pull it, and set <code>GATEWAY_IMAGE</code> to its digest instead of building.
          </p>
          <p>
            On Kubernetes, the Helm chart (beta) installs the gateway, an optional CloudNativePG database and the
            schema with one <code>helm install</code>; migrations run only with{" "}
            <code>--set migrations.run=true</code>. For production, opt into its synchronous durability policy.
          </p>
          <p>
            If inference has its own host name, set <code>GATEWAY_INFERENCE_BASE_URL</code> (Helm:{" "}
            <code>gateway.inferenceBaseUrl</code>) and key and model pages show that address. It changes what the
            dashboard shows, not your ingress.
          </p>
        </SectionHeading>
        <div className="mt-12 grid gap-8 lg:grid-cols-[1.2fr_1fr]">
          <div className="min-w-0 space-y-6">
            <CodeBlock label="Build and start Open Model Gateway with Docker Compose">{quickStart}</CodeBlock>
            <ol className="list-decimal space-y-3 pl-5 text-brand-muted marker:text-brand-subtle">
              <li>
                Turn on sign-in with your issuer and client ID in <code>.local/staging/staging.env</code>, and register{" "}
                <code>https://your-host/api/v1/auth/callback</code> with your identity provider.
              </li>
              <li>
                Name the first administrator with <code>python3 scripts/staging.py provision-user --email you@example.edu</code>,
                then run <code>up</code> again.
              </li>
              <li>
                Sign in, add a connection and a model with its prices under <Strong>Admin</Strong>, and put the model
                in a catalog. Nothing is enabled until you do.
              </li>
            </ol>
            <p className="text-sm text-brand-muted">
              The {site.version} image is <code>{site.image.ref}</code>, signed by the release workflow of the{" "}
              <code>bitop-dev/open-model-gateway</code> repository.
            </p>
            <CodeBlock label={`Verify the ${site.version} image (cosign v3 or newer)`}>{verifyImage}</CodeBlock>
            <CodeBlock label="What the Compose file runs">{composeExcerpt}</CodeBlock>
          </div>
          <div className="self-start rounded-card border border-brand-border bg-brand-surface p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-brand-text">What you need</h3>
            <ul className="mt-4 space-y-2 text-sm text-brand-muted">
              {requirements.map((r) => (
                <li key={r} className="flex gap-2">
                  <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-brand-text" />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
            <Note>
              The Compose deployment is a single-host baseline. Keep it private until you have run the live acceptance
              checks against your own identity provider and providers.
            </Note>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href={site.docsUrl}>
                Self-hosting docs
                <ArrowRight className="size-4" />
              </ButtonLink>
              <ButtonLink href={site.composeUrl} variant="secondary">
                Compose file on GitHub
              </ButtonLink>
              <ButtonLink href={site.kubernetesUrl} variant="secondary">
                Helm chart guide
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------ Open source */

function OpenSource() {
  return (
    <section id="open-source" aria-labelledby="open-source-title" className="scroll-mt-16 border-t border-brand-border py-20 sm:py-24">
      <div className="container-page">
        <h2 id="open-source-title" className="sr-only">
          Open source and project status
        </h2>
        <div className="grid gap-8 lg:grid-cols-2">
          <article aria-labelledby="oss-title" className="min-w-0 rounded-card border border-brand-border bg-brand-surface p-6 sm:p-8">
            <Eyebrow>Open source</Eyebrow>
            <h3 id="oss-title" className="mt-2 text-2xl font-semibold tracking-tight text-brand-text">
              MIT licensed, built in the open
            </h3>
            <div className="mt-4 space-y-3 leading-relaxed text-brand-muted">
              <p>
                {site.name} is released under the MIT licence. Run it for as many people as you like, and change the
                code if you need to.
              </p>
              <p>
                It is written in Rust with Axum and PostgreSQL, with a React dashboard. Every change runs Rust tests
                against real PostgreSQL, mock-provider tests, the official OpenAI and Anthropic SDKs against every
                route they cover, and browser tests with accessibility scans for every role. No test makes a paid
                provider call.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href={site.repoUrl} variant="secondary">
                <Github className="size-4" />
                Source on GitHub
              </ButtonLink>
              <ButtonLink href={site.licenseUrl} variant="ghost">
                Read the licence
              </ButtonLink>
            </div>
          </article>
          <article aria-labelledby="status-title" className="min-w-0 rounded-card border border-brand-border bg-brand-surface p-6 sm:p-8">
            <Eyebrow>Project status</Eyebrow>
            <h3 id="status-title" className="mt-2 text-2xl font-semibold tracking-tight text-brand-text">
              {site.version}: pre-1.0, and honest about it
            </h3>
            <div className="mt-4 space-y-3 leading-relaxed text-brand-muted">
              <p>
                The features on this page are implemented and tested with mocks and real PostgreSQL; recent releases
                made no paid or live provider calls. It is development software: there is no certified capacity number
                or certified Claude Code run, live sign-in and SCIM acceptance passed once, with Authentik on v0.9.1, and hasn&apos;t been repeated since; no
                independent external security review is planned, so pilot it before you depend on it. The Kubernetes
                Helm chart is beta: tested on a multi-node cluster with database failover, not yet under sustained
                production load.
              </p>
              <p>
                New since {site.previousVersion}: guardrails, access reviews, workspace templates and model requests,
                video, image edits and files in requests, SDK compatibility checks and current Claude Code support,
                and a steadier gateway under load.{" "}
                <TextLink href="#whats-new">See what&apos;s new</TextLink>.
              </p>
              <p>
                Planned, not built yet: a Terraform provider, before 1.0. Wanted later but not scheduled: guardrails
                that call external detection services, Azure and Google Vertex AI connections, native batches on
                Bedrock and Vertex, image edits on OpenRouter, cache-aware routing, and more of the realtime API.
              </p>
            </div>
            <p className="mt-6 text-brand-muted">
              Read the <TextLink href={site.releaseNotesUrl}>{site.version} release</TextLink>, the{" "}
              <TextLink href={site.docsReleaseUrl}>release notes</TextLink> and the{" "}
              <TextLink href={site.roadmapUrl}>roadmap</TextLink>.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
