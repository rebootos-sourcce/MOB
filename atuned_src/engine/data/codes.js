/* ============================================================
   THE CODES, the tables. 23 October. The functions that read them are in
   engine/codes.js.

   One fixed code for every thing the engine names, and every other label a
   source uses for that thing, written down once beside the code it means.
   Phase one of the content library: identity and plumbing only. Nothing
   here is content, nothing here moves a number, and nothing in compute()
   or trace.js reads it yet.

   WHY A CODE AND NOT A NAME. A name is display and a code is identity. S02
   was Controller until the owner renamed it Micromanager on 18 October, and
   for four days one saboteur printed as two, in two families, because the
   merge in compute() keyed on the spelling. A code never changes. A name
   may, and when it does the old name becomes a row in CODE_ALIAS and every
   record that held the code is still right.

   WHERE EACH CODE COMES FROM
     saboteur     SABDEF's own c field, S01 and up. Already fixed, kept.
     cluster      by rule from core.js: S.<seat>.<emotion>, the seat as B2K
                  keys it, or S.diffuse.<emotion> for the cross band rows.
     overshot     the code it overshoots, then .over.
     family       CODE_FAMILY below, K1 and up, in the order the book numbers
                  its clusters, I to VI (v192 lines 4501 to 4523).
     pole         its family's code, then o, the name read off FAM_POLE.
     structure    CODE_STRUCT below, X01 and up, one per record of canon.json's
                  complexes and hyper_complexes registers, in file order. The
                  code carries no tier, on purpose: canon.json files Dark
                  Triad as a hyper-complex while its own note calls it a
                  super-complex, and MOB's DESCENT files Psychopathy as a
                  super complex where canon.json files it a hyper-complex
                  (ruled so on 26 October: the super complex of the
                  Grandiosity and Predatory pair alone). A
                  ruling that moves a record between registers changes its
                  filed field and never its code.
     pair         compute()'s complex rung, two saboteurs of one family: the
                  two codes, sorted, joined by +. Order free, so the same two
                  saboteurs are one code whichever is heavier today.
     family-pair  compute()'s fourth rung, its sups, two families or poles:
                  the two codes, sorted, joined by /. The owner ruled on 23
                  October that this rung is the super complex and that
                  Character is the whole of it, at the top, so trace.js
                  names it super_complex and every surface super complex.
                  The kind keeps the name it was given for what it is made
                  of, because a kind is identity and the code never moved.
     address      the NODES number, as a string. Already the identity a
                  record stores, so the code is that number and nothing else.
     emotion      the CHILD name. Already the key p.axes and the trace's
                  fetter: ids store, so the code is that name, frozen in
                  CODE_EMOTION so a rename of CHILD fails the gate first.
     archetype    CODE_ARCH below, AR01 and up, row for row with ARCH, because
                  p.soul.arcs stores the ARCH index and p.avatar.arch the ARCH
                  name, so ARCH's order and names are both identity today.

   THE REGISTERS PORTED ON 24 OCTOBER, engine/data/registers.js. Each of
   those rows carries its own code, the c field, as SABDEF's rows do: the
   tables are this repository's own now, and a second table of codes beside
   each one would be a copy to keep in step by hand.
     charge-ladder    CHARGE_LADDER's c, LD01 and up, in canon.json's order.
                      canon.json names no ladder, so the name is the charge
                      and the word ladder, by rule: fear ladder.
     ladder-word      composed by rule and never listed: the ladder's code, a
                      dot, and the step from 1, LD05.6. A word is not a name
                      the door answers for, because canon.json puts some
                      words on two ladders. ladderPlaces(word) answers with
                      every place.
     amplifier        AMPLIFIER's c, AM01 and up. Most carry their address's
                      name, so that name now means two things, an address and
                      an amplifier, and the door asks which.
     body-quadrant    BODY_QUADRANT's c, BQ01 and up. The Compass's quadrant()
                      is not a body quadrant and has no code.
     organ            ORGAN's c, OG01 and up.
     derived-measure  DERIVED_MEASURE's c, DM01 and up. Awareness and Flow are
                      laws of HARM as well, Awareness is one of the six gates,
                      and Vitality is a reading, and none of those has a code
                      yet. So the door names the measure alone for now, and
                      when laws and gates are coded the bare word becomes
                      ambiguous, which is the true answer.
     sign             CODE_SIGN below, ZS01 and up, from Aries, the order
                      astro.js counts the ecliptic in.
     animal           CODE_ANIMAL below, CA01 and up, from Rat, the order of
                      the cycle.

   THE THREE ROW TABLES. Each row names its source, from CODE_SOURCES, or a
   list of them, or any.
     CODE_ALIAS     [source, kind, label, code, why]. A label that source
                    uses for a thing that has a code.
     CODE_UNMAPPED  [source, kind, label, why]. A label that source uses that
                    has no code, and why it has none. Refused by name.
     CODE_RETIRED   [source, kind, label, date, why]. A label withdrawn, with
                    the day and the reason. Refused by name.
   A source's own row answers for its own kind before any name in MOB's
   tables does, because it says what that source means: canon.json's
   Entitlement is address 8, where MOB's bare Entitlement is 38.

   Every row says where it was read. Book line numbers are for v192, md5
   3d2671d9, the copy reboot-os holds. canon.json is 1.0.1, md5 79951697,
   amended 27 October with The Performer hyper-complex and the Borderline-
   Sociopath open ruling, both read from the book directly, the owner having
   authorized this addition. 1.0.0 was md5 7e844c0d. The copy was re-vendored
   21 November at md5 8961dd1f, reboot-os a18cc55d, which adds
   registers.complexDeep and changes nothing else in the file, so every row
   read at 79951697 reads the same here and the version is still 1.0.1.

   AND RE-VENDORED 27 November at md5 4c83cf8c, because a18cc55d branched
   from before his closure of ruling 5 and reboot-os main (8c3aeea, the last
   commit to touch the file) has the closure and no complexDeep. No single
   reboot-os commit holds both, so this copy is main's file with
   registers.complexDeep taken from a18cc55d, in the same place, written in
   the vendored file's own layout. Every other part is main's, compared part
   by part when it was made. What that moves: open ruling 5 leaves
   open_rulings for a new resolved_rulings, and the Justification amplifier's
   tag goes from I to R. Nothing else, so the version is still 1.0.1.

   AND MOVED 6 December to md5 9d1b38a1, by one edit made the same way in
   reboot-os's file and in this copy, so the copy is still main's file with
   registers.complexDeep. Address 37's nerve, written twice, in
   registers.nodes and registers.amplifiers, goes from Splanchnic Plexus,
   which no source defines, to Lesser Splanchnic Nerve (Rohen 7e p.327 and
   p.334), and meta.amended says so. The amplifiers' nerve is not ported
   (NODES holds it), so no row here moves and the version is still 1.0.1.
   ============================================================ */
