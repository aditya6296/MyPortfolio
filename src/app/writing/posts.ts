/**
 * Engineering notes. Each one starts from a real problem, told as a general
 * lesson: no product names, endpoints or internal identifiers. The code
 * samples are illustrations written for the article.
 *
 * Inline `backticks` in text render as code.
 */

export type Block =
  | { t: "p"; text: string }
  | { t: "h"; text: string }
  | { t: "list"; items: string[] }
  | { t: "code"; lang: string; text: string };

export type Post = {
  slug: string;
  title: string;
  summary: string;
  date: string; // ISO date
  readMins: number;
  tags: string[];
  body: Block[];
};

export const posts: Post[] = [
  {
    slug: "cache-version-after-deploy",
    title: "The cache that lied after every deploy",
    summary:
      "A version counter that starts at zero looks harmless — until a restart makes it repeat, and the server starts telling browsers that changed data is unchanged.",
    date: "2026-12-12",
    readMins: 5,
    tags: ["Caching", "HTTP", "Distributed systems"],
    body: [
      { t: "p", text: "In most admin apps, every screen asks one question first: what is this person allowed to see? In a system I worked on, that permissions endpoint was the most-called of all, and it read three collections on every request. It never once answered in under 500 ms." },
      { t: "p", text: "The fix looked standard. Keep roles, pages and grants in memory, reload them when an admin saves the access matrix, and give the client a version number so it can skip the download when nothing changed." },
      { t: "h", text: "The obvious design" },
      { t: "code", lang: "js", text: "let version = 0;\n\nasync function reload() {\n  cache = await loadFromDb();\n  version += 1;          // every reload bumps it\n}\n\n// GET /permissions?since=<version the browser holds>\nif (Number(req.query.since) === version) {\n  return reply.code(304).send();   // \"nothing changed\"\n}\nreturn { version, ...permissionsFor(user) };" },
      { t: "p", text: "The cache also reloads itself every 60 seconds as a safety net, in case an invalidation is ever missed. So the version climbs all day: 1, 2, 3, … 50." },
      { t: "h", text: "Where it breaks" },
      { t: "p", text: "Now deploy. Picture a browser tab that has been open since the morning. It holds version 50 and only asks again when the user moves to another screen." },
      { t: "list", items: [
        "The deploy restarts the process, and `version` starts again from 0. The quiet tab doesn't notice — it hasn't asked anything yet.",
        "Meanwhile the safety-net reload ticks once a minute: 1, 2, 3… About fifty minutes later the server is back at 50. Along the way an admin may have changed this user's role.",
        "The user clicks. The browser sends `since=50`, the server is at 50, and it answers 304: \"unchanged\" — about data that changed. The user keeps stale permissions until they reload the page.",
      ] },
      { t: "p", text: "The bug is not in the cache. It is in the promise the number makes. A client compares versions across restarts, so the version must never repeat across restarts — but a counter in memory only guarantees that within one process." },
      { t: "h", text: "The fix: seed it from the clock" },
      { t: "code", lang: "js", text: "// Monotonic across restarts, not just within a process.\nlet version = Date.now();" },
      { t: "p", text: "Every reload still adds 1. A restart starts at the current time in milliseconds, which is larger than any version the previous process could have reached — it reloads about once a minute, so it would need more reloads than milliseconds have passed to catch up. Clients only compare for equality, never order, so the size of the number doesn't matter." },
      { t: "h", text: "The other options" },
      { t: "list", items: [
        "A content hash as the version (like a strong ETag). It never lies, because the same data always gives the same hash. It costs a hash per reload, which is cheap here; I would choose it for a cache whose data is large or rarely changes.",
        "Store the counter in Redis or the database. Correct, but now a read of the version needs the network — the thing the cache was built to avoid.",
        "Clock seeding. One line, no new dependency, and correct as long as the server clock doesn't jump backwards by more than the time since the last deploy.",
      ] },
      { t: "h", text: "What I took from it" },
      { t: "p", text: "Any identifier that leaves the process — a version, an ETag, a cursor, an ID — is a promise to something that will outlive the process. Before shipping one, ask: what happens to this number when the server restarts?" },
    ],
  },
  {
    slug: "let-the-database-refuse-the-duplicate",
    title: "Let the database refuse the duplicate",
    summary:
      "Check-then-insert fails the moment two requests arrive together. Unique indexes, idempotency keys, and what to do when no index can express the rule.",
    date: "2026-12-12",
    readMins: 6,
    tags: ["MongoDB", "Concurrency", "Redis"],
    body: [
      { t: "p", text: "An employee taps \"Submit\" on a correction request. The network is slow, so they tap again. HR now sees two identical requests for the same day. Approve one, reject the other, and the attendance record depends on which one HR happened to open first." },
      { t: "p", text: "The code did check for an existing request. That check is the problem." },
      { t: "h", text: "Why check-then-insert fails" },
      { t: "code", lang: "js", text: "const open = await Requests.findOne({ employee, date, status: \"PENDING\" });\nif (open) throw new Error(\"Already with HR\");\nawait Requests.create({ employee, date, status: \"PENDING\" });" },
      { t: "p", text: "Two requests run this at the same moment. Both run `findOne`, both find nothing, both insert. The check and the insert are two separate steps, and nothing stops another request from running between them." },
      { t: "h", text: "Fix 1: a partial unique index" },
      { t: "p", text: "Move the rule into the database, which applies it atomically. MongoDB can make an index unique only for the documents that match a filter — here, only pending requests. Approved and rejected history for the same day stays allowed." },
      { t: "code", lang: "js", text: "schema.index(\n  { employee: 1, date: 1 },\n  { unique: true,\n    partialFilterExpression: { status: \"PENDING\" },\n    name: \"one_pending_per_day\" }\n);\n\ntry {\n  await Requests.create({ employee, date, status: \"PENDING\" });\n} catch (err) {\n  if (err.code === 11000) {            // duplicate key\n    return reply.code(409).send({ message: \"You already have a request open for that day.\" });\n  }\n  throw err;\n}" },
      { t: "p", text: "The friendly check can stay for a fast, clear error in the common case. The index is what makes it correct." },
      { t: "h", text: "Fix 2: make retries harmless" },
      { t: "p", text: "Biometric machines resend punches when a sync is retried. Raw punches are unique on employee code and punch time, so a resent punch fails with a duplicate key and is simply skipped. Retrying the whole sync becomes safe." },
      { t: "p", text: "Background jobs get the same treatment with Redis. Before sending a shift reminder, the job claims a key that only one caller can set:" },
      { t: "code", lang: "js", text: "// NX: only if it doesn't exist.  EX: expire after 20 hours.\nconst first = await redis.set(`reminder:${day}:${userId}`, \"1\", \"EX\", 72000, \"NX\");\nif (!first) return;   // already sent today\nawait sendReminder(userId);" },
      { t: "h", text: "Fix 3: when no index can say it" },
      { t: "p", text: "Profile change requests are harder. An employee may have several open requests — just never two for the same field. Fields live inside an array of changes, so no unique index can express the rule." },
      { t: "p", text: "So the request inserts first, then settles the race: it looks for an earlier pending request holding any of the same fields. MongoDB ObjectIds grow with creation time, so \"earlier\" means a smaller `_id`. If one exists, the newer request deletes itself and the user sees \"already pending\". Both racers run the same rule, so exactly one survives." },
      { t: "h", text: "Clean up before you constrain" },
      { t: "p", text: "A unique index added late meets an awkward fact: if duplicate rows already exist, the index cannot be built over data that breaks it. The order matters: write a script that picks the right row to keep, run it in dry-run mode first, apply it, and only then create the index." },
      { t: "h", text: "The rule I follow now" },
      { t: "p", text: "If two requests can arrive together, the uniqueness rule belongs in the database — an index, a key with NX, or an insert-then-settle step that every racer runs the same way. Application checks are for good error messages, not for correctness." },
    ],
  },
];

export const postBySlug = (slug: string) => posts.find((p) => p.slug === slug);

export const formatDate = (iso: string) =>
  new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
