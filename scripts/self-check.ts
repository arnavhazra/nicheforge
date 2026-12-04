import assert from "node:assert/strict";
import { buildAeoReport } from "../lib/aeo";
import { buildCohort, cohortCsv } from "../lib/cohort";
import { missedCallPayload, parseContext, replyToProspect } from "../lib/conversation";
import { compilePack, packZip } from "../lib/fulfillment";
import { NICHES } from "../lib/niches";

for (const niche of NICHES) {
  const ctx = parseContext({ nicheId: niche.id });
  assert.ok(ctx, `${niche.id} context parses`);
  const missed = missedCallPayload(ctx!);
  assert.ok(missed.sms.length > 30, `${niche.id} missed-call copy is populated`);
  const reply = replyToProspect(ctx!, "How much does this cost?", false);
  assert.ok(reply.sms.length > 20, `${niche.id} reply is populated`);
  const cohort = buildCohort(niche.id);
  assert.ok(cohort.total > 0, `${niche.id} cohort is populated`);
  assert.ok(cohortCsv(niche.id, `${niche.city}, ${niche.state}`).includes("phone"), `${niche.id} cohort csv exports`);
  const report = buildAeoReport({ nicheId: niche.id, business: niche.business, city: niche.city, state: niche.state });
  assert.ok(report.citationScore >= 0 && report.citationScore <= 100, `${niche.id} visibility score is bounded`);
  const pack = compilePack(ctx!);
  assert.ok(pack.artifacts.length >= 3, `${niche.id} fulfillment pack has sections`);
  assert.ok(packZip(ctx!).bytes.length > 100, `${niche.id} zip export is populated`);
}
console.log(`self-check ok: ${NICHES.length} niches, 4 pillars`);