const CODE_SOURCES=[
 ['mob','this repository: its own tables, SNIFFER_SPEC.md and DESCENT'],
 ['canon','reboot-os atuned/data/canon.json, SOURCE OS CANON 1.0.1, issued 8 September by the owner, amended 27 October (The Performer, Borderline-Sociopath), complexDeep added 15 November, ruling 5 closed 27 October, the nerve under Judgment renamed 6 December, md5 9d1b38a1, the copy held at vendor/reboot-os/canon.json'],
 ['book','The Mechanics of Being v192, reboot-os atuned/data/corpus/MOB_Complete_v192.txt, md5 3d2671d9'],
 ['app','the reboot-os app tables, atuned/data/canon_tables: SAB33, SABAUTH, HYPER, NODEREG'],
 ['nodes112','reboot-os atuned/data/nodes_112.json'],
 ['any','every source in this table']];

const CODE_KINDS=[
 ['saboteur','a named saboteur, by its SABDEF code'],
 ['cluster','an inferred saboteur: two or more addresses in one point carrying one child emotion, or the cross point leftovers of one emotion'],
 ['overshot','a saboteur or cluster read past the point where it serves'],
 ['family','a hyper-complex family of HCX_LIB'],
 ['pole','a family done past the point where it helps, from FAM_POLE'],
 ['structure','a complex or hyper-complex of canon.json, whichever register it is filed in'],
 ['pair','the complex compute() makes of two saboteurs of one family'],
 ['family-pair','the super complex, the fourth rung compute() makes, its sups, of two families or poles'],
 ['address','an address of NODES'],
 ['emotion','a child emotion of CHILD'],
 ['archetype','an archetype of ARCH'],
 ['charge-ladder','one of canon.json\'s charges, with its words from the mildest to the strongest'],
 ['ladder-word','one word on one step of a charge ladder'],
 ['amplifier','an address canon.json names as an amplifier'],
 ['body-quadrant','a quarter of the body, right or left by front or back'],
 ['organ','an organ of canon.json\'s organs register'],
 ['derived-measure','one of canon.json\'s derived measures'],
 ['sign','a sign of the zodiac'],
 ['animal','an animal of the Chinese calendar']];

/* [code, MOB's name, the book's cluster numeral]. HCX_LIB is the same six in
   the same order today, and the gate holds the names, not the order, so a
   reorder of HCX_LIB moves nothing here. */
