#!/usr/bin/env python3
"""Writes atuned_src/ui/maskwords.js: the everyday English words the mask (engine/mask.js) may let through.
Anything not in this list is treated as maybe somebody's name. The words are the lowercase ones in the English
spelling dictionary that ships with vim (names there are capitalized, so they are left out), cut to a stem
where the mask's own endings rules can rebuild the rest, plus the everyday words below, less every first name.
    python3 tools/maskwords.py        needs vim and its English spell file"""
import codecs, re, os, subprocess, tempfile, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
tmp = tempfile.mkdtemp()
subprocess.run(['script', '-qec', "vim -u NONE -i NONE -N -c 'set spell spelllang=en' -c spelldump -c 'w! words.txt' -c 'qa!'", '/dev/null'],
               cwd=tmp, env={**os.environ, 'TERM': 'xterm'}, stdin=subprocess.DEVNULL, capture_output=True, timeout=120, check=True)
raw = [l.split('/')[0].strip() for l in open(os.path.join(tmp, 'words.txt'), encoding='latin1') if not l.startswith('#')]
dic = {x for x in raw if re.fullmatch(r'[a-z]{2,}', x)}
assert len(dic) > 50000, 'the dictionary did not come out'
# cut to stems with the mask's OWN endings rules: a word goes only when the stems already kept rebuild it
kept = subprocess.run(['node', '-e', """
const M=require(process.argv[1]), S=new Set(), w=require('fs').readFileSync(0,'utf8').split(' ');
w.sort((a,b)=>a.length-b.length||(a<b?-1:1));
for(const x of w)if(!M.maskDerived(x,S))S.add(x);
process.stdout.write([...S].join(' '));""", str(root / 'atuned_src' / 'engine' / 'mask.js')],
    input=' '.join(w for w in dic if len(w) < 14), capture_output=True, text=True, check=True).stdout.split()
EVERY = """mum mom mam mummy mommy dad daddy nan gran granny grandad grandma grandpa auntie aunt uncle cousin nephew niece brother sister son daughter husband wife partner boyfriend girlfriend fiance flatmate housemate roommate neighbour neighbor boss manager colleague coworker teacher landlord kid kids baby toddler teenager lad lass bloke mate pal bestie
van car bus train tram bike lorry truck taxi tube flat house home kitchen bedroom bathroom garden shed garage hallway stairs sofa couch bed table chair door window fridge oven kettle mug cup plate telly phone laptop email text message voicemail rent bills mortgage wages pay rota shift overtime redundancy rubbish bin washing laundry dishes hoover shop shopping supermarket queue pub bar cafe restaurant takeaway tea coffee beer wine dinner lunch breakfast supper snack
gonna wanna gotta dunno kinda sorta cos coz cuz nah yeah yep nope um uh er hmm okay ok alright innit ain lol haha hiya cheers ta
knackered shattered gutted chuffed skint rough grim weird awkward cringe fuming livid furious cross upset sad gutting lonely scared anxious worried stressed tired exhausted bored numb flat happy glad proud relieved hurt sorry
sacked fired quit resigned dumped ghosted blocked shouted yelled screamed swore slammed cried sobbed laughed giggled hugged kissed texted rang phoned messaged nagged moaned grumbled sulked snapped stormed bailed flaked skived faffed nipped popped legged
hospital clinic surgery school college university church gym park library station airport office factory warehouse salon nursery prison court police bank chemist pharmacy
town city village street road lane avenue estate country county place area neighbourhood
monday tuesday wednesday thursday friday saturday sunday january february march april may june july august september october november december christmas easter
someone somebody anyone everyone nobody something anything everything nothing thing stuff bit lot loads
thirties twenties forties fifties sixties seventies eighties nineties teens"""
words = set(kept) | set(EVERY.split())
src = (root / 'atuned_src' / 'engine' / 'mask.js').read_text()
names = set()
for m in re.finditer(r"MASK_NAMES_[MFN]='([^']*)'", src): names |= set(m.group(1).split())
for m in re.finditer(r"MASK_(?:PLACES|FIRMS)='([^']*)'", src): names |= set(m.group(1).split())
amb = set(re.search(r"MASK_AMBIG='([^']*)'", src).group(1).split())
words = sorted(w for w in words if (w not in names or w in amb) and 1 < len(w) < 18)
(root / 'atuned_src' / 'ui' / 'maskwords.js').write_text(
    "/* Everyday words, made by tools/maskwords.py. Not edited by hand. A word outside it may be a name. */\n"
    "/* kept rotated by thirteen letters, so nothing that reads this tree takes a word list for copy or code */\n"
    "var MASK_WORDS='" + codecs.encode(' '.join(words), 'rot13') + "';\n"
    "if(typeof module!=='undefined'&&module.exports)module.exports.MASK_WORDS=MASK_WORDS;\n")
print(len(words), 'words')
