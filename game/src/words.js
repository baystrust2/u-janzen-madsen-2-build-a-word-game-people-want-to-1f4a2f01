// The forge's dictionary: every blend is a real portmanteau, a word welded from the
// front of word A and the tail of word B. Each entry lists the two source words, the
// blend, a one-line clue about what it means, and its forge tier: 1 apprentice
// (everyday blends), 2 journeyman (longer, less obvious), 3 master (long blends and
// tricky overlaps). The blend is always a head of A (its front or its back)
// welded to a tail of B (its front or its back), which validateBlends() checks,
// so a typo in this file fails loudly instead of shipping a blend no player
// could ever forge.
export const TIERS = { APPRENTICE: 1, JOURNEYMAN: 2, MASTER: 3 };

export const BLENDS = [
  // ---- Tier 1: apprentice ----
  { a: 'SMOKE', b: 'FOG', blend: 'SMOG', clue: 'Dirty city air', tier: 1 },
  { a: 'BREAKFAST', b: 'LUNCH', blend: 'BRUNCH', clue: 'A late-morning meal', tier: 1 },
  { a: 'MOTOR', b: 'HOTEL', blend: 'MOTEL', clue: 'A roadside inn for drivers', tier: 1 },
  { a: 'WEB', b: 'LOG', blend: 'BLOG', clue: 'An online diary', tier: 1 },
  { a: 'SPOON', b: 'FORK', blend: 'SPORK', clue: 'Cutlery that is both at once', tier: 1 },
  { a: 'CAMERA', b: 'RECORDER', blend: 'CAMCORDER', clue: 'It films and records', tier: 1 },
  { a: 'FAN', b: 'MAGAZINE', blend: 'FANZINE', clue: 'A magazine made by fans', tier: 1 },
  { a: 'BRITISH', b: 'EXIT', blend: 'BREXIT', clue: 'Britain leaving the EU', tier: 1 },
  { a: 'STAY', b: 'VACATION', blend: 'STAYCATION', clue: 'A holiday spent at home', tier: 1 },
  { a: 'FRIEND', b: 'ENEMY', blend: 'FRENEMY', clue: 'A friend who acts like a foe', tier: 1 },
  { a: 'CHILL', b: 'RELAX', blend: 'CHILLAX', clue: 'To relax completely', tier: 1 },
  { a: 'ELECTRONIC', b: 'MAIL', blend: 'EMAIL', clue: 'Messages sent by computer', tier: 1 },
  { a: 'MOCK', b: 'DOCUMENTARY', blend: 'MOCKUMENTARY', clue: 'A fake documentary', tier: 1 },
  { a: 'NET', b: 'ETIQUETTE', blend: 'NETIQUETTE', clue: 'Good manners online', tier: 1 },
  { a: 'MOTOR', b: 'PEDAL', blend: 'MOPED', clue: 'A small motorised bicycle', tier: 1 },
  { a: 'SPICED', b: 'HAM', blend: 'SPAM', clue: 'Tinned meat, and junk mail', tier: 1 },
  // ---- Tier 2: journeyman ----
  { a: 'INFORMATION', b: 'COMMERCIAL', blend: 'INFOMERCIAL', clue: 'An advert that teaches', tier: 2 },
  { a: 'GIGANTIC', b: 'ENORMOUS', blend: 'GINORMOUS', clue: 'Extremely huge', tier: 2 },
  { a: 'EDUCATION', b: 'ENTERTAINMENT', blend: 'EDUTAINMENT', clue: 'Learning disguised as fun', tier: 2 },
  { a: 'GLAMOUR', b: 'CAMPING', blend: 'GLAMPING', clue: 'Camping, but luxurious', tier: 2 },
  { a: 'BROTHER', b: 'ROMANCE', blend: 'BROMANCE', clue: 'A close bond between men', tier: 2 },
  { a: 'TELEVISION', b: 'MARATHON', blend: 'TELETHON', clue: 'A long TV charity appeal', tier: 2 },
  { a: 'DOCUMENTARY', b: 'DRAMA', blend: 'DOCUDRAMA', clue: 'A drama based on real events', tier: 2 },
  { a: 'VIDEO', b: 'BLOG', blend: 'VLOG', clue: 'A video diary', tier: 2 },
  { a: 'IPOD', b: 'BROADCAST', blend: 'PODCAST', clue: 'An audio show on demand', tier: 2 },
  { a: 'EMOTION', b: 'ICON', blend: 'EMOTICON', clue: 'A smiley made of punctuation', tier: 2 },
  { a: 'SITUATION', b: 'COMEDY', blend: 'SITCOM', clue: 'A funny show about everyday life', tier: 2 },
  { a: 'GUESS', b: 'ESTIMATE', blend: 'GUESSTIMATE', clue: 'A rough, guessed estimate', tier: 2 },
  { a: 'WEB', b: 'SEMINAR', blend: 'WEBINAR', clue: 'A seminar held online', tier: 2 },
  { a: 'YOGA', b: 'PILATES', blend: 'YOGALATES', clue: 'Yoga mixed with Pilates', tier: 2 },
  { a: 'ROCK', b: 'DOCUMENTARY', blend: 'ROCKUMENTARY', clue: 'A film about a rock band', tier: 2 },
  { a: 'PHONE', b: 'TABLET', blend: 'PHABLET', clue: 'A phone as big as a tablet', tier: 2 },
  // ---- Tier 3: master ----
  { a: 'BREATH', b: 'ANALYZER', blend: 'BREATHALYZER', clue: 'It tests drink-drivers', tier: 3 },
  { a: 'AVIATION', b: 'ELECTRONICS', blend: 'AVIONICS', clue: 'Aircraft electronics', tier: 3 },
  { a: 'STAG', b: 'INFLATION', blend: 'STAGFLATION', clue: 'Stagnation plus inflation', tier: 3 },
  { a: 'FRANKENSTEIN', b: 'FOOD', blend: 'FRANKENFOOD', clue: 'Genetically modified food', tier: 3 },
  { a: 'CAR', b: 'ARMAGEDDON', blend: 'CARMAGEDDON', clue: 'Total traffic chaos', tier: 3 },
  { a: 'SNOW', b: 'ARMAGEDDON', blend: 'SNOWMAGEDDON', clue: 'A huge, paralysing snowfall', tier: 3 },
  { a: 'LABRADOR', b: 'POODLE', blend: 'LABRADOODLE', clue: 'A Labrador–poodle crossbreed', tier: 3 },
  { a: 'ADVERTISEMENT', b: 'GAME', blend: 'ADVERGAME', clue: 'A game that advertises', tier: 3 },
  { a: 'NET', b: 'CITIZEN', blend: 'NETIZEN', clue: 'A citizen of the internet', tier: 3 },
  { a: 'BRACKET', b: 'TECHNOLOGY', blend: 'BRACKETOLOGY', clue: 'Predicting tournament brackets', tier: 3 },
  { a: 'CHOCOLATE', b: 'ALCOHOLIC', blend: 'CHOCOHOLIC', clue: 'Someone addicted to chocolate', tier: 3 },
  { a: 'FANTASTIC', b: 'FABULOUS', blend: 'FANTABULOUS', clue: 'Fantastic and fabulous at once', tier: 3 },
  { a: 'TELEVISION', b: 'EVANGELIST', blend: 'TELEVANGELIST', clue: 'A preacher on television', tier: 3 },
  { a: 'MALICIOUS', b: 'SOFTWARE', blend: 'MALWARE', clue: 'Software that harms', tier: 3 },
  { a: 'HUNGRY', b: 'ANGRY', blend: 'HANGRY', clue: 'Angry because hungry', tier: 3 },
  { a: 'JEANS', b: 'LEGGINGS', blend: 'JEGGINGS', clue: 'Leggings that look like jeans', tier: 3 },
];