const CODE_FAMILY=[['K1','Grandiosity','I'],['K2','Predatory','II'],['K3','Collapse','III'],
 ['K4','Unbending','IV'],['K5','Dysregulation','V'],['K6','Dissociation','VI']];

/* [code, name, register it is filed in, its row in that register, R ruled by
   the owner or I inferred]. Generated from canon.json on 23 October. The
   tag is kept because canon.json's own rule is that an inferred record shows
   as inferred everywhere it appears. No children here: what each is made of
   is CODE_PARTS below, 29 November, kept apart so this table's five fields
   stay the identity they were born as. */
const CODE_STRUCT=[
 ["X01","Dominance Enforcement","complex",0,"R"],
 ["X02","Blame Displacement","complex",1,"R"],
 ["X03","Superiority-Persecution","complex",2,"R"],
 ["X04","Narcissistic","complex",3,"R"],
 ["X05","Machiavellian Tactics","complex",4,"R"],
 ["X06","Antisocial","complex",5,"R"],
 ["X07","Oscillation","complex",6,"R"],
 ["X08","Abandonment Reactivity","complex",7,"R"],
 ["X09","Unbending","complex",8,"R"],
 ["X10","Attention Seeking","complex",9,"R"],
 ["X11","Threat Scanning","complex",10,"R"],
 ["X12","Collapse","complex",11,"R"],
 ["X13","Scatter","complex",12,"R"],
 ["X14","Anticipatory Freeze","complex",13,"I"],
 ["X15","Catastrophic Bracing","complex",14,"I"],
 ["X16","Meaning Withdrawal","complex",15,"I"],
 ["X17","Retreat","complex",16,"I"],
 ["X18","Cold Analysis","complex",17,"I"],
 ["X19","Self-Erasure","complex",18,"I"],
 ["X20","Sacrificial Ledger","complex",19,"I"],
 ["X21","Exploitation","complex",20,"I"],
 ["X22","Standard Enforcement","complex",21,"I"],
 ["X23","Imposture","complex",22,"I"],
 ["X24","Malignant Narcissism","hyper_complex",0,"R"],
 ["X25","Sociopathy","hyper_complex",1,"I"],
 ["X26","Psychopathy","hyper_complex",2,"I"],
 ["X27","Machiavellianism","hyper_complex",3,"I"],
 ["X28","Megalomania","hyper_complex",4,"I"],
 ["X29","Malignant Grandiosity","hyper_complex",5,"I"],
 ["X30","Dark Triad","hyper_complex",6,"I"],
 ["X31","Persecutory Collapse","hyper_complex",7,"I"],
 ["X32","The Performer","hyper_complex",8,"I"],
 /* X33 AND X34, ADDED 7 NOVEMBER 2026. The ruling that every HCX_LIB family
    can build up into a hyper complex of its own (26 October) gave Sociopathy
    X25 for Predatory; Collapse and Unbending's own buildup entries reuse
    their existing complex-tier codes (X12, X09), already named for the
    family, so they needed nothing new. Dysregulation and Dissociation had
    no structure code of any tier carrying their own name, so DESCENT's new
    researched entries for them would not resolve without one. A new code,
    never a renamed one, per this file's own rule above. */
 ["X33","Dysregulation","hyper_complex",9,"R"],
 ["X34","Dissociation","hyper_complex",10,"R"],
 /* X35 TO X53, ADDED 21 NOVEMBER 2026. DESCENT's reference rows for the
    rest of the shadow roster (compass.js, "THE REST OF THE ROSTER") would not
    resolve without a structure code, the same gap X33 and X34 closed. New
    codes, never renamed ones. Tagged I: the names are shipped and ruled
    words, but filing them in this register is the gate's need and not a
    ruling on their tier, which stays his (TASKS.md round SM, SM9, SM17).
    One of them has a ruling now and it is not a tier: X43, Shadow, is the
    ninth stop of the ladder Lucifer names, ruled 12 December (SM16), so
    Lucifer is neither this hyper complex nor a super complex. The row stays
    filed as it is because a code is identity, and the filing still rules
    nothing. */
 ["X35","Gatekeeping","hyper_complex",11,"I"],
 ["X36","Judgment","hyper_complex",12,"I"],
 ["X37","Insatiability","hyper_complex",13,"I"],
 ["X38","Possessiveness","hyper_complex",14,"I"],
 ["X39","Reactivity","hyper_complex",15,"I"],
 ["X40","Vengeance","hyper_complex",16,"I"],
 ["X41","Violence","hyper_complex",17,"I"],
 ["X42","Fraud","hyper_complex",18,"I"],
 ["X43","Shadow","hyper_complex",19,"I"],
 ["X44","Compulsive Craving","hyper_complex",20,"I"],
 ["X45","Engineered Chaos","hyper_complex",21,"I"],
 ["X46","Sacrificial Extraction","hyper_complex",22,"I"],
 ["X47","Extractive Control","hyper_complex",23,"I"],
 ["X48","Deception","hyper_complex",24,"I"],
 ["X49","Sabotage","hyper_complex",25,"I"],
 ["X50","Forced Growth","hyper_complex",26,"I"],
 ["X51","Poisoning","hyper_complex",27,"I"],
 ["X52","Coercive Abduction","hyper_complex",28,"I"],
 ["X53","Forced Alteration","hyper_complex",29,"I"]];

