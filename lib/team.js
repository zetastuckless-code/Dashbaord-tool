// The team: each account's manager and the distribution lists its email goes to. The manager is the owner on every
// line of the account (so the campaign filters use it); the lists feed the morning brief, which reads the team's mail
// from one inbox. Names stay in this browser.

export const TEAM_KEY = "northstar-team";

export function readTeam(storage) {
  try {
    const team = JSON.parse(storage.getItem(TEAM_KEY));
    return team && typeof team === "object" && team.lists && typeof team.lists === "object" ? team : { lists: {} };
  } catch {
    return { lists: {} };
  }
}

export function writeTeam(storage, team) {
  storage.setItem(TEAM_KEY, JSON.stringify(team));
  return team;
}

/** "DL-A, dl-b@x.com\nDL-C" → ["DL-A", "dl-b@x.com", "DL-C"], with repeats dropped. */
export function parseLists(text) {
  const seen = new Set();
  return String(text ?? "").split(/[\n,;]+/).map(item => item.trim()).filter(item => item && !seen.has(item.toLowerCase()) && seen.add(item.toLowerCase()));
}

/** The manager of an account: the owner most of its lines share, or "" when none is set. */
export function accountOwner(lines) {
  const counts = new Map();
  for (const line of lines) if (line.owner) counts.set(line.owner, (counts.get(line.owner) || 0) + 1);
  return [...counts].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))[0]?.[0] || "";
}

/** Each list with the accounts its email belongs to, for the morning brief. */
export function teamLists(team, clients) {
  const byList = new Map();
  for (const client of clients) {
    for (const list of team.lists?.[client] || []) {
      const key = list.toLowerCase();
      if (!byList.has(key)) byList.set(key, { list, accounts: [] });
      byList.get(key).accounts.push(client);
    }
  }
  return [...byList.values()];
}

const squash = value => String(value ?? "").toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "");

/**
 * The accounts and their managers from an Incremental Hub page, matched to the dashboard's clients by name. The hub
 * keeps its accounts as JSON in `const C=[…]`: [id, client, agency, [owners], …]. Only JSON is read; the page's code
 * never runs. Returns [{ client, hubClient, owner }] for the clients that matched one hub account.
 */
export function hubOwners(html, clients) {
  const match = String(html).match(/const C=(\[[\s\S]*?\]);\s*(?:const|let|var|function)\b/);
  if (!match) throw new Error("This doesn't look like the Incremental Hub page: its account list wasn't found.");
  let rows;
  try { rows = JSON.parse(match[1]); } catch { throw new Error("The Incremental Hub's account list couldn't be read."); }
  const accounts = rows.filter(row => Array.isArray(row) && typeof row[1] === "string" && Array.isArray(row[3]) && row[3].length).map(row => ({ name: row[1], owner: row[3].join(" & ") }));
  const found = [];
  for (const client of clients) {
    const key = squash(client);
    if (!key) continue;
    const exact = accounts.filter(account => squash(account.name) === key);
    const loose = exact.length ? exact : accounts.filter(account => { const other = squash(account.name); return other.length > 3 && key.length > 3 && (other.includes(key) || key.includes(other)); });
    // Two hub accounts that fit equally well is a guess; leave that account for you to set.
    if (loose.length === 1) found.push({ client, hubClient: loose[0].name, owner: loose[0].owner });
  }
  return found;
}