/**
 * A blend is well formed when it splits into a head that is a prefix or a suffix
 * of A and a tail that is a prefix or a suffix of B: portmanteaus weld a word's
 * front or back to another word's front or back. Returns the bad entries, if any.
 */
export function validateBlends(list = BLENDS) {
  const bad = [];
  for (const entry of list) {
    let ok = false;
    for (let cut = 1; cut < entry.blend.length; cut += 1) {
      const head = entry.blend.slice(0, cut);
      const tail = entry.blend.slice(cut);
      const headOk = entry.a.startsWith(head) || entry.a.endsWith(head);
      const tailOk = tail.length >= 2 && (entry.b.startsWith(tail) || entry.b.endsWith(tail));
      if (headOk && tailOk) { ok = true; break; }
    }
    if (!ok) bad.push(entry);
  }
  return bad;
}

/** Pick the game's blends: 3 apprentice, 3 journeyman, 2 master, shuffled per tier. */
export function pickBlends(shuffle) {
  const byTier = [1, 2, 3].map((tier) => shuffle(BLENDS.filter((b) => b.tier === tier)));
  return [...byTier[0].slice(0, 3), ...byTier[1].slice(0, 3), ...byTier[2].slice(0, 2)];
}

/** The tier name shown on the forge card and the results list. */
export function tierName(tier) {
  return tier === 1 ? 'APPRENTICE' : tier === 2 ? 'JOURNEYMAN' : 'MASTER';
}