/* BLAME DISPLACEMENT AND ANTISOCIAL ARE TWO CODES, X02 AND X06. canon.json
   gives both the same two saboteurs, Aggressor and Deflector, and tags both
   ruled. They are kept apart because the book names both, in two roles, in
   one paragraph (v192 line 4319): "Aggressor + Deflector -> blame
   displacement + force system" is a complex inside Malignant Narcissism, and
   "Narcissistic Complex + Antisocial Complex" is the hyper-complex itself.
   And because the shared pair is a substitution left half done, not a
   ruling that they are one: Antisocial's own note is "Rebel removed.", and
   canon.json's open ruling 6 says Rebel was ruled an archetype and "Four
   substitutions needed." So Antisocial lost a child and was given
   Blame Displacement's pair while the substitution waits. If the owner
   rules them one, the later code becomes a CODE_ALIAS row of the earlier and
   every record still resolves. Two codes merged later is additive. One code
   split later is not, because a record holding it cannot say which half it
   meant. */

/* WHAT EACH NAMED STRUCTURE IS MADE OF, 29 November. [structure code, its
   parts]. CANON-MERGE-PLAN.md D4, "keep both, joined", the systems seat's
   recommendation, applied on the owner's word that every recommendation
   already written ships as the team's pick.

   compute() makes its own complexes, two saboteurs of one family, and that
   rung is unchanged. canon.json names its own structures, and some of them
   put their saboteurs in two or three of this repository's families, so
   compute() can never make them: among them five he ruled by name,
   Superiority-Persecution, Oscillation, Attention Seeking, Threat Scanning
   and Scatter. This table is the join between the two. It says which
   saboteurs make each of canon.json's complexes, and which complexes make
   each of its hyper-complexes, so a reading could name his structure when
   its members fire. Where a reading prints it is the ai-director's call, so
   nothing reads this table yet but the gate and structPartsOf and
   structsFiring in engine/codes.js, and compute() reads the same with it
   scrambled.

   Read off canon.json's registers.complexes and registers.hyper_complexes,
   field 2, in canon.json's own order within each row, and written as codes
   rather than names: a complex's parts are saboteur codes, read through the
   door with source canon, so canon.json's Controller is S02; a
   hyper-complex's parts are structure codes. Each row is found by the row
   canon.json files the record at, never by the name, for the reason CX_DEEP
   gives: canon.json still says Rigidity where this repository says
   Unbending. X33 to X53 are this repository's own structures, with no
   canon.json record and so no parts written anywhere, and carry no row here.
   The gate holds every row to the vendored file, so a merge that moves a
   part is a named failure. */
const CODE_PARTS=[
 ["X01",["S02","S11"]],
 ["X02",["S21","S12"]],
 ["X03",["S06","S03"]],
 ["X04",["S02","S06","S11"]],
 ["X05",["S24","S17"]],
 ["X06",["S21","S12"]],
 ["X07",["S13","S09","S03"]],
 ["X08",["S03","S16","S20"]],
 ["X09",["S10","S04","S08"]],
 ["X10",["S13","S16","S18"]],
 ["X11",["S14","S08","S33"]],
 ["X12",["S03","S29","S15"]],
 ["X13",["S09","S18","S20"]],
 ["X14",["S25","S19","S33"]],
 ["X15",["S30","S14","S08"]],
 ["X16",["S27","S23","S29"]],
 ["X17",["S15","S26","S18"]],
 ["X18",["S07","S17","S11"]],
 ["X19",["S05","S16","S31"]],
 ["X20",["S22","S03","S31"]],
 ["X21",["S24","S21","S12"]],
 ["X22",["S04","S10","S11"]],
 ["X23",["S20","S12","S25"]],
 ["X24",["X04","X06"]],
 ["X25",["X04","X18"]],
 ["X26",["X04","X06","X21"]],
 ["X27",["X05","X01"]],
 ["X28",["X04","X01","X03"]],
 ["X29",["X04","X03","X02"]],
 ["X30",["X04","X05","X06"]],
 ["X31",["X12","X08","X20"]],
 ["X32",["X04","X21","X03"]]];

/* [code, ARCH's name]. Row i is ARCH[i], and the gate fails if either moves. */
const CODE_ARCH=[['AR01','Warrior'],['AR02','Sage'],['AR03','Rebel'],['AR04','Caregiver'],
 ['AR05','Creator'],['AR06','Magician'],['AR07','Ruler'],['AR08','Explorer'],['AR09','Lover'],
 ['AR10','Jester'],['AR11','Everyman'],['AR12','Innocent']];

/* [code, DOMAINS's name]. Row i is DOMAINS[i], and the gate fails if either
   moves, the same rule CODE_ARCH already holds ARCH to. Added 17 December:
   DOMAINS had no code and no gate at all, so p.soul.doms stored only a
   position and nothing caught it moving. schema.js's soulByName now resolves
   a saved name against this table at load, same as it already does for ARCH
   through p.avatar.arch; this list is what a build-time reorder would be
   caught against, the same way CODE_ARCH catches one on ARCH. */
const CODE_DOM=[['DO01','Knowledge'],['DO02','Justice'],['DO03','Imperium'],['DO04','Duty'],
 ['DO05','Fate'],['DO06','Power'],['DO07','Creation'],['DO08','Dissolution'],['DO09','Descent'],
 ['DO10','Death'],['DO11','Connection'],['DO12','Exchange'],['DO13','Restoration'],
 ['DO14','Provision'],['DO15','Play'],['DO16','Nature'],['DO17','Trickster'],['DO18','Mystery'],
 ['DO19','Guardian']];

/* [code, ZSIGN's name], in the order astro.js counts the ecliptic, so
   signOf()'s index k is row k. ZSIGN counts from Aquarius and is read through
   birth.js's ZI, and codesCheck holds row k to ZSIGN[ZI[k]]. */
const CODE_SIGN=[['ZS01','Aries'],['ZS02','Taurus'],['ZS03','Gemini'],['ZS04','Cancer'],
 ['ZS05','Leo'],['ZS06','Virgo'],['ZS07','Libra'],['ZS08','Scorpio'],['ZS09','Sagittarius'],
 ['ZS10','Capricorn'],['ZS11','Aquarius'],['ZS12','Pisces']];

/* [code, CHINESE's name], in the order of the cycle, from Rat. CHINESE is
   indexed by the year mod 12, and 2020 is a Rat year, so codesCheck holds
   row k to CHINESE[(2020 + k) mod 12]. */
const CODE_ANIMAL=[['CA01','Rat'],['CA02','Ox'],['CA03','Tiger'],['CA04','Rabbit'],
 ['CA05','Dragon'],['CA06','Snake'],['CA07','Horse'],['CA08','Goat'],['CA09','Monkey'],
 ['CA10','Rooster'],['CA11','Dog'],['CA12','Pig']];

/* the child emotions, frozen. The gate holds CHILD and CHARGES to it both ways. */
const CODE_EMOTION=['Fear','Anger','Shame','Disgust','Apathy','Shock','Sad','Surprise','Anticipation'];

const CODE_ALIAS=[
 /* saboteurs */
 ['any','saboteur','Controller','S02',"S02's name until the owner renamed it Micromanager on 18 October, finished at commit 41009c04. Shirzad Chamine, whose Positive Intelligence it comes from, calls it the Controller (SAB_PI_AS), and canon.json, the book (v192 line 4346) and the app's SAB33 still print it"],
 ['any','saboteur','Sceptic','S17',"the book's spelling of Skeptic, once, in its descent (v192 line 3088). Every other line of the book, canon.json, the app and MOB spell it Skeptic"],
 /* own renames, kept finding the old name */
 ['any','family','Rigidity','K4',"K4's name until the owner renamed it Unbending on 7 November 2026, his words: \"change rigidity to stubborn. Or unbending. Probably better.\" HCX_LIB's own d, sub and b fields for this family are unchanged"],
 ['any','structure','Rigidity','X09',"X09's name until the owner renamed it Unbending on 7 November 2026, alongside the K4 family of the same name. canon.json still files the same complex as OCPD, see the OCPD alias row below"],
 /* structures, named otherwise than canon.json names them */
 ['any','structure','Narcissism','X04',"the book's descent (v192 line 3088) and the app's HYPER table give Narcissism the three saboteurs canon.json gives Narcissistic, Controller, Hyper-Achiever and Judge, and the book's four parts, entitlement, justification, comparison and judgment, are canon.json's own note on it. MOB's DESCENT files it a complex as canon.json does; the book calls it a hyper-complex (line 4315), which is why the code carries no tier"],
 /* clinical filings. Internal only: a code is never shown as a diagnosis */
 ['any','structure','Bipolar','X07',"clinical filing, internal only. canon.json files Oscillation as Bipolar in the March table, and the book's clinical list gives Bipolar the same three saboteurs (v192 line 3090)"],
 ['any','structure','BPD','X08',"clinical filing, internal only. canon.json files Abandonment Reactivity as BPD, and the book's clinical list gives BPD the same three saboteurs (v192 line 3090)"],
 ['any','structure','OCPD','X09',"clinical filing, internal only. canon.json files its Unbending complex (named Rigidity before the owner's 7 November rename) as OCPD, and the book's clinical list gives OCPD the same three saboteurs (v192 line 3090)"],
 ['any','structure','Histrionic','X10',"clinical filing, internal only. canon.json files Attention Seeking as Histrionic, and the book's clinical list gives Histrionic the same three saboteurs (v192 line 3090)"],
 ['canon','structure','Anxiety Disorders','X11',"clinical filing, internal only. canon.json files Threat Scanning as Anxiety Disorders"],
 ['book','structure','Anxiety','X11',"clinical filing, internal only. The book's clinical list gives Anxiety the three saboteurs canon.json gives Threat Scanning (v192 line 3090)"],
 ['any','structure','Depression','X12',"clinical filing, internal only. canon.json files its Collapse complex as Depression, and the book's clinical list gives Depression the same three saboteurs (v192 line 3090)"],
 ['canon','structure','ADHD','X13',"clinical filing, internal only. canon.json files Scatter as ADHD. The book's clinical list has no ADHD"],
 /* families */
 ['any','family','Narcissism','K1',"the book names cluster I Narcissism (v192 line 4501), and SNIFFER_SPEC.md section 5 maps Grandiosity to cluster I, Narcissism"],
 /* archetypes */
 ['any','archetype','Caretaker','AR04',"SNIFFER_SPEC.md section 4 and canon.json's jungian register name it Caretaker. ARCH, ARCH18, the app's ARCH12 and ARCH18 and canon.json's archetype register name it Caregiver, and none of those tables carries both"],
 /* ONE EACH, 29 November, CANON-MERGE-PLAN.md D6, the systems seat's
    recommendation applied on the owner's word. Both were CODE_UNMAPPED rows
    until then, "whether they are one is the owner's call". Aliases of the
    code only: ARCH's own names and order, which every record stores, do not
    move, and ARCH18 keeps its Outlaw, Orphan and Everyman rows as they were,
    so no reading that looks a row up by name changes. */
 ['any','archetype','Outlaw','AR03',"the book prints \"Outlaw (Rebel)\" as one row, SNIFFER_SPEC.md section 4 and canon.json's jungian register carry Outlaw where ARCH carries Rebel, and ui/avatarui.js and ui/analytics.js already read ARCH18's Outlaw row for the Rebel. One archetype, ruled by the plan's D6 on 29 November"],
 ['any','archetype','Orphan','AR11',"SNIFFER_SPEC.md section 4 and canon.json's jungian register carry Orphan where ARCH carries Everyman, and in Pearson's later book with Margaret Mark the Orphan's place is taken by the Everyman. One archetype, ruled by the plan's D6 on 29 November. ARCH18 still carries an Orphan row and an Everyman row, and the readers find the Everyman row by name"],
 /* emotions */
 ['any','emotion','Sadness','Sad',"the Sad axis as MOB's node map, SAB33, canon.json's ladders and the book's bands spell it. REROUTE, CHG2FET and compute() already read the two as one"],
 /* addresses, named or numbered otherwise */
 [['canon','book'],'address','Entitlement','8',"canon.json and the book (v192 line 8776) name this Root address Entitlement. MOB names it Entitlement (Root) since 29 November, because MOB gives the bare name Entitlement to its Solar address at the Renal Plexus"],
 [['canon','book'],'address','Entitlement (Will-based)','38',"canon.json and the book (v192 line 8808) name this Solar address so. MOB names it Entitlement"],
 [['canon','book'],'address','Resentment','43',"canon.json and the book (v192 line 8813) name this address Resentment. MOB names it Resentment (Solar), beside its Resentment (Heart)"],
 [['canon','book'],'address','Self-Judgment','46',"canon.json and the book (v192 line 8816) name this address Self-Judgment. MOB names it Self-Judgment (Solar), beside its Self-Judgment (Heart)"],
 [['canon','book'],'address','Using Spiritual Language to Manipulate','75',"canon.json and the book (v192 line 8847) name this Throat address so. MOB names it Spiritual Language To Manipulate"],
 ['canon','address','Doubt of Source','88',"canon.json writes Source where MOB, the book and the app write God, by its own lock that the divine term is Source. MOB named it Doubt Of God until 1 January 2027, and names it On My Own since (ADDR_NM, nodes.js)"],
 ['canon','address','Unworthy of Source','98',"canon.json's Source for God. MOB names it Unworthy Of God"],
 ['canon','address','Knowing Better than Source','99',"canon.json's Source for God. MOB named it Knowing Better Than God until 12 December, and names it Defiance since"],
 ['canon','address','Fear of Source','102',"canon.json's Source for God. MOB names it Fear Of God"],
 ['canon','address','Anger at Source','103',"canon.json's Source for God. MOB names it Anger At God"],
 /* 108's old name, kept finding it. Its old nerve, the Ascension Column, and
    99's, the Default Mode Network, get no row: the door has no nerve kind
    (CODE_KINDS), and both rows carry n null now (nodes.js says why) */
 [['canon','book','mob'],'address','Endless Seeking','108',"canon.json and the book (v192 line 8883) name this Crown address so, and MOB did until 12 December, when the owner renamed it Restless, his words: \"Change endless seeking to restless.\""],
 /* 99's old name, the same way. canon.json is not a source of this row: it
    writes Source for God, and its spelling is the row above */
 [['book','mob'],'address','Knowing Better Than God','99',"the book (v192 line 8873) names this Crown address Knowing Better than God, and MOB named it Knowing Better Than God until 12 December, when the owner renamed it Defiance. He ruled Hubris first, his words: \"knowing better than God is hubris. Change it to hubris.\" 89 already carries Hubris, so he picked Defiance"],
 [['canon','book'],'address','109','112',"canon.json and the book (v192 line 8886) number the field nodes in another order. Their 109 is Gaia Gateway, MOB's 112"],
 [['canon','book'],'address','110','111',"canon.json and the book number the field nodes in another order. Their 110 is Earth Star, MOB's 111"],
 [['canon','book'],'address','111','109',"canon.json and the book number the field nodes in another order. Their 111 is Soul Star, MOB's 109, Sol Star"],
 [['canon','book'],'address','112','110',"canon.json and the book number the field nodes in another order. Their 112 is Stellar Gateway, MOB's 110"],
 ['any','address','Soul Star','109',"every source but MOB spells MOB's Sol Star this way: canon.json, the book, the app's NODEREG and nodes_112"],
 ['mob','address','Root_08_Unnamed','8',"address 8's key until 29 November, when MOB named it Entitlement (Root), the name the app's NODEREG already gave it. The app's own row for that name was dropped the same day, since it is now MOB's own name and the row would say nothing"]];

const CODE_UNMAPPED=[
 /* emotions: labels for a charge that are not one of the child emotions */
 ['mob','emotion','Joy',"a charge label on MOB's node map. REROUTE sends it to Apathy by rule, and CHILD gives Joy as the coherent pole of Sad, so it names no child emotion"],
 ['mob','emotion','Resentment',"a charge label on MOB's node map. REROUTE sends it to Anger by rule, and the book holds resentment apart from anger (v192 line 4319)"],
 ['canon','emotion','joy',"canon.json's charge label at its addresses and in its ladders. Not a child emotion, and canon.json's open ruling 1 says the rosters of the base emotions disagree"],
 ['canon','emotion','resent',"canon.json's charge label at its addresses and in its ladders. Not a child emotion"],
 ['canon','emotion','love',"canon.json's charge at Expectation and at False Love. No table in either repository routes it to a child emotion"],
 ['canon','emotion','anxiety',"canon.json's charge at Compulsion, in the Root. MOB's CHG2FET routes the word to Anticipation, which is a rule, not a name"],
 ['book','emotion','Happiness',"a band axis of the book's saboteur library, The Negotiator's second (v192 line 4338). Not a child emotion"],
 ['book','emotion','Entitlement',"a band axis of the book's saboteur library, the Controller's third (v192 line 4346). Not a child emotion"],
 ['book','emotion','Resentment',"a band axis of the book's saboteur library, the Victim's second (v192 line 4350). Not a child emotion"],
 /* saboteurs: names that are not one of SABDEF's */
 ['mob','saboteur','Bully',"carried in SABAUTH with a composition of its own, and not a saboteur SABDEF codes: no SAB33 row and no card"],
 ['mob','saboteur','Codependent',"carried in SABAUTH with a composition of its own, and not a saboteur SABDEF codes"],
 ['mob','saboteur','Critic',"carried in SABAUTH with a composition of its own, and not a saboteur SABDEF codes"],
 ['mob','saboteur','Hero',"carried in SABAUTH with a composition of its own, and not a saboteur SABDEF codes. ARCH18 also carries Hero as an archetype"],
 ['mob','saboteur','Intellectualizer',"carried in SABAUTH with a composition of its own, and not a saboteur SABDEF codes"],
 ['mob','saboteur','Nonconformist',"carried in SABAUTH with a composition of its own, and not a saboteur SABDEF codes"],
 ['mob','saboteur','Savior',"carried in SABAUTH with a composition of its own, and not a saboteur SABDEF codes"],
 ['any','saboteur','Rebel',"canon.json's open ruling 6: ruled a Jungian archetype, still standing in four places as a saboteur. MOB's SABAUTH and the app's still carry it. As an archetype it is AR03"],
 ['app','saboteur','Rescuer',"the app's SABAUTH carries it. canon.json's open ruling 7 rules it a head archetype, not one of the saboteurs"],
 ['app','saboteur','The Withholder',"the app's last SAB33 row, where MOB and canon.json carry Avoider, with another charge profile, fear and silence. reboot-os records Avoider as missing from that table, not renamed (atuned/docs/ATUNED_SUCCESS_AND_DECISION_LOGGING_RULE_2026-10-18.md line 47)"],
 /* archetypes outside ARCH */
 ['any','archetype','Hero',"carried by ARCH18 and canon.json's archetype register, not by ARCH, the roster a record stores. The roster's count is open (SNIFFER_SPEC.md section 4)"],
 ['any','archetype','Mentor',"carried by ARCH18 and canon.json's archetype register, not by ARCH, the roster a record stores. The roster's count is open (SNIFFER_SPEC.md section 4)"],
 ['any','archetype','Shadow',"carried by ARCH18 and canon.json's archetype register, not by ARCH, the roster a record stores. The roster's count is open (SNIFFER_SPEC.md section 4)"],
 ['any','archetype','Shapeshifter',"carried by ARCH18 and canon.json's archetype register, not by ARCH, the roster a record stores. The roster's count is open (SNIFFER_SPEC.md section 4)"],
 ['any','archetype','Healer',"carried by ARCH18 and canon.json's archetype register, not by ARCH, the roster a record stores. The roster's count is open (SNIFFER_SPEC.md section 4)"],
 ['canon','archetype','Pleaser',"canon.json's archetype register carries Pleaser, which MOB and canon.json both carry as the saboteur S05. ARCH has no Pleaser"],
 /* structures with no canon.json record */
 ['book','structure','Borderline-Sociopath',"a link in the book's descent (v192 line 3088) that canon.json has no record of. Confirmed by reading the book directly, chapter 17: named only by effect, between Psychopathy and Megalomania, never given a saboteur or complex breakdown, so it is canon.json's open ruling 12, not a structure code"],
 ['app','structure','Bipolar Disorder',"the app's HYPER table, with Nonconformist where canon.json's Oscillation, filed as Bipolar, has Restless. Whether they are one record is not written anywhere"],
 ['app','structure','Borderline Personality Disorder',"the app's HYPER table, sharing no saboteur with canon.json's Abandonment Reactivity, filed as BPD. Whether they are one record is not written anywhere"],
 ['app','structure','Obsessive-Compulsive Disorder',"the app's HYPER table. canon.json files its Unbending complex (named Rigidity before the owner's 7 November rename) as OCPD, a different filing, with Stickler where this has Overthinker"],
 ['app','structure','Antisocial Personality Disorder',"the app's HYPER table, with Nonconformist and Judge where canon.json's Antisocial has Deflector. Whether they are one record is not written anywhere"],
 ['app','structure','Schizoid Personality Disorder',"the app's HYPER table. No canon.json record carries the name"],
 ['app','structure','Histrionic Personality Disorder',"the app's HYPER table, with Pleaser and Escapist where canon.json's Attention Seeking, filed as Histrionic, has People-Pleaser and Dreamer. Whether they are one record is not written anywhere"],
 /* addresses */
 ['nodes112','address','PARAM SHIVA / ASCENSION',"nodes_112 puts it at 112, where MOB has Gaia Gateway, and has no Gaia Gateway anywhere. Whether they are one node is not written anywhere"],
 ['nodes112','address','112',"nodes_112's 112 is PARAM SHIVA / ASCENSION, where MOB's is Gaia Gateway. Whether they are one node is not written anywhere"]];

const CODE_RETIRED=[
 ['mob','saboteur','Superior','2026-10-22',"retired from SAB_LIB at commit 41009c04. No source of the owner's defines it, TULA carries the idea as Entitlement on the saboteurs Narcissism is made of, all three of its addresses belong to canon rows, and it fired with Aggressor on 88 per cent of the fields where either fired"]];
