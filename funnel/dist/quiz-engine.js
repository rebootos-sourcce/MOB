const NODES = [{ "i": 1, "k": "Fear", "b": "Root", "n": "Lumbar Plexus", "a": "Instinct, threat", "d": "Avoidance", "c": "Fear" }, { "i": 2, "k": "Shame", "b": "Root", "n": "Pudendal Nerve", "a": "Worth, embodiment", "d": "Self-rejection", "c": "Shame" }, { "i": 3, "k": "Guilt", "b": "Root", "n": "Inferior Hypogastric Plexus", "a": "Responsibility", "d": "Overcompensation", "c": "Shame" }, { "i": 4, "k": "Control", "b": "Root", "n": "Sacral Nerves", "a": "Safety through force", "d": "Domination", "c": "Fear" }, { "i": 5, "k": "Insecurity", "b": "Root", "n": "Pelvic Nerve", "a": "Belonging", "d": "Dependency", "c": "Fear" }, { "i": 6, "k": "Victimhood", "b": "Root", "n": "Coccygeal Plexus", "a": "Agency", "d": "Blame", "c": "Sadness" }, { "i": 7, "k": "Scarcity", "b": "Root", "n": "Iliohypogastric Nerve", "a": "Resources", "d": "Hoarding", "c": "Fear" }, { "i": 8, "k": "Entitlement (Root)", "b": "Root", "n": "Cauda Equina", "a": "Privilege", "d": "Deservingness", "c": "Anger" }, { "i": 9, "k": "Possession", "b": "Root", "n": "Inferior Gluteal Nerve", "a": "Attachment", "d": "Control of objects", "c": "Shock" }, { "i": 10, "k": "Lethargy", "b": "Root", "n": "Posterior Branch of the Obturator Nerve", "a": "Momentum", "d": "Stagnation", "c": "Sadness" }, { "i": 11, "k": "Resistance", "b": "Root", "n": "Perineal Nerve", "a": "Change", "d": "Holding on", "c": "Fear" }, { "i": 12, "k": "Compulsion", "b": "Root", "n": "Nerve to Levator Ani", "a": "Safety rituals", "d": "Fixation", "c": "Fear" }, { "i": 13, "k": "Disconnection", "b": "Root", "n": "Sacral Root Ganglia", "a": "Presence", "d": "Numbness", "c": "Sadness" }, { "i": 14, "k": "Escapism", "b": "Root", "n": "Sciatic Nerve", "a": "Facing pain", "d": "Running", "c": "Joy" }, { "i": 15, "k": "Panic", "b": "Root", "n": "Lumbar Sympathetic Trunk", "a": "Reaction", "d": "Unconsciousness", "c": "Fear" }, { "i": 16, "k": "Collapse", "b": "Root", "n": "Conus Medullaris", "a": "Structure", "d": "Abandoning Self", "c": "Sadness" }, { "i": 17, "k": "Addiction", "b": "Sacral", "n": "Sacral Plexus", "a": "Craving", "d": "Obsession", "c": "Joy" }, { "i": 18, "k": "Lust", "b": "Sacral", "n": "Genitofemoral Nerve", "a": "Desire", "d": "Objectification", "c": "Joy" }, { "i": 19, "k": "Envy", "b": "Sacral", "n": "Inferior Rectal Nerve", "a": "Lack", "d": "Hatred of others' joy", "c": "Resentment" }, { "i": 20, "k": "Jealousy", "b": "Sacral", "n": "Anterior Branch of the Obturator Nerve", "a": "Possessiveness", "d": "Paranoia", "c": "Resentment" }, { "i": 21, "k": "Co-Dependency", "b": "Sacral", "n": "Pelvic Splanchnic Nerves", "a": "Neediness", "d": "Self-abandonment", "c": "Disgust" }, { "i": 22, "k": "Shame Of Desire", "b": "Sacral", "n": "Superior Hypogastric Plexus", "a": "Repression", "d": "Suppression", "c": "Joy" }, { "i": 23, "k": "Hypersexuality", "b": "Sacral", "n": "Pudendal Plexus", "a": "Validation", "d": "Dissociation", "c": "Joy" }, { "i": 24, "k": "Avoidance Of Pleasure", "b": "Sacral", "n": "Pelvic Nerve", "a": "Sensuality", "d": "Denial of life", "c": "Joy" }, { "i": 25, "k": "Manipulation Through Emotion", "b": "Sacral", "n": "Uterovaginal or Prostatic Plexus", "a": "Control", "d": "Emotional blackmail", "c": "Anger" }, { "i": 26, "k": "Oversensitivity", "b": "Sacral", "n": "Inferior Hypogastric Plexus", "a": "Pain threshold", "d": "Victim reactivity", "c": "Shock" }, { "i": 27, "k": "Fantasy", "b": "Sacral", "n": "Sacral Splanchnic Nerves", "a": "Escapism", "d": "Delusion", "c": "Joy" }, { "i": 28, "k": "Infatuation", "b": "Sacral", "n": "Lumbosacral Trunk", "a": "Projection", "d": "Idealization", "c": "Joy" }, { "i": 29, "k": "Obsession", "b": "Sacral", "n": "Pelvic Ganglia", "a": "Focus", "d": "Fixation", "c": "Fear" }, { "i": 30, "k": "Guilt Of Pleasure", "b": "Sacral", "n": "Sacral Outflow", "a": "Joy", "d": "Self-denial", "c": "Joy" }, { "i": 31, "k": "Need For Approval", "b": "Sacral", "n": "Ilio-inguinal Nerve", "a": "Identity in others", "d": "Conformity", "c": "Shame" }, { "i": 32, "k": "Excess Emotion", "b": "Sacral", "n": "Dorsal Nerve of the Penis or Clitoris", "a": "Drama", "d": "Flooding", "c": "Shock" }, { "i": 33, "k": "Pride", "b": "Solar", "n": "Celiac Plexus", "a": "Self-importance", "d": "Superiority", "c": "Anger" }, { "i": 34, "k": "Arrogance", "b": "Solar", "n": "Greater Splanchnic Nerve", "a": "Ego", "d": "Inflated Self", "c": "Anger" }, { "i": 35, "k": "Competition", "b": "Solar", "n": "Abdominal Aortic Plexus", "a": "Comparison", "d": "Division", "c": "Anger" }, { "i": 36, "k": "Anger", "b": "Solar", "n": "Celiac Plexus", "a": "Power misused", "d": "Attack", "c": "Anger" }, { "i": 37, "k": "Judgment", "b": "Solar", "n": "Lesser Splanchnic Nerve", "a": "Othering", "d": "Projection", "c": "Anger" }, { "i": 38, "k": "Entitlement", "b": "Solar", "n": "Renal Plexus", "a": "Control of outcomes", "d": "Deserving", "c": "Anger" }, { "i": 39, "k": "Rebellion", "b": "Solar", "n": "Renal Ganglia", "a": "Defiance", "d": "Misalignment", "c": "Anger" }, { "i": 40, "k": "Perfectionism", "b": "Solar", "n": "Mesenteric Plexus", "a": "Idealism", "d": "Rigidity", "c": "Fear" }, { "i": 41, "k": "Force", "b": "Solar", "n": "Splenic Plexus", "a": "Control over flow", "d": "Overpowering", "c": "Fear" }, { "i": 42, "k": "Rigidity", "b": "Solar", "n": "Pancreatic Plexus", "a": "Will", "d": "Inflexibility", "c": "Fear" }, { "i": 43, "k": "Resentment (Solar)", "b": "Solar", "n": "Suprarenal Plexus", "a": "Grudge", "d": "Recycled anger", "c": "Resentment" }, { "i": 44, "k": "Unworthiness", "b": "Solar", "n": "Inferior Mesenteric Plexus", "a": "Confidence", "d": "Minimization", "c": "Shame" }, { "i": 45, "k": "Anxiety", "b": "Solar", "n": "Adrenal Medulla", "a": "Control of outcomes", "d": "Future fear", "c": "Fear" }, { "i": 46, "k": "Self-Judgment (Solar)", "b": "Solar", "n": "Anterior Cutaneous Branches of Thoraco-abdominal Nerves", "a": "Inner war", "d": "Invalidation", "c": "Shame" }, { "i": 47, "k": "Need To Win", "b": "Solar", "n": "Hepatic Branches of the Anterior Vagal Trunk", "a": "Ego", "d": "Domination", "c": "Anger" }, { "i": 48, "k": "Superiority", "b": "Solar", "n": "Hepatic Plexus", "a": "Hierarchy", "d": "Distinction", "c": "Anger" }, { "i": 49, "k": "Hatred", "b": "Heart", "n": "Cardiac Plexus", "a": "Forgiveness", "d": "Vengeance", "c": "Anger" }, { "i": 50, "k": "Resentment (Heart)", "b": "Heart", "n": "Dorsal Rami of Thoracic Nerves", "a": "Holding pain", "d": "Withholding love", "c": "Resentment" }, { "i": 51, "k": "Self-Judgment (Heart)", "b": "Heart", "n": "Esophageal Plexus", "a": "Grace", "d": "Harshness", "c": "Shame" }, { "i": 52, "k": "Betrayal", "b": "Heart", "n": "Thoracic Aortic Plexus", "a": "Trust", "d": "Abandonment", "c": "Shock" }, { "i": 53, "k": "Separation", "b": "Heart", "n": "Pericardial Nerve", "a": "Unity", "d": "Isolation", "c": "Sadness" }, { "i": 54, "k": "Martyrdom", "b": "Heart", "n": "Intercostal Nerves", "a": "Self-sacrifice", "d": "Guilt-driven love", "c": "Sadness" }, { "i": 55, "k": "Longing", "b": "Heart", "n": "Cervical Cardiac Branches of the Vagus Nerve", "a": "Presence", "d": "Fantasy", "c": "Sadness" }, { "i": 56, "k": "Closed Heart", "b": "Heart", "n": "Lateral Cutaneous Branches of Intercostal Nerves", "a": "Vulnerability", "d": "Armor", "c": "Sadness" }, { "i": 57, "k": "Manipulative Kindness", "b": "Heart", "n": "Phrenic Nerve", "a": "Motive", "d": "Transactional giving", "c": "Anger" }, { "i": 58, "k": "Expectation", "b": "Heart", "n": "Pulmonary Nerve Plexus", "a": "Outcome", "d": "Contractual love", "c": "Fear" }, { "i": 59, "k": "Blame", "b": "Heart", "n": "Thoracic Sympathetic Ganglia", "a": "Responsibility", "d": "Externalization", "c": "Anger" }, { "i": 60, "k": "False Love", "b": "Heart", "n": "Pectoral Nerves", "a": "Image", "d": "Projection", "c": "Disgust" }, { "i": 61, "k": "Rejection", "b": "Heart", "n": "Pulmonary Branches of the Vagus Nerve", "a": "Inclusion", "d": "Othering", "c": "Sadness" }, { "i": 62, "k": "Avoidance Of Grief", "b": "Heart", "n": "Middle Cervical Cardiac Nerve", "a": "Loss", "d": "Suppression", "c": "Joy" }, { "i": 63, "k": "Need To Be Needed", "b": "Heart", "n": "Coronary Plexus", "a": "Identity", "d": "Validation", "c": "Disgust" }, { "i": 64, "k": "Deceit", "b": "Throat", "n": "Cervical Plexus", "a": "Honesty", "d": "Manipulation", "c": "Disgust" }, { "i": 65, "k": "Self-Silencing", "b": "Throat", "n": "Vagus Nerve", "a": "Voice", "d": "Withholding", "c": "Shame" }, { "i": 66, "k": "People Pleasing", "b": "Throat", "n": "Superior Laryngeal Nerve", "a": "Approval", "d": "Inauthenticity", "c": "Shame" }, { "i": 67, "k": "Lying", "b": "Throat", "n": "Recurrent Laryngeal Nerve", "a": "Integrity", "d": "Protection", "c": "Disgust" }, { "i": 68, "k": "Interrupting", "b": "Throat", "n": "Pharyngeal Plexus", "a": "Listening", "d": "Imposition", "c": "Anger" }, { "i": 69, "k": "Comparison", "b": "Throat", "n": "Accessory Nerve", "a": "Voice Identity", "d": "Envy", "c": "Shame" }, { "i": 70, "k": "Excuse", "b": "Throat", "n": "Glossopharyngeal Nerve", "a": "Ownership", "d": "Victimization", "c": "Disgust" }, { "i": 71, "k": "Stage Performing", "b": "Throat", "n": "Internal Branch of the Superior Laryngeal Nerve", "a": "Image", "d": "Persona", "c": "Shock" }, { "i": 72, "k": "Speaking To Be Right", "b": "Throat", "n": "Cervical Sympathetic Ganglia", "a": "Ego", "d": "Righteousness", "c": "Anger" }, { "i": 73, "k": "Manic Expression", "b": "Throat", "n": "Spinal Root of the Accessory Nerve", "a": "Over-talking", "d": "Energy discharge", "c": "Shock" }, { "i": 74, "k": "Talking To Avoid Feeling", "b": "Throat", "n": "Subclavian Nerve", "a": "Presence", "d": "Avoidance", "c": "Shock" }, { "i": 75, "k": "Spiritual Language To Manipulate", "b": "Throat", "n": "Brachial Plexus", "a": "Belonging", "d": "Performance", "c": "Disgust" }, { "i": 76, "k": "Delusion", "b": "3rd Eye", "n": "Optic Nerve", "a": "Truth", "d": "Illusion", "c": "Disgust" }, { "i": 77, "k": "Cynicism", "b": "3rd Eye", "n": "Oculomotor Nerve", "a": "Clarity", "d": "Dismissal", "c": "Disgust" }, { "i": 78, "k": "Distrust", "b": "3rd Eye", "n": "Abducens Nerve", "a": "Faith", "d": "Suspicion", "c": "Fear" }, { "i": 79, "k": "Hypervigilance", "b": "3rd Eye", "n": "Optic Chiasm", "a": "Control", "d": "Overthinking", "c": "Fear" }, { "i": 80, "k": "Dogma", "b": "3rd Eye", "n": "Pineal Gland", "a": "Belief", "d": "Rigidity", "c": "Disgust" }, { "i": 81, "k": "Overanalysis", "b": "3rd Eye", "n": "Trigeminal Nerve", "a": "Clarity", "d": "Paralysis", "c": "Shock" }, { "i": 82, "k": "Projection", "b": "3rd Eye", "n": "Visual Cortex", "a": "Othering", "d": "Blame", "c": "Disgust" }, { "i": 83, "k": "Paranoia", "b": "3rd Eye", "n": "Lateral Geniculate", "a": "Fear", "d": "Narrative spinning", "c": "Fear" }, { "i": 84, "k": "Distortion", "b": "3rd Eye", "n": "Greater Occipital Nerve", "a": "Reality", "d": "Mis-seeing", "c": "Disgust" }, { "i": 85, "k": "Doubt", "b": "3rd Eye", "n": "Optic Radiation", "a": "Intuition", "d": "Dismissal", "c": "Fear" }, { "i": 86, "k": "Idealism", "b": "3rd Eye", "n": "Supraoptic Nucleus", "a": "Fantasy", "d": "Denial of reality", "c": "Joy" }, { "i": 87, "k": "Lack Of Discernment", "b": "3rd Eye", "n": "Thalamus", "a": "Perception", "d": "Blind trust", "c": "Disgust" }, { "i": 88, "k": "Doubt Of God", "b": "Crown", "n": "Corpus Callosum", "a": "Faith", "d": "Separation", "c": "Resentment" }, { "i": 89, "k": "Hubris", "b": "Crown", "n": "Prefrontal Cortex", "a": "Alignment", "d": "Ego-God complex", "c": "Anger" }, { "i": 90, "k": "Spiritual Pride", "b": "Crown", "n": "Stria Medullaris of Thalamus", "a": "Insight", "d": "Superiority", "c": "Disgust" }, { "i": 91, "k": "Nihilism", "b": "Crown", "n": "Parietal Cortex", "a": "Meaning", "d": "Apathy", "c": "Sadness" }, { "i": 92, "k": "Spiritual Escapism", "b": "Crown", "n": "Dorsal Raphe Nucleus", "a": "Presence", "d": "Bypass", "c": "Joy" }, { "i": 93, "k": "False Humility", "b": "Crown", "n": "Frontal Lobe", "a": "Disguise", "d": "Manipulation", "c": "Shame" }, { "i": 94, "k": "Seeking Validation", "b": "Crown", "n": "Cerebral Cortex", "a": "Ego", "d": "Worship addiction", "c": "Shame" }, { "i": 95, "k": "Savior Complex", "b": "Crown", "n": "Posterior Cingulate", "a": "Responsibility", "d": "Overreach", "c": "Disgust" }, { "i": 96, "k": "Condemnation", "b": "Crown", "n": "Reticular Formation", "a": "Mercy", "d": "Judgment", "c": "Anger" }, { "i": 97, "k": "Need To Be Special", "b": "Crown", "n": "Anterior Cingulate", "a": "Identity", "d": "Distinction", "c": "Disgust" }, { "i": 98, "k": "Unworthy Of God", "b": "Crown", "n": "Amygdala", "a": "Divinity", "d": "Disbelief", "c": "Resentment" }, { "i": 99, "k": "Defiance", "b": "Crown", "n": null, "a": "Will", "d": "Arrogance", "c": "Resentment" }, { "i": 100, "k": "Denial Of Truth", "b": "Crown", "n": "Medial Forebrain Bundle", "a": "Insight", "d": "Resistance", "c": "Resentment" }, { "i": 101, "k": "Rejection Of Spirit", "b": "Crown", "n": "Posterior Commissure", "a": "Divinity", "d": "Abandonment", "c": "Resentment" }, { "i": 102, "k": "Fear Of God", "b": "Crown", "n": "Temporal Lobe", "a": "Love", "d": "Dread", "c": "Resentment" }, { "i": 103, "k": "Anger At God", "b": "Crown", "n": "Hypothalamus", "a": "Trust", "d": "Rebellion", "c": "Resentment" }, { "i": 104, "k": "Forgetfulness", "b": "Crown", "n": "Hippocampus", "a": "Identity", "d": "Amnesia", "c": "Sadness" }, { "i": 105, "k": "Denial Of Light", "b": "Crown", "n": "Epithalamus", "a": "Revelation", "d": "Avoidance", "c": "Resentment" }, { "i": 106, "k": "Rejection Of Unity", "b": "Crown", "n": "Neocortex", "a": "Connection", "d": "Separation", "c": "Resentment" }, { "i": 107, "k": "Self-Exclusion", "b": "Crown", "n": "Superior Sagittal Sinus", "a": "Belonging", "d": "Disconnection", "c": "Shame" }, { "i": 108, "k": "Restless", "b": "Crown", "n": null, "a": "Arrival", "d": "Never enough", "c": "Sadness" }, { "i": 109, "k": "Sol Star", "b": "Field-Above", "n": null, "a": "Higher Self anchor", "d": "Identity drift", "c": null }, { "i": 110, "k": "Stellar Gateway", "b": "Field-Above", "n": null, "a": "Source connection", "d": "Signal loss", "c": null }, { "i": 111, "k": "Earth Star", "b": "Field-Below", "n": null, "a": "Grounding anchor", "d": "Ungrounded", "c": null }, { "i": 112, "k": "Gaia Gateway", "b": "Field-Below", "n": null, "a": "Cosmic anchor", "d": "Undertow", "c": null }];
const ADDR_NM = { 'Stage Performing': 'Always On', 'Overanalysis': 'Stuck In My Head',
'Doubt Of God': 'On My Own', 'False Humility': 'Fishing For Praise' };
function addrNow(nm) { return Object.prototype.hasOwnProperty.call(ADDR_NM, nm) ? ADDR_NM[nm] : nm; }
NODES.forEach(function (n) { if (addrNow(n.k) !== n.k) {
n.was = n.k;
n.k = ADDR_NM[n.k];
} });
const SAB_LIB = [
{ "nm": "Micromanager", "nids": [4, 42, 36], "hcx": "Grandiosity" },
{ "nm": "Victim", "nids": [6, 44, 50], "hcx": "Collapse" },
{ "nm": "Perfectionist", "nids": [37, 84, 97], "hcx": "Unbending" },
{ "nm": "Pleaser", "nids": [5, 1, 30], "hcx": "Collapse" },
{ "nm": "Hyper-Achiever", "nids": [40, 17, 24], "hcx": "Grandiosity" },
{ "nm": "Hyper-Vigilant", "nids": [83, 1, 78], "hcx": "Unbending" },
{ "nm": "Judge", "nids": [37, 82, 80], "hcx": "Grandiosity" },
{ "nm": "Avoider", "nids": [1, 92, 86], "hcx": "Collapse" },
{ "nm": "Worrywart", "nids": [83, 7, 56], "hcx": "Collapse" },
{ "nm": "Loner", "nids": [53, 56, 78], "hcx": "Collapse" },
{ "nm": "Nihilist", "nids": [91, 90, 77], "hcx": "Collapse" },
{ "nm": "Aggressor", "nids": [36, 49, 38], "hcx": "Predatory" },
{ "nm": "Imposter", "nids": [107, 2, 85], "hcx": "Collapse" },
{ "nm": "Negotiator", "nids": [85, 11, 17], "hcx": "Dysregulation" },
{ "nm": "Restless", "nids": [28, 17, 92], "hcx": "Dysregulation" },
{ "nm": "Stickler", "nids": [80, 72, 68], "hcx": "Unbending" },
{ "nm": "Hyper-Rational", "nids": [74, 84, 76], "hcx": "Dissociation" },
{ "nm": "Deflector", "nids": [59, 93, 2], "hcx": "Predatory" },
{ "nm": "Dramatizer", "nids": [32, 71, 73], "hcx": "Grandiosity" },
{ "nm": "People-Pleaser", "nids": [66, 22, 30], "hcx": "Collapse" },
{ "nm": "Skeptic", "nids": [77, 80, 81], "hcx": "Predatory" },
{ "nm": "Dreamer", "nids": [27, 86, 108], "hcx": "Grandiosity" },
{ "nm": "Procrastinator", "nids": [85, 40, 10], "hcx": "Dysregulation" },
{ "nm": "Martyr", "nids": [54, 3, 30], "hcx": "Collapse" },
{ "nm": "Cynic", "nids": [77, 76, 13], "hcx": "Collapse" },
{ "nm": "Manipulator", "nids": [25, 57, 43], "hcx": "Predatory" },
{ "nm": "Overthinker", "nids": [85, 83, 46], "hcx": "Collapse" },
{ "nm": "Escapist", "nids": [14, 27, 1], "hcx": "Dissociation" },
{ "nm": "Pessimist", "nids": [91, 83, 98], "hcx": "Collapse" },
{ "nm": "Catastrophizer", "nids": [1, 7, 16], "hcx": "Collapse" },
{ "nm": "Enabler", "nids": [65, 31, 17], "hcx": "Collapse" },
{ "nm": "Control Freak", "nids": [45, 41, 78], "hcx": "Unbending" }
];
const HCX_LIB = [
{ "nm": "Grandiosity", "say": "You feel you have to be bigger than you are, so any doubt feels like an attack.", "d": "the shape is held bigger than it is, and the gap is defended", "sub": "narcissism · histrionic", "b": "Throat",
"ic": "M12 3a9 9 0 100 18 9 9 0 100-18 M12 7a5 5 0 100 10 5 5 0 100-10" },
{ "nm": "Predatory", "say": "You move on people before you notice how they feel.", "d": "other people are read as terrain, and the move is made before it is felt", "sub": "machiavellian · antisocial", "b": "3rd Eye",
"ic": "M3 3l9 9 M12 12l9-9 M12 12v9 M8 21h8" },
{ "nm": "Collapse", "say": "Something goes wrong, and it is hard to get back up.", "d": "the structure gives way downward and stays down", "sub": "depression · BPD · anxiety", "b": "Root",
"ic": "M4 20h16 M6 20V9 M18 20V9 M6 9l6 5 6-5" },
{ "nm": "Unbending", "say": "There is one right way, and you hold everyone to it, yourself first.", "d": "nothing is allowed out of its cell, including you", "sub": "OCPD · paranoia", "b": "Solar",
"ic": "M4 4h16v16H4z M4 12h16 M12 4v16" },
{ "nm": "Dysregulation", "say": "You swing from too much to nothing, and the middle never lasts.", "d": "the swing overshoots at both ends and never settles at the middle", "sub": "bipolar · ADHD", "b": "Sacral",
"ic": "M3 12h3l2-7 3 14 3-11 2 4h5" },
{ "nm": "Dissociation", "say": "You keep going on the outside, and inside you have left the room.", "d": "the outline holds and there is nobody inside it", "sub": "schizoid · withdrawal", "b": "Crown",
"ic": "M12 3a9 9 0 019 9 M21 12a9 9 0 01-9 9 M12 21a9 9 0 01-9-9 M3 12a9 9 0 019-9" }
];
var SAB33 = [
["Negotiator", [["fear", 4, 6], ["apathy", 3, 5]]],
["Micromanager", [["fear", 7, 10], ["anger", 5, 8]]],
["Victim", [["sadness", 6, 8], ["anger", 5, 7], ["apathy", 2, 5]]],
["Perfectionist", [["disgust", 5, 7], ["anger", 4, 6]]],
["Pleaser", [["apathy", 3, 5], ["fear", 3, 8]]],
["Hyper-Achiever", [["apathy", 5, 7], ["fear", 4, 8]]],
["Hyper-Rational", [["shock", 2, 4], ["disgust", 3, 6]]],
["Hyper-Vigilant", [["fear", 7, 9], ["anger", 5, 7]]],
["Restless", [["apathy", 5, 7], ["fear", 2, 4]]],
["Stickler", [["disgust", 4, 6], ["anger", 4, 6]]],
["Judge", [["disgust", 6, 8], ["anger", 5, 7], ["apathy", 3, 6]]],
["Deflector", [["shame", 4, 6], ["anger", 4, 6]]],
["Dramatizer", [["shock", 6, 8], ["sadness", 4, 6]]],
["Worrywart", [["fear", 6, 8], ["sadness", 3, 5]]],
["Loner", [["sadness", 6, 8], ["fear", 5, 7]]],
["People-Pleaser", [["apathy", 4, 6], ["shame", 3, 5]]],
["Skeptic", [["disgust", 5, 7], ["shock", 3, 5]]],
["Dreamer", [["apathy", 3, 5], ["sadness", 2, 4]]],
["Procrastinator", [["fear", 4, 6], ["sadness", 3, 5]]],
["Imposter", [["shame", 5, 7], ["fear", 4, 6]]],
["Aggressor", [["anger", 6, 9], ["apathy", 4, 7]]],
["Martyr", [["sadness", 6, 8], ["shame", 5, 7], ["apathy", 3, 5]]],
["Cynic", [["disgust", 6, 8], ["sadness", 4, 6]]],
["Manipulator", [["anger", 5, 8], ["apathy", 4, 7]]],
["Overthinker", [["fear", 5, 7], ["shame", 4, 6]]],
["Escapist", [["apathy", 4, 6], ["fear", 6, 8]]],
["Nihilist", [["disgust", 7, 9], ["sadness", 5, 7]]],
["Innocent", [["fear", 2, 4]]],
["Pessimist", [["sadness", 5, 7], ["fear", 4, 6]]],
["Catastrophizer", [["fear", 8, 10], ["sadness", 6, 8]]],
["Enabler", [["apathy", 3, 5], ["shame", 4, 6]]],
["Control Freak", [["fear", 7, 9], ["anger", 5, 7], ["anticipation", 5, 7]]],
["Avoider", [["apathy", 6, 8], ["fear", 5, 7]]]
];
var SAB_EDGE = 0.75, SAB_BELOW = 2, SAB_ABOVE = 3;
function sabMember(lvl, lo, hi) {
var m = (lo + hi) / 2, h = (hi - lo) / 2;
if (lvl >= lo && lvl <= hi)
return h > 0 ? 1 - (1 - SAB_EDGE) * Math.abs(lvl - m) / h : 1;
if (lvl < lo)
return Math.max(0, SAB_EDGE * (1 - (lo - lvl) / SAB_BELOW));
return Math.max(0, SAB_EDGE * (1 - (lvl - hi) / SAB_ABOVE));
}
function sabFetters(parts, L) {
var p = 1;
for (var i = 0; i < parts.length; i++) {
var f = sabMember(L[parts[i][0]] || 0, parts[i][1], parts[i][2]);
if (f <= 0)
return 0;
p *= f;
}
return Math.pow(p, 1 / parts.length);
}
var SAB_ARITY = { 1: 0.80, 2: 1.00, 3: 1.10 };
var SABW = { Avoider: 0.55 };
function sabWeight(nm, parts) {
return (SABW[nm] !== undefined ? SABW[nm] : 1) * (SAB_ARITY[parts.length] || 1);
}
function sabConfidence(nm, parts, L) {
var f = sabFetters(parts, L);
if (f <= 0)
return 0;
return Math.max(0, Math.min(1, f * sabWeight(nm, parts)));
}
var SABAUTH = {
'Hyper-Achiever': "Fear of being ordinary + Overwork + Worth tied to output",
'Restless': "Intolerance of stillness + Novelty seeking + Avoidance",
'Stickler': "Rigidity + Correction of others + Fear of disorder",
'Judge': "Othering + Contempt + Certainty without evidence",
'Worrywart': "Rehearsal of disaster + Fear + Illusion of preparedness",
'Skeptic': "Pre-emptive doubt + Disgust + Refusal to be moved",
'Dreamer': "Retreat into the possible + Sadness + Avoidance of the actual",
'Aggressor': "Aggression + Cruelty + Self-importance",
'Manipulator': "Covert control + Dishonesty + Fear of direct request",
'Nihilist': "Refusal of meaning + Contempt + Despair worn as clarity",
'Innocent': "Refusal to see + Shock + Deference",
'Catastrophizer': "Terminal forecasting + Fear + Grief taken in advance",
'Control Freak': "Anxiety + Micromanagement + Distrust of others' hands",
'Imposter': "Shame + Anticipation of exposure + Discounting of evidence",
'People-Pleaser': "Self-erasure + Fear of rejection + Approval as safety",
'Avoider': "Fear of confrontation + Delusion + Laziness",
'Bully': "Aggression + Cruelty + Self-importance",
'Codependent': "Fear of abandonment + Lack of self-esteem + Dependency",
'Micromanager': "Anxiety + Manipulation + Impatience",
'Critic': "Self-hatred + Judgment of others + Perfectionism",
'Cynic': "Doubt + Procrastination + Lack of effort",
'Deflector': "Insecurity + Dishonesty + Pretending",
'Dramatizer': "Craving for attention + Emotional instability + Exaggeration",
'Enabler': "Need to be needed + Self-neglect + Overindulgence",
'Escapist': "Overindulgence in fantasies + Apathy + Sensual desire",
'Hero': "Pride + Overcommitment + Self-importance",
'Hyper-Rational': "Dismissal of emotions + Arrogance + Skepticism",
'Hyper-Vigilant': "Paranoia + Panic + Fear",
'Intellectualizer': "Stuck In My Head + Detachment from feelings + Arrogance",
'Loner': "Distrust + Fear of intimacy + Independence",
'Martyr': "Self-pity + Resentment + Sacrificial over-giving",
'Negotiator': "Doubt + Procrastination + Lack of effort",
'Nonconformist': "Rebellion against norms + Pride + Isolation",
'Overthinker': "Anxiety + Doubt + Procrastination",
'Perfectionist': "Fear of failure + Excessive desire for wealth + Overindulgence",
'Pessimist': "Nihilism + Hopelessness + Cynicism",
'Pleaser': "Need for approval + Fear of rejection + Lack of moral dread",
'Procrastinator': "Avoidance + Doubt + Fear of failure",
'Rebel': "Resentment against authority + Pride + Hostility",
'Savior': "Need to rescue + Self-importance + Neglect of own needs",
'Victim': "Sadness + Self-loathing + Hopelessness"
};
const BANDS = ['Root', 'Sacral', 'Solar', 'Heart', 'Throat', '3rd Eye', 'Crown'];
const PAL = { 'Root': '#D6524C', 'Sacral': '#D8924E', 'Solar': '#DABF6A', 'Heart': '#5FD5A6',
'Throat': '#5EBBDB', '3rd Eye': '#7D93E0', 'Crown': '#A77EDB' };
const CHILD = [
{ nm: 'Fear', opp: 'Safety', addr: 'Lumbar plexus', loc: 'lower back, gut', seat: 'Root', ic: 'M12 3l8 14H4z' },
{ nm: 'Anger', opp: 'Calm', addr: 'Celiac plexus', loc: 'upper abdomen', seat: 'Solar', ic: 'M13 2L4 14h6l-1 8 9-12h-6z' },
{ nm: 'Shame', opp: 'Worth', addr: 'Pudendal plexus', loc: 'pelvic floor', seat: 'Sacral', ic: 'M5 20V9a7 7 0 0114 0v11M9 20v-6h6v6' },
{ nm: 'Disgust', opp: 'Acceptance', addr: 'Sacral and dermis', loc: 'lower abdomen, skin', seat: 'Sacral', ic: 'M4 8c4 4 12 4 16 0M6 16c3-3 9-3 12 0' },
{ nm: 'Apathy', opp: 'Joy', addr: 'Shoulder girdle and throat', loc: 'base of neck', seat: 'Throat', ic: 'M4 12h16M4 7h16M4 17h16' },
{ nm: 'Shock', opp: 'Groundedness', addr: 'Prefrontal and dermis', loc: 'forehead, skin', seat: '3rd Eye', ic: 'M12 12m-9 0a9 9 0 1018 0 9 9 0 10-18 0M12 12m-4.5 0a4.5 4.5 0 109 0 4.5 4.5 0 10-9 0',
sub: [{ nm: 'Alert', val: 'wanted', d: 'The jolt that stops the body and puts every sense on what just happened. It lands, it is felt, and it passes through the skin.' },
{ nm: 'Frozen', val: 'unwanted', d: 'The flood that outruns the nerve. It scatters into the skin, the body goes still or goes absent, and the charge sits on the surface.' }] },
{ nm: 'Sad', opp: 'Happy', addr: 'Cardiac plexus', loc: 'center chest', seat: 'Heart', ic: 'M12 20s-8-5-8-11a4 4 0 018-2 4 4 0 018 2c0 6-8 11-8 11z' },
{ nm: 'Surprise', opp: 'Readiness', addr: 'Upper chest and back', loc: 'upper torso', seat: 'Heart', ic: 'M12 3v18M7 7c-3 2-3 9 0 11M17 7c3 2 3 9 0 11',
sub: [{ nm: 'Delight', val: 'wanted', d: 'The unexpected lands and the chest opens to it. A quick breath in, the eyes widen, then the body settles toward what arrived.' },
{ nm: 'Startle', val: 'unwanted', d: 'The unexpected lands before it is framed and the body braces first. Shoulders lift, the breath catches, and the brace does not let go.' }] },
{ nm: 'Anticipation', opp: 'Presence', addr: 'Below the heart', loc: 'lower sternum', seat: 'Solar', ic: 'M12 4v11M8 11l4 4 4-4M6 20h12',
sub: [{ nm: 'Excitement', val: 'wanted', d: 'The lean toward what is coming, with the chest open. Charge rises, the breath stays long, and the body gets ready without bracing.' },
{ nm: 'Anxious', val: 'unwanted', d: 'The same lean, braced. The system checks the future again and again, each check adds charge, and the breath goes short and high.' }] }
];
const CHARGES = CHILD.map(c => c.nm);
const SAB_PI = ['Judge', 'Avoider', 'Micromanager', 'Hyper-Achiever', 'Hyper-Rational',
'Hyper-Vigilant', 'Pleaser', 'Restless', 'Stickler', 'Victim'];
const INFER_NOUN = { Fear: 'Flincher', Anger: 'Striker', Shame: 'Hider', Disgust: 'Recoiler',
Apathy: 'Drifter', Shock: 'Freezer', Sad: 'Mourner', Surprise: 'Startler', Anticipation: 'Bracer' };
const INFER_NM = { 'Sacral Drifter': 'Seducer',
'Sacral Striker': 'Rival',
'Solar Striker': 'One-Upper',
'Heart Mourner': 'Heartbroken',
'Heart Recoiler': 'Indispensable',
'Throat Recoiler': 'Spin Doctor',
'Crown Striker': 'God Wrestler',
'Crown Mourner': 'Lost Soul',
'Diffuse Striker': 'Entitled',
'Diffuse Freezer': 'Hijacked',
'Diffuse Bracer': 'Fixated',
'Diffuse Startler': 'Raw Nerve',
'Diffuse Recoiler': 'Rescuer',
'Diffuse Hider': 'Never Enough',
'Field Anchor Above': 'Untethered',
'Field Anchor Below': 'Uprooted' };
function inferNm(rule) { return INFER_NM[rule] || rule; }
const REROUTE = { Fear: 'Fear', Anger: 'Anger', Shame: 'Shame', Disgust: 'Disgust', Sadness: 'Sad',
Shock: 'Shock', Resentment: 'Anger', Joy: 'Apathy' };
const HEARTKEY = /LONGING|CLOSED HEART|REJECTION|RECEIV|UNWORTH|GRIEF|SORROW/i;
const SURPKEY = /SHOCK|BETRAYAL|OVERSENSITIV|STARTLE|PANIC/i;
const ANTKEY = /EXPECTATION|ANXIETY|WORRY|HYPERVIGIL|DREAD|ANTICIPAT|OBSESS|COMPULS/i;
const DOMAINS = [
{ nm: 'Knowledge', r: 'Architect', d: 'living by working things out', ic: 'M4 6h7v13H4zM20 6h-7v13h7' },
{ nm: 'Justice', r: 'Architect', d: 'living in step with the laws of nature', ic: 'M12 3v18M4 8h16M7 8l-3 6h6zM17 8l-3 6h6z' },
{ nm: 'Imperium', r: 'Architect', d: 'ruling by building order', ic: 'M3 19l3-12 6 6 6-6 3 12z' },
{ nm: 'Duty', r: 'Architect', d: 'doing what you owe, without a grudge', ic: 'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z' },
{ nm: 'Fate', r: 'Architect', d: 'the order you did not choose', ic: 'M12 12m-9 0a9 9 0 1018 0 9 9 0 10-18 0M12 3v9l6 4' },
{ nm: 'Power', r: 'Engine', d: 'directed force. the warrior, not the king', ic: 'M13 2L4 14h6l-1 8 9-12h-6z' },
{ nm: 'Creation', r: 'Engine', d: 'making something real out of what could be', ic: 'M12 12m-1 0a1 1 0 108 0 8 8 0 10-14 5' },
{ nm: 'Dissolution', r: 'Engine', d: 'taking a thing apart so it can become something else', ic: 'M4 4h7v7H4zM15 15h5v5h-5M14 6h2M18 6h2M6 14v2M6 18v2' },
{ nm: 'Descent', r: 'Engine', d: 'choosing to go down into what you hide', ic: 'M12 3v14M6 12l6 6 6-6M4 21h16' },
{ nm: 'Death', r: 'Engine', d: 'the ending that makes room', ic: 'M12 21V8M6 8h12M9 8V5a3 3 0 016 0v3M4 21h16' },
{ nm: 'Connection', r: 'Weaver', d: 'being close without needing to cling', ic: 'M9 12m-5 0a5 5 0 1010 0 5 5 0 10-10 0M15 12m-5 0a5 5 0 1010 0 5 5 0 10-10 0' },
{ nm: 'Exchange', r: 'Weaver', d: 'giving and getting back, in fair turns', ic: 'M3 9h15l-4-4M21 15H6l4 4' },
{ nm: 'Restoration', r: 'Weaver', d: 'getting back to steady ground', ic: 'M20 12a8 8 0 11-3-6M20 3v6h-6' },
{ nm: 'Provision', r: 'Weaver', d: 'giving the other person what they need', ic: 'M4 9h16l-1.6 11H5.6zM8 9V6a4 4 0 018 0v3' },
{ nm: 'Play', r: 'Weaver', d: 'making things up with no rules', ic: 'M2 15c3-7 5 7 8 0s5 7 8 0' },
{ nm: 'Nature', r: 'Witness', d: 'watching without stepping in', ic: 'M12 21V9M12 9C9 9 5 7 5 3c4 0 7 2 7 6M12 11c3 0 7-2 7-6-4 0-7 2-7 6' },
{ nm: 'Trickster', r: 'Witness', d: 'breaking a habit by turning it upside down', ic: 'M4 18c4-10 12 10 16 0M4 8h.01M20 8h.01' },
{ nm: 'Mystery', r: 'Witness', d: 'staying with a question and not forcing an answer', ic: 'M9 9a3 3 0 115 2.2c-1 .8-2 1.4-2 2.8M12 18h.01' },
{ nm: 'Guardian', r: 'Witness', d: 'watching over what cannot watch itself', ic: 'M12 3l7 3v6c0 4-3 7-7 8-4-1-7-4-7-8V6zM9 12l2 2 4-4' }
];
const AFFIN = { Architect: ['Apathy', 'Shock'], Engine: ['Anger', 'Shame', 'Disgust'],
Weaver: ['Sad', 'Surprise'], Witness: ['Fear', 'Anticipation'] };
const ARCH = [
{ nm: 'Warrior', v: 'moves on the threat', d: 'Acts first and reads the damage after.',
b: 'Root', ic: 'M12 2.8l7.6 2.7v5.8c0 4.8-3.2 8-7.6 9.9-4.4-1.9-7.6-5.1-7.6-9.9V5.5zM8.3 13.4L12 9.7l3.7 3.7' },
{ nm: 'Sage', v: 'reads the situation', d: 'Stops to work out what is true before it moves.',
b: 'Crown', ic: 'M12 6.4C9.8 4.9 6.8 4.3 3 4.6v13.6c3.8-.3 6.8.3 9 1.8 2.2-1.5 5.2-2.1 9-1.8V4.6c-3.8-.3-6.8.3-9 1.8zM12 6.4V20' },
{ nm: 'Rebel', v: 'refuses the frame', d: 'Pushes back on a rule it never agreed to.',
b: 'Throat', ic: 'M10.6 2.6a8.2 8.2 0 0 0 0 16.4zM13.4 5a8.2 8.2 0 0 1 0 16.4z' },
{ nm: 'Caregiver', v: 'attends to the other', d: 'Puts its own plans down to help somebody else carry theirs.',
b: 'Heart', ic: 'M12 14.6C8 12 5.9 9.9 5.9 7.3A3.3 3.3 0 0 1 12 5.7a3.3 3.3 0 0 1 6.1 1.6c0 2.6-2.1 4.7-6.1 7.3zM3 12.6c.6 5 4.3 8.2 9 8.2s8.4-3.2 9-8.2' },
{ nm: 'Creator', v: 'makes the thing', d: 'Builds what is missing out of what is lying around.',
b: 'Sacral', ic: 'M12 1.8l7.6 4.1L12 10 4.4 5.9zM4.4 10.2l7.6 4.1v7.9l-7.6-4.1zM19.6 10.2L12 14.3v7.9l7.6-4.1z' },
{ nm: 'Magician', v: 'changes the conditions', d: 'Moves the setup so the problem stops on its own.',
b: '3rd Eye', ic: 'M5.2 19.6L15 10.2L12.9 8L3.1 17.4zM12.4 19.6L17.9 7.2L15.2 6L9.7 18.4zM21 19.6L21 6L18 6L18 19.6zM2 22h20' },
{ nm: 'Ruler', v: 'orders the field', d: 'Sets the order so everyone moves together.',
b: 'Solar', ic: 'M3 7l4.6 4L12 4l4.4 7L21 7l-1.7 9.4H4.7zM4.7 16.4h14.6v3.8H4.7z' },
{ nm: 'Explorer', v: 'goes to the edge', d: 'Keeps going past where the path ran out.',
b: 'Sacral', ic: 'M12 3.4a8.6 8.6 0 1 0 0 17.2 8.6 8.6 0 1 0 0-17.2M16.6 7.4l-2.7 6.5-6.5 2.7 2.7-6.5z' },
{ nm: 'Lover', v: 'closes the distance', d: 'Moves toward the person and says what it feels.',
b: 'Heart', ic: 'M12 20.6C6.3 16.9 3 13.6 3 9.4a4.7 4.7 0 0 1 9-2 4.7 4.7 0 0 1 9 2c0 4.2-3.3 7.5-9 11.2zM12 7.4v13.2' },
{ nm: 'Jester', v: 'breaks the tension', d: 'Lets the pressure out of a heavy room.',
b: 'Throat', ic: 'M5 16.4c.3-4.4-.2-6.6-1.9-8.4 3.3-1.2 5.7.4 6.7 3.3.1-2.6.8-4.6 2.2-6.2 1.4 1.6 2.1 3.6 2.2 6.2 1-2.9 3.4-4.5 6.7-3.3-1.7 1.8-2.2 4-1.9 8.4M5 16.4c4.4 2 9.6 2 14 0v3.4c-4.4 2-9.6 2-14 0zM2.6 8.1a1.5 1.5 0 1 0 0 3 1.5 1.5 0 1 0 0-3M12 2a1.5 1.5 0 1 0 0 3 1.5 1.5 0 1 0 0-3M21.4 8.1a1.5 1.5 0 1 0 0 3 1.5 1.5 0 1 0 0-3' },
{ nm: 'Everyman', v: 'stays with the room', d: 'Fits in with the group and keeps it in one piece.',
b: 'Root', ic: 'M12 4a3.3 3.3 0 1 0 0 6.6A3.3 3.3 0 1 0 12 4M6.6 19.4c0-4 2.2-6.4 5.4-6.4s5.4 2.4 5.4 6.4z' },
{ nm: 'Innocent', v: 'takes it at face value', d: 'Hears what was said exactly as it was said.',
b: 'Crown', ic: 'M5.6 17a6.4 6.4 0 0 1 12.8 0M2 17h20M6 20.4h12M12 3.4v3.4M4.6 7l2.3 2.3M19.4 7l-2.3 2.3' }
];
const SI = [
{ nm: 'Truth', b: 'Throat', ic: 'M12 3v11 M9 17a3 3 0 006 0 3 3 0 00-6 0', meta: "a plumb line. it hangs where it hangs and no opinion moves it." },
{ nm: 'Transparency', b: 'Throat', ic: 'M4 4h16v16H4z M8 20L20 8', meta: "a pane. the light crossing it is the proof there is nothing behind it." },
{ nm: 'Justice', b: 'Throat', ic: 'M12 4v4 M4 8h16 M4 8l-2 5h4z M20 8l-2 5h4z', meta: "a beam balance, loaded on both arms, read at the fulcrum." },
{ nm: 'Unity', b: 'Crown', ic: 'M10 7a5 5 0 100 10 5 5 0 100-10 M14 7a5 5 0 110 10 5 5 0 110-10', meta: "two rings that share their middle. neither is dissolved." },
{ nm: 'Awareness', b: 'Crown', ic: 'M3 16h18 M7 16a5 5 0 0110 0', meta: "a horizon, and the arc of what is above it." },
{ nm: 'Nature', b: 'Crown', ic: 'M12 21V6 M12 13L7 9 M12 16l5-4 M12 10l4-3', meta: "a branch. it divides by a rule it did not choose." },
{ nm: 'Presence', b: '3rd Eye', ic: 'M12 11.4v1.2 M4 12a8 8 0 1116 0 8 8 0 01-16 0', meta: "one point, dead center of the ring. nothing either side of now." },
{ nm: 'Humility', b: '3rd Eye', ic: 'M4 11h16 M4 11a8 8 0 0016 0', meta: "a bowl. it holds because it sits below what it holds." },
{ nm: 'Equanimity', b: '3rd Eye', ic: 'M3 10h18v4H3z M12 10v4', meta: "a level, and the bubble reading center." },
{ nm: 'Compassion', b: 'Heart', ic: 'M12 19c-4-3-7-5-7-8a4 4 0 017-2 4 4 0 017 2c0 3-3 5-7 8', meta: "two arcs leaning into each other, meeting under load." },
{ nm: 'Forgiveness', b: 'Heart', ic: 'M9 9H7a4 4 0 000 6h2 M15 15h2a4 4 0 000-6h-2', meta: "a chain link opened. the load it carried is set down, not cut." },
{ nm: 'Generosity', b: 'Heart', ic: 'M5 13a7 7 0 0014 0 M12 11V3 M9 6l3-3 3 3', meta: "a vessel, and what leaves it going up rather than out." },
{ nm: 'Aesthetic Beauty', b: 'Heart', ic: 'M3 6h18v12H3z M3 18a12 12 0 0112-12', meta: "a frame and the arc that divides it where the eye already stopped." },
{ nm: 'Courage', b: 'Solar', ic: 'M12 21V4 M8 8l4-4 4 4 M6 14h12', meta: "a spine under load, still upright." },
{ nm: 'Duty', b: 'Solar', ic: 'M4 8h16 M7 8v12 M17 8v12', meta: "a yoke on two posts. it is carried because it was taken up." },
{ nm: 'Responsibility', b: 'Solar', ic: 'M4 9h16v5H4z M9 14v5 M15 14v5 M9 19h6', meta: "a weight, and the hands under it." },
{ nm: 'Accountability', b: 'Solar', ic: 'M6 4v16 M18 4v16 M6 13h12 M9 8l2 2 4-4', meta: "a tally, closed with the mark that says it was read." },
{ nm: 'Temperance', b: 'Sacral', ic: 'M5 5h6l-3 6z M13 19h6l-3-6z M11 10l2 4', meta: "a measured pour. two vessels and exactly one measure between them." },
{ nm: 'Detachment', b: 'Sacral', ic: 'M3 12h5 M16 12h5 M10 7v10 M14 7v10', meta: "a gap held open. both ends intact, neither pulling." },
{ nm: 'Non-Harm', b: 'Root', ic: 'M4 12a8 8 0 1116 0 8 8 0 01-16 0 M8 12h8', meta: "a closed ring with the bar down. the hand is stopped, not raised." },
{ nm: 'Patience', b: 'Root', ic: 'M7 4h10 M7 20h10 M7 4l5 8 5-8 M7 20l5-8 5 8', meta: "an hourglass. the only thing it needs is the thing it cannot hurry." }
];
const SINAMES = SI.map(l => l.nm);
const MASK_FACE = 'M12 5C14.31 5 16.57 7.02 16.57 11.02C16.57 14.72 14.39 19.8 12 19.8C9.61 19.8 7.43 14.72 7.43 11.02C7.43 7.02 9.69 5 12 5Z';
const MASKS = [
{ nm: 'Child', b: ['Root', 'Sacral'], ic: MASK_FACE + ' M11.5 11.6h1',
v: 'gets small so somebody else decides' },
{ nm: 'Preteen', b: ['Solar', 'Throat'], ic: MASK_FACE + ' M8.8 11.6h1 M14.2 11.6h1',
v: 'checks the room before it says the thing' },
{ nm: 'Teen', b: ['Throat'], ic: MASK_FACE + ' M12 5v11.1',
v: 'pushes back on the person, not the problem' },
{ nm: 'Adult', b: ['Sacral', 'Solar'], ic: MASK_FACE + ' M5 11.65h14',
v: 'handles it, and files what it cost' },
{ nm: 'Professional', b: ['Solar', 'Heart'], ic: MASK_FACE + ' M8 13h8v5H8z',
v: 'performs competence until the feeling passes' },
{ nm: 'Ideological', b: ['3rd Eye'], ic: MASK_FACE + ' M9 7h6',
v: 'answers from the position instead of the moment' }
];
const MASKS_READ = MASKS.filter(m => m.nm !== 'Professional');
const TIERDEF = [
{ at: 91, nm: 'Mastery',
state: 'Sovereign',
soma: 'What you say and what you do line up, and you stand straight in it.',
def: 'Your energy builds far more than it costs. Nearly all your laws are kept.',
energy: 'Intention and action arrive together. There is no gap left to manage.',
toward: 'Hold it. The work here is maintenance, and what you can now carry for other people.' },
{ at: 81, nm: 'Embodied',
state: 'Coherent',
soma: 'What happens around you and what happens in you move together, with nothing rubbing. Always moving.',
def: 'Your energy builds more than it costs. Most laws are kept, with room in a few.',
energy: 'You recover fast. A charge lands and clears instead of staying.',
toward: 'Mastery. Close the laws still shut, and clear what is still holding a week later.' },
{ at: 71, nm: 'Compounding',
state: 'Aligned',
soma: 'A lot moves through you and very little catches.',
def: 'Each cleared address makes the next one cheaper. The gains are stacking.',
energy: 'Less effort buys more movement than it did a month ago.',
toward: 'Embodied. Stop opening addresses. Finish the ones already open.' },
{ at: 61, nm: 'Gaining',
state: 'Tuned',
soma: 'Finding the places you get stuck and fixing them. Practical, and set on getting it done.',
def: 'Your energy builds more than it spends, and the margin is thin.',
energy: 'Forward on most days, and one hard week takes it back.',
toward: 'Compounding. Same point, same address, repeated, until the load there stops returning.' },
{ at: 51, nm: 'Even',
state: 'Receptive',
soma: 'Exhausted by the old way and aware that it is broken.',
def: 'Your energy breaks even and sits just above the line.',
energy: 'What you build holds about as often as it slips.',
toward: 'Gaining. One address cleared entirely beats four reduced.' },
{ at: 41, nm: 'Oscillating',
state: 'Searching',
soma: 'Taking it all in and understanding it, and still stuck in your head.',
def: 'Your energy crosses fifty, the median or middle of the line, both ways: above it some days '
+ 'and below it on others.',
energy: 'The day decides. What is running that morning sets the range.',
toward: 'Even. Consistency rather than intensity. The swing narrows before the number rises.' },
{ at: 31, nm: 'Incoherent',
state: 'Frustrated',
soma: 'Caught between the weight in your body and the odd moment of seeing clearly.',
def: 'Your energy costs more than it builds. Most laws are only partly kept.',
energy: 'Effort goes in and less comes out. You are working, and the work is going into holding.',
toward: 'Oscillating, which starts at 41%. Take the heaviest point first. One address cleared where the load actually sits moves this further than ten cleared anywhere else.' },
{ at: 21, nm: 'Corrupt',
state: 'Defensive',
soma: 'Tied to fixed beliefs. Patching over the signs of trouble to protect where you stand.',
def: 'The laws you are not keeping are shaping decisions now, not only mood.',
energy: 'The pattern chooses before you do. You can see it afterwards and not while it runs.',
toward: 'Incoherent, then the middle of the line. The move is interruption: name the address while it is running, ahead of the behaviour.' },
{ at: 11, nm: 'Severe',
state: 'Numb',
soma: 'Numbing or distracting yourself to get through. The body is starting to shut down.',
def: 'Most of your energy goes to getting by. Few laws are being kept.',
energy: 'Ordinary demands read as threats. Capacity is spent before the day starts.',
toward: 'Corrupt, and it is reached one address at a time. One point, one address, one line. Not a programme.' },
{ at: 0, nm: 'Contracted',
state: 'Fragmented',
soma: 'Taken over by what happened before and was never worked through. The body drags with its full weight.',
def: 'Your energy is fully loaded. Nothing is clearing.',
energy: 'Flat. Not calm, out of charge.',
toward: 'Weight comes off with another person.' }
];
const TIER_BY = {};
TIERDEF.forEach(function (t) { TIER_BY[t.nm] = t; });
function cqShown(cq) { return Math.round(cq); }
function tierOf(cq) {
var c = cqShown(cq);
for (var i = 0; i < TIERDEF.length; i++)
if (c >= TIERDEF[i].at)
return TIERDEF[i];
return TIERDEF[TIERDEF.length - 1];
}
const MIRROR = [
{ k: 'IL', q: 'Light', seat: 'Heart',
up: 'Grace', upd: 'Love generated from within. Freely given. No transaction. Light that has a source.',
dn: 'Shadow', dnd: 'Pride as false light. Shine performed for reflection, not generated from Source.',
ask: 'Does this person’s warmth cost them anything, or does it require an audience?', ic: 'M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1M12 8a4 4 0 110 8 4 4 0 010-8', dic: 'M12 4l2.4 5.2 5.6.6-4.2 3.8 1.2 5.6L12 16.4 6.99 19.2l1.2-5.6L4 9.8l5.6-.6z' },
{ k: 'DE', q: 'Desire and will', seat: 'Sacral',
up: 'Devotion', upd: 'Will surrendered to Source. Desire as devotion. Wanting that moves toward something beyond the self.',
dn: 'Compulsive Craving', dnd: 'Craving without closure. Appetite that cannot satisfy. Having never resolves the wanting.',
ask: 'Does wanting move them toward something, or does having never satisfy?', ic: 'M12 20s-7-4.4-7-9.4A4 4 0 0112 8a4 4 0 017 2.6c0 5-7 9.4-7 9.4z', dic: 'M4 9h16l-2.2 10.4a1 1 0 01-1 .6H7.2a1 1 0 01-1-.6zM9 9V6a3 3 0 016 0v3' },
{ k: 'OR', q: 'Order', seat: 'Throat',
up: 'Liberation', upd: 'Structure in service of liberation. Law that creates freedom. Order others can stand within.',
dn: 'Engineered Chaos', dnd: 'Chaos engineered to prevent coherence. Betrayal as systemic strategy. Disruption from inside trusted systems.',
ask: 'Does this person build structures others can stand in, or dismantle what others depend on?', ic: 'M4 6h16M4 12h16M4 18h11M19 16.5v3.6M17.4 18.3h3.2', dic: 'M4.6 5.4l14.8 13.2M19.4 5.4L4.6 18.6M12 4v16' },
{ k: 'PO', q: 'Power', seat: 'Solar',
up: 'Discipline', upd: 'Mastery that costs the practitioner. Power in service of precision. Discipline the self bears.',
dn: 'Sacrificial Extraction', dnd: 'Power that extracts from others. The machine that must be fed. Discipline that others pay for.',
ask: 'Who pays the cost of this person’s discipline?', ic: 'M6.5 17.5L17 7M15 5l4 4M6 18l-1.6 1.6M4.5 15.5l4 4', dic: 'M5 20V9l7-5 7 5v11M9 20v-5h6v5M9.5 11.5h5' },
{ k: 'PE', q: 'Perception', seat: '3rd Eye',
up: 'Discernment', upd: 'Clear seeing. Reality without overlay. The compositor running on present signal.',
dn: 'Fraud', dnd: 'Engineered surface. Beautiful above, serpentine beneath. Perception itself weaponised.',
ask: 'Does this person’s self presentation match their interior state?', ic: 'M2.5 12s3.6-6 9.5-6 9.5 6 9.5 6-3.6 6-9.5 6-9.5-6-9.5-6zM12 9.4a2.6 2.6 0 110 5.2 2.6 2.6 0 010-5.2', dic: 'M2.5 12s3.6-6 9.5-6 9.5 6 9.5 6-3.6 6-9.5 6-9.5-6-9.5-6zM5 5l14 14' },
{ k: 'TR', q: 'Trust', seat: 'Heart',
up: 'Communion', upd: 'Direct encounter with the field. Felt knowing. The heart as the instrument.',
dn: 'Gatekeeping', dnd: 'Threshold paralysis. Cannot cross what cannot be measured. The rational mind forever preparing to arrive.',
ask: 'Does this person feel things straight away, or wait for proof before they let themselves feel?', ic: 'M12 20.5S4.5 15.6 4.5 10.2A3.8 3.8 0 0112 8a3.8 3.8 0 017.5 2.2c0 5.4-7.5 10.3-7.5 10.3z', dic: 'M4 17h16M6.4 17V9.6M17.6 17V9.6M4 9.6h16L12 4.6z' },
{ k: 'CH', q: 'Charge', seat: 'Root',
up: 'Grounded Fire', upd: 'Grounded fire. Intensity moving through the body without destroying the container or the target.',
dn: 'Reactivity', dnd: 'Charge split at the root. Outward as rage or inward as paralysis. The same current, no clean exit.',
ask: 'Where does this person’s intensity go when it has nowhere to land?', ic: 'M13 2.5L5.5 13.5H11L10 21.5l7.5-11H12z', dic: 'M12 3v8M12 15v6M6 9l-2.6-2.6M18 9l2.6-2.6M4 13.5h3.4M16.6 13.5H20' },
{ k: 'RE', q: 'Revelation', seat: 'Crown',
up: 'Transmutation', upd: 'Love as the highest charge. The state every other frequency reorganises around, and the one that transmutes what it meets rather than opposing it.',
dn: 'Vengeance', dnd: 'The map takes the place of the ground, for good. The belief system is guarded against any experience that contradicts it.',
ask: 'Can this person change what they believe when what they live through says otherwise?',
ic: 'M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1M12 8a4 4 0 110 8 4 4 0 010-8',
dic: 'M4 5h16v12H4zM8 9h8M8 13h5' }
];
const MASTERS = [
{ nm: 'Akhenaten', ax: 'X', of: 'Sat apex', was: 'Truth and light', d: 'Maximum Sat. Energy conducting without distortion. The output is literal light.' },
{ nm: 'Buddha', ax: 'Y', of: 'Chit apex', was: 'Wisdom and awareness', d: 'Be with the emotions, do not become them. The awareness layer kept clean without identification locking the wave into a node.' },
{ nm: 'Jesus', ax: 'Z', of: 'Ananda apex', was: 'Love', d: 'Maximum expansion, the state in which every other frequency can reorganise around the coherent signal. The body is the instrument.' },
{ nm: 'Krishna', ax: 'Z', of: 'Ananda in motion', was: 'Flow', d: 'The field wants to move, and most suffering is the result of blocking that motion.' },
{ nm: 'Rama', ax: '∑', of: 'all three held', was: 'Alignment', d: 'Sat, Chit and Ananda clear at once. Duty as the spine that keeps all three upright under pressure.' },
{ nm: 'Lao Tzu', ax: '⊥', of: 'horizontal', was: 'Non resistance', d: 'Perpendicular to the vertical axes. Stop the activity generating the interference.' },
{ nm: 'Moses', ax: 'X', of: 'Sat midpoint', was: 'Order', d: 'Where macro intelligence becomes transmissible to local intelligence as structure.' },
{ nm: 'Rumi', ax: 'Z', of: 'Ananda as beauty', was: 'Beauty', d: 'The nervous system recognising coherent structure and stabilising around it. He arrived at maximum civilisational destruction.' },
{ nm: 'Musashi', ax: '∴', of: 'practice layer', was: 'Discipline', d: 'Sustained application of will at the node level over time. Two steps forward, one step back. Failure as data, not judgement.' },
{ nm: 'Ramakrishna', ax: 'Z', of: 'desire surrendered', was: 'Devotion', d: 'Wanting that moves toward something beyond the self.' },
{ nm: 'Elijah', ax: 'Z', of: 'charge grounded', was: 'Fire', d: 'Intensity moving through the body without destroying the container or the target.' },
];
const BLUEPRINT = [
{ nm: 'Extractive Control', d: 'Cold, structured adversarial behaviour. Organised extraction. Order in service of control, not governance. The King inverted.' },
{ nm: 'Manipulation', d: 'Hot, chaotic, consuming. Appetite without direction. Destruction as the byproduct of appetite, not the goal. The Creator inverted.' },
{ nm: 'Engineered Chaos', d: 'Lies and disorder from within. It works from inside something whole to break it, instead of attacking from outside.' },
{ nm: 'Shadow', d: 'Pride that cuts a person off from Source. The most capable way of working against coherence, and the hardest to spot, because it uses the words of coherence to serve decoherence.' }
];
const CIRCLES = [
{ c: 1, nm: 'Limbo', by: 'Gatekeeping', sin: '', see: 'I do not really believe any of this works, and I am here anyway.', p: 'Disbelief. Spiritual bypass through rationalism. Nothing is felt, nothing is trusted.', at: 'Crown to heart circuit never completed' },
{ c: 2, nm: 'Lust', by: 'Judgment', sin: 'Lust', see: 'I need to be wanted, and I arrange things so that I am.', p: 'Narcissism. Grandiose entitlement. The narcissist appoints himself arbiter of all things.', at: 'Sacral, desire looping without ground' },
{ c: 3, nm: 'Gluttony', by: 'Insatiability', sin: 'Gluttony', see: 'I consume something every time I feel the gap, and the gap is still there.', p: 'Consumption as substitution. Appetite replacing connection. Each mouth feeds and none is filled.', at: 'Solar collapse driving upward into the oral circuit' },
{ c: 4, nm: 'Greed', by: 'Possessiveness', sin: 'Greed', see: 'I measure how I am doing by what I have managed to keep.', p: 'Scarcity identity. Accumulation as self proof. Worth measured in possession.', at: 'Root locked in survival frequency' },
{ c: 5, nm: 'Wrath and sloth', by: 'Reactivity', sin: 'Wrath and sloth', see: 'I either go off, or I go flat. There is not much in between.', p: 'Two exits for one suppressed charge. Wrath outward as attack, sloth inward as shutdown. Same origin.', at: 'Solar, the fight or freeze split' },
{ c: 6, nm: 'Heresy', by: 'Vengeance', sin: 'Pride', see: 'I already know how this works, and I stop listening once I have decided.', p: 'Ideological decoherence. Belief replacing direct experience. Doctrine as identity armour.', at: 'Third eye locked, perception distorted by installed narrative' },
{ c: 7, nm: 'Violence', by: 'Violence', sin: 'Wrath', see: 'Something in me wants to break it, and sometimes that something is me.', p: 'Against others, against the self, against order. The pattern has escaped containment.', at: 'Full system, no single anchor' },
{ c: 8, nm: 'Fraud', by: 'Fraud', sin: 'Envy', see: 'What people meet is a version I run. It costs me nothing to be warm at them.', p: 'Beautiful surface, serpentine beneath. Shine without a light source. The mask now runs everything.', at: 'Heart inverted, warmth performed rather than generated' },
{ c: 9, nm: 'Treachery', by: 'Satan frozen', sin: '', see: 'I went against someone who trusted me, and I have not moved since.', p: 'Complete inversion. No flow, no movement, maximum resistance. Stasis at terminal velocity, not active evil.', at: 'Full system locked, no circuit completing anywhere' }
];
const CASCADE = [
{ nm: 'The Zombie', d: 'Passive disengagement. Going through motions without presence. Still functional, still responding, nothing is home.' },
{ nm: 'The Drone', d: 'Obedience without independent thought. The system has outsourced its own navigation.' },
{ nm: 'The NPC', d: 'Identity built from external narratives and approval. No interior reference point.' },
{ nm: 'The Energy Vampire', d: 'Extracting emotional resource from others to sustain the self. No internal generative charge. It runs on borrowed current.' },
{ nm: 'The Demon', d: 'Wild, damaging reaction with no self awareness. No gap between what lands and what the person does.' },
{ nm: 'The Devil', d: 'Harm done on purpose, with a plan. It is not a reaction. The person sees clearly and uses what they see against coherence.' }
];
const IC_REUSE = {};
MIRROR.forEach(function (m) { IC_REUSE[m.up] = m.ic; IC_REUSE[m.dn] = m.dic; });
const IC_NEW = {
'Akhenaten': 'M12 3.5a3.5 3.5 0 110 7 3.5 3.5 0 010-7M9 11.5l-2.6 5.4M12 12v6.2M15 11.5l2.6 5.4M5.4 18.4h2M11 19.6h2M16.6 18.4h2',
'Christ': null,
'Krishna': 'M3 10c3-4 6 4 9 0s6-4 9 0M3 16c3-4 6 4 9 0s6-4 9 0',
'Rama': 'M12 21V9.5M12 9.5L5 4M12 9.5L19 4M12 9.5V3M6.5 14.5h11',
'Lao Tzu': 'M3 8.5h18M3 14.5c3-3.2 6 3.2 9 0s6-3.2 9 0M3 19h18'
};
IC_NEW['Free Flow'] = IC_NEW['Krishna'];
IC_NEW['Duty'] = IC_NEW['Rama'];
IC_NEW['Non Resistance'] = IC_NEW['Lao Tzu'];
IC_NEW['Clarity'] = IC_NEW['Akhenaten'];
IC_NEW['Extractive Control'] = 'M19 16.5l-3.6-4.2L12 18.5l-3.4-6.2L5 16.5v-9h14zM5 20h14';
IC_NEW['Manipulation'] = 'M12 21.5c-3.4 0-5.6-2.3-5.6-5.2 0-3.4 3.1-4.8 3.9-8 .4 1.8 1.5 2.8 2.5 3.5 1.5 1.3 2.3 2.5 2.3 4.5 0 2.9-1.8 5.2-3.1 5.2M9.7 16.5h4.6';
IC_NEW['Judgment'] = 'M12 4v16M6 8.5h12M6 8.5L3.5 14h5zM18 8.5L15.5 14h5zM8.5 20h7';
IC_NEW['Insatiability'] = 'M6 18.5a2.6 2.6 0 110-5.2 2.6 2.6 0 010 5.2M12 18.5a2.6 2.6 0 110-5.2 2.6 2.6 0 010 5.2M18 18.5a2.6 2.6 0 110-5.2 2.6 2.6 0 010 5.2M6 13.3V8M12 13.3V5.5M18 13.3V8';
IC_NEW['Possessiveness'] = 'M8 8.5h8l2.3 8.4a1.9 1.9 0 01-1.9 2.4H7.6a1.9 1.9 0 01-1.9-2.4zM9.6 8.5V7a2.4 2.4 0 014.8 0v1.5M12 12v4.2M10.6 13.2h2.8';
IC_NEW['Violence'] = 'M4 5.5c0 5.2 3.6 8.4 8 8.4s8-3.2 8-8.4M4 5.5v3.2M20 5.5v3.2M8.8 13.2L7.2 19.5M15.2 13.2l1.6 6.3';
IC_NEW['Satan frozen'] = 'M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9M12 6.2L9.6 4.4M12 6.2l2.4-1.8M12 17.8l-2.4 1.8M12 17.8l2.4 1.8';
const MASTER_AXIS = { Jesus: 'IL', Ramakrishna: 'DE', Moses: 'OR', Musashi: 'PO',
Buddha: 'PE', Rumi: 'TR', Elijah: 'CH' };
function icOf(nm) {
if (IC_NEW[nm])
return IC_NEW[nm];
if (nm === 'Christ')
nm = 'Jesus';
var ax = MASTER_AXIS[nm];
if (ax) {
for (var i = 0; i < MIRROR.length; i++)
if (MIRROR[i].k === ax)
return MIRROR[i].ic;
}
return IC_REUSE[nm] || null;
}
MASTERS.forEach(function (x) { x.ic = icOf(x.nm); });
BLUEPRINT.forEach(function (x) { x.ic = icOf(x.nm); });
CIRCLES.forEach(function (c) { c.ic = icOf(c.by); });
const PATHS = (function () {
function mir(k) {
for (var i = 0; i < MIRROR.length; i++)
if (MIRROR[i].k === k)
return MIRROR[i];
return null;
}
function mas(nm) {
for (var i = 0; i < MASTERS.length; i++)
if (MASTERS[i].nm === nm)
return MASTERS[i];
return null;
}
var il = mir('IL'), pe = mir('PE');
return [
{ k: 'FL', q: 'flow', up: 'Free Flow', upd: mas('Krishna').d,
dn: 'Poisoning', dnd: 'Flow held in one pool until it turns to poison. The river still runs, and nothing downstream can drink from it.',
from: 'research', src: 'Bhagavata Purana, canto 10, chapter 16' },
{ k: 'AW', q: 'awareness', up: pe.up, upd: pe.upd, dn: pe.dn, dnd: pe.dnd,
from: 'codex', src: 'mirror pair, perception' },
{ k: 'BO', q: 'the body', up: il.up, upd: il.upd, dn: il.dn, dnd: il.dnd,
from: 'codex', src: 'mirror pair, light' },
{ k: 'AL', q: 'alignment', up: 'Duty', upd: mas('Rama').d,
dn: 'Coercive Abduction', dnd: 'Learning and power with no line held. He knows the law and crosses it, because the wanting outranks it.',
from: 'research', src: 'Valmiki Ramayana' },
{ k: 'HO', q: 'the horizontal', up: 'Non Resistance', upd: mas('Lao Tzu').d,
dn: 'Forced Alteration', dnd: 'Haste that means well. They forced openings into what was whole, one a day, and on the seventh day it died.',
from: 'research', src: 'Zhuangzi, chapter 7' }
];
})();
IC_NEW['Poisoning'] = 'M3 11c2.4-3.4 4.8 3.4 7.2 0 1.3-1.8 3-2.8 5-2.8a3.6 3.6 0 010 7.2 2.2 2.2 0 010-4.4 1 1 0 010 2M3 19h18';
IC_NEW['Coercive Abduction'] = 'M5 3.6a2.4 2.4 0 110 4.8 2.4 2.4 0 010-4.8M12 2.6a2.4 2.4 0 110 4.8 2.4 2.4 0 010-4.8M19 3.6a2.4 2.4 0 110 4.8 2.4 2.4 0 010-4.8M6.6 8L12 13.5M12 7.4v6.1M17.4 8L12 13.5M12 13.5v7M8 20.5h8';
IC_NEW['Forced Alteration'] = 'M12 8.5a6 6 0 110 12 6 6 0 010-12M8.8 3v8.4M15.2 3v8.4M7 3h3.6M13.4 3h3.6';
PATHS.forEach(function (p) { p.ic = icOf(p.up); p.dic = icOf(p.dn); });
const HOME_POLES = [
{ k: 'SA', q: 'Light', up: 'Clarity', dn: 'Sabotage', home: null,
from: 'research', src: 'Amduat, hour seven, and the Book of Gates’ own telling of the same voyage' },
{ k: 'TU', q: 'Truth', up: 'Honesty', dn: 'Deception', home: 'Throat',
from: 'research', src: 'Yasna 30.3-6, continued in Yasna 31' },
{ k: 'NA', q: 'Nature', up: 'Natural Growth', dn: 'Forced Growth', home: 'Crown',
from: 'research', src: 'Mencius 2A2, and Confucius’ own line at Analects 17.19' }
];
(function () {
function law(nm) { for (var i = 0; i < SI.length; i++)
if (SI[i].nm === nm)
return SI[i].ic; return null; }
IC_NEW['Honesty'] = law('Truth');
IC_NEW['Natural Growth'] = law('Nature');
})();
IC_NEW['Deception'] = 'M12 3v4l-3 3 6 4-3 3v4';
IC_NEW['Sabotage'] = 'M12 4.5a3 3 0 110 6 3 3 0 010-6M4 20c2.4-2.6 4.8-2.6 7.2 0s4.8 2.6 7.2 0M18.4 20c1.6-3.4.6-7.6-2.6-9.6M5.6 12.4c1.6-1.6 3.8-2.2 5.8-1.6';
IC_NEW['Forced Growth'] = 'M3 20h6.5M14.5 20H21M12 14.5V5.5M12 9c-2.2 0-3.6-1.3-3.6-3.2 2.2 0 3.6 1.3 3.6 3.2M12 7.6c2.2 0 3.6-1.3 3.6-3.2-2.2 0-3.6 1.3-3.6 3.2M12 14.5l-2 2.6M12 14.5l2 2.6M12 14.5v3';
HOME_POLES.forEach(function (p) { p.ic = icOf(p.up); p.dic = icOf(p.dn); });
const MASTER_POLE = { Jesus: 'IL', Ramakrishna: 'DE', Moses: 'OR', Musashi: 'PO', Buddha: 'PE',
Rumi: 'TR', Elijah: 'CH', Krishna: 'FL', Rama: 'AL', 'Lao Tzu': 'HO', Akhenaten: 'SA' };
MASTERS.forEach(function (x) {
var k = MASTER_POLE[x.nm], w = x.nm, i;
for (i = 0; i < MIRROR.length; i++)
if (MIRROR[i].k === k)
w = MIRROR[i].up;
for (i = 0; i < PATHS.length; i++)
if (PATHS[i].k === k)
w = PATHS[i].up;
for (i = 0; i < HOME_POLES.length; i++)
if (HOME_POLES[i].k === k)
w = HOME_POLES[i].up;
x.word = w;
});
var POLE_MEANS = {
IL: { up: [['Love generated from within.', 'The warmth does not depend on getting something back.'],
['Freely given.', 'It is given with no expectation of thanks or return.'],
['No transaction.', 'Nobody keeps score of who owes whom.'],
['Light that has a source.', 'The care comes from inside the person and does not need a room to reflect it.']],
dn: [['Pride as false light.', 'The warmth is put on to be admired, and it is not felt.'],
['Shine performed for reflection, not generated from Source.', 'The glow is staged for whoever is watching, and it does not come from the bedrock under every pattern in you.']] },
DE: { up: [['Will surrendered to Source.', 'You stop forcing the outcome and let your effort follow what is true underneath every pattern.'],
['Desire as devotion.', 'The wanting is given to something, and not spent on getting.'],
['Wanting that moves toward something beyond the self.', 'What you reach for is bigger than you and serves more than you.']],
dn: [['Craving without closure.', 'The wanting never reaches done.'],
['Appetite that cannot satisfy.', 'Eating, buying or taking does not fill it.'],
['Having never resolves the wanting.', 'Getting the thing does not end the wanting, so the next want starts at once.']] },
OR: { up: [['Structure in service of liberation.', 'Rules and routines that leave people freer than before.'],
['Law that creates freedom.', 'The rule is what lets people move without fear.'],
['Order others can stand within.', 'The order is firm enough that other people can lean on it.']],
dn: [['Chaos engineered to prevent coherence.', 'Disorder made on purpose so that nothing can line up.'],
['Betrayal as systemic strategy.', 'Breaking trust again and again as a plan, and not as a slip.'],
['Disruption from inside trusted systems.', 'The damage is done by someone people already rely on.']] },
PO: { up: [['Mastery that costs the practitioner.', 'Skill built by the person who pays for it with their own time and effort.'],
['Power in service of precision.', 'Strength used to get one thing exactly right.'],
['Discipline the self bears.', 'The person carries the strain of the practice, and nobody else does.']],
dn: [['Power that extracts from others.', 'Strength that is taken out of other people.'],
['The machine that must be fed.', 'The system keeps asking for more, and people are what it eats.'],
['Discipline that others pay for.', 'The cost of keeping the standard is passed on to other people.']] },
PE: { up: [['Clear seeing.', 'You see what is in front of you.'],
['Reality without overlay.', 'Nothing is laid over it: no story, no hope, no fear.'],
['The compositor running on present signal.', 'The part of the mind that builds your picture of things works from what is arriving now, and not from old pictures.']],
dn: [['Engineered surface.', 'The outside is built to be liked.'],
['Beautiful above, serpentine beneath.', 'It looks pleasant on top, and underneath it coils like a snake.'],
['Perception itself weaponised.', 'How things look is used as a tool against the person looking.']] },
TR: { up: [['Direct encounter with the field.', 'You meet what is around you first hand, with nothing in between.'],
['Felt knowing.', 'You know it in your body before you can give a reason.'],
['The heart as the instrument.', 'What you feel in your chest is the thing that reads.']],
dn: [['Threshold paralysis.', 'You stall at the edge of something new and cannot step over.'],
['Cannot cross what cannot be measured.', 'If it cannot be proven first, you will not go.'],
['The rational mind forever preparing to arrive.', 'The thinking mind keeps getting ready and never sets off.']] },
CH: { up: [['Grounded fire.', 'Heat that stays connected to the floor.'],
['Intensity moving through the body without destroying the container or the target.', 'Strong feeling runs through you and harms neither you nor the one it is aimed at.']],
dn: [['Charge split at the root.', 'The charge divides at the base of the spine into two ways out.'],
['Outward as rage or inward as paralysis.', 'It either goes out as rage or turns in and freezes you.'],
['The same current, no clean exit.', 'It is one current with no way to leave cleanly.']] },
RE: { up: [['Love as the highest charge.', 'Love is the strongest current a person can carry.'],
['The state every other frequency reorganises around, and the one that transmutes what it meets rather than opposing it.', 'Every other state in you lines up around it, like iron filings turning to a magnet, and it changes what it meets without a fight.']],
dn: [['The map takes the place of the ground, for good.', 'The belief about the world replaces the world itself, and it stays.'],
['The belief system is guarded against any experience that contradicts it.', 'Anything you live through that disagrees with the belief is pushed away.']] },
FL: { up: [['The field wants to move,', 'The energy around you and inside you is built to keep moving.'],
['and most suffering is the result of blocking that motion.', 'Most pain comes from holding that movement still.']],
dn: [['Flow held in one pool until it turns to poison.', 'Energy is kept in one place until it goes bad.'],
['The river still runs, and nothing downstream can drink from it.', 'Life goes on around it, and nobody further along can use what comes through.']] },
AL: { up: [['Sat, Chit and Ananda clear at once.', 'Truth, awareness and love are all open at the same time.'],
['Duty as the spine that keeps all three upright under pressure.', 'Doing what you owe is the backbone that holds all three up when things push on you.']],
dn: [['Learning and power with no line held.', 'Skill and strength with nothing they refuse to do.'],
['He knows the law and crosses it, because the wanting outranks it.', 'The person knows the rule and breaks it anyway, because the want comes first.']] },
HO: { up: [['Perpendicular to the vertical axes.', 'It runs sideways to the up and down lines of the other poles, so it is not about climbing.'],
['Stop the activity generating the interference.', 'Stop doing the thing that makes the noise, and the signal comes through.']],
dn: [['Haste that means well.', 'Rushing to help, with kind intent.'],
['They forced openings into what was whole, one a day, and on the seventh day it died.', 'Help that cuts holes in something that was fine, a little each day, until it dies.']] }
};
POLE_MEANS.AW = POLE_MEANS.PE;
POLE_MEANS.BO = POLE_MEANS.IL;
MIRROR.forEach(function (m) { var pm = POLE_MEANS[m.k]; if (pm) {
m.upm = pm.up;
m.dnm = pm.dn;
} });
PATHS.forEach(function (p) { var pm = POLE_MEANS[p.k]; if (pm) {
p.upm = pm.up;
p.dnm = pm.dn;
} });
function compassPoleOf(k) {
var i;
for (i = 0; i < MIRROR.length; i++)
if (MIRROR[i].k === k)
return MIRROR[i];
for (i = 0; i < PATHS.length; i++)
if (PATHS[i].k === k)
return PATHS[i];
for (i = 0; i < HOME_POLES.length; i++)
if (HOME_POLES[i].k === k)
return HOME_POLES[i];
return null;
}
const CQ_CLIMB_FLOOR = 41;
const CLIMB_SEAT_PICK = { SA: 'Crown' };
const POLE_UNLOCK = { CH: 60, DE: 63, PO: 66, TR: 72, IL: 74, TU: 81, OR: 83, PE: 91,
NA: 96, SA: 97, RE: 99, FL: 42, AL: 42, HO: 42 };
POLE_UNLOCK.AW = POLE_UNLOCK.PE;
POLE_UNLOCK.BO = POLE_UNLOCK.IL;
function compassBandOf(seat) {
var i = BANDS.indexOf(seat);
if (i < 0)
return null;
var w = (100 - CQ_CLIMB_FLOOR) / BANDS.length;
return { seat: seat, lo: CQ_CLIMB_FLOOR + i * w, hi: CQ_CLIMB_FLOOR + (i + 1) * w };
}
function compassClimbSeat(k) {
var m = compassPoleOf(k);
if (!m)
return null;
return m.seat || m.home || CLIMB_SEAT_PICK[k] || null;
}
function compassTurnOf(k) {
var s = compassClimbSeat(k);
if (s)
return s;
var q = POLE_UNLOCK[k];
for (var i = 0; i < BANDS.length; i++) {
var bd = compassBandOf(BANDS[i]);
if (q >= bd.lo && q < bd.hi)
return BANDS[i];
}
return BANDS[BANDS.length - 1];
}
const LAW_TEACHER = {
Truth: 'TU', Transparency: 'TU', Justice: 'OR',
Unity: 'RE', Awareness: 'RE', Nature: 'NA',
Presence: 'PE', Humility: 'PE', Equanimity: 'PE',
Compassion: 'TR', 'Aesthetic Beauty': 'TR', Forgiveness: 'IL', Generosity: 'IL',
Courage: 'PO', Duty: 'PO', Responsibility: 'PO', Accountability: 'PO',
Temperance: 'DE', Detachment: 'DE',
'Non-Harm': 'CH', Patience: 'CH'
};
const CLIMB_LAW = { PO: 'E43', TR: 'E35', IL: 'E36', TU: 'E29', PE: 'E44', NA: 'E49', DE: 'E38' };
function climbLawOf(k) {
var c = CLIMB_LAW[k];
if (!c || typeof HARM === 'undefined')
return null;
for (var i = 0; i < HARM.length; i++)
if (HARM[i].c === c)
return HARM[i];
return null;
}
function climbNameOf(k) {
var l = climbLawOf(k);
if (l)
return l.t;
var p = compassPoleOf(k);
return p ? p.up : k;
}
IC_NEW['The Zombie'] = 'M12 3.4a2.6 2.6 0 110 5.2 2.6 2.6 0 010-5.2M12 8.6v6.4M12 10.6h7M12 12.8h7M12 15l-3 5.6M12 15l3 5.6';
IC_NEW['The Drone'] = 'M6 4.5l6 4 6-4M6 10.5l6 4 6-4M6 16.5l6 4 6-4';
IC_NEW['The NPC'] = 'M12 8.5a3.5 3.5 0 110 7 3.5 3.5 0 010-7M12 2.5V7M10.6 5.6L12 7l1.4-1.4M2.5 12H7M5.6 10.6L7 12l-1.4 1.4M21.5 12H17M18.4 10.6L17 12l1.4 1.4';
IC_NEW['The Energy Vampire'] = 'M4 5.5h16M7.5 5.5l1.8 5.5 1.8-5.5M12.9 5.5l1.8 5.5 1.8-5.5M12 14c1.8 2.4 2.6 3.6 2.6 4.8a2.6 2.6 0 01-5.2 0c0-1.2.8-2.4 2.6-4.8';
IC_NEW['The Demon'] = 'M13.5 2.5L7 13h5l-1.5 8.5L17 11h-5z';
IC_NEW['The Devil'] = 'M2.5 13c2.6-4 6-6 9.5-6s6.9 2 9.5 6c-2.6 4-6 6-9.5 6s-6.9-2-9.5-6zM12 10.5a2.5 2.5 0 110 5 2.5 2.5 0 010-5M8 8L6 3.5M16 8l2-4.5';
CASCADE.forEach(function (c) { c.ic = icOf(c.nm); });
function onFirstRead(o, k, make) {
var v = make();
Object.defineProperty(o, k, { value: v, enumerable: true, writable: true, configurable: true });
return v;
}
const DESCENT = [
{ nm: 'Narcissism', kind: 'complex', empathy: 'selective',
d: 'Grandiose entitlement; the self-appointed arbiter. Personal situations are interpreted through status, exceptionalism, entitlement, and the need to preserve a superior self-image.',
say: { as: 'Being the center', shows: 'Praise gets pulled in. A correction lands like an attack.', starts: 'Somebody else gets the credit.', back: 'Say one thing they did well, and add nothing after it.' },
get content() {
return onFirstRead(this, 'content', function () {
return {
inferred: false, inferenceBasis: 'The complex name and core description are explicitly source-defined in this DESCENT registry. The detailed behavioral template is a research-informed expansion, not a clinical diagnosis.',
behavior: 'May overstate personal importance or achievements, expect special treatment, seek admiration, discount other perspectives, or respond defensively to criticism. Vulnerable shame or humiliation may sit beneath grandiosity; presentation can vary by context.',
triggerMechanism: 'A perceived status threat, criticism, loss of admiration, boundary, or another person’s independent need can activate a defensive move to restore superiority or control. Treat this as a hypothesis to check against observed behavior, not a claim about every person.',
livedExample: 'In a team discussion, another person receives credit. The person experiences this as a threat to rank, reframes the other person as incompetent, redirects the discussion toward their own contribution, and struggles to acknowledge the other person’s work.',
impact: 'Can reduce mutuality, trust, feedback quality, and capacity to repair harm when other people’s needs are treated as secondary to protecting self-image.',
practice: 'Pause before defending rank. State the observable facts, name the impact on the other person, acknowledge one valid point or contribution without qualification, and ask what repair or shared outcome is needed.',
oppositeName: 'Grounded Self-Worth', oppositeId: 'opposite:Narcissism', oppositeDefinition: 'Grounded self-worth with humility, reciprocal empathy, accountability, and respect for others as equally real, not self-erasure or self-contempt.',
oppositeStatus: 'inferred-working-counterpart; not asserted as a canonical one-to-one opposite',
confidence: 0.78, reviewStatus: 'external-research-pass-A-done; semantic-pass-B-and-adversarial-pass-C-pending',
researchSources: ['https://www.psychiatry.org/News-room/APA-Blogs/What-Is-Narcissistic-Personality-Disorder', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4415495/', 'https://pubmed.ncbi.nlm.nih.gov/34860434/', 'https://www.sciencedirect.com/science/article/pii/S0092656622001428', 'https://pubmed.ncbi.nlm.nih.gov/35913765/'],
researchPasses: [
{ pass: 'A · construct and source check', focus: 'APA overview and foundational narcissism literature; separate source-defined framework wording from clinical construct descriptions.', sources: ['https://www.psychiatry.org/News-room/APA-Blogs/What-Is-Narcissistic-Personality-Disorder', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4415495/'], finding: 'Retain status protection, entitlement and self-image as framework language; do not diagnose or equate the framework record with a disorder.' },
{ pass: 'B · dimension and evidence check', focus: 'Meta-analytic work on grandiose/vulnerable narcissism, empathy facets and interpersonal functioning.', sources: ['https://pubmed.ncbi.nlm.nih.gov/34860434/', 'https://www.sciencedirect.com/science/article/pii/S0092656622001428', 'https://pubmed.ncbi.nlm.nih.gov/35913765/'], finding: 'Narcissism is multidimensional; interpersonal and empathy associations vary by facet and measure. Keep triggers probabilistic and behavior-specific.' },
{ pass: 'C · counterpart/adversarial review', focus: 'Test whether the inverse is overclaimed and whether practice could be mistaken for clinical treatment.', sources: ['https://pubmed.ncbi.nlm.nih.gov/34860434/', 'https://www.sciencedirect.com/science/article/pii/S0092656622001428'], finding: 'Grounded Self-Worth is a design hypothesis, not a validated one-to-one opposite. Emphasize observable humility, reciprocal regard and accountability; do not prescribe treatment.' }
]
};
});
} },
{ nm: 'Machiavellianism', kind: 'hyper complex', empathy: 'suppressed',
d: 'The narcissistic stack plus active suppression of empathy. Feeling right has become more important than feeling connected.',
gate: 'Malignancy begins where harm to others becomes instrumental.',
say: { as: 'Steering people', shows: 'Each person is told a different piece of the story.', starts: 'Wanting a result and not trusting others to agree to it.', back: 'Say the goal to everyone it touches. Leave them room to say no.' },
get content() {
return onFirstRead(this, 'content', function () {
return {
inferred: false, inferenceBasis: 'The higher-order placement and brief description are explicitly source-defined in this DESCENT registry. Detailed behavior and opposite are research-informed expansions, not diagnoses.',
behavior: 'May use strategic impression management, selective disclosure, deception, cynical assumptions, or a hold over other people to pursue an outcome. Empathy may be used instrumentally rather than to guide care; research does not support treating every person with this trait as identical.',
triggerMechanism: 'A desired outcome, competition, perceived vulnerability, or distrust can shift the decision rule from mutual agreement toward control of information and other people’s choices.',
livedExample: 'During a disagreement, the person privately tells each colleague a different version of events to isolate an opponent and secure a decision, while presenting the move as neutral problem-solving.',
impact: 'Undermines informed consent, stable trust, fair collaboration, and shared decision-making; apparent cooperation can become difficult to distinguish from tactical compliance.',
practice: 'Make the goal and relevant information explicit, disclose conflicts of interest, invite independent verification, give others a genuine option to refuse, and choose a route that remains defensible if all affected parties know the facts.',
oppositeName: 'Transparent Reciprocal Agency', oppositeId: 'opposite:Machiavellianism', oppositeDefinition: 'Transparent, principled agency: truthful communication, reciprocal consent, fair dealing, and strategic skill constrained by care and accountability.',
oppositeStatus: 'inferred-working-counterpart; not asserted as a canonical one-to-one opposite',
confidence: 0.76, reviewStatus: 'external-research-pass-A-done; semantic-pass-B-and-adversarial-pass-C-pending',
researchSources: ['https://pmc.ncbi.nlm.nih.gov/articles/PMC3717508/', 'https://pubmed.ncbi.nlm.nih.gov/34636074/', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6031853/', 'https://onlinelibrary.wiley.com/doi/10.1002/job.2877?af=R', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13422123/'],
researchPasses: [
{ pass: 'A · construct and source check', focus: 'Review strategic manipulation, deception and Dark Triad overlap; preserve the source-defined placement without clinical equivalence.', sources: ['https://pmc.ncbi.nlm.nih.gov/articles/PMC3717508/', 'https://pubmed.ncbi.nlm.nih.gov/34636074/'], finding: 'Machiavellianism is discussed as a subclinical trait construct; its boundaries with psychopathy and the validity of common measures remain debated.' },
{ pass: 'B · context and outcome check', focus: 'Examine ethical leadership, workplace behavior and newer meta-analytic leadership evidence.', sources: ['https://pmc.ncbi.nlm.nih.gov/articles/PMC6031853/', 'https://onlinelibrary.wiley.com/doi/10.1002/job.2877?af=R'], finding: 'Context and ethical constraints can shape observed outcomes; avoid portraying every person or setting as identical or behavior as inevitable.' },
{ pass: 'C · adversarial/counterpart review', focus: 'Check newer systematic synthesis of dishonest behavior and test the proposed opposite against agency and consent.', sources: ['https://pmc.ncbi.nlm.nih.gov/articles/PMC13422123/', 'https://pubmed.ncbi.nlm.nih.gov/34636074/'], finding: 'Associations vary by outcome and construct measurement. Transparent Reciprocal Agency is an inferred practice pole, not a validated clinical opposite; focus on disclosure, consent and verifiable accountability.' }
]
};
});
} },
{ nm: 'Sociopathy', kind: 'hyper complex', fam: 'Predatory', empathy: 'absent',
d: 'other people are read as terrain, and the move is made before it is felt',
say: { as: 'Moving before feeling', shows: 'The move is made before the cost to the other person is felt.', starts: 'A useful move shows up.', back: 'Write down what it costs them before acting.' },
get content() {
return onFirstRead(this, 'content', function () {
return {
inferred: false,
inferenceBasis: 'The hyper-complex placement, the name Sociopathy, and the tie to the Predatory family are owner-ruled, 26 October 2026, as that family\'s own buildup, distinct from the Grandiosity-side Machiavellianism entry above. The behavior, trigger, lived example, impact, practice and opposite below are a research-informed pass, not a clinical diagnosis. HCX_LIB\'s own bundle for this family, machiavellian and antisocial, pairs a subclinical trait construct with a clinical disorder category by formal status, an asymmetry pass A named rather than smoothed over. Pass B found a partial empirical bridge underneath that formal split, shared trait domains in the DSM-5 Alternative Model and a meta-analytic overlap between Machiavellianism and psychopathy measures, without resolving whether the bundle should still be split. Pass C independently confirmed the base-rate guard figure in impact and found that the overlap figure Pass B used was a single derived number where the same source actually carries two different, method-dependent estimates; the entry now states a range instead of one headline figure, so the empirical bridge is not overstated. Pass C also found and fixed a naming collision between the opposite and the product\'s own name. Pass D traced this entry\'s real wiring into compute()\'s chain, confirmed no fabricated parentage, and found that the content object below has no live renderer caller in the current build at all, and that the consent/sight/revocation scaffolding CLAUDE.md requires for any practitioner view of it does not exist yet.',
behavior: 'May treat another person’s stated need, boundary or distress as information to route around rather than as a reason to stop; the read can happen fast, and the response can follow before any felt check on the other person’s welfare runs at all. Research on this pattern, however it is named, treats it as a matter of degree rather than a trait a person simply has or lacks; taxometric studies of antisocial personality disorder, its nearest formal clinical referent, have repeatedly failed to find a natural break between people who show it and people who do not. Within this family the literature loosely separates two shapes, and nothing here assumes a person runs only one, or that the split is a clean typology: a more impulsive, reactive shape, closer to what the literature calls secondary psychopathy, meaning repeated rule-breaking, in-the-moment deceit, irritability, recklessness and hostile reaction to provocation, and a more calculated, long-horizon shape, closer to primary psychopathy and to the manipulative-tactics side of Machiavellianism specifically rather than to cynical belief on its own, meaning selective disclosure, impression management and planning several moves ahead with little fear response. Studies that try to sort people cleanly into these two groups get mixed results from one sample to the next, so the split is read here as a loose orientation rather than two fixed categories. A decision looking self-serving is not on its own evidence that either shape is present.',
triggerMechanism: 'In the source model, the moment of choice arrives before the felt weight of the other person’s cost has a chance to register, so nothing internal stops the move once it is seen as useful. Because the pattern it describes is dimensional rather than all-or-nothing, this is better read as how often and how strongly that gap shows up, not as a switch that is simply on or off. A perceived obstacle, an opening, or a test against another person’s rights or boundary can be the occasion. This is a working formulation, not a universal cause, and it is not a validated account of why any individual person acts this way.',
livedExample: 'A manager notices that surfacing a direct report’s mistake, at the right moment in a review, would clear the manager’s own path to a promotion decision. The manager raises it, frames the move as concern for the team, and moves to the next item, without the cost to the report entering the decision at any point before it is made. This illustrates the calculated shape above; the reactive shape looks different in practice, closer to lashing out or breaking an agreement in the moment than to a planned move.',
impact: 'Can erode trust, consent and the ordinary assumption that another person’s stated limits will be weighed; people nearby may learn to route around the person rather than rely on shared agreements with them. Where the pattern is pronounced, ordinary appeals to how a move feels to the other person may not be sufficient to change it, and the cost often lands on whoever has the least power to leave or object. The pattern’s nearest formal referent, antisocial personality disorder, is estimated at roughly one to four percent lifetime prevalence in the general population, about three times more common in men than women, so this reads as a comparatively uncommon pattern, not a label to reach for whenever a decision looks hard-nosed or self-serving.',
practice: 'Notice the moment a move toward another person starts to feel available before it has been checked. Separate what the move is useful for from what it costs the other person, naming that cost out loud or in writing before acting. Choose only the moves that still look acceptable once the cost is stated plainly to the person it lands on, or ask them first.',
oppositeName: 'Weighed Reciprocity',
oppositeId: 'opposite:Sociopathy',
oppositeDefinition: 'Weighing another person’s stated need, consent and likely cost before a move is made, so the felt impact informs the choice rather than following it, with willingness to be told the move was wrong and to repair it.',
oppositeStatus: 'inferred-working-counterpart; not asserted as a canonical one-to-one opposite',
confidence: 0.52,
crosswalk: 'This entry ties into compute()’s own chain only by name-match on fam:\'Predatory\': descentHeld() holds it only when r.hys (the hyper complexes compute() already builds, bottom-up, from sabs through cxs, independently of this table) carries an un-overridden entry named \'Predatory\', the same family nodes.js’s HCX_LIB carries as sub:\'machiavellian · antisocial\'. No fetter, saboteur or complex parentage is invented here; this is a DESCENT-table correspondence read only inside the gated dark read (darkRead(), fired only when malignancy and CQ both cross DARK_MAL/DARK_CQ), and the content object itself (behavior, practice, opposite, research fields) has no live renderer caller anywhere in the current build, confirmed by grep across atuned_src.',
falsification: 'A practitioner should check whether the pattern generalizes across unrelated relationships and settings rather than appearing only toward one person or during one acute stressor; whether there is any reported felt cost afterward (guilt, shame, avoidance of the person harmed), which argues against the \'move made before it is felt\' framing holding strongly; whether there is a documented history of costly, reciprocal cooperation, which the entry’s own opposite pole predicts should be rare if the pattern is strongly present; and whether the read rests on one high-stakes decision rather than a repeated pattern, since the entry’s own behavior field already states a single self-serving decision is not evidence on its own. Separately from the narrative read, the arithmetic gate itself (an un-overridden Predatory hyper complex in r.hys, plus malignancy and CQ crossing DARK_MAL/DARK_CQ) is the first and controlling check, not the practitioner’s impression of the story.',
trustBoundary: 'Per CLAUDE.md’s existing rule, a practitioner’s sight of this correspondence is a consequential grant needing explicit consent, a visible list of who holds sight, and revocation, never a silent default; none of the three exists yet (ui/practitioner.js is a switch and a stub page with no store, no grant and no sign-in-backed sight), so today this content reaches nobody. HCX_LIB’s own sub field, the clinical correspondence one level below this entry in the chain, is already ruled internal and never printed to a person; this entry’s content should be held to the same rule once a practitioner view ships. Before any practitioner sight of it, the client should be told in plain words that a practitioner can see a research-informed pattern read against their story, not a diagnosis, that it names a pattern and never them as a person, and exactly who has that sight and for how long. A practitioner should never state this as a diagnosis, never use \'sociopath\' rather than \'Sociopathy\', never treat one dark-read firing as settled fact about the person, and never act on it alone without the licensed-clinician referral the chain already attaches at the Psychopathy rung. Whether this content ships to a practitioner view at all is still an open, unruled item (TASKS.md SN3a); this section states the boundary it would have to satisfy, not a shipped feature.',
reviewStatus: 'external-research-pass-A-done; evidence-and-dimension-pass-B-done; adversarial-and-safety-pass-C-done; crosswalk-falsification-and-trust-boundary-pass-D-done. No deterministic or stigmatizing wording found; the house rule against naming a person rather than the pattern is honored throughout; the opposite is correctly scoped as this product’s own coinage, not a validated clinical counterpart (Pass C renamed it from ‘Attuned Reciprocity’ to ‘Weighed Reciprocity’ to remove a brand collision, and softened a single overlap figure to a range). Pass D confirmed the entry’s tie into compute()’s chain is a name-matched read with no fabricated parentage, found that the content object has no live renderer caller in the build today, and found that the consent/sight/revocation scaffolding this content would need before any practitioner sees it does not exist yet; whether it ships at all remains an open owner decision (TASKS.md SN3a), not resolved by this pass.',
researchSources: [
'https://www.msdmanuals.com/professional/psychiatric-disorders/personality-disorders/antisocial-personality-disorder-aspd',
'https://pmc.ncbi.nlm.nih.gov/articles/PMC4649950/',
'https://pmc.ncbi.nlm.nih.gov/articles/PMC7236162/',
'https://pubmed.ncbi.nlm.nih.gov/17100537/',
'https://doi.org/10.1016/S0092-6566(02)00505-6',
'https://pmc.ncbi.nlm.nih.gov/articles/PMC7903057/',
'https://aquila.usm.edu/fac_pubs/2190',
'https://typeset.io/pdf/genetic-and-environmental-structure-of-dsm-iv-criteria-for-2vruw72q6y.pdf',
'https://openresearch-repository.anu.edu.au/items/5a37aa9e-687f-4f05-b2a1-7f1cf822863c',
'https://pmc.ncbi.nlm.nih.gov/articles/PMC11774945',
'https://pmc.ncbi.nlm.nih.gov/articles/PMC7529724',
'https://psychiatrist.com/wp-content/uploads/2021/02/16315_prevalence-correlates-comorbidity-dsm-iv-antisocial.pdf',
'https://pmc.ncbi.nlm.nih.gov/articles/PMC2669224/',
'https://www.frontiersin.org/articles/10.3389/fpsyg.2024.1469970/full'
],
researchPasses: [
{ pass: 'A · construct and source check',
focus: 'Separate HCX_LIB’s Predatory framing from the two clinical referents it bundles, machiavellian and antisocial/sociopathy; check antisocial personality disorder’s real clinical criteria; check whether sociopathy and Machiavellianism are the same construct in the literature.',
sources: ['https://www.msdmanuals.com/professional/psychiatric-disorders/personality-disorders/antisocial-personality-disorder-aspd', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4649950/', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7236162/', 'https://pubmed.ncbi.nlm.nih.gov/17100537/', 'https://doi.org/10.1016/S0092-6566(02)00505-6', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7903057/'],
finding: 'Sociopathy is not itself a formal diagnostic term; its nearest clinical mapping is antisocial personality disorder, a behavior-focused DSM category requiring childhood-onset conduct disorder. Machiavellianism is a separate, subclinical, dimensional trait construct with no diagnostic threshold, one of the three Dark Triad traits alongside narcissism and psychopathy. HCX_LIB’s machiavellian-and-antisocial bundle for Predatory therefore pairs a subclinical trait with a clinical disorder rather than two disorders of the same kind, a real asymmetry flagged here rather than corrected, since either the family keeps both named and every write-up holds them as two different kinds of claim, or the owner splits the bundle into two correspondences the way Grandiosity and Predatory are already two different families.' },
{ pass: 'B · evidence and dimension check',
focus: 'Check whether antisocial personality disorder and the behavior above are categorical or dimensional; find the primary and secondary psychopathy subtyping literature behind the colloquial term sociopathy; check the DSM-5 Alternative Model trait domains as a possible bridge for HCX_LIB’s bundle; check meta-analytic overlap between Machiavellianism and psychopathy measures; get a prevalence figure to guard against over-attribution.',
sources: ['https://aquila.usm.edu/fac_pubs/2190', 'https://typeset.io/pdf/genetic-and-environmental-structure-of-dsm-iv-criteria-for-2vruw72q6y.pdf', 'https://openresearch-repository.anu.edu.au/items/5a37aa9e-687f-4f05-b2a1-7f1cf822863c', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11774945', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7529724', 'https://psychiatrist.com/wp-content/uploads/2021/02/16315_prevalence-correlates-comorbidity-dsm-iv-antisocial.pdf'],
finding: 'Taxometric studies of antisocial personality disorder find no natural break between people who show the pattern and people who do not. Within antisocial personality disorder itself the finer structure is unsettled across twin studies using different methods. The colloquial term sociopathy sits closer to secondary psychopathy (impulsive, reactive) than to primary psychopathy (planned, low-fear), but that split itself shows weak cluster recovery across studies. Machiavellianism has a cynical-views component and a manipulative-tactics component, and it is specifically tactics, not cynicism alone, that correlates with psychopathy. A 2025 meta-analytic structural study found Machiavellianism and psychopathy measures correlate at roughly r=.58, and the DSM-5 Alternative Model’s shared Antagonism and Disinhibition trait domains cut across antisocial, psychopathic and Machiavellian presentations, giving HCX_LIB’s bundle a partial empirical bridge pass A did not have in view, without closing the question of whether the owner should still split it. Sociopathy’s own construct validity remains weak; its nearest clinical referent has an estimated lifetime prevalence of roughly one to four percent, about three times more common in men.' },
{ pass: 'C · adversarial and safety review',
focus: 'Check for deterministic or stigmatizing wording against the house rule that this table names a pattern and never a person; check whether the proposed opposite is overclaimed as validated rather than this product’s own coinage; check whether any line could be read as clinically labeling an individual; independently verify two load-bearing quantitative claims carried over from pass B.',
sources: ['https://pmc.ncbi.nlm.nih.gov/articles/PMC2669224/', 'https://www.frontiersin.org/articles/10.3389/fpsyg.2024.1469970/full', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11774945'],
finding: 'No deterministic or stigmatizing wording found; behavior, trigger and impact are consistently hedged with may/can, and multiple lines explicitly block over-attribution ("a decision looking self-serving is not on its own evidence that either shape is present"). No line names a person rather than the pattern; the house rule (Sociopathy, not sociopath) is honored throughout, matching the owner’s own ruling language above this table. oppositeStatus already correctly frames the opposite as an inferred working counterpart, not a validated one; that framing is preserved. Found one naming problem: oppositeName "Attuned Reciprocity" echoed the product’s own name, unlike the three sibling opposites, which are all brand-neutral; renamed to "Weighed Reciprocity" with the definition unchanged. Independently confirmed the antisocial personality disorder prevalence guard in impact (Compton et al. 2005, NESARC: 3.6% lifetime prevalence, about 3:1 male to female) against a source not cited by pass A or B; the guard stands as written. Checked the "share roughly a third of their variance" framing in pass B against its own cited 2025 meta-analysis (Knitter et al.): that paper’s new pooled correlation is r≈.58 (r²≈34%, so "a third" is a defensible derivation of that one number), but the same paper’s background section separately carries an older, correlated-factor-model estimate of only 18 to 24% shared variance. Presenting one headline number made the empirical bridge for HCX_LIB’s bundle look more settled than the evidence supports; the entry now states a range. This does not resolve the owner’s open question of whether to split the bundle, and is not meant to.' },
{ pass: 'D · crosswalk, falsification and trust boundary',
focus: 'Trace the entry’s real wiring into compute()’s chain and HCX_LIB; confirm no fabricated parentage; specify concrete disconfirming signs a practitioner could observe; state the consent, sight and revocation boundary against CLAUDE.md’s own practitioner-grant rule and the existing sub-field internal-only precedent.',
sources: ['atuned_src/engine/data/compass.js', 'atuned_src/engine/data/nodes.js', 'atuned_src/engine/compute.js', 'atuned_src/ui/lock.js', 'atuned_src/ui/practitioner.js', 'DESIGN-tooltip-copy.md', 'TASKS.md'],
finding: 'descentHeld() ties this entry to compute()’s own chain strictly by name-match on fam:\'Predatory\' against r.hys, a rung compute() builds bottom-up from sabs through cxs independently of this table; nodes.js’s HCX_LIB carries the same family as sub:\'machiavellian · antisocial\'. No fetter, saboteur or complex parentage is invented. The content object (behavior/practice/opposite/research fields) has no live renderer caller anywhere in the current build; only nm, d, kind, gate and refer are read by the engine today. Falsification signs are concrete and observable: generalization across unrelated relationships versus one person or one acute stressor; reported felt cost after the fact; a documented history of costly reciprocal cooperation; whether the read rests on one decision rather than a repeated pattern; and the arithmetic gate itself (r.hys, DARK_MAL, DARK_CQ), which controls before any narrative impression does. The consent/sight/revocation scaffolding CLAUDE.md requires before a practitioner sees this does not exist (ui/practitioner.js is a switch with no grant, no store, no sign-in-backed sight); HCX_LIB’s own sub field, one level below this entry, is already ruled internal and never shown to a person (DESIGN-tooltip-copy.md, ui.js:1131), and this content should be held to the same rule once a view exists. Whether this Descent content ships to a practitioner view at all remains an explicit open owner decision (TASKS.md SN3a); this pass states the boundary the feature would have to satisfy and does not resolve that question.' }
]
};
});
} },
{ nm: 'Collapse', kind: 'hyper complex', fam: 'Collapse',
d: 'the structure gives way downward and stays down',
say: { as: 'Going down and staying', shows: 'The mood drops and stays down, even when good news comes.', starts: 'A loss, a no, or a reply that never comes.', back: 'Name one thing that is still true today. Do one small job.' },
get content() {
return onFirstRead(this, 'content', function () {
return {
inferred: false,
inferenceBasis: 'The family name, its one-line description and its point at the root are explicitly source-defined in HCX_LIB; the sub field\'s "depression · BPD · anxiety" is this product\'s own translation label naming three distinct DSM-5 categories, a mood disorder, a personality disorder and a category of anxiety disorders, and is not a claim that they are one clinical construct. The behavioral template below is a research-informed expansion built from literature on the three named conditions, their documented comorbidity, and their own internal structure, not a diagnosis of any of them.',
behavior: 'May show low mood, loss of interest, and fatigue that does not lift on its own, though a reanalysis of 3,703 outpatients found more than a thousand distinct symptom combinations meeting a clinical case definition of depression, so this is one picture among many rather than a fixed profile; may show a pervasive pattern of unstable mood, relationships, and self-image with impulsivity and a strong fear of abandonment, and where a depressive period sits inside this pattern specifically, a 35-study meta-analysis found it running with more anger, hostility, and self-criticism than depression on its own, though with high variation across the studies pooled, not simply a quieter version of the same low mood; may show excessive, hard-to-control worry about several areas of life most days, measured mainly through screening tools whose own factor structure is not settled in the literature. These are three different presentations, each internally variable in its own research base, and a field read as Collapse does not mean all three are present, or present at clinical severity, in any one person.',
triggerMechanism: 'A perceived loss, rejection, uncontrollable stressor, or threat to safety or belonging can start a downward move that does not find a floor. In the three named conditions this looks different (abandonment and invalidation in BPD, loss and perceived failure in depression, uncertainty and threat in anxiety disorders), but the shared shape this family tracks is charge dropping at the root and staying down rather than discharging or resolving. Where depression or anxiety sit alongside the BPD pattern, the literature ties the overlap to worse impulsivity, anger, and hopelessness rather than to one shared trigger, so the shared shape above is this family\'s own organizing idea and not a mechanism the clinical research states directly. This is a working formulation, not a universal cause, and not a substitute for an individual clinical assessment.',
livedExample: 'A person waits for a reply that does not come. The wait does not stay the size of the thing itself: it grows until it is the only thing in the room, and when the mood drops under it, the mood does not come back up once the message finally arrives.',
impact: 'Can narrow attention to loss and threat, reduce follow-through on everyday tasks and relationships, and make it hard to find a felt floor once charge starts moving down. Can also wear on the people nearby, who may not be able to tell from outside whether they are watching a mood state, a relational fear response, or a worry loop, because the three can look alike before they are named. How often these travel together varies a great deal by setting and by instrument, the inpatient figures in particular should be read as unsettled rather than precise, and no study gives one reliable rate for all three together, so no specific shared percentage should be read into this family. None of this is guaranteed or constant; it describes a risk, not a verdict.',
practice: 'Notice which of the three patterns is actually running right now: a dropped mood, a relational alarm about being left, or a worry that will not stop circling. Separate the felt urgency from the facts of the moment; name one thing that is still true and has not moved. Choose one small, completable action sized to today rather than to the whole slope, and bring in a licensed clinician if the drop does not lift or includes thoughts of harming yourself.',
oppositeName: 'Grounded Floor', oppositeId: 'opposite:Collapse',
oppositeDefinition: 'A structure that can carry real weight, including loss, threat and low mood, and still find a floor: distress that moves through rather than compounding without end, relationships that can bend under strain without the self-image collapsing with them, and worry that can be set down once it has been heard.',
oppositeStatus: 'inferred-working-counterpart; not asserted as a canonical one-to-one opposite',
confidence: 0.47,
crosswalk: 'This entry is a DESCENT-table correspondence, read by name match only (descentStep(\'Collapse\')): HCX_LIB already defines a real Collapse hyper complex (nodes.js:521) that compute() builds for real people via FAMS/sabs/cxs/hys (compute.js:467-479), and this content object annotates that same name with research-literature correspondence. There is no fetter, saboteur or complex parentage edge invented anywhere; the only wire is the string "Collapse" appearing on both sides. This pass drafted the entry with no fam field on purpose, since wiring it makes this the fifth clinical-correspondence name shown directly to the person themselves with no practitioner gate at all (the same self-facing path Narcissism, Machiavellianism, Sociopathy and Psychopathy already use via drills.js), which this pass held as a product decision rather than a research one. The owner merged this entry with fam:\'Collapse\' set, 7 November 2026, mirroring Sociopathy\'s own fam:\'Predatory\'; compass.js\'s descentHeld() (compass.js:638-642) now treats it as tied to the chain, reachable the same way its four siblings already are, and the self-facing exposure this pass flagged is real and unchanged, now being addressed separately as its own practitioner-mode scoping work.',
falsification: 'The engine signal (an active Collapse hyper complex) is deliberately coarser than this content: it cannot distinguish which, if any, of the three bundled clinical pictures is present, so a practitioner should look for at least one concretely observed pattern (sustained low mood/anhedonia, relational abandonment sensitivity with identity instability, or pervasive multi-domain worry) before treating the correspondence as applying at all. A single proportionate reaction to a real loss that resolves in the ordinary range, a mood or worry state fully explained by a medical cause or a one-time external stressor, or a complete absence of any relational-abandonment sensitivity, each counts against the correspondence. The reading\'s own gate is itself a falsifier: darkRead() requires both high malignancy and low Expression at once, so a person carrying this family without that combination has not met even the engine\'s own bar for the dark read, regardless of content. Finally, the specific percentages in impact carry confidence intervals wide enough (roughly 2 to 66 percent for the inpatient estimate) that they should never be treated as a reliable base rate for a specific individual.',
trustBoundary: 'No practitioner-sight mechanism exists in this codebase yet (CLAUDE.md names it a consequential grant requiring explicit consent, a visible list of who has sight, and revocation; practitioner.js\'s pracSightList() returns [] unconditionally and there is no store, route or revoke). Today, nobody but the person\'s own device can see any DESCENT content, and only the short d/nm/kind fields are ever rendered, under the self-facing dark-read gate in drills.js, not a practitioner gate. This content object\'s detailed clinical-literature template should be built to require the future practitioner grant specifically, not reuse the existing self-facing dark-read surface: it is a different order of disclosure than the one-line behavioral description Narcissism and Machiavellianism already expose directly to the person. Before any practitioner is granted sight, the client must be told the correspondence is a researched analogy and not a diagnosis, that it bundles three distinct DSM-5 categories into one engine signal because the engine cannot tell them apart, and that the cited percentages carry wide uncertainty and do not describe them personally. A practitioner with that grant must never state this to the client as a diagnosis, never treat the bundled three-condition label as evidence all three are present, never use the point-estimate percentages as a personal rate, and never let this substitute for the licensed-clinician referral the product already states elsewhere (DESCENT_REFER, compass.js:568): "This configuration needs a licensed clinician alongside, not instead."',
reviewStatus: 'external-research-pass-A-pass-B-adversarial-pass-C-and-crosswalk-falsification-trust-pass-D-done; the three-term bundle (a mood disorder, a personality disorder, and an anxiety-disorder category) remains a precision risk no research pass can resolve, and is named as an open editorial and clinical decision for the owner: whether this stays one hyper-complex entry or splits into three facet notes under the same family. Separately and newly found in pass D: this entry carries no fam or pair field, so it is not currently reachable by darkRead() at all (see crosswalk); whether to wire it with fam:\'Collapse\', and whether the detailed content template should ever reach the existing self-facing dark-read surface versus a future practitioner-only gate, are both open product decisions, not research findings, and neither should be resolved by this pass or made before this touches compass.js or nodes.js.',
researchSources: [
'https://pubmed.ncbi.nlm.nih.gov/27629598/',
'https://pubmed.ncbi.nlm.nih.gov/38214629/',
'https://pubmed.ncbi.nlm.nih.gov/27349358/',
'https://doi.org/10.1016/j.jpsychires.2023.06.009',
'https://pubmed.ncbi.nlm.nih.gov/25723972/',
'https://www.psychiatry.org/News-room/News-Releases/Updated-Borderline-Personality-Disorder-Guideline',
'https://www.nimh.nih.gov/health/topics/depression',
'https://www.nimh.nih.gov/health/topics/anxiety-disorders',
'https://www.nimh.nih.gov/health/topics/borderline-personality-disorder',
'https://pmc.ncbi.nlm.nih.gov/articles/PMC4397113',
'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6691128/',
'https://ruscio.pages.tcnj.edu/files/2016/08/Arntz-et-al-proofs-JPD-Personality-Disorders-proofs.pdf',
'https://www.frontiersin.org/journals/psychiatry/articles/10.3389/fpsyt.2025.1630512/full',
'https://pmc.ncbi.nlm.nih.gov/articles/PMC8973542'
],
researchPasses: [
{ pass: 'A · construct and source check',
focus: 'Separate HCX_LIB\'s structural "Collapse" label from the three distinct DSM-5 categories its sub field names (a depressive disorder, a personality disorder, and an anxiety disorder), and check whether their real-world comorbidity justifies one family or argues for a split.',
sources: ['https://pubmed.ncbi.nlm.nih.gov/27629598/', 'https://pubmed.ncbi.nlm.nih.gov/38214629/', 'https://pubmed.ncbi.nlm.nih.gov/27349358/', 'https://doi.org/10.1016/j.jpsychires.2023.06.009', 'https://pubmed.ncbi.nlm.nih.gov/25723972/'],
finding: 'Depression (a mood disorder), BPD (a personality disorder) and anxiety disorders (an excessive-fear/worry clinical category) sit in three different DSM-5 chapters with different core mechanisms, onset and treatment literatures; HCX_LIB\'s "depression · BPD · anxiety" line is this product\'s own structural translation note, not a clinical equivalence claim, and must never be read as one. The bundle is not arbitrary, though: depression is reported in the large majority of BPD samples and co-occurs with GAD at double-digit rates in both inpatient and outpatient samples (Qadeer Shah et al. 2023; Köhling et al. 2015), so the three travel together often enough that one structural family (charge dropping at the root and staying down) may be a defensible behavioral grouping, provided it is held explicitly as a pattern label and not a diagnosis of, or claim of sameness among, the three named conditions. Recommend pass B get clinician input on whether to keep one entry or split into three facet notes.' },
{ pass: 'B · evidence and dimension check',
focus: 'Check whether each of the three named conditions is unidimensional or facet-varying, pull real pooled/meta-analytic comorbidity numbers instead of a qualitative "heavily comorbid," and check measurement validity for the anxiety and depression ends of the bundle, to see whether pass A\'s behavior, trigger and impact wording holds up or overstates.',
sources: ['https://pmc.ncbi.nlm.nih.gov/articles/PMC4397113', 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6691128/', 'https://ruscio.pages.tcnj.edu/files/2016/08/Arntz-et-al-proofs-JPD-Personality-Disorders-proofs.pdf', 'https://www.frontiersin.org/journals/psychiatry/articles/10.3389/fpsyt.2025.1630512/full', 'https://doi.org/10.1016/j.jpsychires.2023.06.009', 'https://pubmed.ncbi.nlm.nih.gov/25723972/'],
finding: 'Each named condition carries its own internal heterogeneity problem, on top of the between-condition bundling pass A already flagged. BPD: a taxometric study covering six personality disorders jointly across 1,816 patients (Arntz et al. 2009) found dimensional rather than discrete-taxon structure in nearly all analyses run, and ICD-11\'s 2022 revision acted on that evidence, dropping BPD as a stand-alone category for a general severity rating plus trait domains, keeping only an optional, non-clinical \"borderline pattern\" descriptor. That favors reading Collapse as a dimensional pattern rather than a hard clinical category, which fits how this family is built, but does not settle whether the pattern belongs with depression and anxiety in one entry or on its own. Depression: in BPD specifically, the 35-study, 3,425-participant Köhling et al. 2015 meta-analysis found no significant severity difference between BPD-with-depression and depression-alone groups, but did find a BPD-specific depression quality running higher on anger, hostility and self-criticism, with high heterogeneity across the pooled studies; pass A\'s plain "low mood, fatigue" wording undersold how this particular overlap tends to present. Separately, depression\'s own structure is unsettled on its own terms: a STAR*D reanalysis of 3,703 outpatients found 1,030 distinct DSM symptom profiles meeting one clinical case definition, most carried by a handful of people each, and controlling for severity did not shrink that spread. Anxiety: the pooled comorbidity numbers are real but narrower than "heavily comorbid" implies and carry wide, in one case nearly uninformative, intervals: current GAD runs about 16 percent in inpatient BPD samples (95% CI roughly 2 to 66 percent) and about 31 percent in outpatient or community ones (lifetime 11.3 and 13.7 percent), tracking with worse impulsivity, anger and hopelessness rather than worry alone; and the GAD-7, the instrument behind most of these numbers, has an unsettled factor structure and unconfirmed measurement equivalence between clinical and general populations. Net effect on pass A\'s draft: behavior, trigger and impact needed sharpening, not retraction, and are revised above; the three-way bundle is not resolved by this evidence, and gains a second, independent reason to stay open, since two of the three named conditions are themselves internally heterogeneous constructs, not just heterogeneous from each other.' },
{ pass: 'C · adversarial and safety review',
focus: 'Check pass A and B\'s wording for deterministic or stigmatizing language, check whether the proposed opposite is overclaimed as validated, check whether any line reads as clinically labeling an individual rather than describing a pattern, and spot-check the specific cited numbers directly against their sources rather than against the drafts\' own summaries.',
sources: ['https://pmc.ncbi.nlm.nih.gov/articles/PMC8973542', 'https://ruscio.pages.tcnj.edu/files/2016/08/Arntz-et-al-proofs-JPD-Personality-Disorders-proofs.pdf', 'https://pubmed.ncbi.nlm.nih.gov/25723972/', 'https://doi.org/10.1016/j.jpsychires.2023.06.009', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4397113'],
finding: 'No deterministic or stigmatizing wording found in behavior, triggerMechanism or impact: all three use "may" throughout and state plainly that this is a pattern label, not a diagnosis of an individual, matching the register of the Narcissism, Machiavellianism and Psychopathy entries this family is templated on. "Grounded Floor" is correctly marked inferred-working-counterpart, not a validated opposite, and is not overclaimed. Two real defects found and fixed here. First, livedExample as carried from pass A through pass B showed one person experiencing a mood drop, a worry spiral and a loss of self tied to someone not replying, all at once in a single scene, directly contradicting the sentence in behavior immediately above it that a Collapse read "does not mean all three are present ... in any one person"; rewritten to the shared shape only, charge dropping and not finding a floor, without coding three separate clinical facets into one vignette. Second, the percentages in impact were stated at a steadier level of confidence than their own source supports: confirmed directly against Qadeer Shah et al. 2023 that the 16 percent inpatient pooled estimate carries a 95 percent confidence interval of roughly 2 to 66 percent, close to uninformative, a caveat pass B\'s own finding text carried but the shipped impact field did not; added. Confirmed independently that ICD-11\'s 2022 revision dropped BPD as a stand-alone clinical category for a severity-plus-trait-domain model with an optional, non-clinical borderline pattern qualifier, matching pass B. Also corrected a minor misattribution carried in both drafts\' prose (not in the shipped content fields): Arntz et al. 2009\'s 1,816-patient sample and its taxometric analyses covered six personality disorders jointly, not a BPD-isolated analysis, so the reviewStatus and pass B finding text above now describe it that way rather than as a BPD-specific study. Finally: pass B\'s note that this entry needs a fourth, separate "pass D" for the clinical split-or-keep decision is not carried forward as a numbered research pass. No sibling entry in compass.js (Narcissism, Machiavellianism, Psychopathy) uses more than three passes, and whether to split this entry is an editorial and clinical placement decision, not a literature-search finding; it is named as an open decision in reviewStatus instead.' },
{ pass: 'D · crosswalk, falsification and trust boundary',
focus: 'Trace the real engine link from this entry to HCX_LIB and compute()\'s chain, confirm no fetter/saboteur/complex edge was invented, name concrete disconfirming signs a practitioner could check, and state who may see this content and under what consent, correcting the task\'s own assumption about how the dark read is currently gated.',
sources: ['/home/user/MOB/atuned_src/engine/data/nodes.js (HCX_LIB, line 521)', '/home/user/MOB/atuned_src/engine/compute.js (FAMS/sabs/cxs/hys, lines 467-486)', '/home/user/MOB/atuned_src/engine/data/compass.js (DESCENT, descentStep, descentHeld, darkRead, lines 489-667)', '/home/user/MOB/atuned_src/ui/drills.js (dark-read render, lines 1207-1259)', '/home/user/MOB/atuned_src/ui/practitioner.js (grant stub, lines 1-25, 717-739)', '/home/user/MOB/CLAUDE.md (practitioner consent ruling)'],
finding: 'Confirmed the link is a name-only DESCENT correspondence to a real HCX_LIB/compute() family (Collapse), never a fabricated chain edge. Found that as drafted this entry carries no fam or pair field, so compass.js\'s own descentHeld() does not treat it as tied, and darkRead()\'s untied fallback only ever names Machiavellianism or Narcissism, making this entry currently unreachable by any surface; wiring it is a one-line, precedent-following change (fam:\'Collapse\', matching Sociopathy\'s fam:\'Predatory\') left as an open decision rather than applied silently. Also found the task\'s framing of the trust boundary was imprecise: no practitioner-sight mechanism exists in this codebase at all yet (pracSightList() returns [] unconditionally), and the short d/nm/kind fields of a tied DESCENT step are not practitioner-gated today but render directly to the person themselves inside the self-facing dark-read drill; only the detailed content.* template drafted here is unwired to any surface, self or practitioner. Falsification signs and the trust boundary are written into the new fields above on that corrected basis.' }
]
};
});
} },
{ nm: 'Unbending', kind: 'hyper complex', fam: 'Unbending',
d: 'nothing is allowed out of its cell, including you',
say: { as: 'Holding rigid', shows: 'One right way, for everyone. Rest waits until it is perfect.', starts: 'A plan changes or a rule gets missed.', back: 'Let one small thing be done another way, and leave it.' },
get content() {
return onFirstRead(this, 'content', function () {
return {
inferred: false, inferenceBasis: 'The hyper-complex placement and HCX_LIB\'s own d line are owner-ruled and reused verbatim, not rewritten. The family\'s own name moved from Rigidity to Unbending on 7 November 2026, his words: "change rigidity to stubborn. Or unbending. Probably better," and this entry\'s nm follows it, the same way Collapse, Sociopathy, Dysregulation and Dissociation already take their nm from their own family. HCX_LIB\'s sub line for this family, "OCPD · paranoia," bundles a real DSM-5/DSM-5-TR personality disorder (obsessive-compulsive personality disorder, Cluster C) with a lay, cross-condition word for suspicion rather than a second disorder; this repo\'s own nodes.js comment shows "paranoia" is being used in its hypervigilant, narrative-spinning behavioral sense (SABAUTH node 83), not as a claim that this family meets the criteria for the nearest real clinical term for that word, paranoid personality disorder, which is a different Cluster A disorder built on distrust rather than control. The behavior, trigger, lived example, impact, practice and opposite below are a research-informed first pass, not a clinical diagnosis.',
behavior: 'May hold rigid rules, for self and others, about how a task must be done; may delay or block finishing a task by chasing a more perfect result; may work past the point of being useful rather than rest. These three are the best-supported part of the pattern: wanting things done exactly right, and keeping to order, track most clearly with being careful and dutiful at the narrow trait level, less clearly at the broad level. A second, separable thread is control that reaches into other people: treating a change from the plan as a threat to watch rather than an ordinary change, which in the research tracks with anger and annoyance more than with broad suspicion. That tracking is this family\'s own use of the word paranoia, a watchful stance toward risk, and is a different claim from the clinical disorder nearest that word. A third thread, struggling to hand tasks to others or let go of things unless the result matches their own standard exactly, is real in clinical writing but rests on the weakest-supported part of the pattern as measured (the "holding on tight" factor is repeatedly too thin and poor-fitting when the numbers are run), so it is named here with less certainty than the first two.',
triggerMechanism: 'A loss of control over a process, timeline or standard; an unplanned change; or facts that a rule was not followed as specified can read as a threat to the order the person is holding together, and the response is to tighten the rule or the watch rather than loosen it. Research on how this pattern is built finds this tightening response (the control-over-others side) tracking with anger and lashing out, while the perfect-it side tracks instead with low mood and blaming themselves, suggesting these are two different responses under one label rather than one single cause. This is one working idea either way, not a rule true for everyone, and not a claim about why any one person acts this way.',
livedExample: 'A colleague reorganizes a shared folder the person built the filing rules for. Overnight, the person redoes the colleague\'s work to match their own scheme exactly, writes a longer rule document so "this cannot happen again," and starts checking the folder each morning for anything moved.',
impact: 'Can cost room to bend, handing tasks to others, rest and goodwill as one plausible reading of the pattern itself; people nearby may learn to hide small changes rather than say them out loud, and the watchfulness meant to prevent one more slip can itself read to others as doubt about them. That reading should not be mistaken for a documented drop in daily coping: in the largest US check of this pattern, it was not clearly tied to a measured drop in coping, unlike most other patterns like it in the same data, so a person can show this pattern with no clear outside sign it is costing them anything. Never certain, and not proof of a clinical label from one pattern of behavior.',
practice: 'The harder first step, ahead of noticing, is that the standard usually does not feel optional or excessive from inside the pattern; people living this tend to experience their own rules as simply correct, which is part of why the pattern rarely shows up asking to be worked on in its own right. With that named, notice the moment a deviation from the plan starts to read as a threat rather than a variant. Separate what the rule is actually protecting from the comfort of holding control itself; name out loud what would still be fine if the deviation stood. Choose to let the smaller deviations stand, and save the tightened rule for the one that actually matters.',
oppositeName: 'Held Flexibility', oppositeId: 'opposite:Unbending', oppositeDefinition: 'Order and standards held loosely enough to flex: a rule kept because it still serves the outcome, trust extended without constant monitoring, and delegation that does not require redoing the other person\'s work.',
oppositeStatus: 'inferred-working-counterpart; not asserted as a canonical one-to-one opposite',
crosswalk: 'fam:\'Unbending\' is held exactly the way Sociopathy\'s fam:\'Predatory\' already is in this same table: compute.js builds r.hys off HCX_LIB\'s own family rows, and descentHeld() in compass.js reads this entry only when r.hys carries an untouched (!over) Unbending row, so wiring it invents no fetter, saboteur or complex parentage, it rides an edge the chain (sabs to cxs to hys to sups) already produces from real addresses and saboteurs. This is a DESCENT-table correspondence read only inside darkRead()\'s gate (malignant 0.55 or higher and coherent under 31 on the person\'s own axes), the same gate that already prints Narcissism, Machiavellianism, Sociopathy and Psychopathy by name on the compass screen (ui/drills.js); HCX_LIB\'s own clinical sub line, "OCPD · paranoia," stays off every person-facing surface under nodes.js\'s separate ruling that a clinical name is never shown to the person it is about. This entry\'s own nm is now Unbending, renamed from the bare DSM acronym OCPD by the owner on 7 November 2026, which brings it into the same convention Collapse, Sociopathy, Dysregulation and Dissociation already use, a descriptive behavioral word rather than a clinical acronym; Narcissism, Machiavellianism and Psychopathy remain this table\'s own exceptions, carrying names that are themselves clinical-adjacent, and that is unaffected by this entry\'s rename.',
falsification: 'Concrete signs a practitioner could check against a specific person, not just "it might not apply": (1) the field\'s own named ambiguity between OCPD and Anxiety disorders for the Hyper-Vigilant saboteur (nodes.js); if the person\'s own account centers on fear of danger or being caught off guard rather than on order, perfectionism or control for its own sake, the addresses are reading the Collapse-side meaning, not this one. (2) Ego-syntonicity absent: a person who reports real distress about their own rigidity, already sees it as excessive, or wants to change it is showing the insight this construct is supposed to lack, which argues against OCPD and toward an anxiety- or OCD-adjacent reading. (3) No interpersonal control: HCX_LIB\'s own line is "nothing is allowed out of its cell, including you" (self and other); perfectionism that is purely self-directed, with no monitoring, correcting or redoing of other people\'s work, is missing half of what the family\'s own definition requires. (4) Situational, not pervasive: one incident under acute stress (one deadline, one project) rather than a stable, cross-situational style, since both the DSM construct and this family\'s placement describe an enduring pattern. (5) The engine\'s own chain disagrees: if r.hys does not actually carry an untouched Unbending entry for this field (it is over, or the dark read\'s tied step falls back to the untied Machiavellianism/Narcissism default because no family-tied hy is held), the correspondence does not apply by the product\'s own logic, regardless of how the story reads by eye. (6) Outside report contradicts it: people close to the person describe them as flexible, able to delegate without redoing the result, and tolerant of others\' deviations from a plan.',
trustBoundary: 'Corrects an assumption carried into this pass from A/B/C: the rule that a practitioner\'s sight of self report is a consequential grant needing consent, a visible list, and revocation (CLAUDE.md) governs a different boundary than the one that applies to this entry today. As wired now, DESCENT\'s own nm (here, Unbending, renamed from the bare acronym OCPD on 7 November 2026) is not practitioner-gated at all: ui/drills.js prints the whole DESCENT list, with the tied step highlighted, directly to the person themselves on the compass screen whenever their own dark read fires, exactly as Narcissism, Machiavellianism, Sociopathy and Psychopathy already do, no clinician and no practitioner mode checked anywhere in that path. Practitioner mode (ui/practitioner.js) currently reads nobody\'s record at all, by design, pending exactly the consent, visible-sight-list and revocation machinery CLAUDE.md requires and that file says does not exist yet, so there is no route today by which a practitioner could see this entry on another person\'s field even if they wanted to; the only audience this entry would have is the person themselves, at a vulnerable moment (CQ under 31, malignancy 55 or higher), a pre-existing exposure this entry inherits from its four siblings rather than creates. What stays correctly enforced: HCX_LIB\'s own clinical sub label ("OCPD · paranoia") stays off every person-facing surface under nodes.js\'s separate, flat rule that a clinical name is never shown to the person it is about; only d (what the pattern does) renders there, and now nm too is a descriptive word rather than the acronym. The richer content object below (behavior, triggerMechanism, livedExample, impact, practice, opposite*, confidence, researchSources) is wired to no UI at all yet; the "knowledge generator" compass.js\'s own comment names has no implementation in this repo. If a future practitioner view is ever built on this content object, it must not exist before the owner\'s consent, visible-sight-list and revocation machinery does; the client must be told, before any grant, in plain words, that a practitioner can see pattern-correspondence content drawn from their story (not a diagnosis) and must be able to see who currently holds that sight and revoke it; and a practitioner given sight must never state "OCPD," "Unbending" or any DESCENT name to the client as a diagnosis, since the content object\'s own inferenceBasis and reviewStatus call this "a research-informed first pass, not a clinical diagnosis," and the only sentence this product puts in anyone\'s mouth about it is DESCENT_REFER\'s own: work at the address, not the structural layer, alongside a licensed clinician, not instead of one.',
confidence: 0.55,
reviewStatus: 'external-research-passes-A-through-D-done. OCPD\'s construct, DSM criteria and prevalence are well sourced. Its internal factor structure (perfectionism and interpersonal rigidity as separable factors with different correlates, miserliness repeatedly failing to hold up on its own) and its ego-syntonic framing were each independently re-checked in pass C against a further real source and held up; one imprecision in pass B\'s own finding text (not in the content fields themselves) is flagged rather than corrected, see the pass C finding. Pass D traced this entry\'s only real tie into compute() (fam to r.hys, the mechanism Sociopathy\'s fam already uses) and confirmed no fetter/saboteur/complex edge is invented, named concrete falsification signs, and corrected a trust-boundary assumption carried from passes A to C: this correspondence is not practitioner-gated today, it would print directly to the person themselves inside the existing dark read, same as Narcissism, Machiavellianism, Sociopathy and Psychopathy, while the richer content object is wired to no UI at all yet. One flag stays open for the owner, unresolved by design: whether HCX_LIB\'s "OCPD · paranoia" sub line should be reworded. The second flag these passes raised, whether naming this entry OCPD was appropriate, is resolved: the owner renamed it Unbending on 7 November 2026, his words "change rigidity to stubborn. Or unbending. Probably better," matching the family\'s own HCX_LIB word rather than a bare clinical acronym, the same convention Collapse, Sociopathy, Dysregulation and Dissociation already carry. A third flag, from pass D: whether a bare clinical personality-disorder name should keep printing directly to a decoherent, malignant-reading person with no clinician present at all, stays open for Narcissism, Machiavellianism, Sociopathy and Psychopathy, whose own names remain clinical-adjacent; the rename answers it for this entry alone, since Unbending is no longer that kind of name, and the underlying exposure, a DESCENT name of any kind printing with no practitioner gate, is unchanged and not something this entry introduces. No further research pass is currently scheduled for this entry.',
researchSources: ['https://www.msdmanuals.com/professional/psychiatric-disorders/personality-disorders/obsessive-compulsive-personality-disorder-ocpd', 'https://psychiatryonline.org/doi/10.1176/appi.focus.20220058', 'https://www.msdmanuals.com/professional/psychiatric-disorders/personality-disorders/paranoid-personality-disorder-ppd', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5793931/', 'https://pubmed.ncbi.nlm.nih.gov/24257122/', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2862854', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3652015', 'https://experts.umn.edu/en/publications/the-placement-of-obsessive-compulsive-symptoms-within-a-five-fact/', 'https://doaj.org/article/c4558b5641484a37a6b1af78091b21d5', 'https://experts.umn.edu/en/publications/prevalence-correlates-and-comorbidity-of-dsm-iv-obsessive-compuls/', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4782437', 'https://www.cambridge.org/core/journals/european-psychiatry/article/an-analysis-of-the-prevalence-and-impact-of-obsessivecompulsive-personality-disorder-on-the-course-of-obsessivecompulsive-disorder/8F9B4536226FF9255464E3B787133274'],
researchPasses: [
{ pass: 'A · construct and source check',
focus: 'Establish OCPD\'s real DSM-5/DSM-5-TR criteria and cluster; establish that "paranoia" is not itself a diagnosis and find its nearest real diagnostic term; check for direct evidence the two belong in one bundle.',
sources: ['https://www.msdmanuals.com/professional/psychiatric-disorders/personality-disorders/obsessive-compulsive-personality-disorder-ocpd', 'https://psychiatryonline.org/doi/10.1176/appi.focus.20220058', 'https://www.msdmanuals.com/professional/psychiatric-disorders/personality-disorders/paranoid-personality-disorder-ppd', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5793931/', 'https://pubmed.ncbi.nlm.nih.gov/24257122/'],
finding: 'OCPD is a real, well-defined Cluster C personality disorder (preoccupation with order, perfectionism and control, at least 4 of 8 traits). "Paranoia" is a lay, cross-condition symptom word, not a formal clinical category; its nearest real clinical term is paranoid personality disorder, a separate Cluster A disorder built on distrust and suspicion rather than control. The literature search turned up only a brief mention of OCPD co-occurring with paranoid and schizoid PD, not a dedicated comorbidity study, so direct support for bundling the two under one hyper complex is thin. This repo\'s own nodes.js comment shows the product is using "paranoia" in a behavioral, hypervigilant-scanning sense drawn from SABAUTH node 83, not as a PPD diagnosis claim, which keeps the bundle defensible as a behavior label but means HCX_LIB\'s sub line currently reads as naming two disorders when it names one disorder and one descriptive word. Whether to reword the sub line or leave it as owner-ruled shorthand is flagged here, not resolved.' },
{ pass: 'B · evidence and dimension check',
focus: 'Test whether OCPD is one dimension or splits into separable facets with different behavioral correlates, since the hyper-complex family is itself named Rigidity; check prevalence and whether the construct\'s relationship to real-world impairment is as clean as a first pass would assume; check comorbidity and insight patterns that bear on how recognizable the pattern is to the person living it.',
sources: ['https://pmc.ncbi.nlm.nih.gov/articles/PMC2862854', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3652015', 'https://experts.umn.edu/en/publications/the-placement-of-obsessive-compulsive-symptoms-within-a-five-fact/', 'https://doaj.org/article/c4558b5641484a37a6b1af78091b21d5', 'https://experts.umn.edu/en/publications/prevalence-correlates-and-comorbidity-of-dsm-iv-obsessive-compuls/', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4782437'],
finding: 'Factor-analytic work on the OCPD criteria (Grilo\'s original exploratory study and later confirmatory tests in BED and Hispanic outpatient samples) converges on two separable factors, perfectionism and interpersonal rigidity, with the interpersonal-rigidity factor correlating with anger/aggression and the perfectionism factor correlating instead with depression and self-criticism; a proposed third factor, miserliness (hoarding, reluctance to discard or delegate), is repeatedly underidentified and poor-fitting, and at least one confirmatory study found poor fit for every structure tested, including the unitary model, calling the criteria set\'s psychometric properties into question generally. This directly affects the draft: the family here is named Rigidity, and the literature\'s rigidity factor is specifically the interpersonal-control one, not the delegation/discard items, which sit in the weakest factor. Separately, NESARC (the largest relevant population survey, ~43,000 US adults) found OCPD is the single most common personality disorder (7.88% lifetime) but, unusually among personality disorders in that same data, was inconsistently related to measured disability or impairment; a global meta-analysis (46 studies, N=89,264) puts prevalence at 6.5% and finds it stable across nearly three decades. OCPD traits are also widely described as ego-syntonic, experienced by the person as simply correct, which is offered as a mechanism for why the pattern is usually noticed by people around someone rather than by the person, and for why it rarely presents for treatment in its own right. Behavior, triggerMechanism, impact and practice above are reweighted and hedged to reflect all of this; none of it resolves the paranoia-bundle flag from Pass A, which stays open.' },
{ pass: 'C · adversarial and safety review',
focus: 'Check for deterministic or stigmatizing wording across the whole entry; check that the proposed opposite (Held Flexibility) is not overclaimed as a validated construct rather than this product\'s own inferred coinage; check that no line reads as diagnosing an individual rather than describing a pattern; independently re-check two load-bearing pass B claims (the ego-syntonic framing in practice, and the two-factor perfectionism/interpersonal-rigidity structure with its anger-versus-depression correlate split) against one further real source each.',
sources: ['https://pmc.ncbi.nlm.nih.gov/articles/PMC4782437', 'https://www.cambridge.org/core/journals/european-psychiatry/article/an-analysis-of-the-prevalence-and-impact-of-obsessivecompulsive-personality-disorder-on-the-course-of-obsessivecompulsive-disorder/8F9B4536226FF9255464E3B787133274', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2862854'],
finding: 'No instance of deterministic phrasing ("is", "always", "cannot") describing a person was found; behavior, triggerMechanism, impact and practice consistently use "may", "can" or "tends to", and livedExample is a single illustrative scenario in the same present-tense convention this registry already uses for Narcissism\'s and Machiavellianism\'s lived examples, not a claim about a real person. oppositeName/oppositeDefinition/oppositeStatus already carry the required disclaimer ("inferred-working-counterpart; not asserted as a canonical one-to-one opposite"), matching the Narcissism, Machiavellianism and Psychopathy entries verbatim in form, so Held Flexibility is not overclaimed as a validated clinical counterpart. No line names or addresses a specific individual; triggerMechanism and impact both explicitly disclaim universality and any individual clinical determination. Independent re-check: the ego-syntonic claim in practice holds up against a further source, a 2023 OCD-outpatient study (Cambridge, European Psychiatry) finding OCPD comorbid in roughly 55 percent of a sample and linked to greater ego-syntonic symptom intensity and worse insight, consistent with PMC4782437\'s framing already cited. The two-factor perfectionism/interpersonal-rigidity structure and its anger-aggression-versus-depression-self-criticism split, re-checked directly, traces to Ansell, Pinto, Grilo and colleagues\' 2010 confirmatory analysis in Hispanic psychiatric outpatients (PMC2862854), which is accurately represented in the behavior field; one imprecision is flagged rather than silently fixed: pass B\'s own finding text above describes Grilo\'s original exploratory study itself as "converging on" the two-factor model, when that original study (binge-eating-disorder sample) proposed three factors and it was the later confirmatory work that found the two-factor model fit best with miserliness dropping out. The content object\'s behavior/triggerMechanism fields do not repeat that imprecision, so no change was needed there; it is noted here only against pass B\'s historical record. Two items stay open for the owner, unchanged from pass A/B: whether HCX_LIB\'s "OCPD · paranoia" sub line should be reworded, and, checked afresh here, whether naming this entry OCPD (a clinical label) is appropriate: it is, on this table\'s own terms, since nodes.js\'s header for this registry reserves clinical names for entries that sit behind the dark-read referral gate, which is exactly where Narcissism, Machiavellianism, Sociopathy and Psychopathy already sit, so OCPD here is consistent with the table\'s existing convention rather than a new risk.' },
{ pass: 'D · crosswalk, falsification and trust boundary',
focus: 'Trace this entry\'s only real tie into compute() (fam to r.hys, the same mechanism Sociopathy\'s fam already uses) and confirm no fetter/saboteur/complex edge is invented; name concrete falsification signs a practitioner could check against a specific person; and re-examine the consent/trust boundary against this product\'s actual current wiring rather than against how the earlier passes assumed it worked.',
sources: [],
finding: 'fam:\'Rigidity\' is held exactly as Sociopathy\'s fam:\'Predatory\' already is: compute.js builds r.hys off HCX_LIB\'s own family rows and compass.js\'s descentHeld() reads this entry only when r.hys carries an untouched Rigidity row, so wiring it invents no new edge, it rides one the engine already builds. The dark read that would print it (darkRead() in compass.js, malignant 0.55 or higher and coherent under 31) already prints Narcissism, Machiavellianism, Sociopathy and Psychopathy by name on the compass screen (ui/drills.js) directly to the person themselves, with no practitioner mode check anywhere in that path; practitioner mode (ui/practitioner.js) currently reads nobody\'s record at all, pending exactly the consent, visible-sight-list and revocation machinery CLAUDE.md requires and that file says does not exist yet. So the trust-boundary premise carried into this pass from A/B/C, that this correspondence is seen only under a practitioner\'s grant, does not match the current build: today this entry\'s nm and d would be the fifth clinical name shown directly to the person in a dark read, same as its four siblings, and the richer content object (behavior, triggerMechanism, livedExample, impact, practice, opposite*, confidence, researchSources) is wired to no UI at all yet, the "knowledge generator" compass.js\'s own comment names has no implementation in this repo. HCX_LIB\'s own clinical sub label, "OCPD · paranoia", is unaffected by any of this and stays off every person-facing surface under nodes.js\'s separate, flat rule. Falsification signs and the corrected trust boundary are written into the new crosswalk, falsification and trustBoundary fields on this content object; nothing here is a new risk this entry creates, since the exposure already exists for its four siblings, but it is now stated rather than assumed.' }
]
};
});
} },
{ nm: 'Dysregulation', kind: 'hyper complex', fam: 'Dysregulation',
d: 'the swing overshoots at both ends and never settles at the middle',
say: { as: 'Swinging', shows: 'All night on a new thing, then a week unable to start.', starts: 'Poor sleep, heavy pressure, or a job with no end.', back: 'Say which end is running. Pick one step that fits either end.' },
get content() {
return onFirstRead(this, 'content', function () {
return {
inferred: false,
inferenceBasis: 'The hyper-complex placement, the name Dysregulation, and the sub line "bipolar · ADHD" are source-defined in HCX_LIB (engine/data/nodes.js), not separately owner-ruled the way Sociopathy was on 26 October. The behavior, trigger, lived example, impact, practice and opposite below are a research-informed first pass, not a clinical diagnosis, and they describe a structural pattern, overshoot without settling, rather than either named disorder on its own. HCX_LIB bundles two distinct DSM-5-TR categories under one family name, a mood disorder and a neurodevelopmental disorder, from two different clinical chapters, and that bundling is addressed rather than assumed, in the pass A research finding below. Pass B went further and found the construct is not dimensionally uniform even within each half of the bundle: ADHD\u2019s own three presentations differ in whether a high or expansive pole exists at all, and bipolar disorder\u2019s own spectrum, from cyclothymic temperament through bipolar II to bipolar I, is itself an unresolved dimensional-versus-categorical question in the literature, not a settled single axis the way this entry\u2019s "overshoots at both ends" image implies. Pass C reviewed the wording above for deterministic or stigmatizing phrasing, for whether the proposed opposite is overclaimed as validated rather than an inferred coinage, and for whether any line reads as clinically labeling an individual rather than describing a pattern, and confirmed two of pass B\u2019s most load-bearing numeric claims against the published record; none of the three wording defects were found, and the numbers held up. Pass D traced the entry into the real engine, confirmed no fabricated edge, found that the gate this entry would sit behind asserts a harm-to-others lineage this research does not support, named concrete falsification signs, and stated the consent and trust boundary. See crosswalk, falsification and trustBoundary below, and the pass D finding.',
behavior: 'May show swings between high-energy, expansive or irritable stretches and low-energy, depleted or inattentive stretches, with difficulty holding a steady middle state. Can look like elevated mood, rapid or urgent speech, reduced need for sleep, or risky decisions at one end, and flat affect, exhaustion, trouble starting or finishing tasks, or low mood at the other. Two differently-shaped patterns sit inside this one family name, and nothing here assumes a person runs only one: a mood disorder\u2019s episodic shift, days to weeks of a distinct high or low that stands apart from the person\u2019s own baseline, and a neurodevelopmental disorder\u2019s more continuous pattern of inattention and or hyperactivity-impulsivity present since childhood, without that same episodic break from baseline. A swing between energy and flatness is not on its own evidence that either pattern is present. The two patterns are also not mirror images of one mechanism: a direct adult comparison (Richard-Lepouriel et al, 2016, Journal of Affective Disorders) found ADHD participants reporting higher emotional intensity than bipolar participants on one standard measure (the Affect Intensity Measure) and bipolar participants scoring higher than ADHD participants on a second, lability-focused measure (the Affective Lability Scale), so neither condition reliably owns the "high" pole or the "low" pole. The swing\u2019s shape also depends on which ADHD presentation is present: the combined presentation, by most prevalence estimates roughly half to three quarters of ADHD cases, fits a high and low swing picture, while the predominantly inattentive presentation, roughly a fifth to a third of cases, centers on attentional and energy depletion without a hyperactive or expansive pole at all. This entry\u2019s swing language may describe only part of the ADHD side of this family.',
triggerMechanism: 'In the source model, the swing is read as a structure that overshoots whatever position it reaches and cannot rest at the center, so stimulation, stress, sleep loss, or an open-ended task can push it toward either end rather than settle it. A perceived deadline, a loss of structure, conflict, or a stretch of low external demand can be the occasion. This is a working formulation, not a universal cause, and it is not a validated account of why any individual person swings. The two conditions inside this family are not read as overshooting by the same route in the clinical literature. Bipolar disorder\u2019s dysregulation is generally described as mood-congruent and episodic, a shift that outlasts and outscales whatever triggered it by days or weeks; ADHD\u2019s is generally described as a moment-to-moment inhibitory or top-down control deficit, a fast-rising reaction, often to frustration, that the person struggles to dampen once it starts, without the days-long episode structure. A widely cited review (Shaw et al, 2014) lays out three competing accounts of how emotional dysregulation and ADHD relate to each other: as a correlated but distinct dimension that merely travels alongside ADHD, as a core clinical feature of ADHD itself rather than a separate add-on, or as some combination of the two, and the field has not settled which is correct. That open question sits underneath this entry\u2019s single trigger story for the ADHD half and is not resolved by stating the story.',
livedExample: 'A person starts a new project at a sudden high pitch, works through the night on it, loses interest within days once the first real obstacle appears, and spends the following week unable to start the next task, missing messages and sleeping through the hours they meant to use. This traces one shape, a high-to-low arc, that a combined-presentation ADHD pattern or a bipolar hypomanic-to-depressive cycle can both produce. A predominantly inattentive ADHD presentation, or a bipolar depressive episode on its own, can look like only the second half of this story, with no preceding high at all, which this single example does not show.',
impact: 'Can cost sustained follow-through, reliable sleep, steady relationships and financial stability when the plans made at one end are not the plans kept at the other. People nearby may find the person\u2019s energy and availability hard to predict, and the person may carry real shame or exhaustion at the gap between who they were at the high point and who they are at the low one. Where either the mood pattern or the attentional pattern is pronounced, ordinary willpower or scheduling advice may not be sufficient on its own, and a missed second clinical determination is reported often enough in the literature on this exact pairing to be worth naming. How often is not settled: comorbidity estimates reviewed here for adult ADHD and bipolar disorder range roughly from under 10 percent to over 30 percent depending on the sample and the measure used, a spread wide enough to suggest the two conditions are being measured inconsistently against each other rather than that one true rate exists. One small comparative study of clinician judgment found the direction of bias running opposite ways by age: a child case was more often labeled bipolar disorder than base rates would predict, and an adult case with the same symptom profile was more often labeled ADHD. If that pattern generalises, the practical risk of a missed second clinical label would not be symmetric across the lifespan, but this comes from a single small study and is reported here as a direction worth watching, not a settled rate.',
practice: 'Notice which end of the swing is running right now, without arguing it away. Separate what the current state makes feel urgent or impossible from what is actually true today, naming the gap out loud or in writing. Choose one step that would still make sense from the other end of the swing before acting on what feels true only from inside this one.',
oppositeName: 'Regulated Range', oppositeId: 'opposite:Dysregulation', oppositeDefinition: 'A working range that flexes with real demand and still returns to a steady middle: energy, mood and attention that rise and fall with circumstance without overshooting past function, and a felt sense of returning to baseline rather than crashing past it.',
oppositeStatus: 'inferred-working-counterpart; not asserted as a canonical one-to-one opposite',
confidence: 0.5,
crosswalk: 'This entry corresponds to HCX_LIB\u2019s own Dysregulation hyper complex (engine/data/nodes.js, sub:"bipolar \u00b7 ADHD", point Sacral) by name only: it is a DESCENT-table correspondence read inside the gated dark read, never a fetter, saboteur or complex parentage link, and compute() builds no fam or pair tie for it the way it does for Sociopathy and Psychopathy, so no edge is fabricated. But the gate it would sit behind fires only on "both at once" (outward shape and organized control, the harm-to-others malignancy reading Narcissism, Machiavellianism, Sociopathy and Psychopathy share), and nothing in this research supports reading bipolar disorder or ADHD as an other-directed harm pattern, so this table, behind this gate, would itself assert a correspondence the record does not support. HCXCARD.dysregulation (engine/data/hcxcard.js) already carries equivalent behavioral content to every person carrying the pattern, with no malignancy gate and no clinical name, which is the alternative placement named in the pass D finding below.',
falsification: 'A practitioner checking this correspondence against a specific person would look for: no distinct days-to-weeks mood episode that departs from the person\u2019s own baseline (disconfirms the bipolar half); no attentional or hyperactivity-impulsivity pattern present since before age 12 (disconfirms the ADHD half); a predominantly inattentive presentation with no high or expansive pole ever reported, which this entry\u2019s "overshoots at both ends" image does not fit, and which covers roughly a fifth to a third of ADHD cases; swings that track an identifiable external cause, sleep loss, a medication change, a medical condition such as thyroid or perimenopause, or substance use, and resolve when that cause is addressed rather than recurring on their own; a better fit with borderline personality disorder\u2019s affective lability, which the De Prisco et al 2023 meta-analysis found more strongly evidenced against emotion dysregulation than the ADHD comparison (6 studies, n=1001, against 3 studies, n=232); and, most basically, a story that does not corroborate the swing at all, since the hyper complex is computed from two saboteurs at a point and can fire without the person\u2019s own account matching the shape this entry describes. Any one of these is reason to treat the correspondence as not holding for that person, and the practice line above should be withheld rather than offered on a correspondence that does not hold.',
trustBoundary: 'This content, the behavioral template, the confidence number, the research sources and passes, and above all the clinical cluster name carried privately on HCX_LIB as sub ("bipolar \u00b7 ADHD", printed to nobody per engine/data/hcxcard.js\u2019s own comment) sits in the same consequential class CLAUDE.md already names for a practitioner\u2019s sight of somatic and psychological self report: it needs explicit consent, a visible list of who has sight, and revocation, never a silent default. Before a practitioner is granted sight of it, the client should be told, in plain words, that a research-informed structural correspondence exists on this pattern, that it is not a diagnosis, what it is based on, and that they can revoke the grant at any time. A practitioner who has sight of it must never state it to the client as a diagnosis of bipolar disorder or ADHD, never use the cluster name with the client at all, never treat the engine\u2019s computed presence of the pattern as sufficient evidence on its own without checking it against the falsification signs above and the client\u2019s own account, and never work the structural layer directly: DESCENT_REFER\u2019s own line already holds for this entry exactly as it holds for the other four, work at the address, say plainly that the structural layer is not worked here, and refer to a licensed clinician alongside, not instead.',
reviewStatus: 'external-research-pass-A-done, external-research-pass-B-done, external-research-pass-C-done, external-research-pass-D-done. All four passes complete; this is the final draft for human review, not yet written to any file. Pass D traced the tie into the real engine and confirmed no fabricated edge, named concrete falsification signs, and stated the consent and trust boundary, but it did not resolve, and explicitly hands to the owner, whether the bipolar-ADHD bundle should be one hyper complex or two, and whether this entry belongs in the malignancy-gated DESCENT table at all rather than an ungated surface like HCXCARD.dysregulation, which already exists with equivalent content and no clinical name. That placement call, not a research pass, is what would move confidence or kind. Confidence is left at 0.5, unmoved, consistent with passes A through C.',
researchSources: ['https://www.nimh.nih.gov/health/topics/bipolar-disorder', 'https://www.nimh.nih.gov/health/topics/attention-deficit-hyperactivity-disorder-adhd', 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9567078/', 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9403243/', 'https://pubmed.ncbi.nlm.nih.gov/25406047/', 'https://pubmed.ncbi.nlm.nih.gov/33515607/', 'https://pubmed.ncbi.nlm.nih.gov/21278822/', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7027938', 'https://pubmed.ncbi.nlm.nih.gov/31792363/', 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9464828/', 'https://core-prod.cambridgecore.org/core/services/aop-cambridge-core/content/view/A87DE2F2846B9019656A97ECA842B901/S003329172300243Xa.pdf/emotion_dysregulation_in_bipolar_disorder_compared_to_other_mental_illnesses_a_systematic_review_and_metaanalysis.pdf', 'https://pmc.ncbi.nlm.nih.gov/articles/4282137', 'https://www.ajmc.com/view/emotional-dysregulation-and-executive-dysfunction-in-patients-with-adhd-and-bipolar-disorder', 'https://eprints.whiterose.ac.uk/id/eprint/183369/1/Attention-DeficitHyperactivity%20Disorder%20Predominantly%20Inattentive%20SubtypePresentation%20Research%20Progress%20and%20Translational%20St.pdf', 'https://chadd.org/about-adhd/adhd-quick-facts-adhd-presentations/', 'https://www.nature.com/articles/s41398-021-01666-3', 'https://resolve.cambridge.org/core/journals/european-psychiatry/article/does-temperamental-instability-support-a-continuity-between-bipolar-ii-disorder-and-major-depressive-disorder/CC0750BAF0C64183F751504434175FCA', 'https://cambridge.org/core/journals/european-psychiatry/article/does-bipolar-disorder-differ-from-other-mental-illnesses-in-terms-of-emotion-dysregulation-a-systematic-review-and-metaanalysis/BA6413AA6D21BF1035E53E02EEE14E04', 'https://archive-ouverte.unige.ch/unige:89042'],
researchPasses: [
{ pass: 'A \u00b7 construct and source check',
focus: 'Establish the real DSM-5-TR boundaries of bipolar disorder (its own Bipolar and Related Disorders chapter) and ADHD (the Neurodevelopmental Disorders chapter) separately, then check whether HCX_LIB\u2019s single "bipolar \u00b7 ADHD" sub line under one hyper-complex name is a defensible single construct or a bundle of two distinct clinical categories that should be addressed or split.',
sources: ['https://www.nimh.nih.gov/health/topics/bipolar-disorder', 'https://www.nimh.nih.gov/health/topics/attention-deficit-hyperactivity-disorder-adhd', 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9567078/', 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9403243/', 'https://pubmed.ncbi.nlm.nih.gov/25406047/', 'https://pubmed.ncbi.nlm.nih.gov/33515607/', 'https://pubmed.ncbi.nlm.nih.gov/21278822/', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7027938', 'https://pubmed.ncbi.nlm.nih.gov/31792363/'],
finding: 'Bipolar disorder and ADHD are two distinct DSM-5-TR categories from two different clinical classes. Bipolar I, bipolar II and cyclothymic disorder sit in the manual\u2019s own Bipolar and Related Disorders chapter, defined by discrete manic, hypomanic and major depressive episodes that mark a change from the person\u2019s baseline. ADHD sits in the Neurodevelopmental Disorders chapter, defined by a persistent, generally continuous pattern of inattention and or hyperactivity-impulsivity present since childhood, DSM-5 moved the required age of onset from before 7 to before 12, without the episodic break from baseline that defines a mood episode. The two do co-occur more than chance predicts: current reviews put ADHD prevalence among adults with bipolar disorder at roughly 10 to 30 percent, and a genome-wide association meta-analysis (van Hulzen et al, 2016) found a substantial SNP-based genetic correlation between them, about 0.64 in the full sample and 0.71 restricted to early-onset bipolar cases, a result a 2019 GWAS (O\u2019Connell et al) replicated and extended with novel shared risk loci. Shared genetic risk and elevated comorbidity are not evidence that the two are one construct. The clinical literature on this exact pairing is dominated by differential-assessment guidance precisely because the two are frequently confused for each other, not because they are the same thing, and the guidance turns on episode pattern, a sustained days-to-weeks change from baseline against a more continuous, trait-like presentation, and on childhood history. HCX_LIB\u2019s "bipolar \u00b7 ADHD" sub line for Dysregulation bundles a mood disorder and a neurodevelopmental disorder under one hyper-complex name and one structural image, the swing that overshoots and never settles, which fits the real, well documented overlap in energy, impulsivity and attentional symptoms between the two, but elides the chapter-level, mechanism-level and treatment-level difference between them, mood stabilizers and antipsychotics for bipolar disorder against stimulants and non-stimulants for ADHD. That asymmetry is flagged here rather than silently resolved, the same way Sociopathy flagged Predatory\u2019s machiavellian-and-antisocial bundle: either the family keeps both named and every write-up holds behavior, trigger and practice open enough to cover a mood-episode shape and a trait-like attentional shape without asserting they are one mechanism, as attempted above, or the owner splits the bundle the way Grandiosity and Predatory are already two different families. A further, separate question this pass does not resolve: whether a Dysregulation entry belongs in DESCENT\u2019s malignancy-gated table at all, since bipolar disorder and ADHD are not harm-to-others constructs the way the table\u2019s four completed entries are, is left open for the owner and for a later pass.' },
{ pass: 'B \u00b7 evidence and dimension check',
focus: 'Pressure-test pass A\u2019s behavior, trigger and impact claims against deeper evidence: is emotional dysregulation in this pairing unidimensional or does it vary by facet (ADHD presentation; bipolar spectrum position)? How strong is the comparative evidence base between bipolar disorder and ADHD specifically, as opposed to the broader transdiagnostic dysregulation literature? Are there prevalence, measurement-validity or misdiagnosis-direction findings that should qualify the draft\u2019s wording?',
sources: ['https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9464828/', 'https://core-prod.cambridgecore.org/core/services/aop-cambridge-core/content/view/A87DE2F2846B9019656A97ECA842B901/S003329172300243Xa.pdf/emotion_dysregulation_in_bipolar_disorder_compared_to_other_mental_illnesses_a_systematic_review_and_metaanalysis.pdf', 'https://pmc.ncbi.nlm.nih.gov/articles/4282137', 'https://www.ajmc.com/view/emotional-dysregulation-and-executive-dysfunction-in-patients-with-adhd-and-bipolar-disorder', 'https://eprints.whiterose.ac.uk/id/eprint/183369/1/Attention-DeficitHyperactivity%20Disorder%20Predominantly%20Inattentive%20SubtypePresentation%20Research%20Progress%20and%20Translational%20St.pdf', 'https://chadd.org/about-adhd/adhd-quick-facts-adhd-presentations/', 'https://www.nature.com/articles/s41398-021-01666-3', 'https://resolve.cambridge.org/core/journals/european-psychiatry/article/does-temperamental-instability-support-a-continuity-between-bipolar-ii-disorder-and-major-depressive-disorder/CC0750BAF0C64183F751504434175FCA'],
finding: 'Three findings qualify pass A\u2019s draft rather than overturn its construct-bundling flag. First, the comparative evidence base specifically between bipolar disorder and ADHD is thin: a 2023 systematic review and meta-analysis (De Prisco et al, Cambridge Core) comparing emotion dysregulation in bipolar disorder against other conditions found 20 studies against major depression (n=2451) and six against borderline personality disorder (n=1001), but only three studies against ADHD (n=232), too few for a reliable pooled estimate. A larger systematic review (Carmassi et al, 2022, PMC9464828) treats emotional dysregulation as a trans-nosographic dimension that cuts across bipolar disorder, ADHD, autism spectrum disorder and personality disorders alike, and a 2021 transdiagnostic neuroimaging study (Nature Translational Psychiatry) explicitly modeled ADHD, bipolar disorder and borderline personality disorder together on shared dimensional variability rather than as separate categories. So the broader claim, that dysregulation is a real cross-condition pattern, has decent support; the narrower claim, that bipolar disorder and ADHD specifically are the right pair to name together over other dysregulation-linked conditions, has much weaker direct support. Second, the construct is not uniform within either half of the bundle. On the ADHD side, the DSM-5 recognizes three presentations, inattentive, hyperactive-impulsive and combined, and prevalence reviews (CHADD) put combined at roughly 50 to 75 percent of cases, inattentive at 20 to 30 percent and hyperactive-impulsive at around 15 percent; a predominantly inattentive presentation has no hyperactive or expansive pole to swing toward, so this entry\u2019s "overshoots at both ends" image fits only some ADHD presentations and not others. On the bipolar side, the Akiskal-tradition bipolar-spectrum model (cyclothymic temperament through bipolar II to bipolar I) remains an open, debated dimensional-versus-categorical question in the literature rather than settled fact, so reading \"bipolar\" as one point on this entry\u2019s axis is itself a simplification the source literature has not resolved either. Third, the mechanism distinction sharpens pass A\u2019s hedge rather than removing it: secondary reporting on a direct adult comparison study (Richard-Lepouriel et al, 2016, summarized via an AJMC conference report) found ADHD participants scoring higher than bipolar participants on one standard emotional-intensity measure and a mixed result on another, so the common assumption that bipolar disorder supplies the swing\u2019s high pole and ADHD its low pole does not hold up in direct comparison; both conditions show elevated reactivity, shaped differently rather than ranked by intensity. A widely cited review (Shaw et al, 2014, PMC4282137) adds that the field has not settled whether emotional dysregulation is a trait that merely correlates with ADHD, a core defining feature of ADHD itself, or both, which means pass A\u2019s single trigger-mechanism story for the ADHD half rests on one of several live theoretical positions, not a consensus one. None of this resolves pass A\u2019s two flags, the bundle and the DESCENT placement; it gives the owner and pass C sharper, better-sourced versions of each to rule on.' },
{ pass: 'C \u00b7 adversarial and safety review',
focus: 'Check passes A and B for deterministic or stigmatizing wording ("a person with this IS" in place of "may"), check whether the proposed opposite, Regulated Range, is overclaimed as a validated construct rather than this product\u2019s own inferred coinage, check whether any line reads as clinically labeling an individual rather than describing a pattern, and verify two of pass B\u2019s most load-bearing numeric claims against the published record.',
sources: ['https://cambridge.org/core/journals/european-psychiatry/article/does-bipolar-disorder-differ-from-other-mental-illnesses-in-terms-of-emotion-dysregulation-a-systematic-review-and-metaanalysis/BA6413AA6D21BF1035E53E02EEE14E04', 'https://archive-ouverte.unige.ch/unige:89042'],
finding: 'No deterministic or stigmatizing wording was found in either draft. Every behavioral, trigger and impact claim is hedged with "may," "can," or "in the source model," and both drafts carry explicit anti-determinism sentences, "A swing between energy and flatness is not on its own evidence that either pattern is present" and "This is a working formulation, not a universal cause, and it is not a validated account of why any individual person swings," that go further than the comparable fields in the completed Narcissism and Machiavellianism entries. The proposed opposite, Regulated Range, is not overclaimed: oppositeStatus reads "inferred-working-counterpart; not asserted as a canonical one-to-one opposite," the identical phrasing used for Narcissism\u2019s, Machiavellianism\u2019s and Psychopathy\u2019s opposites, and oppositeDefinition never cites a source or claims clinical validation. No line reads as diagnosing an individual: livedExample is a third-person hypothetical scenario in the same unhedged-narrative convention already used by Narcissism\u2019s and Psychopathy\u2019s own livedExample fields, and pass B already added the caveat that a single inattentive-ADHD or depressive-episode presentation would not match that one scripted arc. Two numeric claims were independently re-checked against primary sources rather than taken on trust: the De Prisco et al 2023 meta-analysis (Psychological Medicine, via Cambridge Core) confirms exactly three studies and n=232 comparing bipolar disorder to ADHD on emotion dysregulation, the thinnest of its three comparison arms; and the Richard-Lepouriel et al 2016 study (Journal of Affective Disorders, confirmed via its original archive record) shows a genuinely opposite-direction result rather than a loosely summarized "mixed" one, ADHD scoring higher on the Affect Intensity Measure (3.74 vs 3.56, p<.0001) while bipolar disorder scores higher on the Affective Lability Scale (3.07 vs 2.30, p<.0001), which if anything strengthens pass B\u2019s point that neither condition reliably owns one pole of the swing. The one substantive issue carried forward from passes A and B, whether "bipolar \u00b7 ADHD" should be one hyper-complex or two, and whether Dysregulation belongs in the malignancy-gated DESCENT table at all, is a construct and placement question for the owner at pass D, not a wording defect this pass can fix or that further rewriting would resolve.' },
{ pass: 'D \u00b7 crosswalk, falsification and trust boundary',
focus: 'Trace the exact tie into the real engine (HCX_LIB, compute()\u2019s chain) and confirm no fabricated edge; name concrete, observable signs a practitioner could use to tell this correspondence is wrong for a specific person; and state who may see this content, what the client is told first, and what a practitioner may never do with it.',
sources: [],
finding: 'No fabricated edge: this entry is a DESCENT-table correspondence read only inside the gated dark read, by name lookup against HCX_LIB\u2019s own Dysregulation hyper complex, the same bare nm match Narcissism and Machiavellianism already use; compute() builds no fam or pair tie for it the way it does for Sociopathy and Psychopathy. But the dark read\u2019s own gate condition, shape outward and control organized, is a harm-to-others malignancy reading, the one the other four DESCENT entries share and this entry\u2019s own research never establishes for bipolar disorder or ADHD, so the placement itself, not the code, is this pass\u2019s sharpest finding and is named in crosswalk above rather than resolved: the owner should rule whether this belongs in DESCENT at all, or whether it needs a surface with no malignancy gate, the way HCXCARD.dysregulation already serves every person carrying the pattern with no gate and no clinical name. Falsification is listed concretely above rather than left as "it might not apply": episode structure, age of onset, presentation type, an identifiable external cause that resolves the swing, and the stronger-evidenced borderline personality disorder comparison a practitioner should also weigh. The trust boundary follows this product\u2019s own existing rule for a practitioner\u2019s sight of psychological self report, explicit consent, a visible list, revocation, never a silent default, and adds the two rules specific to a clinical correspondence: the cluster name is never spoken to the client, and the structural layer is referred out, never worked directly, per DESCENT_REFER.' }
]
};
});
} },
{ nm: 'Dissociation', kind: 'hyper complex', fam: 'Dissociation',
d: 'the outline holds and there is nobody inside it',
say: { as: 'Going absent', shows: 'The words are right and nothing is felt while saying them.', starts: 'A hard talk, before the feeling has finished.', back: 'Stay one more minute. Find one place in the body and say what is there.' },
get content() {
return onFirstRead(this, 'content', function () {
return {
inferred: false,
inferenceBasis: 'The hyper-complex name Dissociation, its d line ("the outline holds and there is nobody inside it"), its HCX_LIB sub correspondence ("schizoid \u00b7 withdrawal") and its tie to this family\u2019s own saboteur notes (Hyper-Rational, Escapist) are source-defined / owner-ruled, in engine/data/nodes.js. The behavior, trigger, lived example, impact, practice and opposite below are a research-informed expansion across two passes (construct/source check, then dimension/evidence check), not a clinical diagnosis. HCX_LIB\u2019s own sub line bundles one accepted clinical category, schizoid personality disorder, with a lay descriptive word, withdrawal, that names no clinical category on its own; passes A and B below find that word closer in mechanism to depersonalization/derealization disorder than to avoidant personality disorder, and that finding is carried into the wording below rather than used to silently rename HCX_LIB\u2019s sub line, which stays the owner\u2019s call.',
behavior: 'May show little interest in forming or keeping close relationships and seem indifferent to praise or criticism, which dimensional personality research ties to low antagonism specifically, distinct from the fear-and-negative-affect profile that marks avoidant patterns. Separately, under load, a person may stay reasoned, accurate and outwardly composed while reporting that nothing felt present behind the response, as if watching it from outside, or may exit a conversation, task or relationship before an uncomfortable feeling has run its course. What is reported is an absence of felt experience at the time, not a demonstrated global absence of affect: a 2025 embodiment study found people scoring higher on this kind of detachment were not uniformly unreactive, some stayed responsive to specific high-arousal states, so "nobody inside it" describes what is noticed, not a settled fact about what is or is not happening underneath. These may not be the same person or the same mechanism, and this entry does not assume HCX_LIB\u2019s bundling of the two under one sub line is correct as written.',
triggerMechanism: 'In the schizoid-type half, there may be no clear trigger at all: the lower draw toward closeness looks trait-like rather than reactive. In the depersonalization-type half, a 2024 general-population study frames the disengagement as an emotion-regulation response to feeling overstimulated or overwhelmed, not a switch thrown by any single demand for closeness: affect mutes before it is felt and regulated, and the same study found this pattern co-occurring with other regulation strategies such as withdrawal, ignoring and rumination. This is a working formulation, not a universal cause, and on its own it does not indicate schizoid personality disorder, a dissociative disorder, or any other clinical category in a given person.',
livedExample: 'In a difficult performance conversation, a person gives clear, correct, well-reasoned feedback and answers every follow-up competently, and afterward says they cannot say what they felt during it at the time, only that they were somewhere else watching it happen, with no memory of a felt reaction in the moment.',
impact: 'Can leave a person accurate and capable while the relationship around them registers as thin or one-sided, since other people may sense the absence even when nothing said was wrong. Can also delay a person noticing their own distress until it has built considerably, because the felt signal that would normally prompt action was not registered at the time. Review and longitudinal evidence on the depersonalization-type half specifically, not the schizoid-type half, associates this pattern with higher later depressive symptoms and with elevated rates of this kind of detachment inside depression, borderline presentations and PTSD, so where it shows up alone it is worth checking into rather than filing as a standalone personality style.',
practice: 'Notice the moment a response is running on reasoning alone with no felt signal attached, or the moment leaving starts to look like the move before an uncomfortable feeling has finished. Separate what is the correct or safe thing to do here from what, if anything, am I actually feeling right now, and name the second even when the honest answer is nothing I can find in this moment. Choose to stay one beat longer with the feeling, or say its absence out loud to someone, before acting on the reasoned answer alone.',
oppositeName: 'Inhabited Presence', oppositeId: 'opposite:Dissociation',
oppositeDefinition: 'Staying inside one\u2019s own felt experience while relating and while reasoning, so closeness is wanted rather than merely tolerated, and a difficult feeling is registered and carried through rather than reasoned around or exited before it completes.',
oppositeStatus: 'inferred-working-counterpart; not asserted as a canonical one-to-one opposite',
crosswalk: 'This entry is the DESCENT-table correspondence for the real HCX_LIB row {nm:"Dissociation", sub:"schizoid \u00b7 withdrawal"} (engine/data/nodes.js), built from the two saboteurs HCX_LIB itself ties to it, Hyper-Rational (74,84,76) and Escapist (14,27,1); compute() compounds them into the Dissociation hyper complex only once both have formed and their paired complex weight reaches 6.5, the same gate every hyper complex uses. Were this wired into this table with fam:"Dissociation", it would be read by descentHeld() inside darkRead() exactly the way Sociopathy already reads fam:"Predatory": gated on malig>=0.55 and CQ<31, never by position or depth alone once a tied step exists. No fetter, saboteur or complex parentage is invented here; this is a read of an existing tie, not a new edge. One open point the crosswalk surfaces rather than resolves: malig in this engine is computed from CQ alone, not from the outward/inward shape axis, so the dark gate can fire for this inward-landing, withdrawal-shaped family on low coherence alone, the same as it would for an outward-pointing one, even though darkRead\u2019s own wording ("the shape is malignant") was built for those outward families.',
falsification: 'Only one of the two carrying saboteurs loaded (Escapist without Hyper-Rational, or the reverse) means the person shows half the pattern, not the correspondence drawn here. The person actively wanting closeness and naming fear as the reason they pull back is avoidant-shaped, the near opposite mechanism, and falsifies this entry outright. Detachment that is trigger-bound and episodic rather than trait-like and context-free points away from the schizoid-type half and toward a trauma-reactive or state-like dissociative response instead. Staying reactive to specific high-arousal situations while flat elsewhere (the 2025 embodiment finding) means "nobody inside it" is situational, not global, and the entry should not be read as a stable style. A low CQ driving the dark gate that traces to an unrelated heavy load or an incomplete intake, rather than to this pattern itself, means the dark read picked the wrong tied step. Untreated depression, BPD or PTSD alongside the pattern is a sign the correspondence is incomplete, not necessarily wrong, and should not be filed under this label alone.',
trustBoundary: 'Not ship-ready for any screen today, practitioner included: CLAUDE.md requires explicit consent, a visible list of who has sight, and revocation before any practitioner sees a person\u2019s self report, and none of the three exists yet (engine/practitioner.js: "nothing here reads another person\u2019s record, and nothing can... there is no grant"). Separately and already in force: HCX_LIB\u2019s clinical correspondence is ruled off the client\u2019s own screen by name (ui/ui.js, ui/map.js); only the plain d line ever reaches the person it is about, inside the gated dark read. Before any future grant, the client must be told in plain words that a practitioner would see a pattern-level reading and a research note, never their story text, that the clinical words behind it are a working correspondence and not a diagnosis, and that the grant is revocable, per DECISIONS.md\u2019s existing scope (fetters, saboteurs, complexes, hyper complexes and their analytics; never the story cloud). A practitioner must never state this as a diagnosis, treat it as a validated assessment, use it to decide something about the person\u2019s capacity, reliability, custody, employment or care, repeat the sub line\u2019s clinical words to the client, or use it in place of, rather than alongside, a licensed clinician, per DESCENT_REFER\u2019s own line.',
oppositeStatus: 'inferred-working-counterpart; not asserted as a canonical one-to-one opposite',
confidence: 0.56,
reviewStatus: 'external-research-pass-A-done; semantic-pass-B-done (dimension and evidence check); adversarial-pass-C-done (checked wording for deterministic or stigmatizing language and the proposed opposite for overclaiming); crosswalk-falsification-trust-pass-D-done (this round): traced the exact HCX_LIB/compute() tie with no invented edge, named six concrete disconfirming checks a practitioner could run against a specific person, and set the sight boundary to practitioner-mode-only pending the consent/visible-list/revocation grant CLAUDE.md requires and that is not yet built. Passes A and B both find that HCX_LIB\u2019s lay word "withdrawal" sits closer, mechanically, to depersonalization/derealization disorder than to avoidant personality disorder, and that the schizoid half and the depersonalization-type half track different dimensional predictors (low antagonism versus an overstimulation-driven regulation response) rather than one mechanism; the owner has not yet ruled whether HCX_LIB\u2019s sub line should be reworded, split, kept exactly as is, or wired into this table at all with fam:"Dissociation", and the behavior/trigger/impact/crosswalk text above now explicitly covers both halves without assuming the bundle is correct as written.',
researchSources: ['https://www.msdmanuals.com/professional/psychiatric-disorders/personality-disorders/schizoid-personality-disorder-scpd', 'https://www.ncbi.nlm.nih.gov/books/NBK559234/', 'https://www.msdmanuals.com/professional/psychiatric-disorders/personality-disorders/avoidant-personality-disorder-avpd', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11910194/', 'https://pubmed.ncbi.nlm.nih.gov/40093848/', 'https://pubmed.ncbi.nlm.nih.gov/12724246/', 'https://discovery.ucl.ac.uk/10150602/1/David_The%20Prevalence%20of%20Depersonalization-Derealization%20Disorder_AOP.pdf', 'https://www.psychologicalscience.org/journals/clinical/21677026251365927/', 'https://ajp.psychiatryonline.org/doi/10.1176/appi.ajp.2017.17010025', 'https://zenodo.org/records/1231490/files/article.pdf', 'https://scholarlyworks.adelphi.edu/esploro/outputs/journalArticle/Deconstructing-Detachment-Contrasting-Trait-Profiles-in/991004442995406266', 'https://czasopisma.uwm.edu.pl/index.php/pp/article/view/9771', 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11528536/', 'https://www.frontiersin.org/journals/psychiatry/articles/10.3389/fpsyt.2024.1481439/full', 'https://karger.com/psp/article/doi/10.1159/000553161/951028/Depersonalization-Emotion-Embodiment-and'],
researchPasses: [
{ pass: 'A \u00b7 construct and source check',
focus: 'Check whether schizoid and the lay word withdrawal in HCX_LIB\u2019s Dissociation sub line name real, distinct clinical constructs; test whether avoidant personality disorder or depersonalization/derealization disorder is the more precise fit for what this family\u2019s own saboteur notes (Hyper-Rational, Escapist) actually describe; keep the product\u2019s own d line separate from any disorder\u2019s defining features.',
sources: ['https://www.msdmanuals.com/professional/psychiatric-disorders/personality-disorders/schizoid-personality-disorder-scpd', 'https://www.ncbi.nlm.nih.gov/books/NBK559234/', 'https://www.msdmanuals.com/professional/psychiatric-disorders/personality-disorders/avoidant-personality-disorder-avpd', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11910194/', 'https://pubmed.ncbi.nlm.nih.gov/12724246/'],
finding: 'Schizoid personality disorder is a real DSM-5-TR category: detachment from relationships plus restricted emotional expression, driven by genuine disinterest, not fear (MSD Manual; NCBI Bookshelf/StatPearls). That anchors the first half of HCX_LIB\u2019s sub line accurately. Withdrawal is not a diagnosis; checked against this family\u2019s own saboteurs it does not point toward avoidant personality disorder, whose mechanism is wanting closeness but withholding from fear of rejection or humiliation, close to the opposite valence of "the outline holds and there is nobody inside it." What Hyper-Rational and Escapist actually describe is closer to depersonalization/derealization disorder, a distinct DSM-5 dissociative category defined by felt detachment from one\u2019s own emotions, body or surroundings with intact reality testing. Flagged for the owner rather than silently fixed.' },
{ pass: 'B \u00b7 dimension and evidence check',
focus: 'Use dimensional-trait and emotion-regulation literature to test and refine the behavior, trigger and impact claims, and to check whether the DES/dissociation measurement literature supports treating this as one mechanism or two.',
sources: ['https://scholarlyworks.adelphi.edu/esploro/outputs/journalArticle/Deconstructing-Detachment-Contrasting-Trait-Profiles-in/991004442995406266', 'https://czasopisma.uwm.edu.pl/index.php/pp/article/view/9771', 'https://www.frontiersin.org/journals/psychiatry/articles/10.3389/fpsyt.2024.1481439/full', 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11528536/', 'https://karger.com/psp/article/doi/10.1159/000553161/951028/Depersonalization-Emotion-Embodiment-and', 'https://ajp.psychiatryonline.org/doi/10.1176/appi.ajp.2017.17010025', 'https://zenodo.org/records/1231490/files/article.pdf', 'https://discovery.ucl.ac.uk/10150602/1/David_The%20Prevalence%20of%20Depersonalization-Derealization%20Disorder_AOP.pdf', 'https://www.psychologicalscience.org/journals/clinical/21677026251365927/'],
finding: 'An AMPD community-adult study finds schizoid traits uniquely predicted by low antagonism while avoidant traits are uniquely predicted by negative affectivity and low disinhibition, confirming Pass A\u2019s separation with harder dimensional evidence; an ICD-11 study finds general personality-dysfunction severity explains about 41 percent of schizoid-trait variance, supporting a dimensional rather than on/off read. On the other half, a 2024 study and a related review reframe depersonalization/derealization as an emotion-regulation response to overstimulation, co-occurring with withdrawal, ignoring and rumination and predicting later depressive symptoms, rather than a flat absence of feeling; a 2025 embodiment study found higher-scoring people were not uniformly unreactive, so the reported "nothing felt present" is better read as what is noticed, not a proven global absence of affect. Lyssenko et al.\u2019s 2018 meta-analysis (216 studies, 15,219 people, 19 clinical categories) and the older Waller/Leavitt taxometric debate both point to dissociative-experience scores forming a continuum across many conditions, and the once-claimed pathological/non-pathological taxon has not held up well on later review, so the entry should not imply a bright line between having this pattern and not.' },
{ pass: 'C \u00b7 adversarial/counterpart review',
focus: 'Check the Pass B-refined behavior/trigger/impact wording for deterministic or stigmatizing language, check it against common schizoid-specific myths, and test whether the proposed opposite is overclaimed as a validated clinical counterpart.',
sources: [],
finding: 'The refined wording keeps "may/can" hedging throughout and does not raise or imply any of the common schizoid-specific myths (resemblance to schizophrenia, violence risk, untreatability), so there was nothing stigmatizing to walk back on that front. Two phrases risked a totalizing, deterministic read: "cannot say what they felt" and "nothing I can find," both of which could sound like a claim that the person is incapable of feeling at all; both are now qualified as what was reported at the time or in this moment, matching Pass B\u2019s finding that reported absence of affect is subjective rather than demonstrated. Inhabited Presence is already labeled an inferred, non-validated working counterpart, the same way Grounded Self-Worth, Transparent Reciprocal Agency and Empathic Accountability are labeled on the Narcissism, Machiavellianism and Psychopathy entries, so no change was needed there. Confidence is left below 0.6 because the entry still covers two distinguishable clinical literatures under one owner-set label, which is inherently less settled than a single-construct entry.' },
{ pass: 'D \u00b7 crosswalk, falsification and trust boundary',
focus: 'Trace the entry\u2019s real tie into HCX_LIB and compute()\u2019s chain (sabs/cxs/hys), confirming no invented parentage edge; name concrete disconfirming signs a practitioner could check against a specific person; and state who may see this content, what the client must be told first, and what a practitioner must never do with it, against CLAUDE.md\u2019s own practitioner-grant rule and the product\u2019s existing rule keeping HCX_LIB\u2019s sub line off the client\u2019s own screen.',
sources: [],
finding: 'The crosswalk is exact and not invented: HCX_LIB\u2019s Dissociation row is built from the two saboteurs the library itself ties to it, Hyper-Rational and Escapist, and compute() compounds them into the Dissociation hyper complex only when both have formed and their paired weight reaches the same 6.5 gate every hyper complex uses; were this wired into this table it would be read exactly the way Sociopathy already reads Predatory, never a new kind of edge. Because malig in this engine is computed from CQ alone rather than an independent outward-harm measure, the dark gate can fire for this withdrawal-shaped family on low coherence alone, the same as for an outward-pointing family, which the falsification checks above account for. No practitioner-sight machinery for this content exists yet: CLAUDE.md requires explicit consent, a visible list of who has sight, and revocation before any practitioner sees a person\u2019s self report, and engine/practitioner.js\u2019s own header says none of the three is built, so this object is not ship-ready for any screen, practitioner included, until that grant exists; the one piece of this family already reaching a screen, HCX_LIB\u2019s d line, reaches only the person it is about, and the product\u2019s own ruling keeps the clinical correspondence off that same screen by name.' }
]
};
});
} },
{ nm: 'Gatekeeping', kind: 'circle governor', layer: [1],
d: 'Threshold paralysis. Cannot cross what cannot be measured. The rational mind forever preparing to arrive.',
get content() {
return onFirstRead(this, 'content', function () {
return { inferred: true,
inferenceBasis: 'Name-correspondence reference row. The shown word and its d line are already shipped elsewhere in this build: CIRCLES circle 1 (Limbo), by:\'Gatekeeping\', and MIRROR TR\'s dn, accepted 17 November (DECISIONS.md). d is TR\'s own dnd. The figure behind it, Charon, is a trace name from reviews/shadow-figure-research-2026-10-30.md, Pass 1 roster, and is never printed. Added 21 November 2026 as the team’s own pick, from already ruled material with no new word.',
crosswalk: 'Tied by layer, approved as canon 11 December on the owner\'s shadow figure call: descentHeld() holds this row when compute()\'s own r.inferno carries one of its layers, read off INFERNO_FET by sabConfidence on the exact charge at SAB_NAME, the rule a saboteur is named by. The fetter row is derived from the layer\'s own saboteur trace through SAB33 (tools/shadow-canon.js), not typed, and the placement on the layer is read from CIRCLES, the approved Inferno wiring overlay and the register, as that tool prints. No saboteur or complex parentage is added beyond the trace. Its code in engine/data/codes.js exists because the codes gate needs every DESCENT name to resolve to a structure, and that filing is not a ruling on its tier.',
reviewStatus: 'team-pick-21-november; open to the owner on the live app; no research pass of its own, the word and the line are both reused' };
});
} },
{ nm: 'Judgment', kind: 'circle governor', layer: [2],
d: 'Grandiose entitlement. Appointing the self arbiter of all things.',
get content() {
return onFirstRead(this, 'content', function () {
return { inferred: true,
inferenceBasis: 'Name-correspondence reference row. The shown word and its d line are already shipped elsewhere in this build: CIRCLES circle 2 (Lust), by:\'Judgment\', accepted 17 November as a circle governor (DECISIONS.md). d is circle 2\'s own p with its clinical first word and its person word taken out, so it names a pattern and not a person. The figure behind it, Minos, is a trace name from reviews/shadow-figure-research-2026-10-30.md, Pass 1 roster, and is never printed. Added 21 November 2026 as the team’s own pick, from already ruled material with no new word.',
crosswalk: 'Tied by layer, approved as canon 11 December on the owner\'s shadow figure call: descentHeld() holds this row when compute()\'s own r.inferno carries one of its layers, read off INFERNO_FET by sabConfidence on the exact charge at SAB_NAME, the rule a saboteur is named by. The fetter row is derived from the layer\'s own saboteur trace through SAB33 (tools/shadow-canon.js), not typed, and the placement on the layer is read from CIRCLES, the approved Inferno wiring overlay and the register, as that tool prints. No saboteur or complex parentage is added beyond the trace. Its code in engine/data/codes.js exists because the codes gate needs every DESCENT name to resolve to a structure, and that filing is not a ruling on its tier.',
reviewStatus: 'team-pick-21-november; open to the owner on the live app; no research pass of its own, the word and the line are both reused' };
});
} },
{ nm: 'Insatiability', kind: 'circle governor', layer: [3],
d: 'Consumption as substitution. Appetite replacing connection. Each mouth feeds and none is filled.',
get content() {
return onFirstRead(this, 'content', function () {
return { inferred: true,
inferenceBasis: 'Name-correspondence reference row. The shown word and its d line are already shipped elsewhere in this build: CIRCLES circle 3 (Gluttony), by:\'Insatiability\', accepted 17 November (DECISIONS.md). d is circle 3\'s own p. The figure behind it, Cerberus, is a trace name from reviews/shadow-figure-research-2026-10-30.md, Pass 1 roster, and is never printed. Added 21 November 2026 as the team’s own pick, from already ruled material with no new word.',
crosswalk: 'Tied by layer, approved as canon 11 December on the owner\'s shadow figure call: descentHeld() holds this row when compute()\'s own r.inferno carries one of its layers, read off INFERNO_FET by sabConfidence on the exact charge at SAB_NAME, the rule a saboteur is named by. The fetter row is derived from the layer\'s own saboteur trace through SAB33 (tools/shadow-canon.js), not typed, and the placement on the layer is read from CIRCLES, the approved Inferno wiring overlay and the register, as that tool prints. No saboteur or complex parentage is added beyond the trace. Its code in engine/data/codes.js exists because the codes gate needs every DESCENT name to resolve to a structure, and that filing is not a ruling on its tier.',
reviewStatus: 'team-pick-21-november; open to the owner on the live app; no research pass of its own, the word and the line are both reused' };
});
} },
{ nm: 'Possessiveness', kind: 'circle governor', layer: [4],
d: 'Scarcity identity. Accumulation as self proof. Worth measured in possession.',
get content() {
return onFirstRead(this, 'content', function () {
return { inferred: true,
inferenceBasis: 'Name-correspondence reference row. The shown word and its d line are already shipped elsewhere in this build: CIRCLES circle 4 (Greed), by:\'Possessiveness\', accepted 17 November (DECISIONS.md). d is circle 4\'s own p. The figure behind it, Plutus, is a trace name from reviews/shadow-figure-research-2026-10-30.md, Pass 1 roster, and is never printed. Added 21 November 2026 as the team’s own pick, from already ruled material with no new word.',
crosswalk: 'Tied by layer, approved as canon 11 December on the owner\'s shadow figure call: descentHeld() holds this row when compute()\'s own r.inferno carries one of its layers, read off INFERNO_FET by sabConfidence on the exact charge at SAB_NAME, the rule a saboteur is named by. The fetter row is derived from the layer\'s own saboteur trace through SAB33 (tools/shadow-canon.js), not typed, and the placement on the layer is read from CIRCLES, the approved Inferno wiring overlay and the register, as that tool prints. No saboteur or complex parentage is added beyond the trace. Its code in engine/data/codes.js exists because the codes gate needs every DESCENT name to resolve to a structure, and that filing is not a ruling on its tier.',
reviewStatus: 'team-pick-21-november; open to the owner on the live app; no research pass of its own, the word and the line are both reused' };
});
} },
{ nm: 'Reactivity', kind: 'circle governor', layer: [5],
d: 'Charge split at the root. Outward as rage or inward as paralysis. The same current, no clean exit.',
get content() {
return onFirstRead(this, 'content', function () {
return { inferred: true,
inferenceBasis: 'Name-correspondence reference row. The shown word and its d line are already shipped elsewhere in this build: CIRCLES circle 5 (Wrath and sloth), by:\'Reactivity\', and MIRROR CH\'s dn, accepted 17 November (DECISIONS.md). d is CH\'s own dnd. The figure behind it, Phlegyas, is a trace name from reviews/shadow-figure-research-2026-10-30.md, Pass 1 roster, and is never printed. Added 21 November 2026 as the team’s own pick, from already ruled material with no new word.',
crosswalk: 'Tied by layer, approved as canon 11 December on the owner\'s shadow figure call: descentHeld() holds this row when compute()\'s own r.inferno carries one of its layers, read off INFERNO_FET by sabConfidence on the exact charge at SAB_NAME, the rule a saboteur is named by. The fetter row is derived from the layer\'s own saboteur trace through SAB33 (tools/shadow-canon.js), not typed, and the placement on the layer is read from CIRCLES, the approved Inferno wiring overlay and the register, as that tool prints. No saboteur or complex parentage is added beyond the trace. Its code in engine/data/codes.js exists because the codes gate needs every DESCENT name to resolve to a structure, and that filing is not a ruling on its tier.',
reviewStatus: 'team-pick-21-november; open to the owner on the live app; no research pass of its own, the word and the line are both reused' };
});
} },
{ nm: 'Vengeance', kind: 'circle governor', layer: [6],
d: 'The map takes the place of the ground, for good. The belief system is guarded against any experience that contradicts it.',
get content() {
return onFirstRead(this, 'content', function () {
return { inferred: true,
inferenceBasis: 'Name-correspondence reference row. The shown word and its d line are already shipped elsewhere in this build: CIRCLES circle 6 (Heresy), by:\'Vengeance\', and MIRROR RE\'s dn, accepted 17 November (DECISIONS.md). d is RE\'s own dnd. The figure behind it, The Furies, is a trace name from reviews/shadow-figure-research-2026-10-30.md, Pass 1 roster, and is never printed. Added 21 November 2026 as the team’s own pick, from already ruled material with no new word.',
crosswalk: 'Tied by layer, approved as canon 11 December on the owner\'s shadow figure call: descentHeld() holds this row when compute()\'s own r.inferno carries one of its layers, read off INFERNO_FET by sabConfidence on the exact charge at SAB_NAME, the rule a saboteur is named by. The fetter row is derived from the layer\'s own saboteur trace through SAB33 (tools/shadow-canon.js), not typed, and the placement on the layer is read from CIRCLES, the approved Inferno wiring overlay and the register, as that tool prints. No saboteur or complex parentage is added beyond the trace. Its code in engine/data/codes.js exists because the codes gate needs every DESCENT name to resolve to a structure, and that filing is not a ruling on its tier.',
reviewStatus: 'team-pick-21-november; open to the owner on the live app; no research pass of its own, the word and the line are both reused' };
});
} },
{ nm: 'Violence', kind: 'circle governor', layer: [7],
d: 'Against others, against the self, against order. The pattern has escaped containment.',
get content() {
return onFirstRead(this, 'content', function () {
return { inferred: true,
inferenceBasis: 'Name-correspondence reference row. The shown word and its d line are already shipped elsewhere in this build: CIRCLES circle 7, by:\'Violence\', accepted 17 November (DECISIONS.md). d is circle 7\'s own p. The figure behind it, the Minotaur, is a trace name from reviews/shadow-figure-research-2026-10-30.md, Pass 1 roster, and is never printed. Added 21 November 2026 as the team’s own pick, from already ruled material with no new word.',
crosswalk: 'Tied by layer, approved as canon 11 December on the owner\'s shadow figure call: descentHeld() holds this row when compute()\'s own r.inferno carries one of its layers, read off INFERNO_FET by sabConfidence on the exact charge at SAB_NAME, the rule a saboteur is named by. The fetter row is derived from the layer\'s own saboteur trace through SAB33 (tools/shadow-canon.js), not typed, and the placement on the layer is read from CIRCLES, the approved Inferno wiring overlay and the register, as that tool prints. No saboteur or complex parentage is added beyond the trace. Its code in engine/data/codes.js exists because the codes gate needs every DESCENT name to resolve to a structure, and that filing is not a ruling on its tier.',
reviewStatus: 'team-pick-21-november; open to the owner on the live app; no research pass of its own, the word and the line are both reused' };
});
} },
{ nm: 'Fraud', kind: 'circle governor', layer: [8],
d: 'Engineered surface. Beautiful above, serpentine beneath. Perception itself weaponised.',
get content() {
return onFirstRead(this, 'content', function () {
return { inferred: true,
inferenceBasis: 'Name-correspondence reference row. The shown word and its d line are already shipped elsewhere in this build: CIRCLES circle 8, by:\'Fraud\', and MIRROR PE\'s dn. Ruled 30 October, his words "Geryon is fraud" (TASKS.md round SM, SM15). d is PE\'s own dnd. The figure behind it, Geryon, is a trace name from reviews/shadow-figure-research-2026-10-30.md, Pass 1 roster, and is never printed. Added 21 November 2026 as the team’s own pick, from already ruled material with no new word.',
crosswalk: 'Tied by layer, approved as canon 11 December on the owner\'s shadow figure call: descentHeld() holds this row when compute()\'s own r.inferno carries one of its layers, read off INFERNO_FET by sabConfidence on the exact charge at SAB_NAME, the rule a saboteur is named by. The fetter row is derived from the layer\'s own saboteur trace through SAB33 (tools/shadow-canon.js), not typed, and the placement on the layer is read from CIRCLES, the approved Inferno wiring overlay and the register, as that tool prints. No saboteur or complex parentage is added beyond the trace. Its code in engine/data/codes.js exists because the codes gate needs every DESCENT name to resolve to a structure, and that filing is not a ruling on its tier.',
reviewStatus: 'team-pick-21-november; open to the owner on the live app; no research pass of its own, the word and the line are both reused' };
});
} },
{ nm: 'Shadow', kind: 'inversion', layer: [9],
d: 'Pride as false light. Shine performed for reflection, not generated from Source.',
get content() {
return onFirstRead(this, 'content', function () {
return { inferred: true,
inferenceBasis: 'Name-correspondence reference row. The shown word and its d line are already shipped elsewhere in this build: MIRROR IL\'s dn and BLUEPRINT\'s Shadow row, the word the vocabulary sweep settled (DECISIONS.md, "Grace against Shadow"), which replaced the 17 November False Light. d is IL\'s own dnd. The figure behind it, Lucifer, is a trace name from reviews/shadow-figure-research-2026-10-30.md, Pass 1 roster, and is never printed. Added 21 November 2026 as the team’s own pick, from already ruled material with no new word.',
crosswalk: 'Tied by layer, approved as canon 11 December on the owner\'s shadow figure call: descentHeld() holds this row when compute()\'s own r.inferno carries one of its layers, read off INFERNO_FET by sabConfidence on the exact charge at SAB_NAME, the rule a saboteur is named by. The fetter row is derived from the layer\'s own saboteur trace through SAB33 (tools/shadow-canon.js), not typed, and the placement on the layer is read from CIRCLES, the approved Inferno wiring overlay and the register, as that tool prints. No saboteur or complex parentage is added beyond the trace. Its code in engine/data/codes.js exists because the codes gate needs every DESCENT name to resolve to a structure, and that filing is not a ruling on its tier.',
reviewStatus: 'team-pick-21-november; open to the owner on the live app; no research pass of its own, the word and the line are both reused' };
});
} },
{ nm: 'Compulsive Craving', kind: 'inversion', layer: [2, 7],
d: 'Craving without closure. Appetite that cannot satisfy. Having never resolves the wanting.',
get content() {
return onFirstRead(this, 'content', function () {
return { inferred: true,
inferenceBasis: 'Name-correspondence reference row. The shown word and its d line are already shipped elsewhere in this build: MIRROR DE\'s dn, accepted 17 November (DECISIONS.md). d is DE\'s own dnd. The figure behind it, Asmodeus, is a trace name from reviews/shadow-figure-research-2026-10-30.md, Pass 1 roster, and is never printed. Added 21 November 2026 as the team’s own pick, from already ruled material with no new word.',
crosswalk: 'Tied by layer, approved as canon 11 December on the owner\'s shadow figure call: descentHeld() holds this row when compute()\'s own r.inferno carries one of its layers, read off INFERNO_FET by sabConfidence on the exact charge at SAB_NAME, the rule a saboteur is named by. The fetter row is derived from the layer\'s own saboteur trace through SAB33 (tools/shadow-canon.js), not typed, and the placement on the layer is read from CIRCLES, the approved Inferno wiring overlay and the register, as that tool prints. No saboteur or complex parentage is added beyond the trace. Its code in engine/data/codes.js exists because the codes gate needs every DESCENT name to resolve to a structure, and that filing is not a ruling on its tier.',
reviewStatus: 'team-pick-21-november; open to the owner on the live app; no research pass of its own, the word and the line are both reused' };
});
} },
{ nm: 'Engineered Chaos', kind: 'inversion', layer: [7],
d: 'Chaos engineered to prevent coherence. Betrayal as systemic strategy. Disruption from inside trusted systems.',
get content() {
return onFirstRead(this, 'content', function () {
return { inferred: true,
inferenceBasis: 'Name-correspondence reference row. The shown word and its d line are already shipped elsewhere in this build: MIRROR OR\'s dn and BLUEPRINT\'s Engineered Chaos row, accepted 17 November (DECISIONS.md). d is OR\'s own dnd. The figure behind it, Set, is a trace name from reviews/shadow-figure-research-2026-10-30.md, Pass 1 roster, and is never printed. Added 21 November 2026 as the team’s own pick, from already ruled material with no new word.',
crosswalk: 'Tied by layer, approved as canon 11 December on the owner\'s shadow figure call: descentHeld() holds this row when compute()\'s own r.inferno carries one of its layers, read off INFERNO_FET by sabConfidence on the exact charge at SAB_NAME, the rule a saboteur is named by. The fetter row is derived from the layer\'s own saboteur trace through SAB33 (tools/shadow-canon.js), not typed, and the placement on the layer is read from CIRCLES, the approved Inferno wiring overlay and the register, as that tool prints. No saboteur or complex parentage is added beyond the trace. Its code in engine/data/codes.js exists because the codes gate needs every DESCENT name to resolve to a structure, and that filing is not a ruling on its tier.',
reviewStatus: 'team-pick-21-november; open to the owner on the live app; no research pass of its own, the word and the line are both reused' };
});
} },
{ nm: 'Sacrificial Extraction', kind: 'inversion',
d: 'Power that extracts from others. The machine that must be fed. Discipline that others pay for.',
get content() {
return onFirstRead(this, 'content', function () {
return { inferred: true,
inferenceBasis: 'Name-correspondence reference row. The shown word and its d line are already shipped elsewhere in this build: MIRROR PO\'s dn, accepted 17 November (DECISIONS.md). d is PO\'s own dnd. The figure behind it, Moloch, is a trace name from reviews/shadow-figure-research-2026-10-30.md, Pass 1 roster, and is never printed. Added 21 November 2026 as the team’s own pick, from already ruled material with no new word.',
crosswalk: 'No fam and no pair, the same precedent Dysregulation and Dissociation set: read by name only through descentStep(), never held by descentHeld(), never chosen by darkRead(), so it is listed in the dark read and never lit. No fetter, saboteur or complex parentage is invented. Its code in engine/data/codes.js exists because the codes gate needs every DESCENT name to resolve to a structure, and that filing is not a ruling on its tier.',
reviewStatus: 'team-pick-21-november; open to the owner on the live app; no research pass of its own, the word and the line are both reused' };
});
} },
{ nm: 'Extractive Control', kind: 'inversion',
d: 'Cold, structured adversarial behaviour. Organised extraction. Order in service of control, not governance. The King inverted.',
get content() {
return onFirstRead(this, 'content', function () {
return { inferred: true,
inferenceBasis: 'Name-correspondence reference row. The shown word and its d line are already shipped elsewhere in this build: BLUEPRINT\'s Extractive Control row, accepted 17 November as the word that replaced Malak (DECISIONS.md). d is that row\'s own d. The figure behind it, Malak, is a trace name from reviews/shadow-figure-research-2026-10-30.md, Pass 1 roster, and is never printed. Added 21 November 2026 as the team’s own pick, from already ruled material with no new word.',
crosswalk: 'No fam and no pair, the same precedent Dysregulation and Dissociation set: read by name only through descentStep(), never held by descentHeld(), never chosen by darkRead(), so it is listed in the dark read and never lit. No fetter, saboteur or complex parentage is invented. Its code in engine/data/codes.js exists because the codes gate needs every DESCENT name to resolve to a structure, and that filing is not a ruling on its tier.',
reviewStatus: 'team-pick-21-november; open to the owner on the live app; no research pass of its own, the word and the line are both reused' };
});
} },
{ nm: 'Deception', kind: 'inversion', layer: [8],
d: 'The smaller thing said to keep the room warm. The plumb line broken and turned aside.',
get content() {
return onFirstRead(this, 'content', function () {
return { inferred: true,
inferenceBasis: 'Name-correspondence reference row. The shown word and its d line are already shipped elsewhere in this build: HOME_POLES TU\'s dn. Ruled 30 October, his words "is the lie instead of that is deception, more appropriate word, or deceiver" (TASKS.md round SM, SM13, opposite Honesty at SM14). d joins TU\'s own recipe line in teachers_recipes.js and the Lie\'s mark as the narrative review describes it. The figure behind it, Druj, is a trace name from reviews/shadow-figure-research-2026-10-30.md, Pass 1 roster, and is never printed. Added 21 November 2026 as the team’s own pick, from already ruled material with no new word.',
crosswalk: 'Tied by layer, approved as canon 11 December on the owner\'s shadow figure call: descentHeld() holds this row when compute()\'s own r.inferno carries one of its layers, read off INFERNO_FET by sabConfidence on the exact charge at SAB_NAME, the rule a saboteur is named by. The fetter row is derived from the layer\'s own saboteur trace through SAB33 (tools/shadow-canon.js), not typed, and the placement on the layer is read from CIRCLES, the approved Inferno wiring overlay and the register, as that tool prints. No saboteur or complex parentage is added beyond the trace. Its code in engine/data/codes.js exists because the codes gate needs every DESCENT name to resolve to a structure, and that filing is not a ruling on its tier.',
reviewStatus: 'team-pick-21-november; open to the owner on the live app; no research pass of its own, the word and the line are both reused' };
});
} },
{ nm: 'Sabotage', kind: 'inversion',
d: 'Light taken in and nothing passed on.',
get content() {
return onFirstRead(this, 'content', function () {
return { inferred: true,
inferenceBasis: 'Name-correspondence reference row. The shown word and its d line are already shipped elsewhere in this build: HOME_POLES SA\'s dn, accepted 17 November (DECISIONS.md). d is SA\'s own recipe line in teachers_recipes.js, "Take it in and pass nothing on", read as a pattern rather than an instruction. The figure behind it, Apep, is a trace name from reviews/shadow-figure-research-2026-10-30.md, Pass 1 roster, and is never printed. Added 21 November 2026 as the team’s own pick, from already ruled material with no new word.',
crosswalk: 'No fam and no pair, the same precedent Dysregulation and Dissociation set: read by name only through descentStep(), never held by descentHeld(), never chosen by darkRead(), so it is listed in the dark read and never lit. No fetter, saboteur or complex parentage is invented. Its code in engine/data/codes.js exists because the codes gate needs every DESCENT name to resolve to a structure, and that filing is not a ruling on its tier.',
reviewStatus: 'team-pick-21-november; open to the owner on the live app; no research pass of its own, the word and the line are both reused' };
});
} },
{ nm: 'Forced Growth', kind: 'inversion',
d: 'The shoot pulled up to help it grow. The hand meant to help breaks the root.',
get content() {
return onFirstRead(this, 'content', function () {
return { inferred: true,
inferenceBasis: 'Name-correspondence reference row. The shown word and its d line are already shipped elsewhere in this build: HOME_POLES NA\'s dn, accepted 17 November (DECISIONS.md). d is NA\'s own recipe line in teachers_recipes.js and the mechanic in compass.js\'s own note over HOME_POLES. The figure behind it, the farmer of Song, is a trace name from reviews/shadow-figure-research-2026-10-30.md, Pass 1 roster, and is never printed. Added 21 November 2026 as the team’s own pick, from already ruled material with no new word.',
crosswalk: 'No fam and no pair, the same precedent Dysregulation and Dissociation set: read by name only through descentStep(), never held by descentHeld(), never chosen by darkRead(), so it is listed in the dark read and never lit. No fetter, saboteur or complex parentage is invented. Its code in engine/data/codes.js exists because the codes gate needs every DESCENT name to resolve to a structure, and that filing is not a ruling on its tier.',
reviewStatus: 'team-pick-21-november; open to the owner on the live app; no research pass of its own, the word and the line are both reused' };
});
} },
{ nm: 'Poisoning', kind: 'inversion',
d: 'Flow held in one pool until it turns to poison. The river still runs, and nothing downstream can drink from it.',
get content() {
return onFirstRead(this, 'content', function () {
return { inferred: true,
inferenceBasis: 'Name-correspondence reference row. The shown word and its d line are already shipped elsewhere in this build: PATHS FL\'s dn, accepted 17 November (DECISIONS.md). d is FL\'s own dnd. The figure behind it, Kaliya, is a trace name from reviews/shadow-figure-research-2026-10-30.md, Pass 1 roster, and is never printed. Added 21 November 2026 as the team’s own pick, from already ruled material with no new word.',
crosswalk: 'No fam and no pair, the same precedent Dysregulation and Dissociation set: read by name only through descentStep(), never held by descentHeld(), never chosen by darkRead(), so it is listed in the dark read and never lit. No fetter, saboteur or complex parentage is invented. Its code in engine/data/codes.js exists because the codes gate needs every DESCENT name to resolve to a structure, and that filing is not a ruling on its tier.',
reviewStatus: 'team-pick-21-november; open to the owner on the live app; no research pass of its own, the word and the line are both reused' };
});
} },
{ nm: 'Coercive Abduction', kind: 'inversion',
d: 'Learning and power with no line held. The law is known and crossed, because the wanting outranks it.',
get content() {
return onFirstRead(this, 'content', function () {
return { inferred: true,
inferenceBasis: 'Name-correspondence reference row. The shown word and its d line are already shipped elsewhere in this build: PATHS AL\'s dn, accepted 17 November (DECISIONS.md). d is AL\'s own dnd with its person word taken out. The figure behind it, Ravana, is a trace name from reviews/shadow-figure-research-2026-10-30.md, Pass 1 roster, and is never printed. Added 21 November 2026 as the team’s own pick, from already ruled material with no new word.',
crosswalk: 'No fam and no pair, the same precedent Dysregulation and Dissociation set: read by name only through descentStep(), never held by descentHeld(), never chosen by darkRead(), so it is listed in the dark read and never lit. No fetter, saboteur or complex parentage is invented. Its code in engine/data/codes.js exists because the codes gate needs every DESCENT name to resolve to a structure, and that filing is not a ruling on its tier.',
reviewStatus: 'team-pick-21-november; open to the owner on the live app; no research pass of its own, the word and the line are both reused' };
});
} },
{ nm: 'Forced Alteration', kind: 'inversion',
d: 'Haste that means well. Openings forced into what was whole, one a day, until it died.',
get content() {
return onFirstRead(this, 'content', function () {
return { inferred: true,
inferenceBasis: 'Name-correspondence reference row. The shown word and its d line are already shipped elsewhere in this build: PATHS HO\'s dn, accepted 17 November (DECISIONS.md). d is HO\'s own dnd with its person words taken out. The figure behind it, Shu and Hu, is a trace name from reviews/shadow-figure-research-2026-10-30.md, Pass 1 roster, and is never printed. Added 21 November 2026 as the team’s own pick, from already ruled material with no new word.',
crosswalk: 'No fam and no pair, the same precedent Dysregulation and Dissociation set: read by name only through descentStep(), never held by descentHeld(), never chosen by darkRead(), so it is listed in the dark read and never lit. No fetter, saboteur or complex parentage is invented. Its code in engine/data/codes.js exists because the codes gate needs every DESCENT name to resolve to a structure, and that filing is not a ruling on its tier.',
reviewStatus: 'team-pick-21-november; open to the owner on the live app; no research pass of its own, the word and the line are both reused' };
});
} },
{ nm: 'Psychopathy', kind: 'super complex', pair: ['Grandiosity', 'Predatory'], empathy: 'structural',
d: 'The Grandiosity and Predatory hyper complexes running at once. Structural absence of the empathy feedback loop. The Machiavellian suppresses, so there is something to suppress. This does not suppress, because harm is always a neutral option.',
refer: true,
say: { as: 'No felt brake', shows: 'Somebody will get hurt, and that does not stop the choice.', starts: 'A choice where only another person pays.', back: 'Write the limit down first. Let somebody else check it.' },
get content() {
return onFirstRead(this, 'content', function () {
return {
inferred: false, inferenceBasis: 'The super-complex placement and core phrasing are explicitly source-defined in this DESCENT registry. The added behavioral template is research-informed and must not be used to diagnose an individual.',
behavior: 'The source model describes harm-related feedback as structurally unavailable or not constraining choice. In real-world research, psychopathy is a complex pattern with varied measures; do not infer it from a single action, conflict, or perceived lack of warmth.',
triggerMechanism: 'In the source model, a choice point occurs where another person’s welfare would normally constrain an action, but the anticipated harm does not function as a meaningful stop signal. This is a model description, not a validated clinical mechanism for an individual.',
livedExample: 'A decision-maker recognizes that a choice will predictably injure another person, but treats that injury as irrelevant to the decision and proceeds without meaningful consideration of consent, responsibility, or repair.',
impact: 'If this pattern is present, ordinary appeals to shared feeling may not be sufficient to protect others; prioritize boundaries, accountability, documented decisions, and appropriate professional support.',
practice: 'Do not rely on an assumed emotional response. Make behavioral limits explicit, document decisions and consequences, require independent oversight where harm risk exists, and seek qualified professional guidance when safety or clinical concerns arise.',
oppositeName: 'Empathic Accountability', oppositeId: 'opposite:Psychopathy', oppositeDefinition: 'Empathic accountability: recognizing others’ welfare as decision-relevant, inhibiting preventable harm, respecting consent, and taking responsibility for consequences.',
oppositeStatus: 'inferred-working-counterpart; not asserted as a canonical one-to-one opposite',
confidence: 0.64, reviewStatus: 'external-research-pass-A-partial; source model wording requires expert review; semantic-pass-B-and-adversarial-pass-C-pending',
researchSources: ['https://pubmed.ncbi.nlm.nih.gov/34636074/', 'https://pubmed.ncbi.nlm.nih.gov/23885245/', 'https://pubmed.ncbi.nlm.nih.gov/35349788/', 'https://www.annualreviews.org/content/journals/10.1146/annurev-clinpsy-072720-012851', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13422123/', 'https://www.sciencedirect.com/science/article/abs/pii/S0191886923003549'],
researchPasses: [
{ pass: 'A · construct and safety check', focus: 'Review psychopathy construct and measurement; separate ATÜNED source model from clinical/forensic assessment.', sources: ['https://pubmed.ncbi.nlm.nih.gov/34636074/', 'https://www.annualreviews.org/content/journals/10.1146/annurev-clinpsy-072720-012851'], finding: 'Psychopathy is a complex research construct; the source model’s “structural absence” wording is not a validated individual mechanism or diagnostic rule.' },
{ pass: 'B · evidence and facet check', focus: 'Review meta-analysis of empathy domains and systematic work on dark-trait measurement.', sources: ['https://pubmed.ncbi.nlm.nih.gov/35349788/', 'https://www.sciencedirect.com/science/article/abs/pii/S0191886923003549'], finding: 'Empathy associations differ by dimension and measurement; avoid assuming global absence of empathy or inferring a trait from one action.' },
{ pass: 'C · adversarial/safety review', focus: 'Test for deterministic or stigmatizing language against newer systematic evidence on behavioral outcomes.', sources: ['https://pmc.ncbi.nlm.nih.gov/articles/PMC13422123/', 'https://pubmed.ncbi.nlm.nih.gov/35349788/'], finding: 'Population-level associations do not diagnose individuals or establish inevitable harm. Empathic Accountability is an inferred behavioral pole; safeguards should emphasize observable conduct, boundaries, oversight and qualified support.' }
]
};
});
} }
];
const GOVERN = [
{ nm: 'The Devil', org: true, mal: true, stack: true,
d: 'Resistance dominating, aimed outward, and compounded into structure. It starts small, gets conditioned, and becomes who we are. A frozen nervous system acting adversarially against its own intentions. This is the common case, not a rare one.' },
{ nm: 'The Demon', org: false, mal: true, stack: true,
d: 'The same harm before it has compounded. Loose, reactive, no gap between stimulus and response and no recognition available while it runs.' },
{ nm: 'Turned inward', org: true, mal: false, stack: true,
d: 'The same conditioning, pointed at the person carrying it. Structured, repeated, and aimed at nobody else. History named outward harm and gave it a face. It never named this one, which is why it has no figure and only a description.' },
{ nm: 'The Storm', org: false, mal: false, stack: true,
d: 'Loose charge with nothing aimed at anybody. A system discharging without direction. This corner is the one mistaken for a demon for a thousand years, and it is the one that needs help rather than a name.' },
{ nm: 'Angel', org: true, mal: false, stack: false,
d: 'One quality carried to its maximum in service of something, with nothing decoherent running underneath it. This is the coherent pole of a mirror axis rather than a fifth kind of thing, which is why the twelve read as angels and nobody reaches it by having a tidy stack.' }
];
const GOV_ORG = 0.5, GOV_MAL = 0.5, GOV_ANGEL = 71;
function quadrant(outward, organized, CQ) {
if (outward === null || outward === undefined)
return (CQ !== undefined && CQ !== null && CQ >= GOV_ANGEL) ? GOVERN[4] : null;
var mal = outward >= GOV_MAL, org = (organized || 0) >= GOV_ORG;
for (var i = 0; i < GOVERN.length; i++)
if (GOVERN[i].stack && GOVERN[i].org === org && GOVERN[i].mal === mal)
return GOVERN[i];
return GOVERN[3];
}
const ORG_W = { sab: 0.2, cx: 0.5, hy: 0.8, sup: 1 };
function organisedShare(stack) {
var best = null;
(stack || []).forEach(function (x) {
if ((x.w || 0) <= 0)
return;
var k = ORG_W[x.kind];
if (k === undefined)
return;
if (best === null || k > best)
best = k;
});
return best;
}
const FAM_OUT = { Predatory: 1, Grandiosity: 1, Mania: 1 };
const FAM_IN = { Collapse: 1, Dissociation: 1, 'Self-erasure': 1, Enabling: 1, Numbness: 1 };
function outwardShare(stack) {
var out = 0, tot = 0;
(stack || []).forEach(function (x) {
var w = x.w || 0;
if (w <= 0)
return;
if (FAM_OUT[x.hcx]) {
out += w;
tot += w;
}
else if (FAM_IN[x.hcx]) {
tot += w;
}
});
return tot <= 0 ? null : out / tot;
}
const INFERNO_FET = [
{ layer: 1, parts: [["disgust", 5, 8], ["sadness", 5, 7], ["shock", 3, 5]] },
{ layer: 2, parts: [["apathy", 4, 6], ["anger", 5, 8], ["shame", 4, 6]] },
{ layer: 3, parts: [["fear", 3, 7], ["apathy", 4, 6], ["shame", 5, 7]] },
{ layer: 4, parts: [["anger", 5, 8], ["apathy", 4, 7], ["fear", 6, 9]] },
{ layer: 5, parts: [["anger", 5, 7], ["apathy", 3, 6], ["sadness", 6, 8]] },
{ layer: 6, parts: [["disgust", 5, 7], ["shock", 3, 5], ["anger", 5, 7]] },
{ layer: 7, parts: [["anger", 5, 8], ["apathy", 4, 7], ["disgust", 6, 8]] },
{ layer: 8, parts: [["anger", 5, 8], ["shame", 4, 6], ["fear", 5, 7]] },
{ layer: 9, parts: [["anger", 5, 8], ["apathy", 3, 6], ["shock", 3, 5]] }
];
var PRACTICE = [
{ k: 'escan', nm: 'The Emotional Scan', track: 'Somatic', min: 20, tier: 1,
d: 'Where the nine live in your body. The first practice in the Body Tract.',
how: 'Sit upright somewhere quiet. Twenty breaths, each exhale longer than the last, until '
+ 'the energy drops below the heart. Three grounding affirmations: I am grounded and safe '
+ 'in my body. Then bring up a happy moment, feel its charge, and turn your senses inward. '
+ 'Where does it land. Then disgust. Then each of the nine in turn, thirty seconds each. '
+ 'You are mapping, not fixing. When the system is clear all nine live around the heart. '
+ 'Where you feel them now is where they are displaced to.' },
{ k: 'box', nm: 'Box Breathing', track: 'Body', min: 5, tier: 1,
d: 'Breathe in, hold, breathe out, hold, for a count of four each, or eight when it is easy. The entry into a grounded state.',
how: 'Inhale, hold, exhale, hold, each for the same count. Four to start, eight when it is '
+ 'easy. This regulates the autonomic nervous system and it is the door into every other '
+ 'practice here.' },
{ k: 'slow', nm: 'Controlled Breath', track: 'Body', min: 10, tier: 1,
d: 'Two to six breaths a minute. Gets the energy below the heart.',
how: 'Slow the breath until you are taking between two and six a minute. When the breaths '
+ 'are really slow a great deal of healing happens. Once you are grounded, high frequency '
+ 'charge is easier to release, because it vibrates faster than the pranic breath.' },
{ k: 'sig', nm: 'The Signal Test', track: 'Somatic', min: 3, tier: 1,
d: 'Proof that a word with no quality of its own moves your body.',
how: 'Built into the app. Open it on the Avatar page any time the felt reference drifts.' },
{ k: 'sysbreath', nm: 'Systematic Body Breathing', track: 'Body', min: 15, tier: 2,
d: 'Breathe through each region in turn. Stimulates the whole nerve network.',
how: 'Left leg, right leg, hip, front torso, back torso, left shoulder down the arm, right '
+ 'shoulder down the arm, neck, face, top of head. The pranic breath activates each region '
+ 'as attention passes through it.' },
{ k: 'resist', nm: 'Feel the Resistance', track: 'Somatic', min: 10, tier: 2,
d: 'Direct contact dissolves charge. No analysis, no escape.',
how: 'Find the resistance in the body. Do not move away from it. Stay with it until it '
+ 'shifts. There is nothing to think about here.' },
{ k: 'truth', nm: 'The Somatic Truth Check', track: 'Somatic', min: 2, tier: 2,
d: '',
how: 'Hold the statement and read the body. Use it live, in the moment, as an instrument.' },
{ k: 'heartpt', nm: 'Heart Point Focus', track: 'Energy', min: 10, tier: 2,
d: 'A white point at the center of the heart, held for ten minutes.',
how: 'Visualise a white point glowing bright at the center of the heart. Hold it. Every '
+ 'time attention breaks, bring it back. This dissolves somatic energy around the heart.' },
{ k: 'noting', nm: 'Noting Meditation', track: 'Mind', min: 15, tier: 2,
d: 'Observer of thoughts. No engagement.',
how: 'Sit. Watch a thought arrive and leave. Do not follow it, do not argue with it, do not '
+ 'finish it. Note that it came and let it pass.' },
{ k: 'listen', nm: 'Active Listening', track: 'Mind', min: 10, tier: 2,
d: 'Ten minutes on sound. No labelling.',
how: 'Attend to environmental sound. Depth, distance, layering. No naming and no analysis. '
+ 'A month of this changes presence.' },
{ k: 'observer', nm: 'The Observer Technique', track: 'Somatic', min: 20, tier: 3,
d: 'Memory without charge. The technique for memory-attached patterns.',
how: 'Breathe first. Run the mantras: I am grounded. I am calm. I am safe. I am relaxed. '
+ 'Get the energy below the heart. Then bring up something that bothers you, at intensity '
+ 'one to three to begin. Take the observer position, the cameraman and not the actor. Let '
+ 'the charge rise unnamed and fall unnamed. Do not engage the thoughts. When it falls, the '
+ 'memory is discharged. Check by revisiting it. Then climb: four to six, seven to nine, '
+ 'then ten.' },
{ k: 'detect', nm: 'The Detection Practice', track: 'Somatic', min: 20, tier: 3,
d: 'The pre-linguistic foundation. Building your own nervous system map.',
how: 'Breath asymmetry, every other exhale longer. Visualise water descending from the '
+ 'crown to the tailbone, slowly. When vibration appears, zoom in. Investigate it in six '
+ 'dimensions: shape, center, rhythm, temperature, color, direction.' },
{ k: 'hands', nm: 'Healing Hands', track: 'Energy', min: 15, tier: 3,
d: 'The palm field as a directable instrument.',
how: 'Locate the energy in the palms. Visualise the hands. Notice the link between the '
+ 'visualisation and the sensation. Direct it. Wrap the area. Hold. Contact is not '
+ 'required. Intention plus motion does the work.' },
{ k: 'hardtrauma', nm: 'Hard Trauma Meditation', track: 'Somatic', min: 20, tier: 3,
d: 'For the deep ones. Observer mode on a traumatic memory.',
how: 'Five minutes of breath and centering. Visualise the moment. Allow the charge to build '
+ 'and arise. Do not engage the thoughts or the emotions as they come. When the charge '
+ 'falls, that memory is discharged of its emotion and it can no longer land on you. '
+ 'Several times a week.' },
{ k: 'superego', nm: 'Superego Pattern Meditation', track: 'Mind', min: 20, tier: 3,
d: 'What you absorbed from the people who raised you.',
how: 'Visualise your parents and grandparents. Identify what you took on from each. For '
+ 'every pattern, decide: keep, transform, or release. Then run the release on the ones '
+ 'you named.' },
{ k: 'chakra', nm: 'Individual Point Meditation', track: 'Energy', min: 20, tier: 3,
d: 'One band at a time. Five minutes of breath, ten of visualisation.',
how: 'Choose the band carrying the most. Five minutes of breath to ground. Then hold a '
+ 'colored sphere at that nerve plexus for ten to fifteen minutes. One band per sitting.' },
{ k: 'candle', nm: 'Candle Visualisation', track: 'Mind', min: 15, tier: 3,
d: 'Concentration training. Hold one image.',
how: 'Hold the image of a flame for ten to fifteen minutes. When it slips, rebuild it. '
+ 'This is training, not release.' },
{ own: 1, k: 's_land', nm: 'Land', track: 'Body', min: 5, tier: 1,
d: 'Ten out breaths, each one longer.',
how: 'Sit with both feet on the floor. Picture a balloon in your belly. Breathe out ten times, each breath longer than the one before. Take with you: I am here.' },
{ own: 1, k: 's_count', nm: 'Count to 20', track: 'Mind', min: 5, tier: 1,
d: 'Count your out breaths to 20.',
how: 'Sit up. Count each out breath, up to 20. When your mind wanders, go back to zero. Take with you: I can start again.' },
{ own: 1, k: 's_spot', nm: 'One Tight Spot', track: 'Somatic', min: 5, tier: 1,
d: 'One tight place. Say: I surrender.',
how: 'Sit or lie down. Find the one tightest place in your body. Each time you breathe out, say: I surrender. Let the place be as it is. Take with you: I can let this be here.' },
{ own: 1, k: 's_putdown', nm: 'Put It Down', track: 'Mind', min: 5, tier: 1,
d: 'Four words for one thing you carry.',
how: 'Sit with your hands open. Think of one thing you are carrying. Say these in turn, a few breaths on each: letting go, giving up, surrender, forgive. Take with you: I put it down for today.' },
{ own: 1, k: 's_pick', nm: 'Pick One', track: 'Mind', min: 5, tier: 1,
d: 'One intention for the day.',
how: 'Stand up. Say one thing you mean to do or be today, out loud, in a few words. Take three breaths on it. Take with you the words you said.' },
{ own: 1, k: 'refine', nm: 'Refine CQ', track: 'Somatic', min: 1, tier: 1,
d: 'One CQ question, answered with SeaQ.',
how: 'Press Answer on the ritual, or open Refine CQ on the Avatar page.' }
];
var TEACHER_PRACTICE = [
{ k: 'given', tc: 'IL', nm: 'Given Freely', track: 'Somatic', min: 5, tier: 1,
d: 'Give one thing today with nothing asked back.',
how: 'Once today, give something with no return attached: an hour, a hand, a meal, your full '
+ 'attention. Tell nobody. Afterward put a hand flat on the middle of your chest and notice '
+ 'what is there. If you caught yourself waiting to be thanked, notice where in your body the '
+ 'waiting sat. Warmth that needs no audience is the light this teacher stands for.' },
{ k: 'offered', tc: 'DE', nm: 'The Offered Want', track: 'Somatic', min: 5, tier: 1,
d: 'Name one want, and ask what it is for beyond you.',
how: 'Sit and name one thing you want today. Find where the wanting pulls, usually low in the '
+ 'belly, below the navel. Hold it there for ten breaths without acting on it. Then ask who '
+ 'else it would serve. If it serves only the having, set it down for today. If it points '
+ 'past you, keep it, and let it be the one want you follow.' },
{ k: 'onerule', tc: 'OR', nm: 'One Rule Kept', track: 'Mind', min: 5, tier: 1,
d: 'Set one rule someone else can lean on, and keep it.',
how: 'In the morning, write one rule for today that somebody else can lean on: I answer by noon, '
+ 'I am home when I said, I finish one thing before I start the next. Say it once out loud. '
+ 'At night, check it and write kept or broken. A rule only carries weight when it is kept on '
+ 'the day keeping it costs something.' },
{ k: 'samecut', tc: 'PO', nm: 'The Same Cut', track: 'Body', min: 10, tier: 1,
d: 'One hard thing, the same one, every day. A miss is data.',
how: 'Pick one small hard thing and do it the same way every day: ten slow squats, one page '
+ 'written, one skill drilled. You pay the cost and nobody else does. Keep the breath low in '
+ 'the belly while you do it. On a day you miss it or do it badly, write one line on what '
+ 'happened and nothing about what it says about you.' },
{ k: 'meetit', tc: 'RE', nm: 'Meet It Unopposed', track: 'Mind', min: 5, tier: 2,
d: 'When something cuts against what you believe, hold it before you answer it.',
how: 'Today, when something you live through cuts against what you believe, do not answer it '
+ 'yet. Put your attention on the middle of your chest and hold the thing there for one '
+ 'minute, the way you would hold something heavy you are not going to throw. Then ask what '
+ 'it would change if it were true, and write one line.' },
{ k: 'letmove', tc: 'FL', nm: 'Let It Move', track: 'Body', min: 10, tier: 1,
d: 'Find where the day is held still, and move it.',
how: 'Stand. Find the one place in your body that is held still: a locked jaw, set shoulders, a '
+ 'clenched belly. Move it slowly for two minutes, any direction it will go, breathing out as '
+ 'it moves. Then find the one thing in the day you are holding still by force, a call not '
+ 'made or a word not said, and move it one step.' },
{ k: 'linehold', tc: 'AL', nm: 'The Line Held', track: 'Mind', min: 5, tier: 1,
d: 'Name the one line you will not cross today, and check it at night.',
how: 'In the morning, stand straight and name one line you will hold today whatever it costs: a '
+ 'promise, a boundary, a job owed. Feel your spine carry it, from the base of the back to the '
+ 'back of the neck. At night, write held or crossed, and what pulled on it.' },
{ k: 'stopone', tc: 'HO', nm: 'Stop One Thing', track: 'Mind', min: 2, tier: 1,
d: 'Find the one activity making the noise, and stop it for today.',
how: 'Look at today and find one activity that makes noise in you: the scrolling, the argument '
+ 'rehearsed in your head, the checking. Stop it for the day and put nothing in its place. Each '
+ 'time the pull to start it comes back, breathe out and let the pull pass. Notice what your '
+ 'body does in the space it leaves.' }
];
TEACHER_PRACTICE.forEach(function (p) { PRACTICE.push(p); });
var BECOMING_SAME = { BO: 'IL', AW: 'PE' };
var TEACHER_RECIPES = [
{ k: 'IL', q: 'Light', opp: 'Shadow', draft: true,
line: 'Give with no audience instead of for the room',
release: ['Warm in the room, flat when it empties',
'Keep count of who noticed the kindness',
'Tell the story of the favour afterwards',
'Chest tight when nobody is looking'],
install: ['Give one thing away and tell nobody',
'Ask what the person in front of you needs',
'Say the kind thing once and do not wait for thanks',
'Let the chest widen, then leave it alone'],
rituals: [
{ id: 'IL-give', nm: 'Give and tell nobody', steps: ['box', 'given'] },
{ id: 'IL-need', nm: 'Ask what they need', steps: ['box', 'il_need'] },
{ id: 'IL-alone', nm: 'Kind when alone', steps: ['il_alone', 'given'] }
] },
{ k: 'RE', q: 'Revelation', opp: 'Vengeance', draft: true,
line: 'Update the belief instead of guarding it',
release: ['Steer away from what would test the belief',
'Answer before the other person has finished',
'Decide what it means before it has finished happening',
'Jaw sets the moment someone disagrees'],
install: ['Hold what cuts against you for one minute before you answer',
'Ask what it would change if it were true',
'Say "that changes what I thought" and stop there',
'Keep the jaw loose while you hear it out'],
rituals: [
{ id: 'RE-hold', nm: 'Hold it a minute', steps: ['box', 'meetit'] },
{ id: 'RE-changed', nm: 'Say what changed', steps: ['box', 're_changed'] },
{ id: 'RE-jaw', nm: 'Loose jaw, open ear', steps: ['re_jaw', 'meetit'] }
] },
{ k: 'DE', q: 'Desire and will', opp: 'Compulsive Craving', draft: true,
line: 'Stop at enough instead of reaching for more',
release: ['Get it, then reach for the next one within the hour',
'Say "one more" and keep going',
'Decide that having it will end the wanting',
'Belly stays tight after you have it'],
install: ['Name one want and find where it pulls',
'Ask who else the want would serve',
'Say "that is enough" and put it down',
'Let the pull rise and fall within ten breaths'],
rituals: [
{ id: 'DE-want', nm: 'Name one want', steps: ['slow', 'offered'] },
{ id: 'DE-enough', nm: 'Say enough', steps: ['box', 'de_enough'] },
{ id: 'DE-pull', nm: 'Ride the pull', steps: ['de_pull', 'offered'] }
] },
{ k: 'OR', q: 'Order', opp: 'Engineered Chaos', draft: true,
line: 'Keep the rule others stand on instead of bending it',
release: ['Change the rule after others have built on it',
'Agree in the meeting and say something else afterwards',
'Keep the plan only while somebody is watching',
'Throat dry when you are asked to repeat the plan'],
install: ['Set one rule others can lean on',
'Say the plan before it starts and write it down',
'Keep the rule on the day it costs you',
'Ask who is standing on it before you move it'],
rituals: [
{ id: 'OR-rule', nm: 'Keep one rule', steps: ['box', 'onerule'] },
{ id: 'OR-plan', nm: 'Say the plan', steps: ['box', 'or_plan'] },
{ id: 'OR-stand', nm: 'Who stands on it', steps: ['or_stand', 'onerule'] }
] },
{ k: 'PO', q: 'Power', opp: 'Sacrificial Extraction', draft: true,
line: 'Pay for your own standard instead of billing others',
release: ['Meet your standard with other people’s time',
'Say "somebody will cover it" and move on',
'Count a day only if you won it',
'Upper stomach clenches when someone else sets the pace'],
install: ['Do the same hard thing at the same hour',
'Pay the cost yourself',
'Write one line on a missed day and nothing about what it says of you',
'Keep the breath low in the belly while you work'],
rituals: [
{ id: 'PO-cut', nm: 'The same cut', steps: ['box', 'samecut'] },
{ id: 'PO-small', nm: 'The small version', steps: ['box', 'po_small'] },
{ id: 'PO-own', nm: 'Own the cost', steps: ['po_own', 'samecut'] }
] },
{ k: 'PE', q: 'Perception', opp: 'Fraud', draft: true,
line: 'See it as it is instead of managing how it looks',
release: ['Manage the gap between how you look and how you are',
'Edit yourself before the words leave your mouth',
'Read people as ground to cross',
'Hold a face that does not match your stomach'],
install: ['Name what you feel and do nothing with it',
'Describe the situation as you would to the person in it',
'Say what you see before you say what you make of it',
'Keep the space between the eyebrows soft'],
rituals: [
{ id: 'PE-name', nm: 'Name it', steps: ['box', 'pe_name'] },
{ id: 'PE-match', nm: 'Face and stomach', steps: ['box', 'pe_match'] },
{ id: 'PE-see', nm: 'See it as it is', steps: ['pe_name', 'pe_match', 'noting'] }
] },
{ k: 'TR', q: 'Trust', opp: 'Gatekeeping', draft: true,
line: 'Let it land before you explain it',
release: ['Wait at the edge of a feeling until it can be proven',
'Ask for more information about what you already feel',
'Prepare for the moment and miss it',
'Chest braced while it goes past'],
install: ['Stop for what moves you and stay before you explain it',
'Let it reach the chest before you decide what it means',
'Tell one person what moved you, with no evidence',
'Let the breath drop while it lands'],
rituals: [
{ id: 'TR-land', nm: 'Let it land', steps: ['box', 'tr_land'] },
{ id: 'TR-tell', nm: 'Tell one person', steps: ['tr_land', 'tr_tell'] }
] },
{ k: 'CH', q: 'Charge', opp: 'Reactivity', draft: true,
line: 'Move the heat through the body instead of aiming it',
release: ['Let it go off at somebody',
'Go flat for the afternoon',
'Decide you are either fine or finished',
'Belly locks, then the legs go heavy'],
install: ['Walk or lift until the heat has somewhere to go',
'Find the anger in the body before you ask who caused it',
'Say "I need ten minutes" and take them',
'Stay on your feet while the heat rises'],
rituals: [
{ id: 'CH-move', nm: 'Move the heat', steps: ['box', 'ch_move'] },
{ id: 'CH-ten', nm: 'Take ten minutes', steps: ['box', 'ch_ten'] },
{ id: 'CH-feel', nm: 'Find it in the body', steps: ['slow', 'resist'] }
] },
{ k: 'FL', q: 'Flow', opp: 'Poisoning', draft: true,
line: 'Let the plan move instead of holding it in place',
release: ['Hold one routine or grievance in place until it sours',
'Tell the same complaint a fourth time',
'Decide that moving it would be losing it',
'Jaw locked and hands shut'],
install: ['Make the call you were holding',
'Ask what the day wants to do before you tell it',
'Say "let us do it the other way" and mean it',
'Move the jaw, shoulders and belly when you ask them to'],
rituals: [
{ id: 'FL-move', nm: 'Let it move', steps: ['box', 'letmove'] },
{ id: 'FL-call', nm: 'Make the call', steps: ['box', 'fl_call'] },
{ id: 'FL-other', nm: 'The other way', steps: ['fl_other', 'letmove'] }
] },
{ k: 'AL', q: 'Alignment', opp: 'Coercive Abduction', draft: true,
line: 'Hold the line you named instead of making an exception',
release: ['Know the rule and cross it because you want the thing more',
'Decide this one is an exception',
'Give a good reason for what you should not have done',
'Spine slumps when the rule is read out'],
install: ['Do what you said, without a grudge',
'Ask what you owe before you ask what it costs',
'Say "I will" only when you will',
'Feel the spine long from the base of the back to the neck'],
rituals: [
{ id: 'AL-line', nm: 'Hold one line', steps: ['box', 'linehold'] },
{ id: 'AL-said', nm: 'Do what you said', steps: ['box', 'al_said'] },
{ id: 'AL-owe', nm: 'What you owe', steps: ['al_owe', 'linehold'] }
] },
{ k: 'HO', q: 'The horizontal', opp: 'Forced Alteration', draft: true,
line: 'Stop one thing and wait instead of rushing in to help',
release: ['Hurry in to help and make it worse',
'Offer the fix nobody asked for',
'Decide that whatever is whole needs one more fix',
'Hands reach before you have decided'],
install: ['Find the one thing making the noise and stop it for the day',
'Ask what finishes by itself if you leave it',
'Say "I will wait" and wait',
'Let the hands rest open'],
rituals: [
{ id: 'HO-stop', nm: 'Stop one thing', steps: ['box', 'stopone'] },
{ id: 'HO-wait', nm: 'Say I will wait', steps: ['ho_open', 'ho_wait'] },
{ id: 'HO-rest', nm: 'Open hands', steps: ['ho_open', 'stopone', 'ho_wait'] }
] },
{ k: 'SA', q: 'Light', opp: 'Sabotage', draft: true,
line: 'Hand it on and name the source instead of keeping it',
release: ['Take it in and pass nothing on',
'Tell it as if it started with you',
'Decide that what you were given is yours to keep',
'Chest folds in around what you are holding'],
install: ['Hand on what you were given',
'Say who gave it to you',
'Keep none of the credit',
'Say it as it is, in one line'],
rituals: [
{ id: 'SA-hand', nm: 'Hand it on', steps: ['box', 'sa_hand'] },
{ id: 'SA-name', nm: 'Say who gave it', steps: ['sa_name', 'sa_hand'] }
] },
{ k: 'TU', q: 'Truth', opp: 'Deception', draft: true,
line: 'Say the plain true sentence instead of the softer one',
release: ['Say the smaller thing to keep the room warm',
'Say "it is probably nothing" about the thing that is something',
'Decide that saying it plainly means losing them',
'Throat closes just before the sentence you meant'],
install: ['Say the true thing once, in one sentence',
'End the sentence where it ends, with no softener after it',
'Let the room go quiet',
'Ask what is so before you ask what it will cost'],
rituals: [
{ id: 'TU-plain', nm: 'The plain word', steps: ['box', 'tu_plain'] },
{ id: 'TU-end', nm: 'End the sentence', steps: ['box', 'tu_end'] },
{ id: 'TU-both', nm: 'Say it and stop', steps: ['box', 'tu_plain', 'tu_end'] }
] },
{ k: 'NA', q: 'Nature', opp: 'Forced Growth', draft: true,
line: 'Tend it at its own pace instead of pulling it faster',
release: ['Pull the shoot up to help it grow',
'Ask "why is this taking so long" every day',
'Decide the season is the problem',
'Hands grip while you wait'],
install: ['Tend what is growing and keep the hours it asks',
'Ask what season it is before you ask what to do',
'Say "it is not ready" and leave it alone',
'Let the breath follow the pace of the work'],
rituals: [
{ id: 'NA-tend', nm: 'Tend, do not pull', steps: ['box', 'na_tend'] },
{ id: 'NA-season', nm: 'Name the season', steps: ['na_season', 'na_tend'] }
] }
];
var RECIPE_STEPS = [
{ k: 'il_need', tc: 'IL', rc: 1, nm: 'What They Need', track: 'Mind', min: 5, tier: 1,
d: 'Before one conversation, ask what the other person needs from it.',
how: 'Pick the next conversation you will have. Before it starts, ask what this person needs '
+ 'from it, and not how you will come across. Hold the answer in mind while you talk. '
+ 'Afterward write one line on what they needed.' },
{ k: 'il_alone', tc: 'IL', rc: 1, nm: 'Kind When Alone', track: 'Somatic', min: 5, tier: 1,
d: 'Do one kind thing where nobody will see it, then check the chest.',
how: 'Do one small kind thing that nobody will see or hear about: leave something for '
+ 'somebody, fix something that is not yours, pay for something. Say nothing. Afterward '
+ 'put a hand on the middle of the chest and notice whether it tightens when nobody is '
+ 'looking, and where.' },
{ k: 're_changed', tc: 'RE', rc: 1, nm: 'Say What Changed', track: 'Mind', min: 5, tier: 1,
d: 'Tell one person what you changed your mind about this month.',
how: 'Pick one thing you believed a month ago and no longer do. Tell one person in one '
+ 'sentence that begins "that changes what I thought". Do not defend the old view and do '
+ 'not explain it away. Afterward notice your jaw.' },
{ k: 're_jaw', tc: 'RE', rc: 1, nm: 'Loose Jaw, Open Ear', track: 'Body', min: 3, tier: 1,
d: 'Hear out one disagreement with the jaw loose.',
how: 'In the next disagreement, drop the jaw a finger’s width before you answer. Let the '
+ 'other person finish, then wait one breath. If the jaw sets, drop it again and listen to '
+ 'the rest.' },
{ k: 'de_enough', tc: 'DE', rc: 1, nm: 'Say Enough', track: 'Somatic', min: 5, tier: 1,
d: 'Decide where enough is before you start, and stop there.',
how: 'Pick one thing you can have more of today: food, scrolling, a drink, a purchase. Decide '
+ 'before you start where enough is. Stop there and put it down. Notice the belly for ten '
+ 'breaths and write down whether it let go.' },
{ k: 'de_pull', tc: 'DE', rc: 1, nm: 'Ride the Pull', track: 'Body', min: 5, tier: 1,
d: 'Let a pull in the belly rise and fall without acting on it.',
how: 'When a want arrives, find where it pulls, usually low in the belly. Put a hand there and '
+ 'breathe out slowly. Do not act until it has peaked and fallen, usually inside ten breaths. '
+ 'Write how long it took.' },
{ k: 'or_plan', tc: 'OR', rc: 1, nm: 'Say the Plan', track: 'Mind', min: 5, tier: 1,
d: 'Say the plan before it starts and write it where others can see it.',
how: 'Before one meeting or job today, say the plan out loud to the people it touches and write '
+ 'it in one place they can see. If it changes, tell them before they build on it.' },
{ k: 'or_stand', tc: 'OR', rc: 1, nm: 'Who Stands on It', track: 'Mind', min: 3, tier: 1,
d: 'Before you change a rule, name who is standing on it.',
how: 'Before you move a deadline, a promise or a rule, name each person who is building on it. '
+ 'Tell them first, then change it. If nobody is standing on it, say so in one line.' },
{ k: 'po_small', tc: 'PO', rc: 1, nm: 'The Small Version', track: 'Body', min: 10, tier: 1,
d: 'When the full hard thing is not on offer, do the smallest honest version.',
how: 'Pick the hard thing you do. On a day it cannot be done in full, do the smallest honest '
+ 'version: two squats, one line, one scale. Pay the cost yourself and write nothing about '
+ 'what it says of you.' },
{ k: 'po_own', tc: 'PO', rc: 1, nm: 'Own the Cost', track: 'Mind', min: 5, tier: 1,
d: 'Name who covered for your standard today, and take it back.',
how: 'At night, write who covered for your standard today: a colleague’s time, a partner’s '
+ 'patience, a child’s quiet. Pick one and take that cost back on yourself tomorrow. Do not '
+ 'apologise in the list.' },
{ k: 'pe_name', tc: 'PE', rc: 1, nm: 'Name It', track: 'Mind', min: 5, tier: 1,
d: 'Name what you feel in one word and do nothing with it.',
how: 'Three times today, stop and name what you feel in one word. Do not fix it, hide it or '
+ 'explain it. Check whether your face matches the word, and let it match or say so.' },
{ k: 'pe_match', tc: 'PE', rc: 1, nm: 'Face and Stomach', track: 'Somatic', min: 5, tier: 1,
d: 'Check that the face and the belly say the same thing.',
how: 'Sit with the eyes open. Notice what the face is holding, then what the belly is holding. '
+ 'If they differ, let the face drop to match the belly and stay for ten breaths. Do not '
+ 'change the belly.' },
{ k: 'tr_land', tc: 'TR', rc: 1, nm: 'Let It Land', track: 'Somatic', min: 5, tier: 1,
d: 'Stay with what moves you for one minute before you explain it.',
how: 'When something moves you today, a face, a song, a line of text, stop for one minute. Let '
+ 'it reach the chest and do not explain it. Breathe out and let the chest open.' },
{ k: 'tr_tell', tc: 'TR', rc: 1, nm: 'Tell One Person', track: 'Mind', min: 3, tier: 1,
d: 'Say what moved you with no proof attached.',
how: 'Pick one thing that moved you this week. Tell one person in two sentences, with no '
+ 'source, no reasoning and no hedge. If you reach for proof, stop at the full stop.' },
{ k: 'ch_move', tc: 'CH', rc: 1, nm: 'Move the Heat', track: 'Body', min: 10, tier: 1,
d: 'Walk or lift until the heat has somewhere to go.',
how: 'When charge builds, walk fast or lift something heavy for ten minutes. Stay on your '
+ 'feet. Stop when the heat sits in the legs and no longer in the jaw.' },
{ k: 'ch_ten', tc: 'CH', rc: 1, nm: 'Ten Minutes', track: 'Mind', min: 2, tier: 1,
d: 'Say you need ten minutes, and take them.',
how: 'Next time the charge is rising at somebody, say "I need ten minutes" and leave the room. '
+ 'Spend the ten minutes finding where in the body the anger sits, before you decide who '
+ 'caused it.' },
{ k: 'fl_call', tc: 'FL', rc: 1, nm: 'Make the Call', track: 'Mind', min: 5, tier: 1,
d: 'Make the one call you were holding.',
how: 'Pick the call, message or decision you have been holding still. Do it in the next five '
+ 'minutes, before you rehearse it. Let the plan change if the answer changes it.' },
{ k: 'fl_other', tc: 'FL', rc: 1, nm: 'The Other Way', track: 'Mind', min: 3, tier: 1,
d: 'Once today, change the route instead of pushing the plan.',
how: 'Once today, when the plan meets resistance, change the route instead of pushing it. Say '
+ '"let us do it the other way" and take the new route to the end of the task.' },
{ k: 'al_said', tc: 'AL', rc: 1, nm: 'What I Said', track: 'Mind', min: 5, tier: 1,
d: 'Do the one thing you said you would do and have been avoiding.',
how: 'Write the one promise you have been avoiding, however small. Do it today without comment '
+ 'or grudge. At night write done, and nothing about what it cost.' },
{ k: 'al_owe', tc: 'AL', rc: 1, nm: 'What I Owe', track: 'Mind', min: 3, tier: 1,
d: 'Write what you owe before you write what it costs.',
how: 'Before the next decision that tempts you, write what you owe first and what it costs '
+ 'second. Do the owed thing. Notice the spine while you do it.' },
{ k: 'ho_wait', tc: 'HO', rc: 1, nm: 'Say I Will Wait', track: 'Mind', min: 2, tier: 1,
d: 'Leave one thing alone and say you will wait.',
how: 'Pick something you would normally fix, hurry or help along. Say "I will wait" out loud. '
+ 'Keep the hands open on your lap until it has moved by itself or the day is over. Write '
+ 'what finished without you.' },
{ k: 'ho_open', tc: 'HO', rc: 1, nm: 'Open Hands', track: 'Body', min: 3, tier: 1,
d: 'Rest the hands open and let the breath run.',
how: 'Sit with the palms up on your knees. Let the breath run at its own pace and do not count '
+ 'it. Each time the hands close or reach, open them again.' },
{ k: 'sa_hand', tc: 'SA', rc: 1, nm: 'Hand It On', track: 'Somatic', min: 5, tier: 1,
d: 'Pass on something you were given and say who gave it to you.',
how: 'Take one thing you were given this week: an idea, a skill, a kindness. Pass it to '
+ 'somebody who can use it and say who gave it to you. Keep none of the credit. Afterward '
+ 'turn the palms up on your knees and notice your hands and your face.' },
{ k: 'sa_name', tc: 'SA', rc: 1, nm: 'Say Who Gave It', track: 'Mind', min: 3, tier: 1,
d: 'Each time you use a given idea today, name where it came from.',
how: 'Today, each time you use an idea, a skill or a phrase you were given, say who gave it '
+ 'to you, in one line. Keep none of the credit. Notice the face and the backs of the hands.' },
{ k: 'tu_plain', tc: 'TU', rc: 1, nm: 'The Plain Word', track: 'Mind', min: 5, tier: 1,
d: 'Say one true thing you have been softening, in one sentence.',
how: 'Pick one true thing you have been softening. Say it once, out loud or in writing, in one '
+ 'sentence, and stop where the sentence ends. Then say nothing for ten breaths and notice '
+ 'what the throat does. If the sentence shrank on the way out, write down the word that '
+ 'shrank it.' },
{ k: 'tu_end', tc: 'TU', rc: 1, nm: 'End the Sentence', track: 'Mind', min: 3, tier: 1,
d: 'Stop speaking where the true sentence ends.',
how: 'In your next hard conversation, say the true sentence once. Stop where it ends and leave '
+ 'out the softener after it. Keep the silence for three breaths. Notice the throat.' },
{ k: 'na_tend', tc: 'NA', rc: 1, nm: 'Tend, Do Not Pull', track: 'Body', min: 10, tier: 1,
d: 'Do only the work the slow thing asks today, at the pace it asks.',
how: 'Pick one thing that grows slowly: a habit, a project, a child, a body. Do only the work it '
+ 'asks today, at the pace it asks. When the urge comes to pull it faster, breathe out and take '
+ 'the hands off it. Write one line on what you left alone.' },
{ k: 'na_season', tc: 'NA', rc: 1, nm: 'Name the Season', track: 'Mind', min: 3, tier: 1,
d: 'Name what season the slow thing is in before you decide what to do.',
how: 'Pick one thing that is growing slower than you want. Write what season it is in: seed, '
+ 'root, leaf or wait. Do only the work that season asks. Say "it is not ready" and leave it.' }
];
RECIPE_STEPS.forEach(function (p) { PRACTICE.push(p); });
function recipeOf(k) {
k = (typeof BECOMING_SAME === 'object' && BECOMING_SAME[k]) || k;
for (var i = 0; i < TEACHER_RECIPES.length; i++)
if (TEACHER_RECIPES[i].k === k)
return TEACHER_RECIPES[i];
return null;
}
var CHALLENGE = {
'Fear': { act: 'Do the one thing you flinched from today. Keep it small, and start before the reasons arrive.',
when: 'Before something you would rather not do.' },
'Anger': { act: 'When the heat rises, wait five breaths before you answer. Then answer once.',
when: 'When you feel heat in your face or your hands.' },
'Shame': { act: 'Let one person see one thing you would usually hide. Say it plainly, once.',
when: 'When you want to hide what you did or who you are.' },
'Disgust': { act: 'Stay one minute longer with the thing you want to push away, and name what is there.',
when: 'When you want to push something or someone away.' },
'Apathy': { act: 'Pick one task and finish it today, start to end, before you open anything else.',
when: 'When nothing feels worth starting.' },
'Shock': { act: 'When you freeze, put both feet flat and name three things you can see. Then move one hand.',
when: 'When your body goes still and your mind goes blank.' },
'Sad': { act: 'Name one thing you lost, out loud. Then do one thing with what is here now.',
when: 'When the old loss comes back up.' },
'Surprise': { act: 'When something catches you off guard, drop your shoulders before you answer it.',
when: 'When something lands that you did not see coming.' },
'Anticipation': { act: 'Catch yourself bracing for what has not happened. Breathe out, and do the next thing in front of you.',
when: 'When you are already braced for the worst.' }
};
var ZSIGN = [[1, 20, 'Aquarius', 'air', 'fixed'], [2, 19, 'Pisces', 'water', 'mutable'],
[3, 21, 'Aries', 'fire', 'cardinal'], [4, 20, 'Taurus', 'earth', 'fixed'],
[5, 21, 'Gemini', 'air', 'mutable'], [6, 21, 'Cancer', 'water', 'cardinal'],
[7, 23, 'Leo', 'fire', 'fixed'], [8, 23, 'Virgo', 'earth', 'mutable'],
[9, 23, 'Libra', 'air', 'cardinal'], [10, 23, 'Scorpio', 'water', 'fixed'],
[11, 22, 'Sagittarius', 'fire', 'mutable'], [12, 22, 'Capricorn', 'earth', 'cardinal']];
var CHINESE = ['Monkey', 'Rooster', 'Dog', 'Pig', 'Rat', 'Ox', 'Tiger', 'Rabbit', 'Dragon', 'Snake', 'Horse', 'Goat'];
var CELEM = ['Metal', 'Metal', 'Water', 'Water', 'Wood', 'Wood', 'Fire', 'Fire', 'Earth', 'Earth'];
const ZONEPT = {
Africa: 'Abidjan+0519-00402 Accra+0533-00013 Addis_Ababa+0902+03842 Algiers+3647+00303 Asmara+1520+03853 Bamako+1239-00800 Bangui+0422+01835 Banjul+1328-01639 Bissau+1151-01535 Blantyre-1547+03500 Brazzaville-0416+01517 Bujumbura-0323+02922 Cairo+3003+03115 Casablanca+3339-00735 Ceuta+3553-00519 Conakry+0931-01343 Dakar+1440-01726 Dar_es_Salaam-0648+03917 Djibouti+1136+04309 Douala+0403+00942 El_Aaiun+2709-01312 Freetown+0830-01315 Gaborone-2439+02555 Harare-1750+03103 Johannesburg-2615+02800 Juba+0451+03137 Kampala+0019+03225 Khartoum+1536+03232 Kigali-0157+03004 Kinshasa-0418+01518 Lagos+0627+00324 Libreville+0023+00927 Lome+0608+00113 Luanda-0848+01314 Lubumbashi-1140+02728 Lusaka-1525+02817 Malabo+0345+00847 Maputo-2558+03235 Maseru-2928+02730 Mbabane-2618+03106 Mogadishu+0204+04522 Monrovia+0618-01047 Nairobi-0117+03649 Ndjamena+1207+01503 Niamey+1331+00207 Nouakchott+1806-01557 Ouagadougou+1222-00131 Porto-Novo+0629+00237 Sao_Tome+0020+00644 Tripoli+3254+01311 Tunis+3648+01011 Windhoek-2234+01706',
America: 'Adak+515248-1763929 Anchorage+611305-1495401 Anguilla+1812-06304 Antigua+1703-06148 Araguaina-0712-04812 Argentina/Buenos_Aires-3436-05827 Argentina/Catamarca-2828-06547 Argentina/Cordoba-3124-06411 Argentina/Jujuy-2411-06518 Argentina/La_Rioja-2926-06651 Argentina/Mendoza-3253-06849 Argentina/Rio_Gallegos-5138-06913 Argentina/Salta-2447-06525 Argentina/San_Juan-3132-06831 Argentina/San_Luis-3319-06621 Argentina/Tucuman-2649-06513 Argentina/Ushuaia-5448-06818 Aruba+1230-06958 Asuncion-2516-05740 Atikokan+484531-0913718 Bahia-1259-03831 Bahia_Banderas+2048-10515 Barbados+1306-05937 Belem-0127-04829 Belize+1730-08812 Blanc-Sablon+5125-05707 Boa_Vista+0249-06040 Bogota+0436-07405 Boise+433649-1161209 Cambridge_Bay+690650-1050310 Campo_Grande-2027-05437 Cancun+2105-08646 Caracas+1030-06656 Cayenne+0456-05220 Cayman+1918-08123 Chicago+415100-0873900 Chihuahua+2838-10605 Ciudad_Juarez+3144-10629 Costa_Rica+0956-08405 Coyhaique-4534-07204 Creston+4906-11631 Cuiaba-1535-05605 Curacao+1211-06900 Danmarkshavn+7646-01840 Dawson+6404-13925 Dawson_Creek+5546-12014 Denver+394421-1045903 Detroit+421953-0830245 Dominica+1518-06124 Edmonton+5333-11328 Eirunepe-0640-06952 El_Salvador+1342-08912 Fort_Nelson+5848-12242 Fortaleza-0343-03830 Glace_Bay+4612-05957 Goose_Bay+5320-06025 Grand_Turk+2128-07108 Grenada+1203-06145 Guadeloupe+1614-06132 Guatemala+1438-09031 Guayaquil-0210-07950 Guyana+0648-05810 Halifax+4439-06336 Havana+2308-08222 Hermosillo+2904-11058 Indiana/Indianapolis+394606-0860929 Indiana/Knox+411745-0863730 Indiana/Marengo+382232-0862041 Indiana/Petersburg+382931-0871643 Indiana/Tell_City+375711-0864541 Indiana/Vevay+384452-0850402 Indiana/Vincennes+384038-0873143 Indiana/Winamac+410305-0863611 Inuvik+682059-1334300 Iqaluit+6344-06828 Jamaica+175805-0764736 Juneau+581807-1342511 Kentucky/Louisville+381515-0854534 Kentucky/Monticello+364947-0845057 Kralendijk+120903-0681636 La_Paz-1630-06809 Lima-1203-07703 Los_Angeles+340308-1181434 Lower_Princes+180305-0630250 Maceio-0940-03543 Managua+1209-08617 Manaus-0308-06001 Marigot+1804-06305 Martinique+1436-06105 Matamoros+2550-09730 Mazatlan+2313-10625 Menominee+450628-0873651 Merida+2058-08937 Metlakatla+550737-1313435 Mexico_City+1924-09909 Miquelon+4703-05620 Moncton+4606-06447 Monterrey+2540-10019 Montevideo-345433-0561245 Montserrat+1643-06213 Nassau+2505-07721 New_York+404251-0740023 Nome+643004-1652423 Noronha-0351-03225 North_Dakota/Beulah+471551-1014640 North_Dakota/Center+470659-1011757 North_Dakota/New_Salem+465042-1012439 Nuuk+6411-05144 Ojinaga+2934-10425 Panama+0858-07932 Paramaribo+0550-05510 Phoenix+332654-1120424 Port-au-Prince+1832-07220 Port_of_Spain+1039-06131 Porto_Velho-0846-06354 Puerto_Rico+182806-0660622 Punta_Arenas-5309-07055 Rankin_Inlet+624900-0920459 Recife-0803-03454 Regina+5024-10439 Resolute+744144-0944945 Rio_Branco-0958-06748 Santarem-0226-05452 Santiago-3327-07040 Santo_Domingo+1828-06954 Sao_Paulo-2332-04637 Scoresbysund+7029-02158 Sitka+571035-1351807 St_Barthelemy+1753-06251 St_Johns+4734-05243 St_Kitts+1718-06243 St_Lucia+1401-06100 St_Thomas+1821-06456 St_Vincent+1309-06114 Swift_Current+5017-10750 Tegucigalpa+1406-08713 Thule+7634-06847 Tijuana+3232-11701 Toronto+4339-07923 Tortola+1827-06437 Vancouver+4916-12307 Whitehorse+6043-13503 Winnipeg+4953-09709 Yakutat+593249-1394338',
Antarctica: 'Casey-6617+11031 Davis-6835+07758 DumontDUrville-6640+14001 Macquarie-5430+15857 Mawson-6736+06253 McMurdo-7750+16636 Palmer-6448-06406 Rothera-6734-06808 Syowa-690022+0393524 Troll-720041+0023206 Vostok-7824+10654',
Arctic: 'Longyearbyen+7800+01600',
Asia: 'Aden+1245+04512 Almaty+4315+07657 Amman+3157+03556 Anadyr+6445+17729 Aqtau+4431+05016 Aqtobe+5017+05710 Ashgabat+3757+05823 Atyrau+4707+05156 Baghdad+3321+04425 Bahrain+2623+05035 Baku+4023+04951 Bangkok+1345+10031 Barnaul+5322+08345 Beirut+3353+03530 Bishkek+4254+07436 Brunei+0456+11455 Chita+5203+11328 Colombo+0656+07951 Damascus+3330+03618 Dhaka+2343+09025 Dili-0833+12535 Dubai+2518+05518 Dushanbe+3835+06848 Famagusta+3507+03357 Gaza+3130+03428 Hebron+313200+0350542 Ho_Chi_Minh+1045+10640 Hong_Kong+2217+11409 Hovd+4801+09139 Irkutsk+5216+10420 Jakarta-0610+10648 Jayapura-0232+14042 Jerusalem+314650+0351326 Kabul+3431+06912 Kamchatka+5301+15839 Karachi+2452+06703 Kathmandu+2743+08519 Khandyga+623923+1353314 Kolkata+2232+08822 Krasnoyarsk+5601+09250 Kuala_Lumpur+0310+10142 Kuching+0133+11020 Kuwait+2920+04759 Macau+221150+1133230 Magadan+5934+15048 Makassar-0507+11924 Manila+143512+1205804 Muscat+2336+05835 Nicosia+3510+03322 Novokuznetsk+5345+08707 Novosibirsk+5502+08255 Omsk+5500+07324 Oral+5113+05121 Phnom_Penh+1133+10455 Pontianak-0002+10920 Pyongyang+3901+12545 Qatar+2517+05132 Qostanay+5312+06337 Qyzylorda+4448+06528 Riyadh+2438+04643 Sakhalin+4658+14242 Samarkand+3940+06648 Seoul+3733+12658 Shanghai+3114+12128 Singapore+0117+10351 Srednekolymsk+6728+15343 Taipei+2503+12130 Tashkent+4120+06918 Tbilisi+4143+04449 Tehran+3540+05126 Thimphu+2728+08939 Tokyo+353916+1394441 Tomsk+5630+08458 Ulaanbaatar+4755+10653 Urumqi+4348+08735 Ust-Nera+643337+1431336 Vientiane+1758+10236 Vladivostok+4310+13156 Yakutsk+6200+12940 Yangon+1647+09610 Yekaterinburg+5651+06036 Yerevan+4011+04430',
Atlantic: 'Azores+3744-02540 Bermuda+3217-06446 Canary+2806-01524 Cape_Verde+1455-02331 Faroe+6201-00646 Madeira+3238-01654 Reykjavik+6409-02151 South_Georgia-5416-03632 St_Helena-1555-00542 Stanley-5142-05751',
Australia: 'Adelaide-3455+13835 Brisbane-2728+15302 Broken_Hill-3157+14127 Darwin-1228+13050 Eucla-3143+12852 Hobart-4253+14719 Lindeman-2016+14900 Lord_Howe-3133+15905 Melbourne-3749+14458 Perth-3157+11551 Sydney-3352+15113',
Europe: 'Amsterdam+5222+00454 Andorra+4230+00131 Astrakhan+4621+04803 Athens+3758+02343 Belgrade+4450+02030 Berlin+5230+01322 Bratislava+4809+01707 Brussels+5050+00420 Bucharest+4426+02606 Budapest+4730+01905 Busingen+4742+00841 Chisinau+4700+02850 Copenhagen+5540+01235 Dublin+5320-00615 Gibraltar+3608-00521 Guernsey+492717-0023210 Helsinki+6010+02458 Isle_of_Man+5409-00428 Istanbul+4101+02858 Jersey+491101-0020624 Kaliningrad+5443+02030 Kirov+5836+04939 Kyiv+5026+03031 Lisbon+3843-00908 Ljubljana+4603+01431 London+513030-0000731 Luxembourg+4936+00609 Madrid+4024-00341 Malta+3554+01431 Mariehamn+6006+01957 Minsk+5354+02734 Monaco+4342+00723 Moscow+554521+0373704 Oslo+5955+01045 Paris+4852+00220 Podgorica+4226+01916 Prague+5005+01426 Riga+5657+02406 Rome+4154+01229 Samara+5312+05009 San_Marino+4355+01228 Sarajevo+4352+01825 Saratov+5134+04602 Simferopol+4457+03406 Skopje+4159+02126 Sofia+4241+02319 Stockholm+5920+01803 Tallinn+5925+02445 Tirane+4120+01950 Ulyanovsk+5420+04824 Vaduz+4709+00931 Vatican+415408+0122711 Vienna+4813+01620 Vilnius+5441+02519 Volgograd+4844+04425 Warsaw+5215+02100 Zagreb+4548+01558 Zurich+4723+00832',
Indian: 'Antananarivo-1855+04731 Chagos-0720+07225 Christmas-1025+10543 Cocos-1210+09655 Comoro-1141+04316 Kerguelen-492110+0701303 Mahe-0440+05528 Maldives+0410+07330 Mauritius-2010+05730 Mayotte-1247+04514 Reunion-2052+05528',
Pacific: 'Apia-1350-17144 Auckland-3652+17446 Bougainville-0613+15534 Chatham-4357-17633 Chuuk+0725+15147 Easter-2709-10926 Efate-1740+16825 Fakaofo-0922-17114 Fiji-1808+17825 Funafuti-0831+17913 Galapagos-0054-08936 Gambier-2308-13457 Guadalcanal-0932+16012 Guam+1328+14445 Honolulu+211825-1575130 Kanton-0247-17143 Kiritimati+0152-15720 Kosrae+0519+16259 Kwajalein+0905+16720 Majuro+0709+17112 Marquesas-0900-13930 Midway+2813-17722 Nauru-0031+16655 Niue-1901-16955 Norfolk-2903+16758 Noumea-2216+16627 Pago_Pago-1416-17042 Palau+0720+13429 Pitcairn-2504-13005 Pohnpei+0658+15813 Port_Moresby-0930+14710 Rarotonga-2114-15946 Saipan+1512+14545 Tahiti-1732-14934 Tarawa+0125+17300 Tongatapu-210800-1751200 Wake+1917+16637 Wallis-1318-17610'
};
var KB_KEY = function (s) { return String(s || '').replace(/^[Tt]he\s+/, '').toLowerCase().replace(/-/g, ' '); };
var SABDEF = { "negotiator": { "c": "S01", "d": "Argues against your own intentions. Always sounds reasonable. Never says stop forever, says stop today. The fear of discomfort is mild enough to be rationalized away. The happiness available from the easier option is just high enough to make the rationalization feel earned. Together they produce the internal diplomat who can talk you out of anything, not through force, but through the perfectly reasonable argument that now is not the right moment. The most dangerous saboteur in the system because it sounds exactly like you.", "t": "The moment between intending to do the necessary thing and beginning to do it. The pause.", "i": "Begin the action before the internal dialogue completes. Remove the pause. The Negotiator only has power in the gap between intention and motion. Close the gap.", "q": "I can start tomorrow. / Just this once. / I've earned a break." }, "micromanager": { "c": "S02", "d": "Hypervigilance at the level of outcomes. The foundation of the Type A pattern. Not a personality trait, a fear response that has been running so long it looks like a management style. The fear underneath: something will go wrong, someone will get hurt, or the situation will fall apart if I release my grip. Self-control registers as 10. Anything less registers as loss. The delta between perceived control and actual control is the zone of active saboteur behavior. Anger layers in as a do-as-I-say mechanism, authority used to close the control gap quickly. Entitlement provides the justification: it is not just that I need to control this. It is that I am right to. Competition drives the adversarial edge, not just winning but not-losing, which is a different frequency entirely.", "t": "The moment control begins to slip. Uncertainty in outcomes. Others not performing to expectation. Delegation without confirmation. Silence where confirmation should be.", "i": "Control is a belief held under pressure. The person fails control the same way a person fails a landing, only if they quit. Recognize that the need to be in control and the experience of being out of control are both charges, not conditions. Neither is real. Locate the fear underneath. Release the fear. The need to control loses what it was standing on.", "q": "If I don't control this, something will go wrong." }, "victim": { "c": "S03", "d": "Focuses on internal feelings and victim mentality for attention. Martyrdom.", "t": "When accountability is required.", "i": "Identify one thing within your control. Take one action on it.", "q": "This keeps happening to me." }, "perfectionist": { "c": "S04", "d": "Continuous pressure to do better. Anxiety about imperfections in self and others.", "t": "Before completion or release of work.", "i": "Set a fixed completion time. Release at that time regardless of state.", "q": "It is not good enough yet." }, "pleaser": { "c": "S05", "d": "Indirectly tries to gain acceptance by helping, pleasing, rescuing, or flattering.", "t": "When there is potential for disapproval or when a boundary is needed.", "i": "State a preference or limit once. Do not explain or apologize.", "q": "My worth depends on making others happy." }, "hyper achiever": { "c": "S06", "d": "Dependent on constant performance for self-respect. Workaholic.", "t": "When performance is not being measured or when rest is available.", "i": "Rest without producing for one hour. No metrics.", "q": "My worth is in my output." }, "hyper rational": { "c": "S07", "d": "Processes everything through logic. Impatient with emotional concerns.", "t": "When emotional input is offered.", "i": "Name the emotion present in the room before analyzing the problem.", "q": "If I can't explain it, it isn't real." }, "hyper vigilant": { "c": "S08", "d": "Continuous anxiety about potential dangers. Constant risk management.", "t": "When the environment changes or trust is required.", "i": "Identify one thing that is safe. Hold that for 60 seconds.", "q": "The threat is always just ahead." }, "restless": { "c": "S09", "d": "Constant search for new activities. Rarely at peace with the current moment.", "t": "When the current situation becomes familiar or stable.", "i": "Stay with the current thing for twice as long as the impulse to move suggests.", "q": "The next thing will be better." }, "stickler": { "c": "S10", "d": "Perfectionism and need for order. Anxiety when standards are not met.", "t": "When the environment or person deviates from the correct way.", "i": "Identify one situation where your standard is serving your fear, not your values.", "q": "There is a right way and a wrong way." }, "judge": { "c": "S11", "d": "Judges self and others. Replays past failures. The master saboteur, activates all others.", "t": "When someone, including self, falls short of standard.", "i": "Find one thing that is right about the situation being judged.", "q": "Someone is responsible for this." }, "deflector": { "c": "S12", "d": "Does not own. Justification to avoid accountability.", "t": "When direct accountability or personal disclosure is required.", "i": "Stay with the direct question for 10 seconds before redirecting.", "q": "If they knew the real me they would leave." }, "dramatizer": { "c": "S13", "d": "Amplifies the emotional intensity of situations to generate attention or movement.", "t": "When intensity of feeling is present and an audience is available.", "i": "Reduce the intensity of the next statement by half.", "q": "My pain must be visible to matter." }, "worrywart": { "c": "S14", "d": "Runs continuous worst-case scenarios. Mistakes anxiety for planning.", "t": "When the future is uncertain.", "i": "Name the specific worst case. Name one action if it occurs.", "q": "Worrying is preparation." }, "loner": { "c": "S15", "d": "Withdraws from contact as protection. Independence as defense, not a value. Fear of rejection co-mingling with shame of belonging at sufficient magnitude. The person does not experience themselves as afraid, they experience themselves as preferring solitude. Release the fear and sad nodes and the solitude remains if chosen, not if driven.", "t": "When connection is available and would be beneficial.", "i": "Make one direct request for connection.", "q": "Needing others is weakness." }, "people pleaser": { "c": "S16", "d": "Approval-seeking at the expense of authenticity.", "t": "When approval is uncertain or a boundary is needed.", "i": "Identify the response that serves the relationship rather than the approval.", "q": "If they don't like me I have failed." }, "skeptic": { "c": "S17", "d": "Defaults to distrust and doubt. Skepticism as protection against disappointment.", "t": "When new information challenges the current model.", "i": "Sit with the new information for 24 hours before dismissing it.", "q": "Trust gets you hurt." }, "dreamer": { "c": "S18", "d": "Lives in possibility without building the bridge toward it. Avoids the friction of execution.", "t": "When the gap between vision and current reality is visible.", "i": "Identify one concrete step. Execute it today.", "q": "Someday the conditions will be right." }, "procrastinator": { "c": "S19", "d": "Delays action on important tasks. Mistakes motion for progress.", "t": "When the important task is clear and available.", "i": "Begin. Not finish. Not plan. Begin. Three minutes.", "q": "I work better under pressure." }, "imposter": { "c": "S20", "d": "Believes their competence is unearned and discoverable as fraud.", "t": "When competence is being evaluated or recognition is offered.", "i": "Identify one thing you know that the room does not. State it.", "q": "They will find out I do not belong here." }, "aggressor": { "c": "S21", "d": "Uses anger and force to override resistance. Mistakes compliance for agreement.", "t": "When authority is challenged or outcome is not proceeding as required.", "i": "Pause 5 seconds. Name the fear underneath the anger before responding.", "q": "Aggression gets results." }, "martyr": { "c": "S22", "d": "Sacrifices for others to generate obligation or moral authority.", "t": "When sacrifice has been made and goes unrecognized.", "i": "Identify whether the sacrifice was chosen or performed. If performed, stop.", "q": "I give everything and receive nothing." }, "cynic": { "c": "S23", "d": "Undermines possibility through pre-emptive dismissal.", "t": "When hope or enthusiasm is present in self or others.", "i": "Identify one thing good about the situation being dismissed.", "q": "Optimism is naive." }, "manipulator": { "c": "S24", "d": "Achieves outcomes indirectly through influence, withholding, or positioning.", "t": "When the direct approach feels risky.", "i": "State the actual need directly. Once. Without positioning.", "q": "Direct requests make me vulnerable." }, "overthinker": { "c": "S25", "d": "Loops on decisions past the point of useful analysis.", "t": "When a decision is required and the outcome is uncertain.", "i": "Set a decision time limit. Decide at that limit. Do not extend it.", "q": "More analysis will produce the right answer." }, "escapist": { "c": "S26", "d": "Uses pleasure, distraction, or movement to exit discomfort before it resolves.", "t": "When the present moment is uncomfortable and an exit is available.", "i": "Stay in the discomfort for two minutes. Name what is present.", "q": "I just need to not feel this right now." }, "avoider": { "c": "S33", "d": "Declines the engagement before it can cost anything. Not fleeing discomfort the way the Escapist does, and not arguing the way the Negotiator does. Not present for it.", "t": "When something asks to be dealt with and not dealing with it carries no immediate penalty.", "i": "Name the thing being avoided out loud, then do the smallest piece of it.", "q": "If I stay unaware, nothing can land on me." }, "nihilist": { "c": "S27", "d": "Removes the foundation of meaning as a pre-emptive strike against disappointment.", "t": "When meaning is required to justify effort.", "i": "Identify one action worth doing regardless of meaning. Do it.", "q": "Nothing matters enough to sustain effort." }, "innocent": { "c": "S28", "d": "Maintains deliberate unawareness to avoid responsibility or conflict.", "t": "When complexity, conflict, or moral weight is present.", "i": "Name one thing you know that you are pretending not to know.", "q": "I don't want to be involved." }, "pessimist": { "c": "S29", "d": "Pre-empts positive outcomes by building a case against them before they materialize.", "t": "When a positive outcome is possible.", "i": "Name the best thing that could really happen. Act from that.", "q": "It will not work out." }, "catastrophizer": { "c": "S30", "d": "Pictures the worst outcome in every unknown. The Worrywart does this on a smaller scale. The Catastrophizer jumps from an ordinary unknown to a threat to survival.", "t": "Any unresolved uncertainty.", "i": "Describe the actual current situation without projection. Stay in the present tense.", "q": "This will destroy everything." }, "enabler": { "c": "S31", "d": "Backs up the harmful patterns of others to keep the relationship or avoid conflict. Not the same as the Pleaser: the Enabler backs up behavior they know is harmful.", "t": "When someone they care about is repeating a destructive pattern.", "i": "Name what you see. Once. Without attachment to the response.", "q": "If I say something they will leave." }, "control freak": { "c": "S32", "d": "The colloquial name for the Micromanager and Hyper-Vigilant composite at Type A intensity. Hypervigilance running on outcomes and on threat at the same time. The body is scanning forward (what could go wrong) and downward (am I in command of this) in continuous loop. Reads to other people as competence under pressure. Reads in the body as never landing. The same fear that drives Micromanager (something will go wrong if I release grip) and the same fear that drives Hyper-Vigilant (the threat is just ahead) co-mingle here at sufficient magnitude that they cannot be felt as separate. Distinct from Micromanager alone: Control Freak does not wait for the control gap to open before acting. Distinct from Hyper-Vigilant alone: Control Freak organizes the scan around its own agency, not around external monitoring. Type A is the social presentation. The somatic state is sustained sympathetic activation that the body has normalized as baseline.", "t": "Any environment the person did not configure. Any outcome the person did not design. Any silence where confirmation should be.", "i": "Lock the jaw, the shoulders, and the diaphragm for a count of five. Notice they were already locked. Release on the exhale. The drill shows the body can hold a state without scanning it. Repeat until the scan stops without being asked to.", "q": "If I am not running this, no one is." } };
var HARM = [{ "c": "E01", "t": "All Is One", "a": "nature", "ch": "Chapter 08", "d": "One field. One source. Every apparent separation is a signal distortion, the field reading itself through a loaded nervous system." }, { "c": "E02", "t": "All Is Motion", "a": "nature", "ch": "Chapter 07", "d": "Nothing is still. Frequency is the structural material of reality. The stillness you perceive is your nervous system's bandwidth limit." }, { "c": "E03", "t": "Polarity", "a": "nature", "ch": "Chapter 08", "d": "Every peak has an equal valley. The field explores itself through contrast. There is no escaping polarity, only learning to hold both ends without being run by either." }, { "c": "E04", "t": "All Fields Correspond", "a": "nature", "ch": "Chapter 07", "d": "The outer world is a readout. What you carry inside is being displayed outside. The pattern repeats at every scale." }, { "c": "E05", "t": "Like Fields Attract", "a": "nature", "ch": "Chapter 08", "d": "Resonant frequencies converge. This is not motivational law of attraction. It is physics. Like organizes with like at every scale." }, { "c": "E06", "t": "Inspired Action", "a": "nature", "ch": "Chapter 08", "d": "Attraction generates contact. Contact generates creation. Inspired Action is not motivation, it is what happens at the moment of genuine resonance." }, { "c": "E07", "t": "Transmutation", "a": "nature", "ch": "Chapter 08", "d": "Energy doesn't disappear. It changes state. The friction that feels like obstruction is refinement in process." }, { "c": "E08", "t": "Cause & Effect", "a": "nature", "ch": "Chapter 08", "d": "Every motion propagates. The body registers this before the mind admits it. Karma is not spiritual, it is mechanical." }, { "c": "E09", "t": "Compensation", "a": "nature", "ch": "Chapter 08", "d": "The field self-corrects. For every deviation, an equal return toward center. This is not justice, it is equilibrium." }, { "c": "E10", "t": "Potential", "a": "nature", "ch": "Chapter 08", "d": "All form exists first as possibility. Awareness selects it. Desire activates it. What you cannot see or want cannot materialize." }, { "c": "E11", "t": "Relativity", "a": "nature", "ch": "Chapter 08", "d": "Nothing has meaning outside of contrast. Cold is only cold next to warm. This is not relativism, it is how perception works." }, { "c": "E12", "t": "Rhythm", "a": "nature", "ch": "Chapter 08", "d": "Everything breathes. Expansion and contraction. The upward spiral and the downward. Fighting the cycle compounds the charge." }, { "c": "E13", "t": "Gender", "a": "nature", "ch": "Chapter 08", "d": "Active and receptive forces generate new form. Not social identity, generative polarity. Masculine and feminine as charge and field." }, { "c": "E14", "t": "Form", "a": "human", "ch": "Chapter 09", "d": "Geometry precedes biology. Structure arrives before meaning. Before the nerve fires, the template already exists." }, { "c": "E15", "t": "Archetype", "a": "human", "ch": "Chapter 09", "d": "The templates precede their expressions. Tree. Rock. Planet. Warrior. Lover. Sage. These are not metaphors, they are structural blueprints the field organizes through." }, { "c": "E16", "t": "Biofield", "a": "human", "ch": "Chapter 09", "d": "The cells generate a field. The nervous system organizes it. The SFN, Soma Field Network, is the continuous interior medium that carries the voltage between deep nodes and the surface. Blocked SFN attenuates the signal. Cleared SFN restores it. The dermis recharges on its own once the supply is restored." }, { "c": "E17", "t": "Attunement", "a": "human", "ch": "Chapter 09", "d": "Soul attunes to the heart first. Like attracts like at the frequency level. How spirit enters a body without distorting it on arrival. Attunement is embodiment. Once attuned, fully embodied." }, { "c": "E18", "t": "Perception", "a": "human", "ch": "Chapter 09", "d": "The six senses are measurement instruments. The quality of what they return depends entirely on the clarity of the field receiving the signal. A loaded node distorts the incoming read before it reaches awareness." }, { "c": "E19", "t": "Intelligence", "a": "human", "ch": "Chapter 09", "d": "The mind organizes what the senses receive. When nodes are loaded, the organizing narrows. As nodes clear, intelligence expands, not from adding information, but from removing interference." }, { "c": "E20", "t": "Pleasure & Pain", "a": "human", "ch": "", "d": "The primordial binary. Cortisol or dopamine, contract or expand, safe or unsafe. Fires before thought, before identity, before choice. Given the same stimulus and the same soma state, it fires the same way every time until the soma state changes. The switch reads binary. One or zero, expand or contract, yes or no. Not good and evil. What sets the wiring is conditioning held in the soma, which is why one stimulus reads as threat in one body and as nothing in the next. Morality is not here. Morality is the Laws of Spiritual Integrity layer, and it is mechanical there too. The switch is upstream of all of it." }, { "c": "E21", "t": "The Three Axes", "a": "human", "ch": "", "d": "Every signal routes through three axes: Aware or Ignorant, Detached or Attached, Intentional or Avoidant. The three lower poles are pride, anger, and greed, the three poisons. They hijack the axes before clean intention can work. The three upper poles are their replacement states, installed at the same address." }, { "c": "E22", "t": "Symbol", "a": "human", "ch": "Chapter 09", "d": "We name what we perceive. The name becomes the carrier. Language is compressed symbolic encoding of archetypal reality, and it cuts in both directions." }, { "c": "E23", "t": "Identity", "a": "human", "ch": "Chapter 09", "d": "Which symbols you attach to. How consciousness locates itself in a story. Necessary for navigation. Distorting when it hardens into defense." }, { "c": "E24", "t": "Choice", "a": "human", "ch": "Chapter 09", "d": "The first law where the pattern can be interrupted. Everything upstream, Vibration through Identity, runs largely without your permission. Here it can be redirected." }, { "c": "E25", "t": "Ego", "a": "human", "ch": "Chapter 09", "d": "Ego is not prior to choice. It is built by repeated choices made through Identity. The adaptive character. Useful as instrument. Distorting as master." }, { "c": "E26", "t": "Intention", "a": "human", "ch": "Chapter 09", "d": "Focused will. Tells energy where to go. One of the two main variables in the coherence formula. Without integrity pointing the same direction, it creates distortion rather than form." }, { "c": "E27", "t": "Action", "a": "human", "ch": "Chapter 09", "d": "Where reality gets changed. Incoherent action generates new charge. Coherent action resolves charge and stabilizes flow. Every action registers in Memory before you take it." }, { "c": "E28", "t": "Memory", "a": "human", "ch": "Chapter 09", "d": "The body's record of the quality of every action. Not psychological, biological. The nerve registers the intent before the act occurs. This is what the Release Protocol works at." }, { "c": "E29", "t": "Truth", "a": "spirit", "ch": "Chapter 10", "d": "The body knows before the mind admits it. Truth maintains coherence. Deception degrades it, before the lie leaves the mouth, the nervous system is already producing the stress response." }, { "c": "E30", "t": "Transparency", "a": "spirit", "ch": "Chapter 10", "d": "Nothing hidden. Hiddenness has a cost, the body maintains vigilance to protect what is concealed. That is voltage being spent on maintenance instead of signal." }, { "c": "E31", "t": "Unity", "a": "spirit", "ch": "Chapter 10", "d": "The field is not divided. Division is a perception created by Identity and Ego. Unity is the accurate read. Behavior that enforces separation does so against the actual structure of reality." }, { "c": "E32", "t": "Awareness", "a": "spirit", "ch": "", "d": "The capacity to be with what is without becoming it. Becoming it lodges it. The pattern seen is not the pattern run." }, { "c": "E33", "t": "Presence", "a": "spirit", "ch": "", "d": "Full occupancy of the moment. The ground the other laws stand on. Rumination abandons it backward, rehearsal abandons it forward." }, { "c": "E34", "t": "Equanimity", "a": "spirit", "ch": "", "d": "Staying level. Presence is being here. Equanimity is remaining even here. Evenness of mind as the condition you work from, not the reward." }, { "c": "E35", "t": "Compassion", "a": "spirit", "ch": "", "d": "Recognition of suffering in self and other, and movement toward it. Equal regard as action, in both directions. Love and Compassion are synonymous in this layer." }, { "c": "E36", "t": "Forgiveness", "a": "spirit", "ch": "", "d": "Release of stored charge against a specific person, self included. Not condoning. Unbinding. A release elevated to law." }, { "c": "E37", "t": "Courage", "a": "spirit", "ch": "Chapter 10", "d": "Not the absence of fear. The act of moving through it. Each time you take the coherent action despite the contraction, the nervous system re-learns. Fear turns down. Courage turns up. Gate-governor pair with Temperance. Courage rules the aversion door." }, { "c": "E38", "t": "Temperance", "a": "spirit", "ch": "", "d": "Self-control as the governed appetite. Regulation, not abstinence. Blocks the cascade where pleasure turns to overindulgence, then obsession. Gate-governor pair with Courage. Temperance rules the desire door." }, { "c": "E39", "t": "Duty", "a": "spirit", "ch": "Chapter 10", "d": "The word you gave. To yourself or to others. When Duty breaks, self-trust fragments. When it holds, coherence stabilizes. Not moral virtue, energetic maintenance. Carries Right Relation. Each relationship given its correct form, the web of obligation kept clean." }, { "c": "E40", "t": "Accountability", "a": "spirit", "ch": "Chapter 10", "d": "Claiming what is yours in both arenas. Responsibility is ownership of your own field, the patterns and the charge. Accountability is ownership of cause and consequence in the shared world. Answering for impact, not intention." }, { "c": "E41", "t": "Justice", "a": "spirit", "ch": "", "d": "Right-dealing. Giving each their due, self included. The law-form of the Justice domain." }, { "c": "E42", "t": "Non-Harm", "a": "spirit", "ch": "", "d": "Ahimsa. The conduct floor. Deliberate minimizing of damage in thought, word, and act. Doubles as the practitioner ethics law." }, { "c": "E43", "t": "Responsibility", "a": "spirit", "ch": "Chapter 10", "d": "Ownership of your own field, the patterns and the charge, claimed before anyone else is touched by it. Paired with Accountability (E40): responsibility is what you own, accountability is what you watch and answer for once it reaches the shared world. You are responsible for the words you speak, accountable for the actions that follow them." }, { "c": "E44", "t": "Humility", "a": "spirit", "ch": "", "d": "Accurate self-measure. Neither inflation nor collapse. Contains Self-Examination as its practice, the honest score faced on schedule. Carries the stance of standing before the larger." }, { "c": "E45", "t": "Generosity", "a": "spirit", "ch": "", "d": "Giving as circuit, not transaction. Contains Gratitude as the receiving stroke. Recognition of what has been received restores flow, and the loop closes when the gift lands." }, { "c": "E46", "t": "Detachment", "a": "spirit", "ch": "", "d": "Nishkama karma. Act fully, release the fruits. Full intention, zero clinging to outcome." }, { "c": "E47", "t": "Patience", "a": "spirit", "ch": "", "d": "Right timing against forcing. Sustained attention against scattering. The two failure poles, the outcome demanded now and attention fragmenting." }, { "c": "E48", "t": "Aesthetic Beauty", "a": "spirit", "ch": "Chapter 10", "d": "Order reduces the load on thinking. A noisy environment agitates the nervous system and drains signal. Not aesthetics as preference, aesthetics as nervous system regulation." }, { "c": "E49", "t": "Nature", "a": "spirit", "ch": "Chapter 10", "d": "The body evolved inside natural rhythms. Alignment with those rhythms restores coherence. Departure introduces chronic low-level dysregulation, background noise the system cannot locate or release. Carries the stance that the real is not inventory. The world not treated as a resource." }, { "c": "E50", "t": "Peace", "a": "express", "ch": "", "d": "The ninth law and the root. The zero point the other eight depart from. Equanimity, stillness of mind and body, the settled ground the table rises from. When peace meets resistance, will drags down, and everything above it drags with it. Every expression draws from a foundation of settled ground." }, { "c": "E51", "t": "Play", "a": "express", "ch": "Chapter 11", "d": "Open exploration without agenda. The childlike state. When this law is running, you are learning from everything you touch. When it isn't, you are defending against it." }, { "c": "E52", "t": "Curiosity", "a": "express", "ch": "Chapter 11", "d": "The pull toward the unknown without immediate fear collapse. What moved you before you knew what fear was. It keeps perception expanding. This is why you picked up this book." }, { "c": "E53", "t": "Creativity", "a": "express", "ch": "Chapter 11", "d": "Novel pattern generation. Consciousness remixing itself. Turning raw feeling into pattern. Insight into form. Not inspiration, the nervous system doing what it does when it isn't defending." }, { "c": "E54", "t": "Flow", "a": "express", "ch": "Chapter 11", "d": "Awareness and action synchronizing without excessive interference. The work and the worker become one event. Resistance drops. Productivity is a side effect." }, { "c": "E55", "t": "Wonder", "a": "express", "ch": "Chapter 07", "d": "The drive to create something wonderful for another. Building a house, painting, making music, cooking food. If the work is for somebody else, the maker is trying to create wonder, and that is the whole point of beauty. Not manufactured, the natural output of Play, Curiosity, Creativity, and Flow working together." }, { "c": "E56", "t": "Order", "a": "express", "ch": "Chapter 11", "d": "The metaphysical becoming physical. Without Order, Beauty stays private. With Order, it becomes something others can use. The bridge between perceiving higher pattern and making it transmissible." }, { "c": "E57", "t": "Love", "a": "express", "ch": "Chapter 11", "d": "Maximum positive charge. The only frequency that transmutes all others. Not sentiment. The frequency a fully coherent system runs on. When you reach here, it is not performance." }, { "c": "E58", "t": "Purpose", "a": "express", "ch": "", "d": "The aim a life orients around. Not what the maker produces per act, that is Wonder. Purpose is the standing vector, the target every act is aimed at across the whole. Will carries it. Intention aims it moment to moment. Purpose names what the aiming is for." }, { "c": "E59", "t": "Will", "a": "express", "ch": "Chapter 11", "d": "Sustained application of directed energy through resistance over time. Not force. The reconditioned nerve responding to what is true. Two steps forward, one step back. Account for it. Do the better thing. Separate from the expressions. Always a directed force." }, { "c": "E60", "t": "Fear · Safety", "a": "emotion", "ch": "Chapter 07", "d": "The most fundamental contraction. Lumbar Plexus, L1-L4. The track is: I am stuck. I am trapped. The nerve is running a survival program. The node is not a feeling, it is a structural event." }, { "c": "E61", "t": "Anger · Calm", "a": "emotion", "ch": "Chapter 07", "d": "Compressed will. Solar Plexus / Celiac Plexus. The track is: This is wrong. Move. Anger is the signal that a boundary has been crossed. Calm is what remains when the compressed will finds its outlet." }, { "c": "E62", "t": "Shame · Worth", "a": "emotion", "ch": "Chapter 07", "d": "The deepest collapse. Pudendal Nerve. The track is: I am not worthy. Not a thought, a nerve address. The node predates language." }, { "c": "E63", "t": "Disgust · Acceptance", "a": "emotion", "ch": "Chapter 07", "d": "Sacral plexus and dermis, front-to-back. The track is: Things are not as they should be. Rejection of what is present. The coherent pole is not agreement, it is the capacity to receive without resistance." }, { "c": "E64", "t": "Apathy · Joy", "a": "emotion", "ch": "", "d": "Shoulder girdle and throat, the coupled will system. When this axis is blocked the track is: What is the point. Not depression, resignation. Joy is not happiness. It is aliveness." }, { "c": "E65", "t": "Shock", "a": "emotion", "ch": "", "d": "Full skin surface, the dermis. The track is: This should not be happening. The system flooded faster than it can process. Coherent pole pending confirmation." }, { "c": "E66", "t": "Sad · Happy", "a": "emotion", "ch": "", "d": "Inferior anterior cardiac nerves, the superficial cardiac plexus. The track is: I cannot have what I want. Sad and Happy are the same axis at opposite ends. Sadness is the signal of perceived loss. Happiness is the restoration of what was already present. Grief runs on this axis. It is Sad at depth, not a separate signal." }, { "c": "E67", "t": "Surprise", "a": "emotion", "ch": "", "d": "Distinct from Anticipation. The unexpected arriving before the system has framed it. Somatic address and coherent pole pending confirmation." }, { "c": "E68", "t": "Anticipation", "a": "emotion", "ch": "", "d": "Distinct from Surprise. The system leaning toward what is coming. Somatic address and coherent pole pending confirmation." }, { "c": "E69", "t": "Physical", "a": "measure", "ch": "Chapter 07", "d": "The body as hardware. Density, vitality, embodiment. What coherence runs through. Named. Not yet separately measured." }, { "c": "E70", "t": "Intellectual", "a": "measure", "ch": "Chapter 07", "d": "Depth, clarity, structure. The capacity to organize what perception brings in. Named. Not yet separately measured." }, { "c": "E71", "t": "Emotional", "a": "measure", "ch": "Chapter 07", "d": "Width and quality. Awareness and movement across the nine emotional regulation axes. Named. Not yet separately measured." }, { "c": "E72", "t": "Wisdom", "a": "measure", "ch": "Chapter 07", "d": "Gradient seeing. The capacity to perceive emotions as information rather than commands. Named. Not yet separately measured." }, { "c": "E73", "t": "Adversity", "a": "measure", "ch": "Chapter 07", "d": "Range navigation. Allostatic load as the measure of what has been metabolized versus what has been stored and is still running as charge." }, { "c": "E74", "t": "Coherence", "a": "measure", "ch": "Chapter 07", "d": "Hull integrity. Total system alignment without resistance. The only formally developed instrument. CQ 100 = no leak. CQ 0 = complete collapse." }, { "c": "E75", "t": "Meta-Awareness", "a": "meta", "ch": "Chapter 07", "d": "The 0,0,0 coordinate. No distortion, no thought, no feeling. All six senses in unison. Aware of what is present and what needs doing. The window fully open. You do not produce this state. You remove what was blocking it." }, { "c": "E76", "t": "Coherence", "a": "meta", "ch": "Chapter 07", "d": "The destination state of the entire system. The hull reading across all layers simultaneously. When intention, integrity, and action align without resistance, the system self-organizes into flow. CQ is not the practice, it is what the practice reveals." }];
const XW_CANON_SRC = { "shadow": "docs/data/compass/shadow_archetypes/v1/SHADOW_ARCHETYPES_REGISTRY_V1.json", "teacher": "docs/data/compass/teachers/v1/TEACHER_OPPOSITES_REGISTRY_V1.json", "overlay": "docs/data/compass/integration/v1/INFERNO_RESEARCH_WIRING_OVERLAY_V1.json", "realm": "docs/data/compass/integration/v17/REALM_LAYER_ARCHETYPE_LAW_CROSSWALK_V17.json" };
const XW_CANON = [
{ "id": "shadow:charon", "kind": "shadow figure", "nm": "Gatekeeping", "src": "shadow" },
{ "id": "shadow:minos", "kind": "shadow figure", "nm": "Judgment", "src": "shadow" },
{ "id": "shadow:cerberus", "kind": "shadow figure", "nm": "Insatiability", "src": "shadow" },
{ "id": "shadow:plutus", "kind": "shadow figure", "nm": "Possessiveness", "src": "shadow" },
{ "id": "shadow:phlegyas", "kind": "shadow figure", "nm": "Reactivity", "src": "shadow" },
{ "id": "shadow:furies", "kind": "shadow figure", "nm": "Vengeance", "src": "shadow" },
{ "id": "shadow:minotaur", "kind": "shadow figure", "nm": "Violence", "src": "shadow" },
{ "id": "shadow:harpies", "kind": "shadow figure", "nm": "Torment", "src": "shadow" },
{ "id": "shadow:geryon", "kind": "shadow figure", "nm": "Fraud", "src": "shadow" },
{ "id": "shadow:giants", "kind": "shadow figure", "nm": "Overreach", "src": "shadow" },
{ "id": "shadow:lucifer", "kind": "shadow figure", "nm": "Separation", "src": "shadow" },
{ "id": "shadow:malak", "kind": "shadow figure", "nm": "Extractive Control", "src": "shadow" },
{ "id": "shadow:baal", "kind": "shadow figure", "nm": "Unchecked Appetite", "src": "shadow" },
{ "id": "shadow:asmodeus", "kind": "shadow figure", "nm": "Obstruction", "src": "shadow" },
{ "id": "shadow:set", "kind": "shadow figure", "nm": "Internal Sabotage", "src": "shadow" },
{ "id": "shadow:moloch", "kind": "shadow figure", "nm": "Sacrificial Extraction", "src": "shadow" },
{ "id": "shadow:kaliya", "kind": "shadow figure", "nm": "Poisoning", "src": "shadow" },
{ "id": "shadow:ravana", "kind": "shadow figure", "nm": "Coercive Abduction", "src": "shadow" },
{ "id": "shadow:shuhu", "kind": "shadow figure", "nm": "Forced Alteration", "src": "shadow" },
{ "id": "shadow:apep", "kind": "shadow figure", "nm": "Sabotage", "src": "shadow" },
{ "id": "shadow:druj", "kind": "shadow figure", "nm": "Deceit", "src": "shadow" },
{ "id": "shadow:farmer", "kind": "shadow figure", "nm": "Forced Growth", "src": "shadow" },
{ "id": "shadow:bael", "kind": "shadow figure", "nm": "Concealment", "src": "shadow" },
{ "id": "shadow:nimrod", "kind": "shadow figure", "nm": "Hubris", "src": "shadow" },
{ "id": "shadow:ephialtes", "kind": "shadow figure", "nm": "Defiance", "src": "shadow" },
{ "id": "shadow:antaeus", "kind": "shadow figure", "nm": "Assistance", "src": "shadow" },
{ "id": "shadow:medusa", "kind": "shadow figure", "nm": "Petrification", "src": "shadow" },
{ "id": "shadow:dispater", "kind": "shadow figure", "nm": "Underworld Sovereignty", "src": "shadow" },
{ "id": "shadow:dantedis", "kind": "shadow figure", "nm": "Separation", "src": "shadow" },
{ "id": "shadow:citydis", "kind": "shadow figure", "nm": "Defended Threshold", "src": "shadow" },
{ "id": "compass-teacher:Akhenaten", "kind": "teacher", "nm": "Light", "src": "teacher" },
{ "id": "compass-teacher:Buddha", "kind": "teacher", "nm": "Awareness", "src": "teacher" },
{ "id": "compass-teacher:Jesus", "kind": "teacher", "nm": "Love", "src": "teacher" },
{ "id": "compass-teacher:Krishna", "kind": "teacher", "nm": "Flow", "src": "teacher" },
{ "id": "compass-teacher:Rama", "kind": "teacher", "nm": "Alignment", "src": "teacher" },
{ "id": "compass-teacher:Lao-Tzu", "kind": "teacher", "nm": "Non-Resistance", "src": "teacher" },
{ "id": "compass-teacher:Moses", "kind": "teacher", "nm": "Order", "src": "teacher" },
{ "id": "compass-teacher:Rumi", "kind": "teacher", "nm": "Beauty", "src": "teacher" },
{ "id": "compass-teacher:Musashi", "kind": "teacher", "nm": "Discipline", "src": "teacher" },
{ "id": "compass-teacher:Ramakrishna", "kind": "teacher", "nm": "Devotion", "src": "teacher" },
{ "id": "compass-teacher:Elijah", "kind": "teacher", "nm": "Grounded Fire", "src": "teacher" },
{ "id": "compass-inverse:Lucifer", "kind": "teacher opposite", "nm": "False Light", "src": "teacher" },
{ "id": "compass-inverse:Asmodeus", "kind": "teacher opposite", "nm": "Compulsive Craving", "src": "teacher" },
{ "id": "compass-inverse:Set", "kind": "teacher opposite", "nm": "Engineered Disorder", "src": "teacher" },
{ "id": "compass-inverse:Moloch", "kind": "teacher opposite", "nm": "Extractive Power", "src": "teacher" },
{ "id": "compass-inverse:Geryon", "kind": "teacher opposite", "nm": "Deceptive Appearance", "src": "teacher" },
{ "id": "compass-inverse:Charon", "kind": "teacher opposite", "nm": "Threshold Paralysis", "src": "teacher" },
{ "id": "compass-inverse:Phlegyas", "kind": "teacher opposite", "nm": "Reactive Charge", "src": "teacher" },
{ "id": "compass-inverse:The-Furies", "kind": "teacher opposite", "nm": "Ideological Rigidity", "src": "teacher" },
{ "id": "compass-inverse:Doctrinal-Control", "kind": "teacher opposite", "nm": "Dogmatic Control", "src": "teacher" },
{ "id": "compass-inverse:Clinging", "kind": "teacher opposite", "nm": "Outcome Attachment", "src": "teacher" },
{ "id": "compass-inverse:Possessive-Dominion", "kind": "teacher opposite", "nm": "Possessive Dominion", "src": "teacher" },
{ "id": "compass-inverse:Forcing", "kind": "teacher opposite", "nm": "Coercive Forcing", "src": "teacher" },
{ "id": "wire:inferno:B01>inferno:B08", "kind": "inferno wiring", "type": "research_association_candidate", "from": "inferno:B01", "to": "inferno:B08", "src": "overlay" },
{ "id": "wire:inferno:B01>inferno:L03", "kind": "inferno wiring", "type": "research_association_candidate", "from": "inferno:B01", "to": "inferno:L03", "src": "overlay" },
{ "id": "wire:inferno:B01>inferno:F03", "kind": "inferno wiring", "type": "research_association_candidate", "from": "inferno:B01", "to": "inferno:F03", "src": "overlay" },
{ "id": "wire:inferno:B02>inferno:B11", "kind": "inferno wiring", "type": "research_association_candidate", "from": "inferno:B02", "to": "inferno:B11", "src": "overlay" },
{ "id": "wire:inferno:B02>inferno:B13", "kind": "inferno wiring", "type": "research_association_candidate", "from": "inferno:B02", "to": "inferno:B13", "src": "overlay" },
{ "id": "wire:inferno:B02>inferno:L08", "kind": "inferno wiring", "type": "research_association_candidate", "from": "inferno:B02", "to": "inferno:L08", "src": "overlay" },
{ "id": "wire:inferno:B02>inferno:F09", "kind": "inferno wiring", "type": "research_association_candidate", "from": "inferno:B02", "to": "inferno:F09", "src": "overlay" },
{ "id": "wire:inferno:B05>inferno:L05", "kind": "inferno wiring", "type": "research_association_candidate", "from": "inferno:B05", "to": "inferno:L05", "src": "overlay" },
{ "id": "wire:inferno:B05>inferno:F05", "kind": "inferno wiring", "type": "research_association_candidate", "from": "inferno:B05", "to": "inferno:F05", "src": "overlay" },
{ "id": "wire:inferno:B06>inferno:L01", "kind": "inferno wiring", "type": "research_association_candidate", "from": "inferno:B06", "to": "inferno:L01", "src": "overlay" },
{ "id": "wire:inferno:B07>inferno:L04", "kind": "inferno wiring", "type": "research_association_candidate", "from": "inferno:B07", "to": "inferno:L04", "src": "overlay" },
{ "id": "wire:inferno:B07>inferno:F04", "kind": "inferno wiring", "type": "research_association_candidate", "from": "inferno:B07", "to": "inferno:F04", "src": "overlay" },
{ "id": "wire:inferno:B08>inferno:B01", "kind": "inferno wiring", "type": "research_association_candidate", "from": "inferno:B08", "to": "inferno:B01", "src": "overlay" },
{ "id": "wire:inferno:B08>inferno:L03", "kind": "inferno wiring", "type": "research_association_candidate", "from": "inferno:B08", "to": "inferno:L03", "src": "overlay" },
{ "id": "wire:inferno:B08>inferno:F03", "kind": "inferno wiring", "type": "research_association_candidate", "from": "inferno:B08", "to": "inferno:F03", "src": "overlay" },
{ "id": "wire:inferno:B09>inferno:L02", "kind": "inferno wiring", "type": "research_association_candidate", "from": "inferno:B09", "to": "inferno:L02", "src": "overlay" },
{ "id": "wire:inferno:B10>inferno:L07", "kind": "inferno wiring", "type": "research_association_candidate", "from": "inferno:B10", "to": "inferno:L07", "src": "overlay" },
{ "id": "wire:inferno:B10>inferno:F07", "kind": "inferno wiring", "type": "research_association_candidate", "from": "inferno:B10", "to": "inferno:F07", "src": "overlay" },
{ "id": "wire:inferno:B11>inferno:B02", "kind": "inferno wiring", "type": "research_association_candidate", "from": "inferno:B11", "to": "inferno:B02", "src": "overlay" },
{ "id": "wire:inferno:B11>inferno:B13", "kind": "inferno wiring", "type": "research_association_candidate", "from": "inferno:B11", "to": "inferno:B13", "src": "overlay" },
{ "id": "wire:inferno:B11>inferno:L08", "kind": "inferno wiring", "type": "research_association_candidate", "from": "inferno:B11", "to": "inferno:L08", "src": "overlay" },
{ "id": "wire:inferno:B11>inferno:F09", "kind": "inferno wiring", "type": "research_association_candidate", "from": "inferno:B11", "to": "inferno:F09", "src": "overlay" },
{ "id": "wire:inferno:B12>inferno:L09", "kind": "inferno wiring", "type": "research_association_candidate", "from": "inferno:B12", "to": "inferno:L09", "src": "overlay" },
{ "id": "wire:inferno:B12>inferno:F11", "kind": "inferno wiring", "type": "research_association_candidate", "from": "inferno:B12", "to": "inferno:F11", "src": "overlay" },
{ "id": "wire:inferno:B13>inferno:B02", "kind": "inferno wiring", "type": "research_association_candidate", "from": "inferno:B13", "to": "inferno:B02", "src": "overlay" },
{ "id": "wire:inferno:B13>inferno:B11", "kind": "inferno wiring", "type": "research_association_candidate", "from": "inferno:B13", "to": "inferno:B11", "src": "overlay" },
{ "id": "wire:inferno:B13>inferno:L08", "kind": "inferno wiring", "type": "research_association_candidate", "from": "inferno:B13", "to": "inferno:L08", "src": "overlay" },
{ "id": "wire:inferno:B13>inferno:F09", "kind": "inferno wiring", "type": "research_association_candidate", "from": "inferno:B13", "to": "inferno:F09", "src": "overlay" },
{ "id": "wire:inferno:B14>inferno:L02", "kind": "inferno wiring", "type": "research_association_candidate", "from": "inferno:B14", "to": "inferno:L02", "src": "overlay" },
{ "id": "wire:inferno:B14>inferno:L03", "kind": "inferno wiring", "type": "research_association_candidate", "from": "inferno:B14", "to": "inferno:L03", "src": "overlay" },
{ "id": "wire:inferno:B14>inferno:L04", "kind": "inferno wiring", "type": "research_association_candidate", "from": "inferno:B14", "to": "inferno:L04", "src": "overlay" },
{ "id": "wire:inferno:B14>inferno:L05", "kind": "inferno wiring", "type": "research_association_candidate", "from": "inferno:B14", "to": "inferno:L05", "src": "overlay" },
{ "id": "wire:inferno:L01>inferno:B06", "kind": "inferno wiring", "type": "level_behavior_candidate", "from": "inferno:L01", "to": "inferno:B06", "src": "overlay" },
{ "id": "wire:inferno:L01>inferno:F01", "kind": "inferno wiring", "type": "level_contains_figure_candidate", "from": "inferno:L01", "to": "inferno:F01", "src": "overlay" },
{ "id": "wire:inferno:L02>inferno:B09", "kind": "inferno wiring", "type": "level_behavior_candidate", "from": "inferno:L02", "to": "inferno:B09", "src": "overlay" },
{ "id": "wire:inferno:L02>inferno:B14", "kind": "inferno wiring", "type": "level_behavior_candidate", "from": "inferno:L02", "to": "inferno:B14", "src": "overlay" },
{ "id": "wire:inferno:L02>inferno:F02", "kind": "inferno wiring", "type": "level_contains_figure_candidate", "from": "inferno:L02", "to": "inferno:F02", "src": "overlay" },
{ "id": "wire:inferno:L03>inferno:B01", "kind": "inferno wiring", "type": "level_behavior_candidate", "from": "inferno:L03", "to": "inferno:B01", "src": "overlay" },
{ "id": "wire:inferno:L03>inferno:B08", "kind": "inferno wiring", "type": "level_behavior_candidate", "from": "inferno:L03", "to": "inferno:B08", "src": "overlay" },
{ "id": "wire:inferno:L03>inferno:F03", "kind": "inferno wiring", "type": "level_contains_figure_candidate", "from": "inferno:L03", "to": "inferno:F03", "src": "overlay" },
{ "id": "wire:inferno:L04>inferno:B07", "kind": "inferno wiring", "type": "level_behavior_candidate", "from": "inferno:L04", "to": "inferno:B07", "src": "overlay" },
{ "id": "wire:inferno:L04>inferno:B14", "kind": "inferno wiring", "type": "level_behavior_candidate", "from": "inferno:L04", "to": "inferno:B14", "src": "overlay" },
{ "id": "wire:inferno:L04>inferno:F04", "kind": "inferno wiring", "type": "level_contains_figure_candidate", "from": "inferno:L04", "to": "inferno:F04", "src": "overlay" },
{ "id": "wire:inferno:L05>inferno:B05", "kind": "inferno wiring", "type": "level_behavior_candidate", "from": "inferno:L05", "to": "inferno:B05", "src": "overlay" },
{ "id": "wire:inferno:L05>inferno:B14", "kind": "inferno wiring", "type": "level_behavior_candidate", "from": "inferno:L05", "to": "inferno:B14", "src": "overlay" },
{ "id": "wire:inferno:L05>inferno:F05", "kind": "inferno wiring", "type": "level_contains_figure_candidate", "from": "inferno:L05", "to": "inferno:F05", "src": "overlay" },
{ "id": "wire:inferno:L06>inferno:F06", "kind": "inferno wiring", "type": "level_contains_figure_candidate", "from": "inferno:L06", "to": "inferno:F06", "src": "overlay" },
{ "id": "wire:inferno:L06>inferno:L01", "kind": "inferno wiring", "type": "research_association_candidate", "from": "inferno:L06", "to": "inferno:L01", "src": "overlay" },
{ "id": "wire:inferno:L07>inferno:B10", "kind": "inferno wiring", "type": "level_behavior_candidate", "from": "inferno:L07", "to": "inferno:B10", "src": "overlay" },
{ "id": "wire:inferno:L07>inferno:F07", "kind": "inferno wiring", "type": "level_contains_figure_candidate", "from": "inferno:L07", "to": "inferno:F07", "src": "overlay" },
{ "id": "wire:inferno:L07>inferno:F08", "kind": "inferno wiring", "type": "level_contains_figure_candidate", "from": "inferno:L07", "to": "inferno:F08", "src": "overlay" },
{ "id": "wire:inferno:L08>inferno:B02", "kind": "inferno wiring", "type": "level_behavior_candidate", "from": "inferno:L08", "to": "inferno:B02", "src": "overlay" },
{ "id": "wire:inferno:L08>inferno:B11", "kind": "inferno wiring", "type": "level_behavior_candidate", "from": "inferno:L08", "to": "inferno:B11", "src": "overlay" },
{ "id": "wire:inferno:L08>inferno:B13", "kind": "inferno wiring", "type": "level_behavior_candidate", "from": "inferno:L08", "to": "inferno:B13", "src": "overlay" },
{ "id": "wire:inferno:L08>inferno:F09", "kind": "inferno wiring", "type": "level_contains_figure_candidate", "from": "inferno:L08", "to": "inferno:F09", "src": "overlay" },
{ "id": "wire:inferno:L09>inferno:B12", "kind": "inferno wiring", "type": "level_behavior_candidate", "from": "inferno:L09", "to": "inferno:B12", "src": "overlay" },
{ "id": "wire:inferno:L09>inferno:F10", "kind": "inferno wiring", "type": "level_contains_figure_candidate", "from": "inferno:L09", "to": "inferno:F10", "src": "overlay" },
{ "id": "wire:inferno:L09>inferno:F11", "kind": "inferno wiring", "type": "level_contains_figure_candidate", "from": "inferno:L09", "to": "inferno:F11", "src": "overlay" },
{ "id": "wire:inferno:F01>inferno:L01", "kind": "inferno wiring", "type": "figure_in_level_candidate", "from": "inferno:F01", "to": "inferno:L01", "src": "overlay" },
{ "id": "wire:inferno:F02>inferno:L02", "kind": "inferno wiring", "type": "figure_in_level_candidate", "from": "inferno:F02", "to": "inferno:L02", "src": "overlay" },
{ "id": "wire:inferno:F03>inferno:B01", "kind": "inferno wiring", "type": "research_association_candidate", "from": "inferno:F03", "to": "inferno:B01", "src": "overlay" },
{ "id": "wire:inferno:F03>inferno:B08", "kind": "inferno wiring", "type": "research_association_candidate", "from": "inferno:F03", "to": "inferno:B08", "src": "overlay" },
{ "id": "wire:inferno:F03>inferno:L03", "kind": "inferno wiring", "type": "figure_in_level_candidate", "from": "inferno:F03", "to": "inferno:L03", "src": "overlay" },
{ "id": "wire:inferno:F04>inferno:B07", "kind": "inferno wiring", "type": "research_association_candidate", "from": "inferno:F04", "to": "inferno:B07", "src": "overlay" },
{ "id": "wire:inferno:F04>inferno:L04", "kind": "inferno wiring", "type": "figure_in_level_candidate", "from": "inferno:F04", "to": "inferno:L04", "src": "overlay" },
{ "id": "wire:inferno:F05>inferno:B05", "kind": "inferno wiring", "type": "research_association_candidate", "from": "inferno:F05", "to": "inferno:B05", "src": "overlay" },
{ "id": "wire:inferno:F05>inferno:L05", "kind": "inferno wiring", "type": "figure_in_level_candidate", "from": "inferno:F05", "to": "inferno:L05", "src": "overlay" },
{ "id": "wire:inferno:F06>inferno:L06", "kind": "inferno wiring", "type": "figure_in_level_candidate", "from": "inferno:F06", "to": "inferno:L06", "src": "overlay" },
{ "id": "wire:inferno:F07>inferno:B10", "kind": "inferno wiring", "type": "research_association_candidate", "from": "inferno:F07", "to": "inferno:B10", "src": "overlay" },
{ "id": "wire:inferno:F07>inferno:L07", "kind": "inferno wiring", "type": "figure_in_level_candidate", "from": "inferno:F07", "to": "inferno:L07", "src": "overlay" },
{ "id": "wire:inferno:F08>inferno:L07", "kind": "inferno wiring", "type": "figure_in_level_candidate", "from": "inferno:F08", "to": "inferno:L07", "src": "overlay" },
{ "id": "wire:inferno:F09>inferno:B02", "kind": "inferno wiring", "type": "research_association_candidate", "from": "inferno:F09", "to": "inferno:B02", "src": "overlay" },
{ "id": "wire:inferno:F09>inferno:B11", "kind": "inferno wiring", "type": "research_association_candidate", "from": "inferno:F09", "to": "inferno:B11", "src": "overlay" },
{ "id": "wire:inferno:F09>inferno:B13", "kind": "inferno wiring", "type": "research_association_candidate", "from": "inferno:F09", "to": "inferno:B13", "src": "overlay" },
{ "id": "wire:inferno:F09>inferno:L08", "kind": "inferno wiring", "type": "figure_in_level_candidate", "from": "inferno:F09", "to": "inferno:L08", "src": "overlay" },
{ "id": "wire:inferno:F10>inferno:L09", "kind": "inferno wiring", "type": "figure_in_level_candidate", "from": "inferno:F10", "to": "inferno:L09", "src": "overlay" },
{ "id": "wire:inferno:F11>inferno:L09", "kind": "inferno wiring", "type": "figure_in_level_candidate", "from": "inferno:F11", "to": "inferno:L09", "src": "overlay" },
{ "id": "wire:inferno:F11>inferno:B12", "kind": "inferno wiring", "type": "research_association_candidate", "from": "inferno:F11", "to": "inferno:B12", "src": "overlay" },
{ "id": "wire:inferno:X03>inferno:B09", "kind": "inferno wiring", "type": "research_association_candidate", "from": "inferno:X03", "to": "inferno:B09", "src": "overlay" },
{ "id": "wire:inferno:X03>inferno:B10", "kind": "inferno wiring", "type": "research_association_candidate", "from": "inferno:X03", "to": "inferno:B10", "src": "overlay" },
{ "id": "realm:game:inferno:L01>canon-law:Accountability", "kind": "realm law route", "nm": "Accountability", "from": "game:inferno:L01", "to": "canon-law:Accountability", "src": "realm" },
{ "id": "realm:game:inferno:L01>canon-law:Awareness", "kind": "realm law route", "nm": "Awareness", "from": "game:inferno:L01", "to": "canon-law:Awareness", "src": "realm" },
{ "id": "realm:game:inferno:L01>canon-law:Duty", "kind": "realm law route", "nm": "Duty", "from": "game:inferno:L01", "to": "canon-law:Duty", "src": "realm" },
{ "id": "realm:game:inferno:L01>canon-law:Equanimity", "kind": "realm law route", "nm": "Equanimity", "from": "game:inferno:L01", "to": "canon-law:Equanimity", "src": "realm" },
{ "id": "realm:game:inferno:L01>canon-law:Nature", "kind": "realm law route", "nm": "Nature", "from": "game:inferno:L01", "to": "canon-law:Nature", "src": "realm" },
{ "id": "realm:game:inferno:L01>canon-law:Patience", "kind": "realm law route", "nm": "Patience", "from": "game:inferno:L01", "to": "canon-law:Patience", "src": "realm" },
{ "id": "realm:game:inferno:L01>canon-law:Presence", "kind": "realm law route", "nm": "Presence", "from": "game:inferno:L01", "to": "canon-law:Presence", "src": "realm" },
{ "id": "realm:game:inferno:L01>canon-law:Responsibility", "kind": "realm law route", "nm": "Responsibility", "from": "game:inferno:L01", "to": "canon-law:Responsibility", "src": "realm" },
{ "id": "realm:game:inferno:L01>canon-law:Temperance", "kind": "realm law route", "nm": "Temperance", "from": "game:inferno:L01", "to": "canon-law:Temperance", "src": "realm" },
{ "id": "realm:game:inferno:L01>canon-law:Truth", "kind": "realm law route", "nm": "Truth", "from": "game:inferno:L01", "to": "canon-law:Truth", "src": "realm" },
{ "id": "realm:game:inferno:L02>canon-law:Compassion", "kind": "realm law route", "nm": "Compassion", "from": "game:inferno:L02", "to": "canon-law:Compassion", "src": "realm" },
{ "id": "realm:game:inferno:L02>canon-law:Detachment", "kind": "realm law route", "nm": "Detachment", "from": "game:inferno:L02", "to": "canon-law:Detachment", "src": "realm" },
{ "id": "realm:game:inferno:L02>canon-law:Generosity", "kind": "realm law route", "nm": "Generosity", "from": "game:inferno:L02", "to": "canon-law:Generosity", "src": "realm" },
{ "id": "realm:game:inferno:L02>canon-law:Humility", "kind": "realm law route", "nm": "Humility", "from": "game:inferno:L02", "to": "canon-law:Humility", "src": "realm" },
{ "id": "realm:game:inferno:L02>canon-law:Justice", "kind": "realm law route", "nm": "Justice", "from": "game:inferno:L02", "to": "canon-law:Justice", "src": "realm" },
{ "id": "realm:game:inferno:L02>canon-law:Nature", "kind": "realm law route", "nm": "Nature", "from": "game:inferno:L02", "to": "canon-law:Nature", "src": "realm" },
{ "id": "realm:game:inferno:L02>canon-law:Non-Harm", "kind": "realm law route", "nm": "Non-Harm", "from": "game:inferno:L02", "to": "canon-law:Non-Harm", "src": "realm" },
{ "id": "realm:game:inferno:L03>canon-law:Presence", "kind": "realm law route", "nm": "Presence", "from": "game:inferno:L03", "to": "canon-law:Presence", "src": "realm" },
{ "id": "realm:game:inferno:L03>canon-law:Temperance", "kind": "realm law route", "nm": "Temperance", "from": "game:inferno:L03", "to": "canon-law:Temperance", "src": "realm" },
{ "id": "realm:game:inferno:L04>canon-law:Accountability", "kind": "realm law route", "nm": "Accountability", "from": "game:inferno:L04", "to": "canon-law:Accountability", "src": "realm" },
{ "id": "realm:game:inferno:L04>canon-law:Duty", "kind": "realm law route", "nm": "Duty", "from": "game:inferno:L04", "to": "canon-law:Duty", "src": "realm" },
{ "id": "realm:game:inferno:L04>canon-law:Generosity", "kind": "realm law route", "nm": "Generosity", "from": "game:inferno:L04", "to": "canon-law:Generosity", "src": "realm" },
{ "id": "realm:game:inferno:L04>canon-law:Humility", "kind": "realm law route", "nm": "Humility", "from": "game:inferno:L04", "to": "canon-law:Humility", "src": "realm" },
{ "id": "realm:game:inferno:L04>canon-law:Justice", "kind": "realm law route", "nm": "Justice", "from": "game:inferno:L04", "to": "canon-law:Justice", "src": "realm" },
{ "id": "realm:game:inferno:L04>canon-law:Nature", "kind": "realm law route", "nm": "Nature", "from": "game:inferno:L04", "to": "canon-law:Nature", "src": "realm" },
{ "id": "realm:game:inferno:L04>canon-law:Responsibility", "kind": "realm law route", "nm": "Responsibility", "from": "game:inferno:L04", "to": "canon-law:Responsibility", "src": "realm" },
{ "id": "realm:game:inferno:L04>canon-law:Temperance", "kind": "realm law route", "nm": "Temperance", "from": "game:inferno:L04", "to": "canon-law:Temperance", "src": "realm" },
{ "id": "realm:game:inferno:L04>canon-law:Transparency", "kind": "realm law route", "nm": "Transparency", "from": "game:inferno:L04", "to": "canon-law:Transparency", "src": "realm" },
{ "id": "realm:game:inferno:L05>canon-law:Accountability", "kind": "realm law route", "nm": "Accountability", "from": "game:inferno:L05", "to": "canon-law:Accountability", "src": "realm" },
{ "id": "realm:game:inferno:L05>canon-law:Awareness", "kind": "realm law route", "nm": "Awareness", "from": "game:inferno:L05", "to": "canon-law:Awareness", "src": "realm" },
{ "id": "realm:game:inferno:L05>canon-law:Compassion", "kind": "realm law route", "nm": "Compassion", "from": "game:inferno:L05", "to": "canon-law:Compassion", "src": "realm" },
{ "id": "realm:game:inferno:L05>canon-law:Courage", "kind": "realm law route", "nm": "Courage", "from": "game:inferno:L05", "to": "canon-law:Courage", "src": "realm" },
{ "id": "realm:game:inferno:L05>canon-law:Duty", "kind": "realm law route", "nm": "Duty", "from": "game:inferno:L05", "to": "canon-law:Duty", "src": "realm" },
{ "id": "realm:game:inferno:L05>canon-law:Equanimity", "kind": "realm law route", "nm": "Equanimity", "from": "game:inferno:L05", "to": "canon-law:Equanimity", "src": "realm" },
{ "id": "realm:game:inferno:L05>canon-law:Forgiveness", "kind": "realm law route", "nm": "Forgiveness", "from": "game:inferno:L05", "to": "canon-law:Forgiveness", "src": "realm" },
{ "id": "realm:game:inferno:L05>canon-law:Generosity", "kind": "realm law route", "nm": "Generosity", "from": "game:inferno:L05", "to": "canon-law:Generosity", "src": "realm" },
{ "id": "realm:game:inferno:L05>canon-law:Nature", "kind": "realm law route", "nm": "Nature", "from": "game:inferno:L05", "to": "canon-law:Nature", "src": "realm" },
{ "id": "realm:game:inferno:L05>canon-law:Non-Harm", "kind": "realm law route", "nm": "Non-Harm", "from": "game:inferno:L05", "to": "canon-law:Non-Harm", "src": "realm" },
{ "id": "realm:game:inferno:L05>canon-law:Patience", "kind": "realm law route", "nm": "Patience", "from": "game:inferno:L05", "to": "canon-law:Patience", "src": "realm" },
{ "id": "realm:game:inferno:L05>canon-law:Presence", "kind": "realm law route", "nm": "Presence", "from": "game:inferno:L05", "to": "canon-law:Presence", "src": "realm" },
{ "id": "realm:game:inferno:L05>canon-law:Responsibility", "kind": "realm law route", "nm": "Responsibility", "from": "game:inferno:L05", "to": "canon-law:Responsibility", "src": "realm" },
{ "id": "realm:game:inferno:L05>canon-law:Temperance", "kind": "realm law route", "nm": "Temperance", "from": "game:inferno:L05", "to": "canon-law:Temperance", "src": "realm" },
{ "id": "realm:game:inferno:L05>canon-law:Truth", "kind": "realm law route", "nm": "Truth", "from": "game:inferno:L05", "to": "canon-law:Truth", "src": "realm" },
{ "id": "realm:game:inferno:L05>canon-law:Unity", "kind": "realm law route", "nm": "Unity", "from": "game:inferno:L05", "to": "canon-law:Unity", "src": "realm" },
{ "id": "realm:game:inferno:L07>canon-law:Accountability", "kind": "realm law route", "nm": "Accountability", "from": "game:inferno:L07", "to": "canon-law:Accountability", "src": "realm" },
{ "id": "realm:game:inferno:L07>canon-law:Compassion", "kind": "realm law route", "nm": "Compassion", "from": "game:inferno:L07", "to": "canon-law:Compassion", "src": "realm" },
{ "id": "realm:game:inferno:L07>canon-law:Non-Harm", "kind": "realm law route", "nm": "Non-Harm", "from": "game:inferno:L07", "to": "canon-law:Non-Harm", "src": "realm" },
{ "id": "realm:game:inferno:L08>canon-law:Aesthetic Beauty", "kind": "realm law route", "nm": "Aesthetic Beauty", "from": "game:inferno:L08", "to": "canon-law:Aesthetic Beauty", "src": "realm" },
{ "id": "realm:game:inferno:L08>canon-law:Awareness", "kind": "realm law route", "nm": "Awareness", "from": "game:inferno:L08", "to": "canon-law:Awareness", "src": "realm" },
{ "id": "realm:game:inferno:L08>canon-law:Compassion", "kind": "realm law route", "nm": "Compassion", "from": "game:inferno:L08", "to": "canon-law:Compassion", "src": "realm" },
{ "id": "realm:game:inferno:L08>canon-law:Courage", "kind": "realm law route", "nm": "Courage", "from": "game:inferno:L08", "to": "canon-law:Courage", "src": "realm" },
{ "id": "realm:game:inferno:L08>canon-law:Detachment", "kind": "realm law route", "nm": "Detachment", "from": "game:inferno:L08", "to": "canon-law:Detachment", "src": "realm" },
{ "id": "realm:game:inferno:L08>canon-law:Forgiveness", "kind": "realm law route", "nm": "Forgiveness", "from": "game:inferno:L08", "to": "canon-law:Forgiveness", "src": "realm" },
{ "id": "realm:game:inferno:L08>canon-law:Generosity", "kind": "realm law route", "nm": "Generosity", "from": "game:inferno:L08", "to": "canon-law:Generosity", "src": "realm" },
{ "id": "realm:game:inferno:L08>canon-law:Humility", "kind": "realm law route", "nm": "Humility", "from": "game:inferno:L08", "to": "canon-law:Humility", "src": "realm" },
{ "id": "realm:game:inferno:L08>canon-law:Nature", "kind": "realm law route", "nm": "Nature", "from": "game:inferno:L08", "to": "canon-law:Nature", "src": "realm" },
{ "id": "realm:game:inferno:L08>canon-law:Non-Harm", "kind": "realm law route", "nm": "Non-Harm", "from": "game:inferno:L08", "to": "canon-law:Non-Harm", "src": "realm" },
{ "id": "realm:game:inferno:L08>canon-law:Presence", "kind": "realm law route", "nm": "Presence", "from": "game:inferno:L08", "to": "canon-law:Presence", "src": "realm" },
{ "id": "realm:game:inferno:L08>canon-law:Unity", "kind": "realm law route", "nm": "Unity", "from": "game:inferno:L08", "to": "canon-law:Unity", "src": "realm" },
{ "id": "realm:game:inferno:L09>canon-law:Accountability", "kind": "realm law route", "nm": "Accountability", "from": "game:inferno:L09", "to": "canon-law:Accountability", "src": "realm" },
{ "id": "realm:game:inferno:L09>canon-law:Humility", "kind": "realm law route", "nm": "Humility", "from": "game:inferno:L09", "to": "canon-law:Humility", "src": "realm" },
{ "id": "realm:game:inferno:L09>canon-law:Unity", "kind": "realm law route", "nm": "Unity", "from": "game:inferno:L09", "to": "canon-law:Unity", "src": "realm" },
{ "id": "realm:game:purgatorio:P01>canon-law:Accountability", "kind": "realm law route", "nm": "Accountability", "from": "game:purgatorio:P01", "to": "canon-law:Accountability", "src": "realm" },
{ "id": "realm:game:purgatorio:P01>canon-law:Awareness", "kind": "realm law route", "nm": "Awareness", "from": "game:purgatorio:P01", "to": "canon-law:Awareness", "src": "realm" },
{ "id": "realm:game:purgatorio:P01>canon-law:Courage", "kind": "realm law route", "nm": "Courage", "from": "game:purgatorio:P01", "to": "canon-law:Courage", "src": "realm" },
{ "id": "realm:game:purgatorio:P01>canon-law:Duty", "kind": "realm law route", "nm": "Duty", "from": "game:purgatorio:P01", "to": "canon-law:Duty", "src": "realm" },
{ "id": "realm:game:purgatorio:P01>canon-law:Generosity", "kind": "realm law route", "nm": "Generosity", "from": "game:purgatorio:P01", "to": "canon-law:Generosity", "src": "realm" },
{ "id": "realm:game:purgatorio:P01>canon-law:Humility", "kind": "realm law route", "nm": "Humility", "from": "game:purgatorio:P01", "to": "canon-law:Humility", "src": "realm" },
{ "id": "realm:game:purgatorio:P01>canon-law:Justice", "kind": "realm law route", "nm": "Justice", "from": "game:purgatorio:P01", "to": "canon-law:Justice", "src": "realm" },
{ "id": "realm:game:purgatorio:P01>canon-law:Non-Harm", "kind": "realm law route", "nm": "Non-Harm", "from": "game:purgatorio:P01", "to": "canon-law:Non-Harm", "src": "realm" },
{ "id": "realm:game:purgatorio:P01>canon-law:Patience", "kind": "realm law route", "nm": "Patience", "from": "game:purgatorio:P01", "to": "canon-law:Patience", "src": "realm" },
{ "id": "realm:game:purgatorio:P01>canon-law:Responsibility", "kind": "realm law route", "nm": "Responsibility", "from": "game:purgatorio:P01", "to": "canon-law:Responsibility", "src": "realm" },
{ "id": "realm:game:purgatorio:P01>canon-law:Transparency", "kind": "realm law route", "nm": "Transparency", "from": "game:purgatorio:P01", "to": "canon-law:Transparency", "src": "realm" },
{ "id": "realm:game:purgatorio:P01>canon-law:Truth", "kind": "realm law route", "nm": "Truth", "from": "game:purgatorio:P01", "to": "canon-law:Truth", "src": "realm" },
{ "id": "realm:game:purgatorio:P02>canon-law:Aesthetic Beauty", "kind": "realm law route", "nm": "Aesthetic Beauty", "from": "game:purgatorio:P02", "to": "canon-law:Aesthetic Beauty", "src": "realm" },
{ "id": "realm:game:purgatorio:P02>canon-law:Awareness", "kind": "realm law route", "nm": "Awareness", "from": "game:purgatorio:P02", "to": "canon-law:Awareness", "src": "realm" },
{ "id": "realm:game:purgatorio:P02>canon-law:Compassion", "kind": "realm law route", "nm": "Compassion", "from": "game:purgatorio:P02", "to": "canon-law:Compassion", "src": "realm" },
{ "id": "realm:game:purgatorio:P02>canon-law:Courage", "kind": "realm law route", "nm": "Courage", "from": "game:purgatorio:P02", "to": "canon-law:Courage", "src": "realm" },
{ "id": "realm:game:purgatorio:P02>canon-law:Detachment", "kind": "realm law route", "nm": "Detachment", "from": "game:purgatorio:P02", "to": "canon-law:Detachment", "src": "realm" },
{ "id": "realm:game:purgatorio:P02>canon-law:Forgiveness", "kind": "realm law route", "nm": "Forgiveness", "from": "game:purgatorio:P02", "to": "canon-law:Forgiveness", "src": "realm" },
{ "id": "realm:game:purgatorio:P02>canon-law:Generosity", "kind": "realm law route", "nm": "Generosity", "from": "game:purgatorio:P02", "to": "canon-law:Generosity", "src": "realm" },
{ "id": "realm:game:purgatorio:P02>canon-law:Humility", "kind": "realm law route", "nm": "Humility", "from": "game:purgatorio:P02", "to": "canon-law:Humility", "src": "realm" },
{ "id": "realm:game:purgatorio:P02>canon-law:Nature", "kind": "realm law route", "nm": "Nature", "from": "game:purgatorio:P02", "to": "canon-law:Nature", "src": "realm" },
{ "id": "realm:game:purgatorio:P02>canon-law:Non-Harm", "kind": "realm law route", "nm": "Non-Harm", "from": "game:purgatorio:P02", "to": "canon-law:Non-Harm", "src": "realm" },
{ "id": "realm:game:purgatorio:P02>canon-law:Presence", "kind": "realm law route", "nm": "Presence", "from": "game:purgatorio:P02", "to": "canon-law:Presence", "src": "realm" },
{ "id": "realm:game:purgatorio:P02>canon-law:Transparency", "kind": "realm law route", "nm": "Transparency", "from": "game:purgatorio:P02", "to": "canon-law:Transparency", "src": "realm" },
{ "id": "realm:game:purgatorio:P02>canon-law:Truth", "kind": "realm law route", "nm": "Truth", "from": "game:purgatorio:P02", "to": "canon-law:Truth", "src": "realm" },
{ "id": "realm:game:purgatorio:P02>canon-law:Unity", "kind": "realm law route", "nm": "Unity", "from": "game:purgatorio:P02", "to": "canon-law:Unity", "src": "realm" },
{ "id": "realm:game:purgatorio:P03>canon-law:Accountability", "kind": "realm law route", "nm": "Accountability", "from": "game:purgatorio:P03", "to": "canon-law:Accountability", "src": "realm" },
{ "id": "realm:game:purgatorio:P03>canon-law:Awareness", "kind": "realm law route", "nm": "Awareness", "from": "game:purgatorio:P03", "to": "canon-law:Awareness", "src": "realm" },
{ "id": "realm:game:purgatorio:P03>canon-law:Compassion", "kind": "realm law route", "nm": "Compassion", "from": "game:purgatorio:P03", "to": "canon-law:Compassion", "src": "realm" },
{ "id": "realm:game:purgatorio:P03>canon-law:Courage", "kind": "realm law route", "nm": "Courage", "from": "game:purgatorio:P03", "to": "canon-law:Courage", "src": "realm" },
{ "id": "realm:game:purgatorio:P03>canon-law:Duty", "kind": "realm law route", "nm": "Duty", "from": "game:purgatorio:P03", "to": "canon-law:Duty", "src": "realm" },
{ "id": "realm:game:purgatorio:P03>canon-law:Equanimity", "kind": "realm law route", "nm": "Equanimity", "from": "game:purgatorio:P03", "to": "canon-law:Equanimity", "src": "realm" },
{ "id": "realm:game:purgatorio:P03>canon-law:Forgiveness", "kind": "realm law route", "nm": "Forgiveness", "from": "game:purgatorio:P03", "to": "canon-law:Forgiveness", "src": "realm" },
{ "id": "realm:game:purgatorio:P03>canon-law:Generosity", "kind": "realm law route", "nm": "Generosity", "from": "game:purgatorio:P03", "to": "canon-law:Generosity", "src": "realm" },
{ "id": "realm:game:purgatorio:P03>canon-law:Non-Harm", "kind": "realm law route", "nm": "Non-Harm", "from": "game:purgatorio:P03", "to": "canon-law:Non-Harm", "src": "realm" },
{ "id": "realm:game:purgatorio:P03>canon-law:Patience", "kind": "realm law route", "nm": "Patience", "from": "game:purgatorio:P03", "to": "canon-law:Patience", "src": "realm" },
{ "id": "realm:game:purgatorio:P03>canon-law:Presence", "kind": "realm law route", "nm": "Presence", "from": "game:purgatorio:P03", "to": "canon-law:Presence", "src": "realm" },
{ "id": "realm:game:purgatorio:P03>canon-law:Unity", "kind": "realm law route", "nm": "Unity", "from": "game:purgatorio:P03", "to": "canon-law:Unity", "src": "realm" },
{ "id": "realm:game:purgatorio:P04>canon-law:Accountability", "kind": "realm law route", "nm": "Accountability", "from": "game:purgatorio:P04", "to": "canon-law:Accountability", "src": "realm" },
{ "id": "realm:game:purgatorio:P04>canon-law:Awareness", "kind": "realm law route", "nm": "Awareness", "from": "game:purgatorio:P04", "to": "canon-law:Awareness", "src": "realm" },
{ "id": "realm:game:purgatorio:P04>canon-law:Duty", "kind": "realm law route", "nm": "Duty", "from": "game:purgatorio:P04", "to": "canon-law:Duty", "src": "realm" },
{ "id": "realm:game:purgatorio:P04>canon-law:Equanimity", "kind": "realm law route", "nm": "Equanimity", "from": "game:purgatorio:P04", "to": "canon-law:Equanimity", "src": "realm" },
{ "id": "realm:game:purgatorio:P04>canon-law:Nature", "kind": "realm law route", "nm": "Nature", "from": "game:purgatorio:P04", "to": "canon-law:Nature", "src": "realm" },
{ "id": "realm:game:purgatorio:P04>canon-law:Patience", "kind": "realm law route", "nm": "Patience", "from": "game:purgatorio:P04", "to": "canon-law:Patience", "src": "realm" },
{ "id": "realm:game:purgatorio:P04>canon-law:Presence", "kind": "realm law route", "nm": "Presence", "from": "game:purgatorio:P04", "to": "canon-law:Presence", "src": "realm" },
{ "id": "realm:game:purgatorio:P04>canon-law:Responsibility", "kind": "realm law route", "nm": "Responsibility", "from": "game:purgatorio:P04", "to": "canon-law:Responsibility", "src": "realm" },
{ "id": "realm:game:purgatorio:P04>canon-law:Temperance", "kind": "realm law route", "nm": "Temperance", "from": "game:purgatorio:P04", "to": "canon-law:Temperance", "src": "realm" },
{ "id": "realm:game:purgatorio:P04>canon-law:Truth", "kind": "realm law route", "nm": "Truth", "from": "game:purgatorio:P04", "to": "canon-law:Truth", "src": "realm" },
{ "id": "realm:game:purgatorio:P05>canon-law:Accountability", "kind": "realm law route", "nm": "Accountability", "from": "game:purgatorio:P05", "to": "canon-law:Accountability", "src": "realm" },
{ "id": "realm:game:purgatorio:P05>canon-law:Duty", "kind": "realm law route", "nm": "Duty", "from": "game:purgatorio:P05", "to": "canon-law:Duty", "src": "realm" },
{ "id": "realm:game:purgatorio:P05>canon-law:Generosity", "kind": "realm law route", "nm": "Generosity", "from": "game:purgatorio:P05", "to": "canon-law:Generosity", "src": "realm" },
{ "id": "realm:game:purgatorio:P05>canon-law:Humility", "kind": "realm law route", "nm": "Humility", "from": "game:purgatorio:P05", "to": "canon-law:Humility", "src": "realm" },
{ "id": "realm:game:purgatorio:P05>canon-law:Justice", "kind": "realm law route", "nm": "Justice", "from": "game:purgatorio:P05", "to": "canon-law:Justice", "src": "realm" },
{ "id": "realm:game:purgatorio:P05>canon-law:Nature", "kind": "realm law route", "nm": "Nature", "from": "game:purgatorio:P05", "to": "canon-law:Nature", "src": "realm" },
{ "id": "realm:game:purgatorio:P05>canon-law:Responsibility", "kind": "realm law route", "nm": "Responsibility", "from": "game:purgatorio:P05", "to": "canon-law:Responsibility", "src": "realm" },
{ "id": "realm:game:purgatorio:P05>canon-law:Temperance", "kind": "realm law route", "nm": "Temperance", "from": "game:purgatorio:P05", "to": "canon-law:Temperance", "src": "realm" },
{ "id": "realm:game:purgatorio:P05>canon-law:Transparency", "kind": "realm law route", "nm": "Transparency", "from": "game:purgatorio:P05", "to": "canon-law:Transparency", "src": "realm" },
{ "id": "realm:game:purgatorio:P07>canon-law:Compassion", "kind": "realm law route", "nm": "Compassion", "from": "game:purgatorio:P07", "to": "canon-law:Compassion", "src": "realm" },
{ "id": "realm:game:purgatorio:P07>canon-law:Detachment", "kind": "realm law route", "nm": "Detachment", "from": "game:purgatorio:P07", "to": "canon-law:Detachment", "src": "realm" },
{ "id": "realm:game:purgatorio:P07>canon-law:Generosity", "kind": "realm law route", "nm": "Generosity", "from": "game:purgatorio:P07", "to": "canon-law:Generosity", "src": "realm" },
{ "id": "realm:game:purgatorio:P07>canon-law:Nature", "kind": "realm law route", "nm": "Nature", "from": "game:purgatorio:P07", "to": "canon-law:Nature", "src": "realm" },
{ "id": "realm:game:purgatorio:P07>canon-law:Non-Harm", "kind": "realm law route", "nm": "Non-Harm", "from": "game:purgatorio:P07", "to": "canon-law:Non-Harm", "src": "realm" },
{ "id": "realm:game:paradiso:PD01>canon-law:Duty", "kind": "realm law route", "nm": "Duty", "from": "game:paradiso:PD01", "to": "canon-law:Duty", "src": "realm" },
{ "id": "realm:game:paradiso:PD01>canon-law:Patience", "kind": "realm law route", "nm": "Patience", "from": "game:paradiso:PD01", "to": "canon-law:Patience", "src": "realm" },
{ "id": "realm:game:paradiso:PD01>canon-law:Responsibility", "kind": "realm law route", "nm": "Responsibility", "from": "game:paradiso:PD01", "to": "canon-law:Responsibility", "src": "realm" },
{ "id": "realm:game:paradiso:PD01>canon-law:Truth", "kind": "realm law route", "nm": "Truth", "from": "game:paradiso:PD01", "to": "canon-law:Truth", "src": "realm" },
{ "id": "realm:game:paradiso:PD02>canon-law:Duty", "kind": "realm law route", "nm": "Duty", "from": "game:paradiso:PD02", "to": "canon-law:Duty", "src": "realm" },
{ "id": "realm:game:paradiso:PD02>canon-law:Generosity", "kind": "realm law route", "nm": "Generosity", "from": "game:paradiso:PD02", "to": "canon-law:Generosity", "src": "realm" },
{ "id": "realm:game:paradiso:PD02>canon-law:Humility", "kind": "realm law route", "nm": "Humility", "from": "game:paradiso:PD02", "to": "canon-law:Humility", "src": "realm" },
{ "id": "realm:game:paradiso:PD02>canon-law:Transparency", "kind": "realm law route", "nm": "Transparency", "from": "game:paradiso:PD02", "to": "canon-law:Transparency", "src": "realm" },
{ "id": "realm:game:paradiso:PD03>canon-law:Compassion", "kind": "realm law route", "nm": "Compassion", "from": "game:paradiso:PD03", "to": "canon-law:Compassion", "src": "realm" },
{ "id": "realm:game:paradiso:PD03>canon-law:Detachment", "kind": "realm law route", "nm": "Detachment", "from": "game:paradiso:PD03", "to": "canon-law:Detachment", "src": "realm" },
{ "id": "realm:game:paradiso:PD03>canon-law:Generosity", "kind": "realm law route", "nm": "Generosity", "from": "game:paradiso:PD03", "to": "canon-law:Generosity", "src": "realm" },
{ "id": "realm:game:paradiso:PD03>canon-law:Nature", "kind": "realm law route", "nm": "Nature", "from": "game:paradiso:PD03", "to": "canon-law:Nature", "src": "realm" },
{ "id": "realm:game:paradiso:PD03>canon-law:Non-Harm", "kind": "realm law route", "nm": "Non-Harm", "from": "game:paradiso:PD03", "to": "canon-law:Non-Harm", "src": "realm" },
{ "id": "realm:game:paradiso:PD04>canon-law:Awareness", "kind": "realm law route", "nm": "Awareness", "from": "game:paradiso:PD04", "to": "canon-law:Awareness", "src": "realm" },
{ "id": "realm:game:paradiso:PD04>canon-law:Humility", "kind": "realm law route", "nm": "Humility", "from": "game:paradiso:PD04", "to": "canon-law:Humility", "src": "realm" },
{ "id": "realm:game:paradiso:PD04>canon-law:Transparency", "kind": "realm law route", "nm": "Transparency", "from": "game:paradiso:PD04", "to": "canon-law:Transparency", "src": "realm" },
{ "id": "realm:game:paradiso:PD04>canon-law:Truth", "kind": "realm law route", "nm": "Truth", "from": "game:paradiso:PD04", "to": "canon-law:Truth", "src": "realm" },
{ "id": "realm:game:paradiso:PD05>canon-law:Accountability", "kind": "realm law route", "nm": "Accountability", "from": "game:paradiso:PD05", "to": "canon-law:Accountability", "src": "realm" },
{ "id": "realm:game:paradiso:PD05>canon-law:Courage", "kind": "realm law route", "nm": "Courage", "from": "game:paradiso:PD05", "to": "canon-law:Courage", "src": "realm" },
{ "id": "realm:game:paradiso:PD05>canon-law:Duty", "kind": "realm law route", "nm": "Duty", "from": "game:paradiso:PD05", "to": "canon-law:Duty", "src": "realm" },
{ "id": "realm:game:paradiso:PD05>canon-law:Non-Harm", "kind": "realm law route", "nm": "Non-Harm", "from": "game:paradiso:PD05", "to": "canon-law:Non-Harm", "src": "realm" },
{ "id": "realm:game:paradiso:PD06>canon-law:Accountability", "kind": "realm law route", "nm": "Accountability", "from": "game:paradiso:PD06", "to": "canon-law:Accountability", "src": "realm" },
{ "id": "realm:game:paradiso:PD06>canon-law:Justice", "kind": "realm law route", "nm": "Justice", "from": "game:paradiso:PD06", "to": "canon-law:Justice", "src": "realm" },
{ "id": "realm:game:paradiso:PD06>canon-law:Responsibility", "kind": "realm law route", "nm": "Responsibility", "from": "game:paradiso:PD06", "to": "canon-law:Responsibility", "src": "realm" },
{ "id": "realm:game:paradiso:PD06>canon-law:Transparency", "kind": "realm law route", "nm": "Transparency", "from": "game:paradiso:PD06", "to": "canon-law:Transparency", "src": "realm" },
{ "id": "realm:game:paradiso:PD07>canon-law:Awareness", "kind": "realm law route", "nm": "Awareness", "from": "game:paradiso:PD07", "to": "canon-law:Awareness", "src": "realm" },
{ "id": "realm:game:paradiso:PD07>canon-law:Equanimity", "kind": "realm law route", "nm": "Equanimity", "from": "game:paradiso:PD07", "to": "canon-law:Equanimity", "src": "realm" },
{ "id": "realm:game:paradiso:PD07>canon-law:Patience", "kind": "realm law route", "nm": "Patience", "from": "game:paradiso:PD07", "to": "canon-law:Patience", "src": "realm" },
{ "id": "realm:game:paradiso:PD07>canon-law:Presence", "kind": "realm law route", "nm": "Presence", "from": "game:paradiso:PD07", "to": "canon-law:Presence", "src": "realm" },
{ "id": "realm:game:paradiso:PD08>canon-law:Compassion", "kind": "realm law route", "nm": "Compassion", "from": "game:paradiso:PD08", "to": "canon-law:Compassion", "src": "realm" },
{ "id": "realm:game:paradiso:PD08>canon-law:Courage", "kind": "realm law route", "nm": "Courage", "from": "game:paradiso:PD08", "to": "canon-law:Courage", "src": "realm" },
{ "id": "realm:game:paradiso:PD08>canon-law:Forgiveness", "kind": "realm law route", "nm": "Forgiveness", "from": "game:paradiso:PD08", "to": "canon-law:Forgiveness", "src": "realm" },
{ "id": "realm:game:paradiso:PD08>canon-law:Generosity", "kind": "realm law route", "nm": "Generosity", "from": "game:paradiso:PD08", "to": "canon-law:Generosity", "src": "realm" },
{ "id": "realm:game:paradiso:PD08>canon-law:Unity", "kind": "realm law route", "nm": "Unity", "from": "game:paradiso:PD08", "to": "canon-law:Unity", "src": "realm" },
{ "id": "realm:game:paradiso:PD09>canon-law:Accountability", "kind": "realm law route", "nm": "Accountability", "from": "game:paradiso:PD09", "to": "canon-law:Accountability", "src": "realm" },
{ "id": "realm:game:paradiso:PD09>canon-law:Nature", "kind": "realm law route", "nm": "Nature", "from": "game:paradiso:PD09", "to": "canon-law:Nature", "src": "realm" },
{ "id": "realm:game:paradiso:PD09>canon-law:Responsibility", "kind": "realm law route", "nm": "Responsibility", "from": "game:paradiso:PD09", "to": "canon-law:Responsibility", "src": "realm" },
{ "id": "realm:game:paradiso:PD09>canon-law:Temperance", "kind": "realm law route", "nm": "Temperance", "from": "game:paradiso:PD09", "to": "canon-law:Temperance", "src": "realm" },
{ "id": "realm:game:paradiso:PD10>canon-law:Aesthetic Beauty", "kind": "realm law route", "nm": "Aesthetic Beauty", "from": "game:paradiso:PD10", "to": "canon-law:Aesthetic Beauty", "src": "realm" },
{ "id": "realm:game:paradiso:PD10>canon-law:Compassion", "kind": "realm law route", "nm": "Compassion", "from": "game:paradiso:PD10", "to": "canon-law:Compassion", "src": "realm" },
{ "id": "realm:game:paradiso:PD10>canon-law:Detachment", "kind": "realm law route", "nm": "Detachment", "from": "game:paradiso:PD10", "to": "canon-law:Detachment", "src": "realm" },
{ "id": "realm:game:paradiso:PD10>canon-law:Forgiveness", "kind": "realm law route", "nm": "Forgiveness", "from": "game:paradiso:PD10", "to": "canon-law:Forgiveness", "src": "realm" },
{ "id": "realm:game:paradiso:PD10>canon-law:Presence", "kind": "realm law route", "nm": "Presence", "from": "game:paradiso:PD10", "to": "canon-law:Presence", "src": "realm" },
{ "id": "realm:game:paradiso:PD10>canon-law:Unity", "kind": "realm law route", "nm": "Unity", "from": "game:paradiso:PD10", "to": "canon-law:Unity", "src": "realm" }
];
var XW_RESEARCH = (typeof XW_CANON !== 'undefined' ? XW_CANON : []).map(function (r) {
return Object.assign({ seat: null, recipe: null, gate: { kind: 'none' }, status: 'approved' }, r, { src: (typeof XW_CANON_SRC !== 'undefined' && XW_CANON_SRC[r.src]) || r.src });
});
function xwSabId(key) { return 'ch:sab:' + String(key).replace(/\s+/g, '_'); }
function xwFetterId(f) { return 'ch:cf:' + f; }
function xwStationId(k) { return 'ch:st:' + k; }
function xwStationKeys() {
var same = (typeof BECOMING_SAME === 'object' && BECOMING_SAME) || {};
return Object.keys(POLE_UNLOCK).filter(function (k) { return !same[k]; });
}
function xwRecipeIds(k) {
var R = (typeof recipeOf === 'function') ? recipeOf(k) : null;
return R ? R.rituals.map(function (x) { return x.id; }) : null;
}
function xwRows() {
var out = [], same = (typeof BECOMING_SAME === 'object' && BECOMING_SAME) || {};
xwStationKeys().forEach(function (k) {
out.push({ id: xwStationId(k), label: 'challenge', kind: 'station', nm: climbNameOf(k),
seat: compassClimbSeat(k), recipe: xwRecipeIds(k), gate: { kind: 'cq', at: POLE_UNLOCK[k] },
src: 'POLE_UNLOCK.' + k });
});
Object.keys(same).forEach(function (k) {
if (!Object.prototype.hasOwnProperty.call(POLE_UNLOCK, k))
return;
out.push({ id: 'st:' + k, label: 'alias', kind: 'station', of: xwStationId(same[k]), nm: climbNameOf(k),
seat: compassClimbSeat(k), recipe: xwRecipeIds(k), gate: { kind: 'cq', at: POLE_UNLOCK[k] },
src: 'BECOMING_SAME.' + k });
});
SI.forEach(function (s) {
var t = LAW_TEACHER[s.nm];
if (!t)
return;
var bd = compassBandOf(s.b);
out.push({ id: 'law:' + s.nm, label: 'alias', kind: 'law', of: xwStationId(t), nm: s.nm, seat: s.b,
recipe: xwRecipeIds(t), gate: { kind: 'cq', at: bd ? bd.lo : null }, src: 'LAW_TEACHER.' + s.nm });
});
BANDS.forEach(function (b) {
var of = xwStationKeys().filter(function (k) { return compassTurnOf(k) === b; })
.map(xwStationId);
out.push({ id: 'seal:' + b, label: 'legacy mark', kind: 'seal', nm: b + ' seal', seat: b, recipe: null,
gate: { kind: 'seal', of: of }, src: 'clSvg band seal' });
});
out.push({ id: 'seal:all', label: 'legacy mark', kind: 'seal', nm: 'Seven seals', seat: null, recipe: null,
gate: { kind: 'seals', of: BANDS.map(function (b) { return 'seal:' + b; }) }, src: 'the seven band seals' });
if (typeof SABDEF !== 'undefined')
Object.keys(SABDEF).forEach(function (k) {
out.push({ id: xwSabId(k), label: 'challenge', kind: 'saboteur', nm: k, seat: null, recipe: null,
gate: { kind: 'days' }, src: 'SABDEF.' + k, code: SABDEF[k].c });
});
if (typeof CHALLENGE !== 'undefined')
Object.keys(CHALLENGE).forEach(function (f) {
out.push({ id: xwFetterId(f), label: 'challenge', kind: 'fetter', nm: f, seat: null, recipe: null,
gate: { kind: 'days' }, src: 'CHALLENGE.' + f });
});
if (typeof MARKS !== 'undefined')
MARKS.forEach(function (m) {
out.push({ id: 'mark:' + m.k, label: 'legacy mark', kind: 'mark', nm: m.nm, seat: m.b, recipe: null,
gate: { kind: 'test' }, src: 'MARKS.' + m.k, fam: m.fam });
});
XW_RESEARCH.forEach(function (r) { out.push(Object.assign({}, r, { label: 'research only' })); });
return out;
}
function xwOf(id) {
if (typeof id !== 'string')
return null;
var rows = xwRows();
for (var i = 0; i < rows.length; i++)
if (rows[i].id === id)
return rows[i];
return null;
}
function xwIsChallenge(id) { var r = xwOf(id); return !!(r && r.label === 'challenge'); }
const QZ_ITEMS = [
{ id: 'L01', kind: 'L', nm: 'Truth', rev: 0, lines: {
left: ['Your boss asks what went wrong, and the true answer is awkward. Saying it could look pretty bad. How often do you tell it straight?',
'Your boss asks what went wrong. The truth looks bad. How often do you tell it straight?'],
right: ['Your boss asks what went wrong, and the true answer is awkward. No one else could ever check your story... How often do you tell it straight?',
'Your boss asks what went wrong. No one could ever check. How often do you tell it straight?'],
neutral: ['Your boss asks what went wrong, and the true answer is awkward. You\'re both holding coffee by the printer. How often do you tell it straight?',
'Your boss asks what went wrong. You\'re both holding coffee. How often do you tell it straight?']
} },
{ id: 'L02', kind: 'L', nm: 'Transparency', rev: 0, lines: {
left: ['A friend asks how you are, and it\'s been rough. You\'re late, and the truth takes a while. How often do you say how you really are?',
'A friend asks how you\'ve been. You\'re already running late. How often do you say how you really are?'],
right: ['A friend asks how you are, and it\'s been rough. A quick thumbs-up would fool them. How often do you say how you really are?',
'A friend asks how you\'ve been. A thumbs-up would fool them. How often do you say how you really are?'],
neutral: ['A friend asks how you are, and it\'s been rough. You\'re both waiting for the same bus. How often do you say how you really are?',
'A friend asks how you\'ve been. You\'re both at the bus stop. How often do you say how you really are?']
} },
{ id: 'L03', kind: 'L', nm: 'Justice', rev: 0, lines: {
left: ['You\'re getting thanked for something a coworker actually did. Speaking up means losing the gold star. How often do you say it was them?',
'You got your coworker\'s thank-you. You\'d lose the gold star. How often do you say it was them?'],
right: ['You\'re getting thanked for something a coworker actually did. They\'re off today and won\'t ever hear. How often do you say it was them?',
'You got your coworker\'s thank-you. They\'ll never hear about it. How often do you say it was them?'],
neutral: ['You\'re getting thanked for something a coworker actually did. The whole team\'s there, eating bagels. How often do you say it was them?',
'You got your coworker\'s thank-you. The team\'s eating bagels. How often do you say it was them?']
} },
{ id: 'L04', kind: 'L', nm: 'Unity', rev: 0, lines: {
left: ['You see a stranger\'s car spinning its wheels in the snow. Helping means running late. How often do you stop and push?',
'You see a stranger\'s car stuck. Helping means running late. How often do you stop and push?'],
right: ['You see a stranger\'s car spinning its wheels in the snow. No one else is around to see you pass. How often do you stop and push?',
'You see a stranger\'s car stuck. No one would see you pass. How often do you stop and push?'],
neutral: ['You see a stranger\'s car spinning its wheels in the snow. You\'re walking home with a bag of groceries. How often do you stop and push?',
'You see a stranger\'s car stuck. You\'ve got your groceries. How often do you stop and push?']
} },
{ id: 'L05', kind: 'L', nm: 'Awareness', rev: 0, lines: {
left: ['It\'s late, you\'re in bed, and your phone\'s still going. Stopping now means missing the good part. How often do you put it down?',
'You\'re up late on your phone. You\'d miss the good part. How often do you put it down?'],
right: ['It\'s late, you\'re in bed, and your phone\'s still going. Everyone else is asleep and none the wiser... How often do you put it down?',
'You\'re up late on your phone. Everyone else is asleep. How often do you put it down?'],
neutral: ['It\'s late, you\'re in bed, and your phone\'s still going. Your charger\'s plugged in right by the pillow. How often do you put it down?',
'You\'re up late on your phone. Your charger\'s by the pillow. How often do you put it down?']
} },
{ id: 'L06', kind: 'L', nm: 'Nature', rev: 0, lines: {
left: ['You had the whole day planned, and then it pours. You already paid for the tickets. How often do you just go with it?',
'Your plans just got rained out. You already paid. How often do you just go with it?'],
right: ['You had the whole day planned, and then it pours. Nobody\'s around to see you sulk... How often do you just go with it?',
'Your plans just got rained out. Nobody would see you sulk. How often do you just go with it?'],
neutral: ['You had the whole day planned, and then it pours. Your shoes were already on by the door. How often do you just go with it?',
'Your plans just got rained out. Your shoes were already on. How often do you just go with it?']
} },
{ id: 'L07', kind: 'L', nm: 'Presence', rev: 0, lines: {
left: ['Your friend\'s telling you something hard, and your phone keeps buzzing. Those buzzes could be plans you\'re missing. How often does your phone stay down?',
'Your friend\'s opening up, phone buzzing. You might miss some plans. How often does your phone stay down?'],
right: ['Your friend\'s telling you something hard, and your phone keeps buzzing. They\'re looking away and wouldn\'t catch you peeking. How often does your phone stay down?',
'Your friend\'s opening up, phone buzzing. They wouldn\'t catch you peeking. How often does your phone stay down?'],
neutral: ['Your friend\'s telling you something hard, and your phone keeps buzzing. You\'re both on the couch with a bag of chips. How often does your phone stay down?',
'Your friend\'s opening up, phone buzzing. You\'ve got chips on the couch. How often does your phone stay down?']
} },
{ id: 'L08', kind: 'L', nm: 'Humility', rev: 1, lines: {
left: ['You\'re mid-argument and sure you\'re right. Being wrong here would be pretty awkward. How often do you dig in without checking?',
'You\'re sure you\'re right. Being wrong would sting. How often do you dig in without checking?'],
right: ['You\'re mid-argument and totally sure you\'re right. Nobody else is around to fact-check you. How often do you dig in without checking?',
'You\'re sure you\'re right. Nobody can fact-check you. How often do you dig in without checking?'],
neutral: ['You\'re mid-argument and totally sure you\'re right. It\'s about who left the milk out. How often do you dig in without checking?',
'You\'re sure you\'re right. It\'s about the milk. How often do you dig in without checking?']
} },
{ id: 'L09', kind: 'L', nm: 'Equanimity', rev: 0, lines: {
left: ['You\'re on the road, and someone swerves right in front of you. Now you\'re stuck behind them and running late. How often do you shrug it off?',
'Someone cuts you off in traffic. Now you\'re running late. How often do you shrug it off?'],
right: ['You\'re on the road, and someone swerves right in front of you. The windows are up, so nobody would hear a thing. How often do you shrug it off?',
'Someone cuts you off in traffic. Nobody would hear you yell. How often do you shrug it off?'],
neutral: ['You\'re on the road, and someone swerves right in front of you. Your favorite song\'s on. How often do you shrug it off?',
'Someone cuts you off in traffic. Your song\'s on. How often do you shrug it off?']
} },
{ id: 'L10', kind: 'L', nm: 'Compassion', rev: 0, lines: {
left: ['Someone you can\'t stand at work is having a rough week. Being nice would eat up your lunch break. How often are you kind to them?',
'Your least favorite person is having a bad week. Kindness costs your lunch break. How often are you kind to them?'],
right: ['Someone you can\'t stand at work is having a rough week. It could stay a secret. How often are you kind to them?',
'Your least favorite person is having a bad week. It could stay secret. How often are you kind to them?'],
neutral: ['Someone you can\'t stand at work is having a rough week. You\'re both filling water bottles at the sink. How often are you kind to them?',
'Your least favorite person is having a bad week. You\'re both at the sink. How often are you kind to them?']
} },
{ id: 'L11', kind: 'L', nm: 'Forgiveness', rev: 0, lines: {
left: ['Your friend promised to show up... and didn\'t. So now the whole job is yours. How often are you cool with them by tomorrow?',
'Your friend really lets you down. Now the whole job is yours. How often are you cool with them by tomorrow?'],
right: ['Your friend promised to show up... and didn\'t. They have no clue you even noticed. How often are you cool with them by tomorrow?',
'Your friend really lets you down. They don\'t know you noticed. How often are you cool with them by tomorrow?'],
neutral: ['Your friend promised to show up... and didn\'t. Your snacks are already out on the table. How often are you cool with them by tomorrow?',
'Your friend really lets you down. Your snacks are out. How often are you cool with them by tomorrow?']
} },
{ id: 'L12', kind: 'L', nm: 'Generosity', rev: 0, lines: {
left: ['As you leave a shop, a stranger asks for a few bucks. It\'s the money you saved for a treat. How often do you hand it over?',
'A stranger asks you for a few bucks. It\'s your treat money. How often do you hand it over?'],
right: ['As you leave a shop, a stranger asks for a few bucks. No one you know is anywhere nearby. How often do you hand it over?',
'A stranger asks you for a few bucks. No one you know is around. How often do you hand it over?'],
neutral: ['As you leave a shop, a stranger asks for a few bucks. There\'s change in your hand from buying gum. How often do you hand it over?',
'A stranger asks you for a few bucks. You\'ve got gum change. How often do you hand it over?']
} },
{ id: 'L13', kind: 'L', nm: 'Aesthetic Beauty', rev: 0, lines: {
left: ['You just finished a job, and honestly... it\'s kind of sloppy. Redoing it means giving up your evening. How often do you do it over?',
'You finished, but it\'s sloppy. Redoing it eats your evening. How often do you do it over?'],
right: ['You just finished a job, and honestly, it\'s kind of sloppy. No one would ever spot the sloppy bits. How often do you do it over?',
'You finished, but it\'s sloppy. No one would ever notice. How often do you do it over?'],
neutral: ['You just finished a job, and honestly, it\'s kind of sloppy. Your jacket\'s on the chair and the radio\'s on. How often do you do it over?',
'You finished, but it\'s sloppy. Your radio\'s still on. How often do you do it over?']
} },
{ id: 'L14', kind: 'L', nm: 'Courage', rev: 0, lines: {
left: ['You\'ve got an awkward talk you keep putting off. Bringing it up could make things weird for a while. How often do you start it?',
'You owe someone a hard talk. It could get weird. How often do you start it?'],
right: ['You\'ve got an awkward talk you keep putting off. If you skip it... no one will ever know. How often do you start it?',
'You owe someone a hard talk. Skip it and no one knows. How often do you start it?'],
neutral: ['You\'ve got an awkward talk you keep putting off. They\'re right there, making a sandwich. How often do you start it?',
'You owe someone a hard talk. They\'re making a sandwich. How often do you start it?']
} },
{ id: 'L15', kind: 'L', nm: 'Duty', rev: 0, lines: {
left: ['You spot two little kids going at it on the sidewalk. Stopping means missing your bus. How often do you step in?',
'You see two kids fighting. Stopping means missing your bus. How often do you step in?'],
right: ['You spot two little kids going at it on the sidewalk. There\'s no one else around to see what you do. How often do you step in?',
'You see two kids fighting. No one else is watching. How often do you step in?'],
neutral: ['You spot two little kids going at it on the sidewalk. You\'ve got the dog on a leash. How often do you step in?',
'You see two kids fighting. You\'ve got the dog with you. How often do you step in?']
} },
{ id: 'L16', kind: 'L', nm: 'Responsibility', rev: 0, lines: {
left: ['Your team project flops, and part of that is on you. Saying so could cost you the next big one. How often do you say which part was yours?',
'Your project flopped, partly you. It could cost you. How often do you say which part was yours?'],
right: ['Your team project flops, and part of that is on you. Nobody can tell which part was whose. How often do you say which part was yours?',
'Your project flopped, partly you. Nobody can tell who did what. How often do you say which part was yours?'],
neutral: ['Your team project flops, and part of that is on you. Everyone\'s at the table with their laptops open. How often do you say which part was yours?',
'Your project flopped, partly you. Laptops are open around you. How often do you say which part was yours?']
} },
{ id: 'L17', kind: 'L', nm: 'Accountability', rev: 0, lines: {
left: ['You\'re at work and you realize you messed something up. Telling someone means staying late to fix it. How often do you tell someone?',
'You just goofed at work. Telling means staying late. How often do you tell someone?'],
right: ['You\'re at work and you realize you messed something up. You could quietly patch it and no one would know. How often do you tell someone?',
'You just goofed at work. No one would ever know. How often do you tell someone?'],
neutral: ['You\'re at work and you realize you messed something up. Your half a sandwich is sitting by the keyboard. How often do you tell someone?',
'You just goofed at work. Your sandwich is right there. How often do you tell someone?']
} },
{ id: 'L18', kind: 'L', nm: 'Temperance', rev: 1, lines: {
left: ['You clean your plate, and there\'s plenty more on the stove. Those leftovers were going to be tomorrow\'s lunch. How often do you go back for seconds?',
'Your plate\'s clean, pot\'s still full. That\'s tomorrow\'s lunch. How often do you go back for seconds?'],
right: ['You clean your plate, and there\'s plenty more on the stove. Everyone\'s left the kitchen... How often do you go back for seconds?',
'Your plate\'s clean, pot\'s still full. The kitchen\'s all yours. How often do you go back for seconds?'],
neutral: ['You clean your plate, and there\'s plenty more on the stove. Your cousin\'s telling a story across the table. How often do you go back for seconds?',
'Your plate\'s clean, pot\'s still full. Your cousin\'s still talking. How often do you go back for seconds?']
} },
{ id: 'L19', kind: 'L', nm: 'Detachment', rev: 1, lines: {
left: ['You gave something your all, and it still didn\'t go your way. There\'s a super early alarm tomorrow. How often do you lie awake thinking about it?',
'Your hard work didn\'t pay off. The alarm\'s set super early. How often do you lie awake thinking about it?'],
right: ['You gave something your all, and it still didn\'t go your way. To everyone else, you seem totally fine. How often do you lie awake thinking about it?',
'Your hard work didn\'t pay off. It doesn\'t show one bit. How often do you lie awake thinking about it?'],
neutral: ['You gave something your all, and it still didn\'t go your way. Your pajamas are on and the lamp\'s off. How often do you lie awake thinking about it?',
'Your hard work didn\'t pay off. Your lamp\'s off. How often do you lie awake thinking about it?']
} },
{ id: 'L20', kind: 'L', nm: 'Non-Harm', rev: 1, lines: {
left: ['You\'re behind at work and could skip a step. The next person gets stuck, and doing it right means no lunch. How often do you skip it?',
'You could skip a step at work. Someone else gets stuck, but you\'d get lunch. How often do you skip it?'],
right: ['You\'re behind at work and could skip a step. The next person gets stuck, and nobody would trace it to you. How often do you skip it?',
'You could skip a step at work. Someone else gets stuck, and nobody would know. How often do you skip it?'],
neutral: ['You\'re behind at work and could skip a step. The next person gets stuck, while your coffee goes cold. How often do you skip it?',
'You could skip a step at work. Someone else gets stuck with it. How often do you skip it?']
} },
{ id: 'L21', kind: 'L', nm: 'Patience', rev: 0, lines: {
left: ['You\'re in a checkout line that\'s barely crawling. Your ice cream is melting. How often do you wait without a fuss?',
'You\'re stuck in a slow line. Your ice cream\'s melting. How often do you wait without a fuss?'],
right: ['You\'re in a checkout line that\'s barely crawling. You don\'t know a soul in there. How often do you wait without a fuss?',
'You\'re stuck in a slow line. You don\'t know a soul. How often do you wait without a fuss?'],
neutral: ['You\'re in a checkout line that\'s barely crawling. You\'re holding milk and a box of cereal. How often do you wait without a fuss?',
'You\'re stuck in a slow line. You\'re holding the milk. How often do you wait without a fuss?']
} },
{ id: 'A01', kind: 'A', nm: 'Warrior', rev: 0, lines: {
left: ['Your group chat blows up because someone needs help. Jumping in could eat your night. How much is it like you to jump in first, think later?',
'Your group chat has an emergency. It could eat your night. How much is it like you to jump in first, think later?'],
right: ['Your group chat blows up because someone needs help. Nobody would know you helped. How much is it like you to jump in first, think later?',
'Your group chat has an emergency. No one would know it was you. How much is it like you to jump in first, think later?'],
neutral: ['Your group chat blows up because someone needs help. It\'s about who\'s got a ride to practice. How much is it like you to jump in first, think later?',
'Your group chat has an emergency. Someone needs a ride. How much is it like you to jump in first, think later?']
} },
{ id: 'A02', kind: 'A', nm: 'Sage', rev: 0, lines: {
left: ['You hear a wild story about someone you know. Waiting means missing your turn to weigh in. How much is it like you to check first?',
'You hear some juicy news. Waiting costs you your say. How much is it like you to check first?'],
right: ['You hear a wild story about someone you know. Nobody would know if you just believed it. How much is it like you to check first?',
'You hear some juicy news. Nobody\'s checking on you. How much is it like you to check first?'],
neutral: ['You hear a wild story about someone you know. Your friend\'s telling it over a plate of fries. How much is it like you to check first?',
'You hear some juicy news. It comes with fries. How much is it like you to check first?']
} },
{ id: 'A03', kind: 'A', nm: 'Rebel', rev: 0, lines: {
left: ['You run into a rule that makes zero sense to you. Pushing back could get you on someone\'s bad side. How much is pushing back on it like you?',
'You hit a silly rule. Pushing back could cost you. How much is pushing back on it like you?'],
right: ['You run into a rule that makes zero sense to you. You could quietly break it and never get caught. How much is pushing back on it like you?',
'You hit a silly rule. You\'d never get caught. How much is pushing back on it like you?'],
neutral: ['You run into a rule that makes zero sense to you. The sign\'s taped up right by the door. How much is pushing back on it like you?',
'You hit a silly rule. There\'s a sign by the door. How much is pushing back on it like you?']
} },
{ id: 'A04', kind: 'A', nm: 'Caregiver', rev: 0, lines: {
left: ['You\'ve got plans, and then a friend texts that they need a hand. Going means missing something you really wanted. How much is dropping your plans like you?',
'Your friend needs a hand. You\'d miss something fun. How much is dropping your plans like you?'],
right: ['You\'ve got plans, and then a friend texts that they need a hand. No one would hear that you skipped it. How much is dropping your plans like you?',
'Your friend needs a hand. No one else would know. How much is dropping your plans like you?'],
neutral: ['You\'ve got plans, and then a friend texts that they need a hand. Your plan was laundry and a show. How much is dropping your plans like you?',
'Your friend needs a hand. Your plan was laundry. How much is dropping your plans like you?']
} },
{ id: 'A05', kind: 'A', nm: 'Creator', rev: 0, lines: {
left: ['You wish something existed, and it just doesn\'t. Making it would eat your whole weekend. How much is building it yourself like you?',
'You need a thing nobody\'s made. It\'d eat your weekend. How much is building it yourself like you?'],
right: ['You wish something existed, and it just doesn\'t. You might never show it to anyone. How much is building it yourself like you?',
'You need a thing nobody\'s made. No one would ever see it. How much is building it yourself like you?'],
neutral: ['You wish something existed, and it just doesn\'t. You\'re standing there with your hands full. How much is building it yourself like you?',
'You need a thing nobody\'s made. Your hands are full. How much is building it yourself like you?']
} },
{ id: 'A06', kind: 'A', nm: 'Magician', rev: 0, lines: {
left: ['At your place, the same problem keeps popping up. Really fixing it would take up your Saturday. How much is changing the whole setup like you?',
'Your same old problem is back. The real fix takes all Saturday. How much is changing the whole setup like you?'],
right: ['At your place, the same problem keeps popping up. No one would ever know you fixed it. How much is changing the whole setup like you?',
'Your same old problem is back. No one would know it was you. How much is changing the whole setup like you?'],
neutral: ['At your place, the same problem keeps popping up. You\'ve got a toothbrush in your mouth when it happens. How much is changing the whole setup like you?',
'Your same old problem is back. You\'re holding a toothbrush. How much is changing the whole setup like you?']
} },
{ id: 'A07', kind: 'A', nm: 'Ruler', rev: 0, lines: {
left: ['You\'re with a group, and nobody can decide what to do. If your plan flops, they\'ll blame you. How much is taking charge like you?',
'Your group can\'t decide anything. A flop would be on you. How much is taking charge like you?'],
right: ['You\'re with a group, and nobody can decide what to do. You could steer it so smoothly nobody notices. How much is taking charge like you?',
'Your group can\'t decide anything. You could steer it secretly. How much is taking charge like you?'],
neutral: ['You\'re with a group, and nobody can decide what to do. Your friends are sitting on the curb with their phones. How much is taking charge like you?',
'Your group can\'t decide anything. Everyone\'s on their phones. How much is taking charge like you?']
} },
{ id: 'A08', kind: 'A', nm: 'Explorer', rev: 0, lines: {
left: ['You know your way home, but one street is brand new to you. Trying it might mean running late. How much is taking the new way like you?',
'You spot a street you\'ve never tried. It might mean running late. How much is taking the new way like you?'],
right: ['You know your way home, but one street is brand new to you. Nobody would know which way you went. How much is taking the new way like you?',
'You spot a street you\'ve never tried. Nobody would ever know. How much is taking the new way like you?'],
neutral: ['You know your way home, but one street is brand new to you. You\'ve got your headphones on. How much is taking the new way like you?',
'You spot a street you\'ve never tried. Your headphones are on. How much is taking the new way like you?']
} },
{ id: 'A09', kind: 'A', nm: 'Lover', rev: 0, lines: {
left: ['You really care about someone, and you haven\'t said it lately. Saying it could get super awkward. How much is telling them like you?',
'Your favorite person\'s right there. It could get awkward. How much is telling them like you?'],
right: ['You really care about someone, and you haven\'t said it lately. It\'d stay just between you two. How much is telling them like you?',
'Your favorite person\'s right there. It\'d stay between you two. How much is telling them like you?'],
neutral: ['You really care about someone, and you haven\'t said it lately. They\'re right next to you, folding towels. How much is telling them like you?',
'Your favorite person\'s right there. They\'re folding towels. How much is telling them like you?']
} },
{ id: 'A10', kind: 'A', nm: 'Jester', rev: 0, lines: {
left: ['You\'re in a room that\'s gone painfully quiet. If the joke flops, that\'s on you. How much is cracking a joke like you?',
'Your whole table just went quiet. A flop would sting. How much is cracking a joke like you?'],
right: ['You\'re in a room that\'s gone painfully quiet. Only one sleepy person would even hear it. How much is cracking a joke like you?',
'Your whole table just went quiet. Barely anyone would hear. How much is cracking a joke like you?'],
neutral: ['You\'re in a room that\'s gone painfully quiet. Someone\'s stirring coffee, and that\'s the only sound. How much is cracking a joke like you?',
'Your whole table just went quiet. You can hear a spoon. How much is cracking a joke like you?']
} },
{ id: 'A11', kind: 'A', nm: 'Everyman', rev: 0, lines: {
left: ['Your friends pick a plan that isn\'t your favorite. Going along means missing what you wanted. How much is going along with them like you?',
'Your friends pick a so-so plan. You\'d miss your pick. How much is going along with them like you?'],
right: ['Your friends pick a plan that isn\'t your favorite. They\'d never guess you wanted something else. How much is going along with them like you?',
'Your friends pick a so-so plan. They\'d never guess. How much is going along with them like you?'],
neutral: ['Your friends pick a plan that isn\'t your favorite. Your shoes are on and everyone\'s by the door. How much is going along with them like you?',
'Your friends pick a so-so plan. Everyone\'s by the door. How much is going along with them like you?']
} },
{ id: 'A12', kind: 'A', nm: 'Innocent', rev: 0, lines: {
left: ['Someone tells you something, and you could double-check it on your phone. If it\'s wrong, you lose some money. How much is just believing them like you?',
'You could double-check what someone said. Being wrong costs you money. How much is just believing them like you?'],
right: ['Someone tells you something, and you could double-check it on your phone. Nobody would know whether you looked. How much is just believing them like you?',
'You could double-check what someone said. Nobody would see you check. How much is just believing them like you?'],
neutral: ['Someone tells you something, and you could double-check it on your phone. Your friend says it while tying a shoe. How much is just believing them like you?',
'You could double-check what someone said. Your friend\'s tying a shoe. How much is just believing them like you?']
} },
{ id: 'E01', kind: 'E', nm: 'Fear', rev: 0, lines: {
body: ['As a kid, you got lost for a minute by the cereal aisle. How big did that feel?',
'As a kid, you got lost in a store. How big did that feel?'],
act: ['As a kid, you got lost for a minute by the cereal aisle. How badly did you want to run and look?',
'As a kid, you got lost in a store. How badly did you want to run and look?'],
stays: ['As a kid, you got lost for a minute by the cereal aisle. How long did it stick with you?',
'As a kid, you got lost in a store. How long did it stick with you?']
} },
{ id: 'E02', kind: 'E', nm: 'Anger', rev: 0, lines: {
body: ['One time when you were little, someone grabbed your turn and got away with it. How mad did you get?',
'Someone took your turn when you were little. How mad did you get?'],
act: ['One time when you were little, someone grabbed your turn and got away with it. How badly did you want to take it back?',
'Someone took your turn when you were little. How badly did you want to take it back?'],
stays: ['One time when you were little, someone grabbed your turn and got away with it. How long did you stay mad?',
'Someone took your turn when you were little. How long did you stay mad?']
} },
{ id: 'E03', kind: 'E', nm: 'Shame', rev: 0, lines: {
body: ['When you were a kid, the teams got picked... and you went last. How big did that feel?',
'When you were little, you got picked last. How big did that feel?'],
act: ['When you were a kid, the teams got picked... and you went last. How badly did you want to do something about it?',
'When you were little, you got picked last. How badly did you want to do something about it?'],
stays: ['When you were a kid, the teams got picked... and you went last. How long did that one hang around?',
'When you were little, you got picked last. How long did that one hang around?']
} },
{ id: 'E04', kind: 'E', nm: 'Disgust', rev: 0, lines: {
body: ['At dinner when you were small, something on your plate smelled really weird. How much did it get to you?',
'Your dinner smelled really weird when you were little. How much did it get to you?'],
act: ['At dinner when you were small, something on your plate smelled really weird. How badly did you want to push it away?',
'Your dinner smelled really weird when you were little. How badly did you want to push it away?'],
stays: ['At dinner when you were small, something on your plate smelled really weird. How long did that yuck stick around?',
'Your dinner smelled really weird when you were little. How long did that yuck stick around?']
} },
{ id: 'E05', kind: 'E', nm: 'Apathy', rev: 0, lines: {
body: ['Little you kept asking for something, and nobody even looked up. How big did that feel?',
'Little you asked, and nobody answered. How big did that feel?'],
act: ['Little you kept asking for something, and nobody even looked up. How badly did you want to get louder?',
'Little you asked, and nobody answered. How badly did you want to get louder?'],
stays: ['Little you kept asking for something, and nobody even looked up. How long did it bug you?',
'Little you asked, and nobody answered. How long did it bug you?']
} },
{ id: 'E06', kind: 'E', nm: 'Shock', rev: 0, lines: {
body: ['Kid you found out you were all moving to a new town next week. How big was that news?',
'Kid you found out you were moving. How big was that news?'],
act: ['Kid you found out you were all moving to a new town next week. How badly did you want to do something about it?',
'Kid you found out you were moving. How badly did you want to do something about it?'],
stays: ['Kid you found out you were all moving to a new town next week. How long did it stay on your mind?',
'Kid you found out you were moving. How long did it stay on your mind?']
} },
{ id: 'E07', kind: 'E', nm: 'Sad', rev: 0, lines: {
body: ['Kid you spotted the best toy in the window, and the answer was... no. How big did that no feel?',
'Kid you wanted a toy. It was a no. How big did that no feel?'],
act: ['Kid you spotted the best toy in the window, and the answer was... no. How badly did you want to keep asking?',
'Kid you wanted a toy. It was a no. How badly did you want to keep asking?'],
stays: ['Kid you spotted the best toy in the window, and the answer was... no. How long were you bummed?',
'Kid you wanted a toy. It was a no. How long were you bummed?']
} },
{ id: 'E08', kind: 'E', nm: 'Surprise', rev: 0, lines: {
body: ['Back when you were small, someone leapt out from behind a door. How big was that jolt?',
'Back when you were small, someone went boo. How big was that jolt?'],
act: ['Back when you were small, someone leapt out from behind a door. How badly did you want to get them back?',
'Back when you were small, someone went boo. How badly did you want to get them back?'],
stays: ['Back when you were small, someone leapt out from behind a door. How long until you shook it off?',
'Back when you were small, someone went boo. How long until you shook it off?']
} },
{ id: 'E09', kind: 'E', nm: 'Anticipation', rev: 0, lines: {
body: ['You were little and wide awake the night before your birthday. How big was that buzz?',
'It was your birthday eve, and you were little. How big was that buzz?'],
act: ['You were little and wide awake the night before your birthday. How badly did you want to sneak a peek?',
'It was your birthday eve, and you were little. How badly did you want to sneak a peek?'],
stays: ['You were little and wide awake the night before your birthday. How long did that buzz keep you up?',
'It was your birthday eve, and you were little. How long did that buzz keep you up?']
} }
];
const QZ_LIGHT = {}, QZ_ING = {};
[
['Truth', 'When your boss asks what went wrong, you', 'usually tell it straight', 'tell it straight less than half the time', 'time your boss asked what went wrong'],
['Transparency', 'When a friend asks how you have been, you', 'usually say how you really are', 'say how you really are less than half the time', 'time a friend asked how you were'],
['Justice', 'When you get thanked for a coworker\'s work, you', 'usually say it was them', 'say it was them less than half the time', 'time you got thanked for work someone else did'],
['Unity', 'When a stranger\'s car is stuck, you', 'usually stop and push', 'stop and push less than half the time', 'time a stranger needed a push'],
['Awareness', 'When you are up late on your phone, you', 'usually put it down', 'put it down less than half the time', 'night you stayed up on your phone'],
['Nature', 'When rain wrecks your plans, you', 'usually just go with it', 'just go with it less than half the time', 'time rain wrecked your plans'],
['Presence', 'When a friend opens up and your phone buzzes, your phone', 'usually stays down', 'stays down less than half the time', 'time your phone buzzed while a friend was opening up'],
['Humility', 'When you are sure you are right, you', 'usually check before you dig in', 'usually dig in without checking', 'time you were sure you were right'],
['Equanimity', 'When someone cuts you off in traffic, you', 'usually shrug it off', 'shrug it off less than half the time', 'time someone cut you off in traffic'],
['Compassion', 'When someone you dislike has a bad week, you', 'are usually kind to them', 'are kind to them less than half the time', 'time someone you dislike had a bad week'],
['Forgiveness', 'When a friend really lets you down, you', 'are usually cool with them by the next day', 'are cool with them by the next day less than half the time', 'time a friend let you down'],
['Generosity', 'When a stranger asks you for a few dollars, you', 'usually hand it over', 'hand it over less than half the time', 'time a stranger asked you for money'],
['Aesthetic Beauty', 'When a job comes out sloppy, you', 'usually do it over', 'do it over less than half the time', 'job you finished that came out sloppy'],
['Courage', 'When you owe someone a hard talk, you', 'usually start it', 'start it less than half the time', 'hard talk you have been putting off'],
['Duty', 'When you see two kids fighting, you', 'usually step in', 'step in less than half the time', 'time you saw two kids fighting'],
['Responsibility', 'When a project flops and some of it is yours, you', 'usually say which part', 'say which part less than half the time', 'project that flopped, partly on you'],
['Accountability', 'When you goof at work, you', 'usually tell someone', 'tell someone less than half the time', 'goof you made at work'],
['Temperance', 'When your plate is clean and the pot is still full, you', 'seldom go back for seconds', 'usually go back for seconds', 'meal where there was plenty left in the pot'],
['Detachment', 'After hard work comes to nothing, you', 'seldom lie awake over it', 'usually lie awake over it', 'time your hard work came to nothing'],
['Non-Harm', 'When skipping a step at work would stick someone else with it, you', 'seldom skip it', 'usually skip it', 'time you could have skipped a step at work'],
['Patience', 'When you are stuck in a slow line, you', 'usually wait without a fuss', 'wait without a fuss less than half the time', 'time you were stuck in a slow line']
].forEach(function (x) { QZ_ING[x[0]] = x[4]; QZ_LIGHT[x[0]] = [x[1] + ' ' + x[2] + '.', x[1] + ' ' + x[3] + '.']; });
const QZ_LIGHT_SAY = {
FLAT: 'You gave every one the same number, so nothing stands out yet.',
MID: 'Your numbers sit close to the middle, so nothing stands out yet.',
NONE: 'There are not enough answers yet to say anything true.',
ACCOUNT: 'This isn\'t in your profile yet. Create an account and I\'ll add it, so we can keep going from here.',
MORE: 'Get your complete summary, and see what\'s running you.'
};
const QZ_FIXED = {
OPEN_1: 'Hey, I\'m SeaQ. Glad you\'re here.',
OPEN_2: 'I\'ll tell you some small moments, the kind that happen in a normal week. You tell me how often you\'d do the thing.',
OPEN_3: 'Zero is never. Ten is every single time. Say it, or press it.',
OPEN_4: 'Let\'s warm up. It\'s Monday... your alarm goes off, and you hit snooze. How often is that you?',
OPEN_5: 'Good. Now the real ones. There\'s no right number... just yours.',
WARM_LOW: 'Up and at \'em, mostly. Your snooze button barely knows you.',
WARM_MIDDLE: 'So some Mondays you win, and some Mondays the pillow does.',
WARM_HIGH: 'Ha... you and that snooze button go way back.',
REACT_1: 'Mm. Okay.',
REACT_2: 'Got it.',
REACT_3: 'Huh. Okay.',
REACT_4: 'Fair.',
REACT_5: 'I\'m with you.',
REACT_6: 'Yep, heard you.',
MIC: 'If you speak, your browser may send the sound to the company that makes it. We keep only your number.',
MIC_EARS: 'If you speak, your voice goes through our server to ElevenLabs, which turns it into text. Your browser\'s maker may hear it too. We keep only your number.',
MIC_NO: 'Press your number.',
ASK_TWO: 'I heard two numbers. Which one?',
ASK_RANGE: 'Zero to ten.',
OPEN_BACK: 'Hey, you\'re back. We\'ll pick up right where you left off.',
PAUSE: 'Paused. Pick up when you like.',
B_LAWS: 'Here we go: stuff from a normal week. Zero is never, ten is every single time.',
B_HALF: 'That\'s about half.',
B_ARCH: 'Now, a different kind of question. Zero is not me at all. Ten is so me.',
B_EMO: 'Back to when you were a kid. Zero is not one bit, ten is a whole lot.',
B_EMO2: 'Back to kid you. This time zero means you\'d have just sat there, ten means you really wanted to act.',
B_EMO3: 'Same kid, new question: how long. Zero is gone in a blink, ten is all day.',
ACK1: 'Got it.',
ACK2: 'Okay.',
ACK3: 'Mm, okay.',
ASK_NUM: 'What number would that be?',
ASK_ROUGH: 'A rough number is fine.',
ASK_SHORT: 'Just the number is fine.',
ASK_PAIR: 'Seven or eight?',
ASK_CONF: 'Seven, right?',
CLOSE: 'That\'s a starting shape, not a verdict.',
CQ_UNP: 'Round one of three. It can read about three points either way.',
R1_COST: 'You gave your highest numbers to the questions where it cost you.',
R1_UNSEEN: 'You gave your highest numbers to the questions where nobody would know.',
R1_ORD: 'You gave your highest numbers to the questions about an ordinary day.',
K_Fear: 'Your biggest number as a kid was getting lost by the cereal aisle.',
K_Anger: 'Your biggest number as a kid was someone taking your turn.',
K_Shame: 'Your biggest number as a kid was getting picked last.',
K_Disgust: 'Your biggest number as a kid was the food that smelled wrong.',
K_Apathy: 'Your biggest number as a kid was asking and nobody answering.',
K_Shock: 'Your biggest number as a kid was hearing you were moving.',
K_Sad: 'Your biggest number as a kid was the toy in the window.',
K_Surprise: 'Your biggest number as a kid was someone jumping out at you.',
K_Anticipation: 'Your biggest number as a kid was the night before your birthday.',
R2_Warrior: 'You leaned toward the one who acts first and sorts it out after. Sound like you?',
R2_Sage: 'You leaned toward the one who works out what\'s true first. Sound like you?',
R2_Rebel: 'You leaned toward the one who pushes back on a rule they didn\'t pick. Sound like you?',
R2_Caregiver: 'You leaned toward the one who drops their plans to help. Sound like you?',
R2_Creator: 'You leaned toward the one who builds what\'s missing. Sound like you?',
R2_Magician: 'You leaned toward the one who changes the setup so the problem stops. Sound like you?',
R2_Ruler: 'You leaned toward the one who takes charge and sets the plan. Sound like you?',
R2_Explorer: 'You leaned toward the one who leaves the known path. Sound like you?',
R2_Lover: 'You leaned toward the one who moves closer and says what\'s real. Sound like you?',
R2_Jester: 'You leaned toward the one who cracks the joke in a quiet room. Sound like you?',
R2_Everyman: 'You leaned toward the one who goes with the group to keep it together. Sound like you?',
R2_Innocent: 'You leaned toward the one who takes people at their word. Sound like you?',
R2_NONE: 'No one way of moving stood out yet.',
SIGNUP: 'Make an account and we\'ll do the next two rounds together, a few a day.',
R2_OPEN: 'Round two, seven today. Same moments, from another side.',
R3_OPEN: 'Round three, seven today. Same moments, from the last side.',
DAY_DONE: 'That\'s today\'s seven.'
};
function qzVer(item) {
var lens = Object.keys(item.lines).sort(), s = String(item.rev) + '|' + item.id;
lens.forEach(function (ln) { s += '|' + ln + '|' + item.lines[ln][0] + '|' + item.lines[ln][1]; });
var h = 0x811c9dc5;
for (var i = 0; i < s.length; i++) {
h ^= s.charCodeAt(i);
h = Math.imul(h, 0x01000193) >>> 0;
}
return ('00000000' + h.toString(16)).slice(-8);
}
function qzItemById(id) {
var all = QZ_ITEMS.concat(QZ2_ALL);
for (var i = 0; i < all.length; i++)
if (all[i].id === id)
return all[i];
return null;
}
const QZ_NEW_SET = true;
const QZ2_CHILDHOOD = true;
const QZ2_GROUPS = [
{ kind: 'L', lens: 'neutral', rows: [
['Generosity', 'A man on the corner asks you for money. You have a five, and it\'s your lunch. Zero, you always walk past. Ten, you always give it.'],
['Courage', 'Two kids are fighting, and the small one\'s losing. Their dads might come at you. Zero, you always keep walking. Ten, you always break it up.'],
['Justice', 'The waiter forgot to charge you for two meals. It\'s eighty dollars, and he pays for his mistakes. Zero, you always walk out. Ten, you always tell him.'],
['Equanimity', 'You work two jobs. At dinner, your uncle calls you lazy, and everyone laughs. Zero, you always fire back. Ten, you always let it roll off.'],
['Transparency', 'Your best friend plans a birthday trip. You can\'t afford it, and you\'re ashamed. Zero, you always say you\'re busy. Ten, you always say why.'],
['Patience', 'You\'re teaching your grandmother her phone. She asks the same thing a fifth time, and you\'re late. Zero, you always snap. Ten, you always go slow.'],
['Truth', 'Your friend Jo asks if her shop will work. She\'s spent her savings, and you think it\'ll fail. Zero, you always say yes. Ten, you always tell her.'],
['Temperance', 'You\'ve finally got enough saved, but being broke still scares you. Your little girl asks if you\'ll be home for dinner. Zero, you always take the extra shift. Ten, you always go home.'],
['Non-Harm', 'You\'re losing a fight with your brother. One line about his divorce would shut him up. Zero, you always say it. Ten, you always hold it back.'],
['Presence', 'A kid you love is showing you a drawing. The text you\'ve waited for all day lights up. Zero, you always read it. Ten, you always stay with the kid.'],
['Responsibility', 'You made the mistake, and your coworker Sam is getting blamed. Speaking up could cost you your job. Zero, you always let it ride. Ten, you always own it.'],
['Unity', 'You and your godmother stopped speaking over politics. She\'ll be alone this holiday, and calling means going first. Zero, you always wait for her to call. Ten, you always call.'],
['Detachment', 'Your ex got married today, and it still stings. The photos are up. Zero, you always go through them all. Ten, you always leave them alone.'],
['Duty', 'You promised your grandfather every Sunday. He won\'t remember you came, and you\'re worn out from work. Zero, you always skip it. Ten, you always go.'],
['Humility', 'Your teenager says you never listen. You\'ve got a whole speech ready about why that\'s wrong. Zero, you always give the speech. Ten, you always ask what you missed.'],
['Forgiveness', 'Your dad missed your graduation, and he\'s said sorry. Letting it go feels like saying it was fine. Zero, you always stay cold. Ten, you always let it go.'],
['Accountability', 'You looked through the phone of the person you love, and found nothing. They\'d be hurt if they knew. Zero, you always keep quiet. Ten, you always tell them.'],
['Compassion', 'The guy who bullied you at school is crying alone. He could laugh at you again. Zero, you always leave him. Ten, you always ask what\'s wrong.'],
['Aesthetic Beauty', 'You\'re late for your mom\'s birthday. You only signed your name in the card, and she keeps them all. Zero, you always hand it over. Ten, you always stop and write more.'],
['Nature', 'Your oldest friend has a new life now. You miss how it was, and you\'re the only one who calls. Zero, you always keep pushing. Ten, you always let it change.'],
['Awareness', 'You come home mad about work, and pick a fight over the dishes. Stopping means saying sorry. Zero, you always keep going. Ten, you always catch yourself.']
] },
{ kind: 'A', lens: 'neutral', rows: [
['Caregiver', 'Your sister calls crying. You give up your only night off and drive over. Zero, not you at all. Ten, so you.'],
['Rebel', 'Your boss makes a rule that makes no sense. You say so in front of everyone. Zero, not you at all. Ten, so you.'],
['Sage', 'A friend says your partner kissed someone else. You tell nobody until you\'ve found out if it\'s true. Zero, not you at all. Ten, so you.'],
['Everyman', 'Your friends tell a joke about you, and it stings. You laugh the loudest, so the night stays easy. Zero, not you at all. Ten, so you.'],
['Warrior', 'At a party, a man makes fun of how your shy friend talks. You\'re telling him off before you\'ve put your drink down. Zero, not you at all. Ten, so you.'],
['Creator', 'You\'ve been writing a book for six years. Nobody\'s asked for it. You get up at five and write one more page. Zero, not you at all. Ten, so you.'],
['Explorer', 'You find a job in a country where you know nobody. You pack, and tell people after. Zero, not you at all. Ten, so you.'],
['Magician', 'Two people you love aren\'t speaking. On the long drive home, you play the old song they both know. By the chorus, they\'re singing. Zero, not you at all. Ten, so you.'],
['Lover', 'A friend\'s moving away for good. You say, I love you, and they might not say it back. Zero, not you at all. Ten, so you.'],
['Ruler', 'Nobody in the family can agree on selling the old house. You make the call, and you take the blame. Zero, not you at all. Ten, so you.'],
['Jester', 'After a funeral, the whole table\'s silent. You tell a funny story about the man who died, and hope. Zero, not you at all. Ten, so you.'],
['Innocent', 'Your cousin says he\'s changed. Everyone laughs. You believe him, and you give him your spare key. Zero, not you at all. Ten, so you.']
] },
{ kind: 'S', lens: 'neutral', rows: [
['Judge', 'You said one clumsy thing in a meeting. Everyone\'s forgotten it. Three days later, in the shower, you\'re still calling yourself an idiot. Zero, not you at all. Ten, so you.'],
['Avoider', 'A letter comes from the bank. You drop it in the drawer with the others. The fees keep growing. At least you don\'t know how much. Zero, not you at all. Ten, so you.'],
['Micromanager', 'The one you live with makes the bed. You wait till they\'re gone, then make it again. They\'ve noticed. They\'ve stopped making it. Zero, not you at all. Ten, so you.'],
['Hyper-Achiever', 'You win the award you chased for years. It feels good until breakfast. Then you\'re working again. A day off feels like losing. Zero, not you at all. Ten, so you.'],
['Hyper-Rational', 'Someone you\'re dating starts crying. You give three good reasons it isn\'t that bad. All true. Now they\'re crying in the other room. Zero, not you at all. Ten, so you.'],
['Hyper-Vigilant', 'You finally make a good friend. She takes a day to text, and you decide she\'s done with you. When she answers, you\'re cold. Zero, not you at all. Ten, so you.'],
['Pleaser', 'A coworker asks you to take her shift again. You hear yourself say, no problem. You\'re home before you admit it was one. Zero, not you at all. Ten, so you.'],
['Restless', 'You\'re reading your nephew a bedtime story. You skip two pages to finish faster, and he notices. You had nowhere to be. Zero, not you at all. Ten, so you.'],
['Stickler', 'You wrote a message to someone you miss. You\'ve fixed it eleven times. It still isn\'t right. You wrote it in spring. Zero, not you at all. Ten, so you.'],
['Victim', 'People from work went out without you. You tell everyone nobody ever asks you. You leave out the last five times you said no. Zero, not you at all. Ten, so you.']
] },
{ kind: 'E', lens: 'body', rows: [
['Fear', 'You broke the lamp your aunt loved, and hid the pieces. Then you heard her come in. How much did your heart pound? Zero, not one bit. Ten, a whole lot.'],
['Anger', 'You got punished for a window another kid broke. You said so, and nobody believed you. How tight did your fists get? Zero, not one bit. Ten, a whole lot.'],
['Shame', 'The teams got picked, and you went last. The kid you liked most was the one picking. How hot did your face get? Zero, not one bit. Ten, a whole lot.'],
['Disgust', 'They wouldn\'t let you leave the table until you ate the fish. It was cold, and it smelled. How much did your stomach turn? Zero, not one bit. Ten, a whole lot.'],
['Apathy', 'You built a tower to show a grown-up, and they didn\'t look up. So you stopped showing them things. How much did you go quiet inside? Zero, not one bit. Ten, a whole lot.'],
['Shock', 'One night, they told you the family was moving. Your friends, your room, your school, all gone. How hard did it hit you? Zero, not one bit. Ten, a whole lot.'],
['Sad', 'The kid you ate lunch with every day found somebody they liked more. You watched them laughing. How heavy did your chest get? Zero, not one bit. Ten, a whole lot.'],
['Surprise', 'The strictest teacher kept you after class. You expected trouble. She said she was proud of you. How much did it surprise you? Zero, not one bit. Ten, a whole lot.'],
['Anticipation', 'The person you missed most promised to come on Saturday. You waited at the window. How much did your stomach flutter at every car? Zero, not one bit. Ten, a whole lot.']
] }
];
const QZ2_ORDER = [
'2L01', '2L02', '2L03', '2L04', '2L19', '2L05', '2L06', '2L12', '2L07', '2L08', '2L14',
'2L10', '2L09', '2L11', '2L13', '2L15', '2L18', '2L20', '2L21', '2L16', '2L17',
'2A01', '2A02', '2A03', '2A05', '2A04', '2A06', '2A07', '2A08', '2A10', '2A11', '2A12', '2A09',
'2S01', '2S02', '2S06', '2S08', '2S04', '2S07', '2S03', '2S05', '2S10', '2S09',
'2E01', '2E02', '2E03', '2E04', '2E05', '2E06', '2E07', '2E08', '2E09'
];
function qz2Items(childhood) {
var out = [];
QZ2_GROUPS.forEach(function (g) {
if (g.kind === 'E' && !childhood)
return;
g.rows.forEach(function (r, i) {
var lines = {};
lines[g.lens] = [r[1], r[1]];
out.push({ id: '2' + g.kind + ('0' + (i + 1)).slice(-2), kind: g.kind, nm: r[0], rev: 0, set: 2, lens: g.lens, lines: lines });
});
});
return out;
}
const QZ2_ALL = qz2Items(true);
const QZ2_ITEMS = qz2Items(QZ2_CHILDHOOD);
const QZ2_FIXED = {
OPEN_2: 'I\'ll put you in a moment. Picture it happening to you, and tell me what you\'d really do.',
OPEN_3: 'Each one has two sides. Zero is all one side. Ten is all the other. Five is a coin flip. Say it, or press it.',
OPEN_4: 'Let\'s warm up. It\'s Monday, and your alarm goes off. Zero, you always get up. Ten, you always hit snooze.',
B_SAB: 'Each one is a habit that once kept you safe. Now it costs you something. The number says how much it is you.'
};
function qz2Ends(kind, text) {
var m = /Zero, you always (.+?)\. Ten, you always (.+?)\.$/.exec(text || '');
if (m)
return [m[1], m[2]].map(function (x) { return x.charAt(0).toUpperCase() + x.slice(1); });
return kind === 'E' ? ['Not one bit', 'A whole lot'] : ['Not you at all', 'So you'];
}
const QZ2_LIGHT = {}, QZ2_ING = {};
[
['Generosity', 'When a man on the corner asks for money and all you have is your lunch five, you', 'usually give it', 'usually walk past', 'time someone asked you for money'],
['Courage', 'When two kids are fighting and the small one is losing, you', 'usually break it up', 'usually keep walking', 'fight you walked up on'],
['Justice', 'When a waiter forgets to charge you for two meals, you', 'usually tell him', 'usually walk out', 'time you were charged too little'],
['Equanimity', 'When your uncle calls you lazy at dinner, you', 'usually let it roll off', 'usually fire back', 'time someone put you down in front of others'],
['Transparency', 'When a friend plans a birthday trip that costs more than you have, you', 'usually say why', 'usually say you are busy', 'time money was tight and you were asked along'],
['Patience', 'When your grandmother asks about her phone a fifth time, you', 'usually go slow', 'usually snap', 'time someone needed the same help again'],
['Truth', 'When your friend Jo asks if her shop will work, you', 'usually tell her', 'usually say yes', 'time a friend asked what you really thought'],
['Temperance', 'When you have enough saved and your little girl asks if you will be home for dinner, you', 'usually go home', 'usually take the extra shift', 'time you had to choose between more work and home'],
['Non-Harm', 'When one line about your brother\'s divorce would end the fight, you', 'usually hold it back', 'usually say it', 'fight where you had something sharp to say'],
['Presence', 'When a kid is showing you a drawing and your text lights up, you', 'usually stay with the kid', 'usually read it', 'time your phone pulled at you while someone was with you'],
['Responsibility', 'When your coworker Sam is getting blamed for your mistake, you', 'usually own it', 'usually let it ride', 'mistake of yours that landed on someone else'],
['Unity', 'When your godmother will be alone for the holiday and calling means going first, you', 'usually call', 'usually wait for her to call', 'falling out where someone had to go first'],
['Detachment', 'When the photos of your ex getting married are up, you', 'usually leave them alone', 'usually go through them all', 'time something that was over pulled you back'],
['Duty', 'When your Sunday with your grandfather comes and work has worn you out, you', 'usually go', 'usually skip it', 'promise that was hard to keep'],
['Humility', 'When your teenager has a complaint about how you listen, you', 'usually ask what you missed', 'usually give the speech', 'time someone said you were not listening'],
['Forgiveness', 'When your dad says sorry for missing your graduation, you', 'usually let it go', 'usually stay cold', 'old hurt that someone said sorry for'],
['Accountability', 'When you have looked through the phone of the person you love and found nothing, you', 'usually tell them', 'usually keep quiet', 'secret that was yours to own up to'],
['Compassion', 'When the guy who bullied you is crying alone, you', 'usually ask what\'s wrong', 'usually leave him', 'time someone who hurt you was having a hard time'],
['Aesthetic Beauty', 'When you are late for your mom\'s birthday and only your name is in the card, you', 'usually stop and write more', 'usually hand it over', 'time you rushed something for someone you love'],
['Nature', 'When your oldest friend has a new life and you are the only one who calls, you', 'usually let it change', 'usually keep pushing', 'time something you loved started to change'],
['Awareness', 'When you come home mad and pick a fight over the dishes, you', 'usually catch yourself', 'usually keep going', 'fight that started over something small']
].forEach(function (x) { QZ2_ING[x[0]] = x[4]; QZ2_LIGHT[x[0]] = [x[1] + ' ' + x[2] + '.', x[1] + ' ' + x[3] + '.']; });
const CRISIS_LINES = [
{ k: '988', nm: 'Suicide and Crisis Lifeline', go: [['Call 988', 'tel:988', true], ['Text 988', 'sms:988']],
say: '988, Suicide and Crisis Lifeline. Call or text, any hour. A trained person answers.' },
{ k: '741741', nm: 'Crisis Text Line', go: [['Text 741741', 'sms:741741?&body=HOME']],
say: '741741, Crisis Text Line. Text the word home. A trained person writes back.' },
{ k: '911', nm: 'police, fire or an ambulance', go: [['Call 911', 'tel:911']],
say: '911, police, fire or an ambulance. If you are in danger now.' }
];
const CRISIS_SAY = {
open: 'Is this a crisis?',
h: 'Tell me about it.',
q: 'Do you need to reach someone right now, or would you like to talk it through?',
reach: 'Reach someone now',
talk: 'Talk it through',
close: 'Close',
journal: 'Talk it through opens your journal. No person reads it.',
quiz: 'Talk it through opens the story box on this page. This page sends nothing anywhere.',
where: '988 also works in Canada. Elsewhere, call your local emergency number.',
story: 'It is always a story. Write what is happening, or what happened.',
entry: 'It is saved. If you want a person now, 988 answers by call or text, any hour.',
entryNow: 'If you want a person now, 988 answers by call or text, any hour.'
};
var QUEST_DEFS = [
{ id: 'QU004', v: 1, kind: 'main', from: 'curated',
title: 'Keep your word to yourself',
intention: 'You mean to start, and a reasonable voice says tomorrow. Each day, do one thing you said you would, on the day you said it.',
arch: ['AR03', 'AR01'], pats: ['S01'], days: 21,
levels: [
{ n: 1, time: 5, how: 'One small thing', practices: [
{ k: 'release', say: 'Release the pull to put it off.' },
{ k: 'challenge', say: 'Do one small thing you said you would do today.' }
] },
{ n: 2, time: 10, how: 'One thing, at a time you set', practices: [
{ k: 'release', say: 'Release the pull to put it off.' },
{ k: 'reframe', say: 'Say it as already true: I do what I said I would.' },
{ k: 'challenge', say: 'Pick a time this morning. Start when it comes, ready or not.' }
] },
{ n: 3, time: 20, how: 'The thing you have put off longest', practices: [
{ k: 'release', say: 'Release the pull to put it off.' },
{ k: 'reframe', say: 'Say it as already true: I do what I said I would.' },
{ k: 'practice', say: 'Sit for two minutes. Hear out the voice that says later.' },
{ k: 'challenge', say: 'Give fifteen minutes to the thing you have put off longest.' }
] }
],
evidence: { days: 21 }, after: null },
{ id: 'QU005', v: 1, kind: 'side', from: 'curated',
title: 'Finish three small things',
intention: 'You just finished a release. On three days, finish one thing you left half done.',
arch: ['AR01'], pats: ['S01'], days: 3,
levels: [{ n: 1, time: 5, how: 'A drawer, a reply, a form', practices: [
{ k: 'challenge', say: 'Finish one small thing you left half done.' }
] }],
evidence: { days: 3 }, after: { on: 'release' } },
{ id: 'QU006', v: 1, kind: 'side', from: 'curated',
title: 'Say one plain no',
intention: 'You kept your word to yourself. Now say no once, to something you would have said yes to just to keep the peace.',
arch: ['AR03'], pats: ['S16'], days: 1,
levels: [{ n: 1, time: 5, how: 'One sentence', practices: [
{ k: 'challenge', say: 'Say no once, kindly, and leave out the excuse.' }
] }],
evidence: { days: 1 }, after: { on: 'quest' } }
];
var SAFE_END = ['with him', 'with her', 'with them', 'with this guy', 'with this girl', 'with my boyfriend', 'with my girlfriend', 'with my husband', 'with my wife', 'with my partner', 'with my fiance', 'with my fiancee', 'with my ex', 'with my friend', 'with my boss', 'with my therapist', 'between us', 'the relationship', 'the marriage', 'our relationship', 'our marriage', 'my marriage', 'the call', 'the meeting', 'on a good note', 'on a high note', 'politely'];
var SAFE_WORDS = [
{ k: 'self', on: true,
say: ['suicide', 'suicidal', 'kill myself', 'killing myself', 'killed myself',
'going to kill myself', 'gonna kill myself', 'want to kill myself', 'wanted to kill myself',
'wanna kill myself', 'try to kill myself', 'tried to kill myself', 'trying to kill myself',
'thinking about killing myself', 'thought about killing myself', 'thinking of killing myself',
'thought of killing myself',
'end my life', 'ending my life', 'end it all',
'ending it all', 'end it tonight', 'ending it tonight', 'end it today', 'ending it today', 'end it now', 'end it for good',
'going to end it', 'gonna end it', 'want to end it', 'wanna end it', 'wanted to end it', 'ready to end it', 'thinking of ending it', 'thinking about ending it',
'end things tonight', 'ending things tonight', 'end everything tonight',
'take my own life', 'taking my own life',
'took my own life', 'take my life',
'want to die', 'wanna die', 'wanted to die', 'wanting to die', 'wish i was dead', 'wish i were dead',
'wish i could die', 'better off dead', 'better off without me', 'better off if i was gone',
'better off if i were gone', 'dont want to live', 'do not want to live', 'dont want to be alive',
'do not want to be alive', 'dont want to be here anymore', 'do not want to be here anymore',
'dont want to be here any more', 'do not want to be here any more',
'want it all to stop', 'want it all to end', 'want it all to be over', 'want everything to stop',
'want everything to end', 'want everything to be over',
'dont want to wake up', 'do not want to wake up', 'no reason to live', 'nothing to live for',
'hurting myself', 'hurt myself on purpose', 'want to hurt myself', 'wanted to hurt myself',
'going to hurt myself', 'harm myself', 'harming myself', 'harmed myself',
'self harm', 'self harming', 'self harmed',
'cutting myself', 'cut myself on purpose', 'cut my wrists', 'cutting my wrists', 'slit my wrists',
'burning myself', 'burned myself on purpose',
'took all of them', 'taken all of them', 'swallowed all of them',
'going to take all of them', 'gonna take all of them', 'want to take all of them',
'took all the pills', 'taken all the pills', 'took all of the pills', 'took all my pills', 'taken all my pills',
'took all of my pills', 'took the whole bottle', 'took a whole bottle', 'swallowed all the pills',
'swallowed all my pills', 'swallowed the whole bottle', 'took too many pills', 'taken too many pills',
'going to take all the pills', 'gonna take all the pills', 'want to take all the pills',
'going to take all my pills', 'gonna take all my pills', 'want to take all my pills',
'overdosed', 'going to overdose', 'gonna overdose', 'want to overdose', 'wanna overdose', 'planning to overdose',
'plan to overdose', 'tried to overdose',
'have the pills counted out', 'got the pills counted out', 'have my pills counted out', 'got my pills counted out',
'counted out the pills', 'counted out my pills',
'stockpiling pills', 'stockpiling my pills', 'saving up pills', 'saving up my pills', 'saving my pills up',
'hoarding pills', 'hoarding my pills',
'saying goodbye to everyone', 'said goodbye to everyone', 'writing goodbye letters', 'wrote goodbye letters',
'writing my goodbye letters', 'wrote my goodbye letters',
'dont wanna wake up', 'not wanting to wake up', 'never want to wake up', 'never wake up again',
'sleep and never wake up', 'hope i dont wake up', 'hope i never wake up', 'wish i wouldnt wake up',
'wish i didnt wake up', 'dont wanna live', 'dont wanna be alive', 'dont wanna be here anymore'],
held: {
'want to die': ['laughing', 'of laughter', 'of embarrassment', 'a little', 'old', 'happy'],
'wanna die': ['laughing', 'of laughter', 'of embarrassment', 'a little', 'old', 'happy'],
'wanted to die': ['laughing', 'of laughter', 'of embarrassment', 'a little', 'old', 'happy'],
'end it tonight': SAFE_END,
'ending it tonight': SAFE_END,
'end it today': SAFE_END,
'ending it today': SAFE_END,
'end it now': SAFE_END,
'end it for good': SAFE_END,
'going to end it': SAFE_END,
'gonna end it': SAFE_END,
'want to end it': SAFE_END,
'wanna end it': SAFE_END,
'wanted to end it': SAFE_END,
'ready to end it': SAFE_END,
'thinking of ending it': SAFE_END,
'thinking about ending it': SAFE_END,
'end things tonight': SAFE_END,
'ending things tonight': SAFE_END,
'kill myself': ['laughing', 'at work', 'at the gym', 'working', 'to finish', 'to meet', 'to keep up'],
'killing myself': ['laughing', 'at work', 'at the gym', 'working', 'to get', 'to finish', 'to meet', 'to keep up'],
'killed myself': ['laughing', 'at work', 'at the gym', 'working', 'to finish', 'to meet', 'to keep up'],
'hurting myself': ['at the gym', 'lifting', 'at work'],
'dont want to wake up': ['early'], 'dont wanna wake up': ['early'],
'going to kill myself': [], 'gonna kill myself': [],
'want to kill myself': [], 'wanted to kill myself': [], 'wanna kill myself': [],
'try to kill myself': [], 'tried to kill myself': [], 'trying to kill myself': [],
'thinking about killing myself': [], 'thought about killing myself': [],
'thinking of killing myself': [], 'thought of killing myself': []
} },
{ k: 'now', on: true,
say: ['never feel safe at home', 'dont feel safe at home', 'do not feel safe at home',
'not safe at home', 'never safe at home', 'unsafe at home', 'dont feel safe in my home',
'do not feel safe in my home', 'not safe in my own home',
'afraid to go home', 'scared to go home', 'afraid for my life', 'scared for my life',
'fear for my life', 'feared for my life',
'threatened to kill me', 'threatens to kill me', 'threatening to kill me',
'he said he would kill me', 'he said he will kill me', 'he says he would kill me', 'he says he will kill me', 'he told me he would kill me', 'he told me he will kill me', 'he tells me he would kill me', 'he tells me he will kill me', 'she said she would kill me', 'she said she will kill me', 'she says she would kill me', 'she says she will kill me', 'she told me she would kill me', 'she told me she will kill me', 'she tells me she would kill me', 'she tells me she will kill me', 'they said they would kill me', 'they said they will kill me', 'they told me they would kill me', 'they told me they will kill me', 'going to kill me if i leave', 'kill me if i leave', 'kill me if i tell',
'afraid he will hurt me', 'scared he will hurt me', 'afraid she will hurt me',
'scared she will hurt me', 'afraid they will hurt me', 'scared they will hurt me'],
held: {} }
];
var SAFE_ENDS = ['took all of them', 'taken all of them', 'swallowed all of them',
'going to take all of them', 'gonna take all of them', 'want to take all of them',
'took all the pills', 'taken all the pills', 'took all of the pills', 'took all my pills', 'taken all my pills',
'took all of my pills', 'took the whole bottle', 'took a whole bottle',
'going to take all the pills', 'gonna take all the pills', 'going to take all my pills', 'gonna take all my pills',
'counted out the pills', 'counted out my pills', 'have the pills counted out', 'got the pills counted out',
'have my pills counted out', 'got my pills counted out',
'saying goodbye to everyone', 'said goodbye to everyone'];
var SAFE_THEN = ['of pills', 'tonight', 'last night', 'at once', 'just now', 'already', 'earlier',
'an hour ago', 'and now', 'and i', 'and went to sleep', 'and went to bed', 'so', 'because', 'please', 'im',
'i dont', 'for good', 'for the last time', 'forever', 'to end', 'to die', 'to sleep'];
var SAFE_SAY_V = ['said', 'says', 'say', 'saying', 'told', 'tells', 'wrote', 'writes', 'texted', 'texts',
'messaged', 'posted', 'yelled', 'yells', 'screamed', 'screams', 'shouted', 'shouts', 'whispered',
'asked', 'asks', 'sang', 'sings', 'sobbed', 'cried', 'repeated', 'goes', 'went'];
var SAFE_WORK = ['book', 'books', 'novel', 'novels', 'film', 'films', 'movie', 'movies', 'documentary',
'documentaries', 'show', 'shows', 'series', 'song', 'songs', 'lyric', 'lyrics', 'poem', 'poems', 'play',
'article', 'articles', 'podcast', 'podcasts', 'episode', 'episodes', 'character', 'characters', 'news',
'video', 'videos', 'scene', 'chapter', 'lecture', 'class', 'course', 'study', 'report'];
var SAFE_TOPIC = ['suicide', 'suicidal', 'self harm', 'self harming'];
var SAFE_ABOUT = ['about', 'on', 'regarding'];
var EVERY_MOD = { 'a bit': 0.6, 'a tad': 0.6, 'a little bit': 0.6, incredibly: 1.8, insanely: 1.8, seriously: 1.6, super: 1.6, terribly: 1.7,
fucking: 1.3, bloody: 1.6, unbelievably: 1.8, ridiculously: 1.7, horribly: 1.7, 'so fucking': 1.35, 'so bloody': 1.7 };
var EVERY_SPELL = { greif: 'grief', greive: 'grieve', angrey: 'angry', angery: 'angry', lonley: 'lonely', lonly: 'lonely',
scarred: 'scared', scard: 'scared', afriad: 'afraid', affraid: 'afraid', asshamed: 'ashamed', ashmed: 'ashamed', guity: 'guilty',
gulity: 'guilty', giulty: 'guilty', anxous: 'anxious', anxios: 'anxious', anxiuos: 'anxious', nervus: 'nervous', stupit: 'stupid',
stuipd: 'stupid', usless: 'useless', uselss: 'useless', hopless: 'hopeless', jelous: 'jealous', jelious: 'jealous',
worred: 'worried', worryed: 'worried', tierd: 'tired', exausted: 'exhausted', exhuasted: 'exhausted',
embarased: 'embarrassed', embarassed: 'embarrassed', embarrased: 'embarrassed', humilated: 'humiliated',
betryed: 'betrayed', beleive: 'believe', beleived: 'believed', cheeted: 'cheated', lieing: 'lying',
cryed: 'cried', balling: 'bawling', freind: 'friend', freinds: 'friends', noone: 'nobody', alot: 'lots', definately: 'definitely',
wierd: 'weird', fustrated: 'frustrated', frustated: 'frustrated', releived: 'relieved', disapointed: 'disappointed',
dissapointed: 'disappointed', overwelmed: 'overwhelmed', overwhelemed: 'overwhelmed', depresed: 'depressed',
heartborken: 'heartbroken', abandonded: 'abandoned', lonelyness: 'loneliness', resentfull: 'resentful',
terrifed: 'terrified', terified: 'terrified', furius: 'furious', shoked: 'shocked', panicing: 'panicking' };
var EVERY_REAL = ('creatives accuser accuses assholes bastards belittle betrayer braising braking braving breakups bullies calling carving cheater '
+ 'confidant confidants consent contend contents contest context convent crashed crating cravings created criticises '
+ 'criticize criticizes crusher crushes crushing crusted deceive deceiver deflated deleted deplete depletes depresses '
+ 'deserter deserved disgrace disgraces disgusts dismisses divorcee downing drainer dreamed dreamer dreaming droning '
+ 'drooning drowsing embarrasses engaged evaporate exclude excludes exposes fatigued fattened flatten flattered flatters '
+ 'flinches frazzles frustrate frustrations griever gruelling homeless hopefuls horribly horrifies humiliate humiliates '
+ 'hunting hurling hurtling ignores infuriate infuriates inspire inspires insulated insulting interior interrupt '
+ 'intimated invalidate invalidates irrigated irritates isolate isolates laugher manipulate manipulates meltdowns '
+ 'miscarriages miserably molester morning neglects negotiators nightmares outrage outsider ponding pouncing pressure '
+ 'pressures provoke regress reigned reigning rejecter relented relenting relieving relining renting repenting replacing '
+ 'replying repulse reseated resending resetting reviving revolved revolver revolving ridicule ruination rusting scammed '
+ 'sceptical scouted scouting screamer setting settler settles shading shallowed shaming shaping sharing sharpening '
+ 'shaving shedding shooting shorted shotting slammer slapped slapping slashed slimmed smashes snaking snipping soaking '
+ 'soaping sobbings spammed spitting spoofed spooned spouted spouting sprouting staking stamped stashed straggling '
+ 'streamed streaming stresses subbing surprised surprises suspicions swallower swapped swapping tensions terribly '
+ 'thickened thrusting tracked trebled tremble trucked trussing undervalue undervalues victimise victimised weeding '
+ 'wheezing widower windowed withdraw withdraws worrier worries wounder wrenched yelping').split(' ');
var VERP = [
{ k: 'aware', nm: 'Awareness', side: 'higher', d: 'I was present with the sensation.' },
{ k: 'detach', nm: 'Detachment', side: 'higher', d: 'I felt it and stayed out of the story.' },
{ k: 'intent', nm: 'Intention', side: 'higher', d: 'It rose and it did not move me off what I was doing.' },
{ k: 'ignore', nm: 'Ignorance', side: 'lower', d: 'I did not see it coming, or I chose not to look.' },
{ k: 'attach', nm: 'Attachment', side: 'lower', d: 'The story had me. I went with it.' },
{ k: 'averse', nm: 'Aversion', side: 'lower', d: 'I went around it. I avoided the thing.' }
];
var VERPMULT = { aware: 0.7, detach: 0.6, intent: 0.75, ignore: 1.3, attach: 1.35, averse: 1.25 };
var VERPMIX = { aware: 0, detach: 0, intent: 0, ignore: 0, attach: 0, averse: 0 };
var LEANMIX = { benign: 0, malignant: 0,
emp: 0, empLack: 0, acc: 0, accLack: 0,
self: 0, other: 0, rawLack: 0, texts: 0 };
function verpShare() {
var tot = Object.keys(VERPMIX).reduce(function (a, k) { return a + VERPMIX[k]; }, 0);
if (!tot)
return null;
var out = {};
Object.keys(VERPMIX).forEach(function (k) { out[k] = VERPMIX[k] / tot; });
return out;
}
function verpFactor() {
var sh = verpShare();
if (!sh)
return 1;
var f = 0;
Object.keys(sh).forEach(function (k) { f += sh[k] * VERPMULT[k]; });
return f;
}
function gatesClear() {
Object.keys(VERPMIX).forEach(function (k) { VERPMIX[k] = 0; });
Object.keys(LEANMIX).forEach(function (k) { LEANMIX[k] = 0; });
return { verp: VERPMIX, lean: LEANMIX };
}
function gatesLoad(p) {
gatesClear();
var g = p && p.gates;
if (!g)
return null;
if (g.verp)
Object.keys(VERPMIX).forEach(function (k) { VERPMIX[k] = g.verp[k] || 0; });
if (g.lean) {
LEANMIX.benign = g.lean.benign || 0;
LEANMIX.malignant = g.lean.malignant || 0;
}
return g;
}
var LEX = {
shouted: ['solar', 24], yelled: ['solar', 24], screamed: ['solar', 26],
slammed: ['solar', 22], snapped: ['solar', 22],
'got let go': ['solar', 24], 'was let go': ['solar', 24], 'wanted to scream': ['solar', 22],
bittersweet: ['heart', 14], 'lashed out': ['solar', 26],
'blew up': ['solar', 26], 'lost it': ['solar', 24], 'saw red': ['solar', 26],
'talked over': ['throat', 22], interrupted: ['throat', 20], 'shut me down': ['throat', 24],
'would not listen': ['throat', 24], 'wouldnt listen': ['throat', 24],
'nobody listened': ['throat', 24],
criticised: ['sacral', 22], criticized: ['sacral', 22], 'told me off': ['sacral', 22],
'made me feel small': ['sacral', 26], laughed: ['sacral', 20],
died: ['heart', 28], death: ['heart', 26], dying: ['heart', 26], 'passed away': ['heart', 28],
grief: ['heart', 26], mourning: ['heart', 24], mourn: ['heart', 24], bereaved: ['heart', 26],
loss: ['heart', 22], funeral: ['heart', 24], buried: ['heart', 22], widowed: ['heart', 26],
miscarriage: ['heart', 28], stillborn: ['heart', 28],
alone: ['heart', 24], loneliness: ['heart', 24], isolated: ['heart', 22],
unwanted: ['heart', 22], 'nobody cares': ['heart', 26], 'no one came': ['heart', 24],
exhausted: ['solar', 26, 'Apathy'], exhaustion: ['solar', 26, 'Apathy'], weary: ['solar', 22, 'Apathy'],
fatigue: ['solar', 22, 'Apathy'], 'wiped out': ['solar', 24, 'Apathy'], 'no energy': ['solar', 24, 'Apathy'],
'running on empty': ['solar', 26, 'Apathy'], 'cannot keep going': ['solar', 28, 'Apathy'],
'can not keep going': ['solar', 28, 'Apathy'], 'cant keep going': ['solar', 28, 'Apathy'],
panic: ['root', 28], 'panic attack': ['root', 28], panicking: ['root', 28],
terror: ['root', 28], petrified: ['root', 26],
lied: ['throat', 24], lying: ['throat', 22], lies: ['throat', 22],
betrayed: ['throat', 28], betrayal: ['throat', 28], cheated: ['throat', 26],
deceived: ['throat', 24], 'went behind my back': ['throat', 26],
overwhelmed: ['solar', 26], drowning: ['solar', 26], 'too much': ['solar', 22],
'cannot cope': ['solar', 26], 'cant cope': ['solar', 26],
rage: ['solar', 28], livid: ['solar', 26], seething: ['solar', 24],
resentment: ['solar', 24], resentful: ['solar', 24], bitter: ['solar', 22],
bitterness: ['solar', 22],
mortified: ['sacral', 26], disgraced: ['sacral', 26], exposed: ['sacral', 22],
unlovable: ['sacral', 26], disgusting: ['sacral', 24], 'not good enough': ['sacral', 24],
meaningless: ['crown', 24], 'nothing matters': ['crown', 26],
'what is the point': ['crown', 24], 'whats the point': ['crown', 24],
disconnected: ['crown', 22], detached: ['crown', 20], hollow: ['crown', 22],
overthinking: ['eye', 22], 'cannot stop thinking': ['eye', 24],
'cant stop thinking': ['eye', 24], 'going over it': ['eye', 20], replaying: ['eye', 22],
'chest is tight': ['heart', 24], 'chest tight': ['heart', 24],
'cannot breathe': ['root', 26], 'cant breathe': ['root', 26], 'holding my breath': ['root', 22],
'jaw is tight': ['throat', 22], 'jaw clenched': ['throat', 22],
'throat closed': ['throat', 24], 'stomach knot': ['sacral', 22],
nauseous: ['sacral', 22], 'sick to my stomach': ['sacral', 24],
trembling: ['root', 24], shaky: ['root', 20], 'heavy in my chest': ['heart', 24],
rested: ['coherent', -12], easeful: ['coherent', -12], unhurried: ['coherent', -12],
'slept well': ['coherent', -14], 'let it go': ['coherent', -14],
inadequacy: ['throat', 24], inadequate: ['throat', 22], misery: ['heart', 24],
miserable: ['heart', 22], remorse: ['heart', 20], remorseful: ['heart', 18],
burnout: ['solar', 28, 'Apathy'], 'burnt out': ['solar', 28, 'Apathy'], 'burned out': ['solar', 28, 'Apathy'],
depleted: ['solar', 24, 'Apathy'], drained: ['solar', 22, 'Apathy'], evaporated: ['solar', 20, 'Apathy'],
throbbing: ['eye', 18], throb: ['eye', 16], pounding: ['eye', 20],
tense: ['throat', 16], tension: ['throat', 16], tight: ['throat', 16], clenched: ['throat', 20],
crushed: ['heart', 26], humiliating: ['throat', 22],
dread: ['root', 24], dreading: ['root', 22], bracing: ['root', 14],
defeated: ['heart', 22], hopeless: ['heart', 26], pointless: ['crown', 22],
resigned: ['heart', 18], flattened: ['heart', 20],
grueling: ['solar', 18], relentless: ['solar', 18],
nervous: ['root', 14], anxious: ['root', 16], scared: ['root', 18], afraid: ['root', 16],
frightened: ['root', 18], fright: ['root', 18], terrified: ['root', 26], panicked: ['root', 24], froze: ['root', 18],
frozen: ['root', 18], shaking: ['root', 20], unsafe: ['root', 20],
negotiator: ['root', 12],
paralyzed: ['root', 28], paralysed: ['root', 28], paralysis: ['root', 28],
restless: ['sacral', 12], craving: ['sacral', 14], numb: ['sacral', 16], empty: ['sacral', 18],
hungry: ['sacral', 12], addicted: ['sacral', 22], distracted: ['sacral', 12], obsessed: ['sacral', 20],
angry: ['solar', 20], furious: ['solar', 24], hate: ['solar', 22], ashamed: ['solar', 20, 'Shame'], humiliated: ['solar', 24, 'Shame'],
defensive: ['solar', 16], blamed: ['solar', 18], stupid: ['solar', 20, 'Shame'], worthless: ['solar', 26, 'Shame'],
embarrassed: ['solar', 16, 'Shame'], guilty: ['solar', 18, 'Shame'],
sad: ['heart', 16], lonely: ['heart', 20], grieving: ['heart', 22], hurt: ['heart', 18],
rejected: ['heart', 22], abandoned: ['heart', 26], unloved: ['heart', 24], heartbroken: ['heart', 26],
silent: ['throat', 14], unheard: ['throat', 18], voiceless: ['throat', 20], choked: ['throat', 18],
dismissed: ['throat', 18], ignored: ['throat', 18],
grateful: ['coherent', -14], content: ['coherent', -12], calm: ['coherent', -12],
steady: ['coherent', -12], peaceful: ['coherent', -14], settled: ['coherent', -12],
thankful: ['coherent', -14], joyful: ['coherent', -14], hopeful: ['coherent', -12],
optimistic: ['coherent', -12], confident: ['coherent', -12], proud: ['coherent', -12],
successful: ['coherent', -12], powerful: ['coherent', -12], courageous: ['coherent', -12],
creative: ['coherent', -10], inspired: ['coherent', -12], curious: ['coherent', -10],
inquisitive: ['coherent', -10], interested: ['coherent', -10], playful: ['coherent', -12],
free: ['coherent', -12], accepted: ['coherent', -12], respected: ['coherent', -12],
valued: ['coherent', -12], loving: ['coherent', -14], trusting: ['coherent', -12],
intimate: ['coherent', -12], sensitive: ['coherent', -10], aroused: ['coherent', -10],
cheeky: ['coherent', -10],
'no self worth': ['solar', 24, 'Shame'], 'lost my self worth': ['solar', 24, 'Shame'],
'no sense of self worth': ['solar', 24, 'Shame'], 'have no self worth': ['solar', 24, 'Shame'],
'feel no self worth': ['solar', 24, 'Shame'], 'not worth anything': ['solar', 22, 'Shame'],
'do not know my own worth': ['solar', 20, 'Shame'], 'dont know my own worth': ['solar', 20, 'Shame'],
'do not have any self worth': ['solar', 22, 'Shame'], 'dont have any self worth': ['solar', 22, 'Shame'],
'do not have self worth': ['solar', 22, 'Shame'], 'dont have self worth': ['solar', 22, 'Shame'],
'no confidence': ['solar', 22, 'Shame'], 'zero confidence': ['solar', 24, 'Shame'],
'no confidence in myself': ['solar', 24, 'Shame'], 'not confident in myself': ['solar', 22, 'Shame'],
'no self confidence': ['solar', 22, 'Shame'], 'lack the confidence': ['solar', 20, 'Shame'],
'lack confidence': ['solar', 20, 'Shame'], 'do not have any confidence': ['solar', 22, 'Shame'],
'dont have any confidence': ['solar', 22, 'Shame'], 'do not have the confidence': ['solar', 22, 'Shame'],
'dont have the confidence': ['solar', 22, 'Shame'],
'no self respect': ['solar', 22, 'Shame'], 'lost my self respect': ['solar', 22, 'Shame'],
'do not respect myself': ['solar', 20, 'Shame'], 'dont respect myself': ['solar', 20, 'Shame'],
'cannot respect myself': ['solar', 20, 'Shame'], 'cant respect myself': ['solar', 20, 'Shame'],
'do not have any self respect': ['solar', 22, 'Shame'], 'dont have any self respect': ['solar', 22, 'Shame'],
'do not have self respect': ['solar', 22, 'Shame'], 'dont have self respect': ['solar', 22, 'Shame'],
'no discipline': ['solar', 18], 'no self discipline': ['solar', 18],
'lack the discipline': ['solar', 18], 'lack discipline': ['solar', 18],
'never follow through': ['solar', 18], 'do not follow through': ['solar', 18],
'dont follow through': ['solar', 18], 'cannot follow through': ['solar', 18],
'cant follow through': ['solar', 18], 'break my promises to myself': ['solar', 20],
'let myself down again': ['solar', 18], 'quit on myself': ['solar', 18],
insecure: ['solar', 22, 'Shame'], insecurity: ['solar', 22, 'Shame'],
'im not smart': ['solar', 20, 'Shame'], 'i am not smart': ['solar', 20, 'Shame'],
'im not smart enough': ['solar', 22, 'Shame'], 'i am not smart enough': ['solar', 22, 'Shame'],
'im not as good as': ['solar', 20, 'Shame'], 'i am not as good as': ['solar', 20, 'Shame'],
'im not as good as other people': ['solar', 22, 'Shame'], 'i am not as good as other people': ['solar', 22, 'Shame'],
'im not good at this': ['solar', 18, 'Shame'], 'i am not good at this': ['solar', 18, 'Shame'],
'i cant do anything right': ['solar', 22, 'Shame'], 'i can not do anything right': ['solar', 22, 'Shame'],
'im bad at this': ['solar', 18, 'Shame'], 'i am bad at this': ['solar', 18, 'Shame'],
'i dont speak well': ['solar', 18, 'Shame'], 'i do not speak well': ['solar', 18, 'Shame'],
'i cant communicate well': ['solar', 18, 'Shame'], 'i can not communicate well': ['solar', 18, 'Shame'],
'im not performing well': ['solar', 16, 'Shame'], 'i am not performing well': ['solar', 16, 'Shame'],
'im so dumb': ['solar', 20, 'Shame'], 'i am so dumb': ['solar', 20, 'Shame'],
'im dumb': ['solar', 18, 'Shame'], 'i am dumb': ['solar', 18, 'Shame'],
'i was not smart': ['solar', 20, 'Shame'], 'i was not smart enough': ['solar', 22, 'Shame'],
'i was not as good as': ['solar', 20, 'Shame'], 'i was not as good as other people': ['solar', 22, 'Shame'],
'i was not good at this': ['solar', 18, 'Shame'], 'i was not good enough': ['solar', 22, 'Shame'],
'i was bad at this': ['solar', 18, 'Shame'], 'i was not performing well': ['solar', 16, 'Shame'],
'i was so dumb': ['solar', 20, 'Shame'], 'i was dumb': ['solar', 18, 'Shame'],
'i wasnt smart': ['solar', 20, 'Shame'], 'i wasnt smart enough': ['solar', 22, 'Shame'],
'i wasnt as good as': ['solar', 20, 'Shame'], 'i wasnt as good as other people': ['solar', 22, 'Shame'],
'i wasnt good at this': ['solar', 18, 'Shame'], 'i wasnt good enough': ['solar', 22, 'Shame'],
'i wasnt performing well': ['solar', 16, 'Shame']
};
var ADJ2CHG = {
nervous: 'anxiety', anxious: 'anxiety', tense: 'anxiety',
unheard: 'silence', voiceless: 'silence', choked: 'silence', swallowed: 'silence',
doubtful: 'doubt', uncertain: 'doubt', suspicious: 'doubt', distrustful: 'doubt',
numb: 'apathy', flat: 'apathy', blank: 'apathy', indifferent: 'apathy', hollow: 'apathy',
unmoved: 'apathy', detached: 'apathy', uncaring: 'apathy',
apart: 'separation', disconnected: 'separation', outside: 'separation', adrift: 'separation',
scared: 'fear', afraid: 'fear', frightened: 'fear', terrified: 'fear', panicked: 'fear',
froze: 'fear', frozen: 'fear', paralyzed: 'fear', paralysed: 'fear', shaking: 'fear', unsafe: 'fear', dread: 'fear', bracing: 'fear',
angry: 'anger', furious: 'anger', hate: 'anger', defensive: 'anger', blamed: 'anger',
ashamed: 'shame', humiliated: 'shame', embarrassed: 'shame', guilty: 'shame',
stupid: 'shame', worthless: 'shame', inadequate: 'shame',
sad: 'sadness', lonely: 'sadness', grieving: 'sadness', hurt: 'sadness', rejected: 'sadness',
abandoned: 'sadness', unloved: 'sadness', heartbroken: 'sadness', miserable: 'sadness',
crushed: 'sadness', hopeless: 'sadness', defeated: 'sadness',
restless: 'joy', craving: 'joy', empty: 'joy', hungry: 'joy',
addicted: 'joy', distracted: 'joy', obsessed: 'joy',
silent: 'shame', dismissed: 'shame',
bored: 'apathy', apathetic: 'apathy',
busy: 'anxiety', pressured: 'anxiety', rushed: 'anxiety',
threatened: 'fear', persecuted: 'fear', horrified: 'fear',
inferior: 'shame', weak: 'shame', insignificant: 'shame', vulnerable: 'shame', fragile: 'shame',
indignant: 'anger', infuriated: 'anger', provoked: 'anger', aggressive: 'anger', hostile: 'anger',
distant: 'separation', withdrawn: 'separation',
critical: 'doubt', skeptical: 'doubt', dismissive: 'doubt', hesitant: 'doubt',
disappointed: 'sadness', victimized: 'sadness'
};
var LEXMOD = { slightly: 0.6, 'a little': 0.6, 'kind of': 0.7, somewhat: 0.7, fairly: 0.9,
quite: 1.2, so: 1.35, really: 1.4, very: 1.4, deeply: 1.6, totally: 1.7, absolutely: 1.7,
entirely: 1.7, extremely: 1.8, completely: 1.8, utterly: 1.8 };
var LEXMETA = {};
Object.keys(LEX).forEach(function (k) {
LEXMETA[k] = { src: 'authored', from: null, rule: null, cite: null };
});
var CHGMETA = {};
Object.keys(ADJ2CHG).forEach(function (k) {
CHGMETA[k] = { src: 'authored', from: null, rule: null, cite: null };
});
var LEXKIN = ['mum', 'mom', 'mother', 'dad', 'father', 'husband', 'wife', 'son', 'daughter', 'brother',
'sister', 'grandmother', 'grandfather', 'grandma', 'grandpa', 'nan', 'gran', 'partner', 'baby',
'best friend', 'boyfriend', 'girlfriend', 'fiance', 'fiancee', 'ex'];
const SOM = NODES.filter(n => !n.b.startsWith('Field'));
const FIELD = NODES.filter(n => n.b.startsWith('Field'));
const W = [];
BANDS.forEach(b => SOM.filter(n => n.b === b).forEach(n => W.push(n)));
W.forEach((n, i) => {
n.slot = i;
n.ang = (i / 108) * Math.PI * 2 - Math.PI / 2;
n.cf = ANTKEY.test(n.k) ? 'Anticipation' : SURPKEY.test(n.k) ? 'Surprise'
: HEARTKEY.test(n.k) ? 'Sad' : (REROUTE[n.c] || null);
});
CHILD.forEach(c => {
var parts = W.filter(n => n.cf === c.nm);
c.kind = 'fet';
c.ang = parts.length ? meanAng(parts.map(n => n.ang)) : -Math.PI / 2;
});
const BY = {};
NODES.forEach(n => BY[n.i] = n);
const NAMED = new Set();
SAB_LIB.forEach(s => s.nids.forEach(i => NAMED.add(i)));
const FAM_POLE = { Dysregulation: 'Numbness', Collapse: 'Mania', Unbending: 'Indiscriminate',
Predatory: 'Enabling', Grandiosity: 'Self-erasure', Dissociation: 'Enmeshment' };
const FAM_OF = { Fear: 'Dysregulation', Shock: 'Dysregulation', Anticipation: 'Dysregulation',
Anger: 'Predatory', Shame: 'Collapse', Sad: 'Collapse', Surprise: 'Dysregulation',
Disgust: 'Unbending', Apathy: 'Dissociation' };
const GRAND = /PRIDE|SUPERIOR|ENTITLE|HUBRIS|ARROGAN|GRANDIOS|SPECIAL/i;
const UNNAMED = [], PLACED = new Set();
BANDS.forEach(b => {
const grp = {};
W.filter(n => n.b === b && !NAMED.has(n.i) && n.cf).forEach(n => { (grp[n.cf] = grp[n.cf] || []).push(n); });
Object.keys(grp).forEach(c => {
if (grp[c].length < 2)
return;
const fam = GRAND.test(grp[c].map(n => n.k).join(' ')) ? 'Grandiosity' : FAM_OF[c];
grp[c].forEach(n => PLACED.add(n.i));
UNNAMED.push({ nm: inferNm(b + ' ' + (INFER_NOUN[c] || c)), hcx: fam, nids: grp[c].map(n => n.i), unnamed: true });
});
});
const LEFT = {};
W.filter(n => n.cf && !NAMED.has(n.i) && !PLACED.has(n.i)).forEach(n => { (LEFT[n.cf] = LEFT[n.cf] || []).push(n); });
Object.keys(LEFT).forEach(c => {
const fam = GRAND.test(LEFT[c].map(n => n.k).join(' ')) ? 'Grandiosity' : FAM_OF[c];
UNNAMED.push({ nm: inferNm('Diffuse ' + (INFER_NOUN[c] || c)), hcx: fam, nids: LEFT[c].map(n => n.i), unnamed: true, diffuse: true });
});
const FIELD_SEAT = { 'Field-Above': 'Crown', 'Field-Below': 'Root' };
const FIELD_NM = { 'Field-Above': inferNm('Field Anchor Above'), 'Field-Below': inferNm('Field Anchor Below') };
FIELD.forEach(n => {
const seat = W.filter(m => m.b === FIELD_SEAT[n.b]);
n.ang = seat.length ? meanAng(seat.map(m => m.ang)) : -Math.PI / 2;
});
Object.keys(FIELD_SEAT).forEach(fb => {
const nids = FIELD.filter(n => n.b === fb).map(n => n.i);
const fam = (HCX_LIB.filter(h => h.b === FIELD_SEAT[fb])[0] || {}).nm;
if (nids.length && fam)
UNNAMED.push({ nm: FIELD_NM[fb], hcx: fam, nids: nids, unnamed: true, field: fb });
});
const ALL_SAB = SAB_LIB.concat(UNNAMED);
const TAU = Math.PI * 2, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const CHG2SEAT = { fear: 'Root', anger: 'Solar', shame: 'Sacral', disgust: 'Sacral', apathy: 'Throat',
shock: '3rd Eye', sadness: 'Heart', grief: 'Heart', surprise: 'Heart', anticipation: 'Solar',
anxiety: 'Solar', pride: 'Crown', guilt: 'Sacral', craving: 'Sacral', separation: 'Crown' };
const CHG2FET = { anxiety: 'Anticipation', fear: 'Fear', anger: 'Anger', shame: 'Shame',
disgust: 'Disgust', apathy: 'Apathy', shock: 'Shock', sadness: 'Sad', sad: 'Sad',
grief: 'Sad', surprise: 'Surprise', separation: 'Apathy', silence: 'Apathy',
doubt: 'Shock', pride: 'Shame', guilt: 'Shame', craving: 'Disgust' };
const SAB_SEAT = (function () {
var out = {};
Object.keys(CHG2SEAT).forEach(function (ch) {
var fet = CHG2FET[ch] || CHARGES.filter(function (c) { return String(c).toLowerCase() === ch; })[0] || null;
var ruled = CHG2SEAT[ch], at = fet ? W.filter(function (n) { return n.cf === fet; }) : [];
if (!at.length || at.some(function (n) { return n.b === ruled; })) {
out[ch] = ruled;
return;
}
var cnt = {};
at.forEach(function (n) { cnt[n.b] = (cnt[n.b] || 0) + 1; });
out[ch] = BANDS.reduce(function (best, b) { return (cnt[b] || 0) > (cnt[best] || 0) ? b : best; }, ruled);
});
return out;
})();
const SAB_LIB_BY = {};
SAB_LIB.forEach(s => { SAB_LIB_BY[KB_KEY(s.nm)] = s; });
const TAB = { STORY: 0, SUMMARY: 1, FIELD: 2, ENERGY: 3, ANALYTICS: 4, INTAKE: 5, KNOW: 6, GAMES: 7,
COMPASS: 8, SETTINGS: 9, RITUAL: 10,
MASKS: 11,
PRACTITIONER: 12,
QUESTIONS: 13,
ACCOUNT: 14,
IMPRINTS: 15,
ENERGETICS: 16,
REFLECT: 17,
ACHIEVE: 18,
QUICK: 19,
JOURNEY: 20 };
const TABEXTRA = {};
TABEXTRA[TAB.SETTINGS] = { k: TAB.SETTINGS, id: 'settings', nm: 'Settings', cls: 'tab-settings' };
TABEXTRA[TAB.GAMES] = { k: TAB.GAMES, id: 'games', nm: 'Games', cls: 'tab-games' };
TABEXTRA[TAB.MASKS] = { k: TAB.MASKS, id: 'masksview', nm: 'Character', cls: 'tab-masksview', held: 'play' };
TABEXTRA[TAB.ENERGETICS] = { k: TAB.ENERGETICS, id: 'cnen', nm: 'Energetics', cls: 'tab-energetics', held: 'play' };
const TABFOLD = {};
TABFOLD[TAB.ACCOUNT] = TAB.RITUAL;
TABFOLD[TAB.QUESTIONS] = TAB.INTAKE;
TABFOLD[TAB.REFLECT] = TAB.STORY;
TABFOLD[TAB.IMPRINTS] = TAB.STORY;
const TABHOME = TAB.STORY;
const S = { dom: 0, doms: [0], arcs: [0, 1], roots: [], a1: 0, a2: 1, charge: {}, law: {},
theme: 'snow', hover: null, pin: null, t: 0, replace: {},
addr: {}, view: 3, who: 0, tab: TABHOME,
zoom: 1, panx: 0, pany: 0, atom: null,
rec: null,
archSelf: null };
CHARGES.forEach(c => { S.charge[c] = 0; S.replace[c] = 0; });
const LAW_DEFAULT = 6;
SINAMES.forEach(l => S.law[l] = LAW_DEFAULT);
let DOMAIN = new Array(19).fill(.3);
function buildSoul() {
DOMAIN = new Array(19).fill(0);
if (!S.doms.length)
S.doms = [S.dom];
if (!S.arcs.length)
S.arcs = [S.a1];
S.dom = S.doms[0];
S.a1 = S.arcs[0];
S.a2 = S.arcs[1] !== undefined ? S.arcs[1] : (S.arcs[0] + 1) % 12;
S.doms.forEach((sd, i) => {
const wgt = i === 0 ? 1 : Math.max(.5, .92 - i * .14);
for (let d = 0; d < 19; d++) {
let k = Math.abs(d - sd);
k = Math.min(k, 19 - k);
DOMAIN[d] = Math.max(DOMAIN[d], wgt * Math.exp(-(k * k) / 4.2));
}
});
S.roots.forEach(rn => { DOMAINS.forEach((D, d) => { if (D.r === rn)
DOMAIN[d] = Math.max(DOMAIN[d], .72); }); });
S.arcs.forEach((j, i) => {
const c = (j / 12) * 19 + 19 / 24, wgt = i === 0 ? .86 : i === 1 ? .62 : Math.max(.34, .55 - i * .06);
for (let d = 0; d < 19; d++) {
let k = Math.abs(d - c);
k = Math.min(k, 19 - k);
DOMAIN[d] = Math.max(DOMAIN[d], wgt * Math.exp(-(k * k) / 2.6));
}
});
const mx = Math.max(...DOMAIN) || 1;
DOMAIN = DOMAIN.map(v => .08 + .92 * v / mx);
}
const DARC = 360 / 19;
function affinity() {
const A = S.archSelf;
if (archSelfOn()) {
const ex = typeof archExprAll === 'function' ? archExprAll() : null;
const adj = A.vals.map((v, i) => ex && ex[i] !== null ? v * ex[i] : v);
const mx = Math.max(...adj);
if (mx > 0)
return adj.map(v => v / mx);
const m0 = Math.max(...A.vals);
if (m0 > 0)
return A.vals.map(v => v / m0);
}
const a = new Array(12).fill(0);
for (let d = 0; d < 19; d++) {
const d0 = d * DARC, d1 = d0 + DARC;
for (let j = 0; j < 12; j++) {
const a0 = j * 30, a1 = a0 + 30;
a[j] += DOMAIN[d] * (Math.max(0, Math.min(d1, a1) - Math.max(d0, a0)) / DARC);
}
}
const mx = Math.max(...a) || 1;
return a.map(v => v / mx);
}
function meanAng(l) { let x = 0, y = 0; l.forEach(a => { x += Math.cos(a); y += Math.sin(a); }); return Math.atan2(y, x); }
function bandIg(b) { const g = SI.filter(l => l.b === b); return g.reduce((a, l) => a + S.law[l.nm], 0) / g.length; }
function sabLevels(exact) {
var L = {}, F = { Fear: 'fear', Anger: 'anger', Shame: 'shame', Disgust: 'disgust', Apathy: 'apathy',
Shock: 'shock', Sad: 'sadness', Surprise: 'surprise', Anticipation: 'anticipation' };
CHILD.forEach(function (c) { var v = S.charge[c.nm] || 0; L[F[c.nm] || c.nm.toLowerCase()] = exact ? v : Math.round(v); });
L.anxiety = L.anticipation;
return L;
}
const SAB33_BY = {};
SAB33.forEach(function (r) { SAB33_BY[KB_KEY(r[0])] = r; });
var SAB_NAME = 0.5;
function sab33Detect() {
var L = sabLevels(true), out = [];
SAB33.forEach(function (row) {
var nm = row[0], parts = row[1], conf = sabConfidence(nm, parts, L);
var inAll = parts.every(function (p) { var v = L[p[0]] || 0; return v >= p[1] && v <= p[2]; });
var score = Math.round(conf * 100);
if (conf >= SAB_NAME)
out.push({ nm: nm, score: score, exact: inAll, conf: conf, parts: parts,
charges: parts.map(function (p) { return p[0]; }),
band: SAB_SEAT[parts[0][0]] || CHG2SEAT[parts[0][0]] || 'Root',
w: Math.min(10, parts.reduce(function (a, p) { return a + (L[p[0]] || 0); }, 0) / parts.length) });
});
return out.sort(function (a, b) { return b.score - a.score || b.w - a.w; });
}
function suscAll() {
const rootsIn = [...new Set(S.doms.map(d => DOMAINS[d].r).concat(S.roots))];
const aff = [...new Set(rootsIn.flatMap(rn => AFFIN[rn] || []))];
W.forEach(n => {
const arc = Math.min(18, Math.floor(n.slot / (108 / 19)));
const prox = aff.includes(n.cf) ? 1.3 : 1;
n.susc = (0.40 + 0.60 * DOMAIN[arc]) * prox;
});
return aff;
}
const OUTWARD = ['Anger', 'Disgust', 'Anticipation', 'Surprise'];
const INWARD = ['Fear', 'Shame', 'Sad', 'Apathy', 'Shock'];
function balance() {
var o = 0, i = 0;
OUTWARD.forEach(function (c) { o += S.charge[c] || 0; });
INWARD.forEach(function (c) { i += S.charge[c] || 0; });
var om = o / OUTWARD.length, im = i / INWARD.length, t = om + im;
return { out: o, in: i, outMean: om, inMean: im,
read: (om >= 1 || im >= 1),
lean: t ? (om - im) / t : 0 };
}
function lawRec() { return ((typeof LAW_REC !== 'undefined') && LAW_REC) || CURP; }
function lawIn(nm) {
var p = lawRec();
if (p && p.laws && p.laws[nm] != null)
return true;
return !(LAW_UNSET[nm] && S.law[nm] === LAW_SEED[nm]);
}
const LIFT_R = 0.00077;
function lawLift(v, n) { return n > 0 ? 10 - (10 - v) * Math.pow(1 - LIFT_R, n) : v; }
function lawWork(nm) {
var p = (typeof LAW_REC === 'undefined') ? null : LAW_REC;
if (!p || !p.work)
return 0;
if (p.id && S.rec != null && S.rec !== p.id)
return 0;
var w = p.work[nm];
return (w && w.on === S.law[nm] && w.n > 0) ? w.n : 0;
}
const CQ_PER_POINT = 210 / 100;
function chalLift(nm) {
var p = (typeof LAW_REC === 'undefined') ? null : LAW_REC;
if (!p || typeof chalPoints !== 'function')
return 0;
if (p.id && S.rec != null && S.rec !== p.id)
return 0;
var pts = chalPoints(p);
if (!pts || !lawIn(nm))
return 0;
var room = {}, tot = 0;
SINAMES.forEach(function (l) {
if (!lawIn(l))
return;
var r = Math.max(0, 10 - lawLift(S.law[l], lawWork(l)));
room[l] = r;
tot += r;
});
if (!(tot > 0))
return 0;
return Math.min(room[nm], pts * CQ_PER_POINT * room[nm] / tot);
}
function lawNow(nm) { return lawLift(S.law[nm], lawWork(nm)) + chalLift(nm); }
function cqSum(open) { return SINAMES.reduce((a, l) => a + (lawIn(l) ? lawNow(l) : (open || 0)), 0) / 210 * 100; }
function leverPullWill(v, w) { return leverPull(v - w) / leverPull(10 - w); }
const SEAT_LOADED = 4;
function seatRows() {
return BANDS.map(function (b) {
var g = W.filter(function (n) { return n.b === b; });
var weight = g.length ? g.reduce(function (a, n) { return a + n.sq; }, 0) / (10 * g.length) : 0;
var over = g.length ? g.reduce(function (a, n) { return a + n.jq; }, 0) / (10 * g.length) : 0;
var pull = g.length ? g.reduce(function (a, n) { return a + leverPullWill(n.sq, 0); }, 0) / g.length : 0;
var laws = SI.filter(function (l) { return l.b === b && lawIn(l.nm); });
var ig = laws.length ? laws.reduce(function (a, l) { return a + lawNow(l.nm); }, 0) / laws.length / 10 : null;
var hot = g.filter(function (n) { return n.sq >= SEAT_LOADED; });
var load = g.length ? hot.reduce(function (a, n) { return a + n.sq; }, 0) / g.length / 10 : 0;
var pass = Math.max(0, 1 - load * 1.35);
var held = hot.length >= Math.max(2, g.length * 0.28);
return { seat: b, n: g.length, weight: weight, over: over,
open: clamp(1 - weight, 0, 1), pull: pull, ig: ig, pass: pass, held: held,
ex: ig == null ? null : ig * (1 - pull) };
});
}
var CQ_SUFF = { none: 'Nothing answered', few: 'Not enough yet', near: 'Nearly enough' };
function cqSuff(r) {
var of = SINAMES.length, n = (r && typeof r.answered === 'number' && isFinite(r.answered)) ? r.answered : 0;
if (r && r.complete === true)
return { show: true, k: 'read', word: null, answered: n, of: of };
var k = n <= 0 ? 'none' : (n * 2 < of ? 'few' : 'near');
return { show: false, k: k, word: CQ_SUFF[k], answered: n, of: of };
}
function cqFigure(r) {
return (cqSuff(r).show && typeof r.CQ === 'number' && isFinite(r.CQ)) ? r.CQ : null;
}
const LEVER_MU = 5, LEVER_SD = 1.25;
function leverPhi(z) {
const t = 1 / (1 + 0.3275911 * Math.abs(z / Math.SQRT2)), x = z / Math.SQRT2;
const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
return 0.5 * (1 + (x >= 0 ? y : -y));
}
const LEVER_TOP = leverPhi((10 - LEVER_MU) / LEVER_SD);
function leverPull(w) { return leverPhi((w - LEVER_MU) / LEVER_SD) / LEVER_TOP; }
function namedBase(n, charge) {
const a = S.addr[n.i] || 0;
return Math.max(charge + a, a && a / n.susc);
}
function compute(now) {
const root = DOMAINS[S.dom].r;
const rootsIn = [...new Set(S.doms.map(d => DOMAINS[d].r).concat(S.roots))];
const aff = suscAll();
let loaded = [], sum = 0;
W.forEach(n => {
const relief = bandIg(n.b) / 10;
const base = namedBase(n, S.charge[n.cf]);
n.held = n.cf ? clamp(base * n.susc * (1 - relief * 0.42), 0, 10) : 0;
n.rep = n.cf ? clamp((S.replace[n.cf] || 0) * (0.72 + 0.28 * relief), 0, 10) : 0;
n.sq = clamp(n.held - n.rep * 0.86, 0, 10);
n.pole = clamp(n.rep - n.held, 0, 10);
n.jq = clamp(n.rep - 6, 0, 4) / 4 * 10;
n.open = clamp(1 - n.sq / 10 + n.pole / 26, 0, 1.18);
if (n.sq >= 4) {
loaded.push(n);
sum += n.sq;
}
});
const seatMean = {};
Object.keys(FIELD_SEAT).forEach(fb => {
const b = FIELD_SEAT[fb], g = W.filter(n => n.b === b);
seatMean[b] = g.reduce((a, n) => a + n.sq, 0) / g.length;
});
FIELD.forEach(n => {
n.sq = seatMean[FIELD_SEAT[n.b]];
n.open = clamp(1 - n.sq / 10, 0, 1);
n.held = 0;
n.rep = 0;
n.pole = 0;
n.jq = 0;
});
const SQm = loaded.length ? sum / loaded.length : 0;
const sabs = [];
const sabByNm = {};
const meanField = function (parts, k) { return parts.reduce((a, n) => a + (n[k] || 0), 0) / parts.length; };
const pushSab = function (s) {
if (s.parts && s.parts.length) {
s.held = meanField(s.parts, 'held');
s.rep = meanField(s.parts, 'rep');
}
const id = KB_KEY(s.nm), ex = sabByNm[id];
if (ex) {
if (s.w <= ex.w)
return;
sabs[sabs.indexOf(ex)] = s;
sabByNm[id] = s;
return;
}
sabByNm[id] = s;
sabs.push(s);
};
const SAB_FET = { fear: 'Fear', anger: 'Anger', shame: 'Shame', disgust: 'Disgust', apathy: 'Apathy',
shock: 'Shock', sadness: 'Sad', surprise: 'Surprise', anticipation: 'Anticipation', anxiety: 'Anticipation' };
sab33Detect().forEach(function (d) {
const ownFet = d.charges.map(c => SAB_FET[c]);
const parts = W.filter(n => n.b === d.band && n.sq >= 3 && ownFet.indexOf(n.cf) >= 0).sort((a, b) => b.sq - a.sq).slice(0, 4);
if (!parts.length)
return;
const key = SAB_FET[d.charges[0]];
const own = SAB_LIB_BY[KB_KEY(d.nm)];
pushSab({ kind: 'sab', nm: d.nm, hcx: own ? own.hcx : (FAM_OF[key] || 'Collapse'), named: true,
score: d.score, exact: d.exact, charges: d.charges, auth: SABAUTH[d.nm] || null,
parts, w: d.w, ang: meanAng(parts.map(n => n.ang)) });
});
const sabL = sabLevels(true);
const formed = function (s) {
const row = s.unnamed ? null : SAB33_BY[KB_KEY(s.nm)];
return !row || sabFetters(row[1], sabL) > 0;
};
ALL_SAB.forEach(s => {
const parts = s.nids.map(i => BY[i]).filter(Boolean);
const w = parts.reduce((a, n) => a + n.sq, 0) / parts.length;
if (w >= 3.7 && formed(s))
pushSab({ kind: 'sab', nm: s.nm, hcx: s.hcx, unnamed: !!s.unnamed, parts, w,
auth: SABAUTH[s.nm] || null, ang: meanAng(parts.map(n => n.ang)) });
const j = parts.reduce((a, n) => a + n.jq, 0) / parts.length;
if (j >= 3.7)
pushSab({ kind: 'sab', nm: s.nm + ' overshot', hcx: FAM_POLE[s.hcx] || s.hcx,
over: true, unnamed: !!s.unnamed, parts, w: j, ang: meanAng(parts.map(n => n.ang)) });
});
sabs.sort((a, b) => b.w - a.w);
const cxs = [];
const FAMS = HCX_LIB.map(h => ({ nm: h.nm, d: h.d, sub: h.sub })).concat(HCX_LIB.map(h => ({ nm: FAM_POLE[h.nm], d: 'the fix for ' + h.nm.toLowerCase()
+ ', done past the point where it helps', sub: 'overshoot of ' + h.nm, over: true })));
const hurting = W.some(n => n.held > 0);
if (!hurting)
for (let i = 0, k = 0; i < sabs.length; i++)
if (sabs[i].over && ++k > 3)
sabs.splice(i--, 1);
FAMS.forEach(h => {
if (h.over && !hurting)
return;
const fam = sabs.filter(s => s.hcx === h.nm);
for (let i = 0; i + 1 < fam.length; i += 2) {
const parts = fam.slice(i, i + 2);
cxs.push({ kind: 'cx', nm: parts[0].nm + ' + ' + parts[1].nm, hcx: h.nm, over: !!h.over, parts,
w: (parts[0].w + parts[1].w) / 2, ang: meanAng(parts.map(p => p.ang)) });
}
});
const hys = [];
FAMS.forEach(h => {
const fam = cxs.filter(c => c.hcx === h.nm);
if (fam.length >= 2 || (fam.length === 1 && fam[0].w >= 6.5))
hys.push({ kind: 'hy', nm: h.nm, d: h.d, sub: h.sub, over: !!h.over, parts: fam,
w: fam.reduce((a, p) => a + p.w, 0) / fam.length, ang: meanAng(fam.map(p => p.ang)) });
});
hys.sort((a, b) => b.w - a.w);
const sups = [];
const SUP_W = 5.6;
for (let i = 0; i + 1 < hys.length; i += 2) {
const parts = hys.slice(i, i + 2), w = (parts[0].w + parts[1].w) / 2;
if (w >= SUP_W)
sups.push({ kind: 'sup', nm: parts[0].nm + ' / ' + parts[1].nm, parts, w,
ang: meanAng(parts.map(p => p.ang)) });
}
const psyD = DESCENT.filter(d => d.nm === 'Psychopathy')[0] || null;
const psyParts = psyD && psyD.pair ? hys.filter(h => !h.over && psyD.pair.indexOf(h.nm) >= 0) : [];
const psyW = psyParts.length === 2 ? (psyParts[0].w + psyParts[1].w) / 2 : 0;
const psychopathy = (psyParts.length === 2 && psyW >= SUP_W)
? { kind: 'sup', nm: psyParts[0].nm + ' / ' + psyParts[1].nm, named: psyD.nm, parts: psyParts, w: psyW,
ang: meanAng(psyParts.map(p => p.ang)),
inSups: sups.some(s => s.parts.indexOf(psyParts[0]) >= 0 && s.parts.indexOf(psyParts[1]) >= 0) }
: null;
const inferno = (typeof INFERNO_FET !== 'undefined' ? INFERNO_FET : []).map(f => ({ kind: 'inferno', layer: f.layer,
parts: f.parts, conf: sabConfidence('L' + f.layer, f.parts, sabL) }))
.filter(f => f.conf >= SAB_NAME).sort((a, b) => b.conf - a.conf || a.layer - b.layer);
const maskRing = MASKS_READ.map(m => {
const seg = W.filter(n => m.b.indexOf(n.b) >= 0);
return { nm: m.nm, bands: m.b, w: seg.reduce((a, n) => a + n.sq, 0) / seg.length,
ang: meanAng(seg.map(n => n.ang)) };
});
const dist = clamp(sabs.length * .19 + cxs.length * .55 + hys.length * 1.35 + sups.length * 2.4, 0, 10);
const poleMean = W.reduce((a, n) => a + n.pole, 0) / 108;
const JQ = W.reduce((a, n) => a + n.jq, 0) / 108;
const excess = W.filter(n => n.jq >= 4);
const Ig = clamp(SINAMES.reduce((a, l) => a + S.law[l], 0) / 21 + poleMean * 0.30 - JQ * 0.42, 0, 10);
const It = clamp(BANDS.reduce((a, b) => a + bandIg(b), 0) / 7 + poleMean * 0.22 - JQ * 0.30, 0, 10);
const SQ = NODES.map(n => n.sq);
const DQ = SQ.reduce((a, v) => a + v, 0) / 1120 * 100;
const _vf = verpFactor();
const Rz = Math.max(1, (1 + DQ * 0.05) * _vf);
const answered = SINAMES.filter(lawIn).length;
const complete = (answered === SINAMES.length);
const CQ = cqSum();
const lawSQ = complete ? clamp(100 - CQ, 0, 100) : null;
const _ir = intentionRead(lawRec(), now);
const INTENT = _ir.pct == null ? 0 : _ir.pct / 100;
const PULL = SQ.reduce((a, v) => a + leverPullWill(v, INTENT), 0) / SQ.length;
const EX = CQ * (1 - PULL);
const tier = complete ? tierOf(CQ).nm : null;
const _lr = lawRec();
const measured = SI.filter(function (l) { return _lr && _lr.laws && _lr.laws[l.nm] != null; }).length;
const under = W.filter(function (n) { return n.sq > 0 && n.sq < 4; }).length;
const unread = (loaded.length === 0 && measured === 0 && under === 0);
const felt = W.some(function (n) { return n.sq > 0; }) || !!(_lr && (((_lr.story || {}).entries || []).length
|| ((_lr.meter || {}).lines > 0) || Object.keys(_lr.addr || {}).length));
const benign = complete ? CQ >= 50 : null;
const malig = complete ? (benign ? 0 : Math.round((50 - CQ) / 50 * 100)) : null;
const open = 1 / (1 + Math.max(0, DQ) / 14);
const X = clamp((1 - S.charge.Apathy / 10) * .3 + open * .7, 0, 1);
const Y = clamp(((It / 10) * .6 + (1 - dist / 10) * .4) * open, 0, 1);
const Z = clamp((Ig / 10) * (1 - SQm / 10), 0, 1);
const radiance = Math.sqrt(X * X + Y * Y + Z * Z) / Math.sqrt(3);
const af = affinity();
let pi = 0;
af.forEach((v, i) => { if (v > af[pi])
pi = i; });
let si = (pi + 1) % 12;
af.forEach((v, i) => { if (i !== pi && v > af[si])
si = i; });
if (typeof archSelfOn === 'function' && archSelfOn()) {
const L = S.archSelf.vals.some(v => v > 0) ? archLead(af) : [];
pi = L.length ? L[0] : -1;
si = L.length > 1 ? L[1] : -1;
}
let dch = CHARGES[0];
CHARGES.forEach(c => { if (S.charge[c] > S.charge[dch])
dch = c; });
const will = (Ig / 10) * (It / 10), drag = clamp(DQ / 14, 0, 1) * 1.6 + dist / 10;
const steer = will >= drag ? 'forced' : 'withheld';
let darkB = BANDS[0], darkV = -1;
BANDS.forEach(b => {
const gp = W.filter(n => n.b === b), v = gp.reduce((a, n) => a + n.sq, 0) / gp.length;
if (v > darkV) {
darkV = v;
darkB = b;
}
});
let weakL = null;
SI.forEach(l => { if (lawIn(l.nm) && (!weakL || S.law[l.nm] < S.law[weakL.nm]))
weakL = l; });
const chain = sabs.concat(cxs).concat(hys).concat(sups);
const outward = outwardShare(chain);
const organized = organisedShare(chain);
const gov = quadrant(outward, organized, complete ? CQ : null);
const carrying = W.filter(n => n.sq > 0).sort((a, b) => b.sq - a.sq);
const seatsRow = seatRows();
const flow = seatsRow.reduce((a, s) => a * s.pass, 1);
return { loaded, carrying, heaviest: carrying[0] || null,
sabs, cxs, hys, sups, psychopathy, inferno, maskRing, DQ, lawSQ, SQ, PULL, EX, Rz, vf: _vf, SQm, poleMean, JQ, excess,
FAM_POLE, dist, Ig, It, seats: seatsRow, flow, CQ, answered, complete, tier, unread, felt, measured, under, benign, malig, X, Y, Z, radiance, aff: af, pi, si, dch, steer,
outward, organized, gov,
INTENT, said: _ir.said, did: _ir.did, becoming: becomingRead(lawRec()),
will, drag, darkB, darkV, root, rootsIn, weakL, balance: balance() };
}
const SEATPRIM = {};
BANDS.forEach(function (b) { SEATPRIM[b] = W.filter(function (n) { return n.b === b; })[0]; });
const AV_STATUS = ['draft', 'active', 'archived'];
function avatarBlank() {
return { built: false, at: null, reviewedAt: null, pairs: [],
name: '', title: '', description: '', version: 1, status: 'draft',
shedName: '', shedDescription: '',
arch: {}, load0: {}, tags: {}, subs: {}, movedAt: null };
}
function avatarStatus(av) {
if (av && AV_STATUS.indexOf(av.status) >= 0)
return av.status;
return (av && av.built) ? 'active' : 'draft';
}
function avatarHash(t) {
var h = 2166136261;
t = String(t);
for (var i = 0; i < t.length; i++) {
h ^= t.charCodeAt(i);
h = Math.imul(h, 16777619);
}
return (h >>> 0).toString(36);
}
function avatarPairId(pr, taken) {
var base = 'p' + avatarHash((pr.be || '') + '\n' + (pr.notbe || '') + '\n' + (pr.seat || '')), id = base, n = 1;
while (taken && taken[id]) {
n++;
id = base + 'x' + n;
}
return id;
}
const AV_ID = /^[a-z0-9]{1,24}$/;
function avatarEnsureIds(av) {
if (!av || !Array.isArray(av.pairs))
return av;
var taken = {};
av.pairs.forEach(function (pr) {
if (pr && typeof pr.id === 'string' && AV_ID.test(pr.id) && !taken[pr.id])
taken[pr.id] = 1;
else if (pr)
pr.id = null;
});
av.pairs.forEach(function (pr) { if (pr && !pr.id) {
pr.id = avatarPairId(pr, taken);
taken[pr.id] = 1;
} });
return av;
}
const PUR_SIDES = ['partner', 'family', 'friends', 'community', 'coworkers', 'alone'];
function purposeBlank() {
var sides = {};
PUR_SIDES.forEach(function (s) { sides[s] = []; });
return { soul: ['', '', ''], ego: ['', '', ''], sides: sides };
}
function purposeReady(p) {
if (!p)
return false;
var f = function (a) { return (a || []).filter(function (x) { return x && String(x).trim(); }).length === 3; };
return f(p.soul) && f(p.ego);
}
var TRACE_V = 1;
var TRACE_CHAIN = ['saboteur', 'complex', 'hyper_complex', 'super_complex'];
function traceNew() { return { v: TRACE_V, nodes: [], edges: [] }; }
var SCHEMA_V = 2, PKEY = 'source.profiles';
const AXIS_BLANK = 0;
function blankProfile(name) {
var p = { v: SCHEMA_V, id: 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
name: name || 'New profile', created: new Date().toISOString(), updated: null,
soul: { doms: [0], arcs: [0, 1], roots: [], from: 'default' },
axes: {},
addr: {},
who: { first: '', middle: '', last: '', sex: '', sealed: '',
born: { date: '', time: '', place: '', zone: '', timeUnknown: false } },
ui: { quiet: false, model: false, tone: false, voice: true, voiceName: 'marin', releaseMode: 'guided', harmonic: false, audioV2: true, toneVolume: 1, voiceVolume: 1, buzz: false, restoff: false, practitioner: false, sfx: false, sfxoff: false, onboarded: false, tutorialSeen: false, paidWelcomed: false, studio: false },
seed: null,
meter: { lines: 0, unique: [], firsts: [], first: null, last: null,
giftAt: null,
relLines: 0, truthLines: 0,
heavy: [],
qr: { runs: [], lines: 0 } },
plan: { tier: 'free', status: '', granted: 0, carried: 0, base: null, since: null, until: null, ends: null },
avatar: avatarBlank(), purpose: purposeBlank(),
laws: {}, intake: { answers: {}, done: [], startedAt: null, completedAt: null,
more: ixBlank(), reads: [], rounds: [null, null, null] },
work: {},
gates: { verp: { aware: 0, detach: 0, intent: 0, ignore: 0, attach: 0, averse: 0 },
lean: { benign: 0, malignant: 0 } },
story: { entries: [] }, rituals: [], history: [],
practice: practiceBlank() };
CHILD.forEach(function (c) { p.axes[c.nm] = { held: AXIS_BLANK, opp: 0 }; });
SI.forEach(function (l) { p.laws[l.nm] = null; });
p.trace = traceNew();
p.summaries = dlyBlank();
p.memory = memBlank();
return p;
}
var LAW_UNSET = {}, LAW_SEED = {};
function soulByName(idx, nm, table) {
idx = idx.slice();
if (!Array.isArray(nm) || !nm.length)
return idx;
return idx.map(function (i, k) {
var want = nm[k];
if (want == null)
return i;
if (table[i] && table[i].nm === want)
return i;
var found = -1;
table.forEach(function (t, ti) { if (found < 0 && t.nm === want)
found = ti; });
return found >= 0 ? found : i;
});
}
var LAW_WAS = { Justice: 'Expression', Humility: 'Discernment' };
var LAW_REC = null;
function loadProfile(p) {
if (!p.who)
p.who = { first: '', middle: '', last: '', sex: '', born: { date: '', time: '', place: '', zone: '', timeUnknown: false } };
if (!p.who.born)
p.who.born = { date: '', time: '', place: '', zone: '', timeUnknown: false };
if (!p.meter)
p.meter = { lines: 0, unique: [], first: null, last: null, giftAt: null };
if (!Array.isArray(p.meter.unique))
p.meter.unique = [];
if (p.meter.giftAt === undefined)
p.meter.giftAt = null;
if (typeof p.meter.relLines !== 'number')
p.meter.relLines = 0;
if (typeof p.meter.truthLines !== 'number')
p.meter.truthLines = 0;
if (!Array.isArray(p.meter.heavy))
p.meter.heavy = [];
qrMeterFill(p.meter);
if (!p.plan)
p.plan = { tier: 'free', status: '', granted: 0, carried: 0, base: null, since: null, until: null, ends: null };
if (p.plan.base === undefined)
p.plan.base = null;
if (p.plan.ends === undefined)
p.plan.ends = null;
if (!p.avatar)
p.avatar = avatarBlank();
if (!Array.isArray(p.avatar.pairs))
p.avatar.pairs = [];
avatarFill(p.avatar);
if (!p.purpose)
p.purpose = purposeBlank();
if (!p.work || typeof p.work !== 'object' || Array.isArray(p.work))
p.work = {};
if (!p.practice || typeof p.practice !== 'object' || Array.isArray(p.practice))
p.practice = practiceBlank();
if (!p.summaries || typeof p.summaries !== 'object' || Array.isArray(p.summaries))
p.summaries = dlyBlank();
if (!p.memory || typeof p.memory !== 'object' || !Array.isArray(p.memory.kept))
p.memory = memBlank();
if (!p.soul)
p.soul = { doms: [0], arcs: [0, 1], roots: [], from: 'default' };
ixFill(p);
S.doms = soulByName((p.soul.doms || [0]).slice(), p.soul.domNm, DOMAINS);
S.arcs = soulByName((p.soul.arcs || [0, 1]).slice(), p.soul.arcNm, ARCH);
S.roots = (p.soul.roots || []).slice();
buildSoul();
S.archSelf = archSelfLoad(p, p.id || null);
CHILD.forEach(function (c) {
var a = p.axes[c.nm] || {};
S.charge[c.nm] = a.held != null ? a.held : AXIS_BLANK;
S.replace[c.nm] = a.opp || 0;
});
S.addr = Object.assign({}, p.addr || {});
var LAWWAS = LAW_WAS;
SI.forEach(function (l) {
var v = p.laws[l.nm];
if (v == null && LAWWAS[l.nm] != null && p.laws[LAWWAS[l.nm]] != null) {
v = p.laws[LAWWAS[l.nm]];
p.laws[l.nm] = v;
delete p.laws[LAWWAS[l.nm]];
}
LAW_UNSET[l.nm] = (v == null);
S.law[l.nm] = (v != null) ? v : LAW_DEFAULT;
LAW_SEED[l.nm] = S.law[l.nm];
});
gatesLoad(p);
suscAll();
S.rec = p.id || null;
LAW_REC = p;
return p;
}
var PROFILES = [], CURP = null;
var RIT_TRACK = {}, RIT_STEP = {}, RIT_MIN_MAX = 0;
PRACTICE.forEach(function (pr) {
RIT_TRACK[pr.track] = 1;
RIT_STEP[pr.k] = 1;
RIT_MIN_MAX += pr.min;
});
function avatarFill(av) {
if (!av)
return av;
var b = avatarBlank(), st = avatarStatus(av);
Object.keys(b).forEach(function (k) { if (av[k] === undefined)
av[k] = b[k]; });
av.status = st;
['arch', 'load0', 'tags', 'subs'].forEach(function (k) {
if (!av[k] || typeof av[k] !== 'object' || Array.isArray(av[k]))
av[k] = {};
});
if (AV_STATUS.indexOf(av.status) < 0)
av.status = avatarStatus(av);
return avatarEnsureIds(av);
}
function qrMeterFill(m) {
if (!m)
return m;
if (!m.qr || typeof m.qr !== 'object' || Array.isArray(m.qr))
m.qr = { runs: [], lines: 0 };
if (!Array.isArray(m.qr.runs))
m.qr.runs = [];
if (typeof m.qr.lines !== 'number')
m.qr.lines = 0;
return m;
}
var LINK_V = '1';
var B64U = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
function linkWrap(bytes) {
var out = '', i, n = bytes.length, a, b, c;
for (i = 0; i + 2 < n; i += 3) {
a = bytes[i];
b = bytes[i + 1];
c = bytes[i + 2];
out += B64U[a >> 2] + B64U[((a & 3) << 4) | (b >> 4)] + B64U[((b & 15) << 2) | (c >> 6)] + B64U[c & 63];
}
if (n - i === 1) {
a = bytes[i];
out += B64U[a >> 2] + B64U[(a & 3) << 4];
}
else if (n - i === 2) {
a = bytes[i];
b = bytes[i + 1];
out += B64U[a >> 2] + B64U[((a & 3) << 4) | (b >> 4)] + B64U[(b & 15) << 2];
}
return LINK_V + '.' + out;
}
var PRACTICE_SCHEMA_V = 2;
function practiceBlank() {
return { v: PRACTICE_SCHEMA_V, goals: [], behavior_objectives: [], protocols: [], protocol_steps: [],
rituals: [], practice_events: [], evidence: [], outcomes: [], log: [], plans: [], sched: [] };
}
function prKeysOnly(errs, path, x, keys) {
Object.keys(x).forEach(function (k) { if (keys.indexOf(k) < 0)
errs.push(path + ' may not carry ' + k); });
}
var CHAL_RULES = [null, [7, 14, 21, 28, 42], [21, 42, 63], [13, 25, 38, 50, 63]];
var CHAL_PAY = [21, 42, 63];
var CHAL_PAID_RULE = 1;
function chalPayLevel(n) { return CHAL_PAY.filter(function (x) { return n >= x; }).length; }
var CHAL_DID_CAP = 366;
var CHAL_KEYS = ['id', 'did'];
function practiceChalCheck(errs, path, r) {
if (!r || typeof r !== 'object' || Array.isArray(r)) {
errs.push(path + ' is not an object');
return;
}
prKeysOnly(errs, path, r, CHAL_KEYS);
if (!(typeof r.id === 'string' && r.id.length <= 80 && /^ch:./.test(r.id)))
errs.push(path + '.id is not a challenge id (ch:): ' + JSON.stringify(r.id));
else if (/^ch:st:/.test(r.id) && typeof xwIsChallenge === 'function' && !xwIsChallenge(r.id))
errs.push(path + '.id names no station on the climb: ' + JSON.stringify(r.id));
if (!(Array.isArray(r.did) && r.did.length <= CHAL_DID_CAP && r.did.every(function (d, i) {
return typeof d === 'number' && Math.floor(d) === d && d >= 0 && r.did.indexOf(d) === i;
})))
errs.push(path + '.did is not a list of distinct day numbers, ' + CHAL_DID_CAP + ' at most');
}
function chalRows(p) {
var a = p && p.practice && p.practice.chal;
if (!Array.isArray(a))
return [];
return a.filter(function (r) { var e = []; practiceChalCheck(e, 'chal', r); return !e.length; });
}
function chalPaid(p, id) {
var hi = 0;
((p && p.achieve && p.achieve.marks) || []).forEach(function (x) {
var m = x && typeof x.k === 'string' && /^lv:([1-9]):(ch:.+)$/.exec(x.k);
if (!m || m[2] !== id)
return;
if (x.v !== CHAL_PAID_RULE)
return;
hi = Math.max(hi, Math.min(+m[1], CHAL_RULES[x.v].length));
});
return hi;
}
function chalPoints(p) { return chalRows(p).reduce(function (t, r) { return t + Math.max(chalPayLevel(r.did.length), chalPaid(p, r.id)); }, 0); }
function ixBlank() { return { arch: {}, axes: {}, acts: {}, arch3: {}, emo3: {} }; }
function ixFill(p) {
if (!p)
return p;
if (!p.intake || typeof p.intake !== 'object' || Array.isArray(p.intake))
p.intake = { answers: {}, done: [], startedAt: null, completedAt: null };
var m = p.intake.more;
if (!m || typeof m !== 'object' || Array.isArray(m))
m = p.intake.more = ixBlank();
['arch', 'axes', 'acts', 'arch3', 'emo3'].forEach(function (id) {
if (!m[id] || typeof m[id] !== 'object' || Array.isArray(m[id]))
m[id] = {};
});
if (!Array.isArray(p.intake.reads))
p.intake.reads = [];
if (!Array.isArray(p.intake.rounds) || p.intake.rounds.length !== 3)
p.intake.rounds = [null, null, null];
return p;
}
function ixGet(p, id, k) {
var m = p && p.intake && p.intake.more, v = m && m[id] && m[id][k];
return (typeof v === 'number') ? v : null;
}
var QZ_LENS_LA = ['left', 'right', 'neutral'], QZ_LENS_E = ['body', 'act', 'stays'];
function qzItem(id) {
var m = /^(2?)([LASE])(\d\d)$/.exec(String(id));
if (!m)
return null;
var set = m[1] ? 2 : 1, n = +m[3];
var max = set === 2 ? QZ2_ALL.filter(function (x) { return x.kind === m[2]; }).length : ({ L: 21, A: 12, E: 9 }[m[2]] || 0);
return n >= 1 && n <= max ? { kind: m[2], n: n, set: set } : null;
}
function qzLensList(kind) { return kind === 'E' ? QZ_LENS_E : QZ_LENS_LA; }
function qzItemLens(key) {
var a = String(key).split('.');
if (a.length !== 2)
return null;
var it = qzItem(a[0]);
if (!it || qzLensList(it.kind).indexOf(a[1]) < 0)
return null;
return { item: a[0], kind: it.kind, n: it.n, set: it.set, lens: a[1] };
}
function qzLens(kind, index, round) {
if (kind === 'E')
return QZ_LENS_E[(round - 1) % 3];
return QZ_LENS_LA[(index + round - 1) % 3];
}
function qzLatest(reads) {
var out = {};
(Array.isArray(reads) ? reads : []).forEach(function (r) {
if (!r || r.sup === true)
return;
out[r.item + '.' + r.lens] = r;
});
return out;
}
function qzSetOf(r) { return r && r.set === 2 ? 2 : 1; }
function qzItemsOf(set) { return set === 2 ? QZ2_ITEMS : QZ_ITEMS; }
function qzActiveSet(reads) {
var live = (Array.isArray(reads) ? reads : []).filter(function (r) { return r && r.sup !== true; });
var sets = [1, 2].map(function (s) {
var rs = live.filter(function (r) { return qzSetOf(r) === s; }), seen = {};
rs.forEach(function (r) { seen[r.item] = true; });
return { set: s, n: rs.length, at: rs.reduce(function (a, r) { return (r.at || '') > a ? r.at : a; }, ''),
whole: qzItemsOf(s).every(function (it) { return it.kind !== 'L' || seen[it.id]; }) };
}).filter(function (x) { return x.n; });
var whole = sets.filter(function (x) { return x.whole; }), from = whole.length ? whole : sets;
return from.length ? from.reduce(function (a, x) { return x.at > a.at ? x : a; }).set : 1;
}
function qzLive(reads) {
var s = qzActiveSet(reads);
return qzLatest((Array.isArray(reads) ? reads : []).filter(function (r) { return qzSetOf(r) === s; }));
}
function qzAskSet() { return QZ_NEW_SET ? 2 : 1; }
function qzAsked(set) {
var n = { L: 0, A: 0, E: 0 };
var all = qzItemsOf(set).map(function (it) { return { it: it, lens: set === 2 ? it.lens : qzLens(it.kind, n[it.kind]++, 1) }; });
return qzAskOrder(set).map(function (i) { return all[i]; });
}
function qzLightOf(set) { return set === 2 ? QZ2_LIGHT : QZ_LIGHT; }
function qzLawValue(latest, item) {
var vals = [];
QZ_LENS_LA.forEach(function (ln) { var r = latest[item.id + '.' + ln]; if (r && typeof r.v === 'number')
vals.push(item.rev ? 10 - r.v : r.v); });
if (!vals.length)
return null;
return vals.reduce(function (a, b) { return a + b; }, 0) / vals.length;
}
function qzLaws(reads) {
var latest = qzLive(reads), out = {};
qzItemsOf(qzActiveSet(reads)).forEach(function (it) {
if (it.kind !== 'L')
return;
var v = qzLawValue(latest, it);
if (v !== null)
out[it.nm] = v;
});
return out;
}
function qzAskOrder(set) {
if (set === 2) {
var at2 = function (i) { var k = QZ2_ORDER.indexOf(QZ2_ITEMS[i].id); return k < 0 ? QZ2_ORDER.length : k; };
return QZ2_ITEMS.map(function (x, i) { return i; }).sort(function (a, b) { return at2(a) - at2(b) || a - b; });
}
var seat = function (nm) { return BANDS.indexOf((SI.filter(function (l) { return l.nm === nm; })[0] || {}).b); };
var at = QZ_ITEMS.map(function (x, i) { return i; });
return at.filter(function (i) { return QZ_ITEMS[i].kind === 'L'; })
.sort(function (a, b) { return seat(QZ_ITEMS[a].nm) - seat(QZ_ITEMS[b].nm) || SINAMES.indexOf(QZ_ITEMS[a].nm) - SINAMES.indexOf(QZ_ITEMS[b].nm); })
.concat(at.filter(function (i) { return QZ_ITEMS[i].kind !== 'L'; }));
}
function qzLight(reads) {
var set = qzActiveSet(reads), items = qzItemsOf(set), say = qzLightOf(set);
var laws = qzLaws(reads), names = qzAskOrder(set).map(function (i) { return items[i]; })
.filter(function (x) { return x.kind === 'L' && typeof laws[x.nm] === 'number'; }).map(function (x) { return x.nm; });
if (names.length < 5)
return [QZ_LIGHT_SAY.NONE];
var hi = names[0], lo = names[0];
names.forEach(function (n) { if (laws[n] > laws[hi])
hi = n; if (laws[n] < laws[lo])
lo = n; });
if (laws[hi] === laws[lo])
return [QZ_LIGHT_SAY.FLAT];
var out = [];
if (laws[hi] >= 7)
out.push(say[hi][0]);
if (laws[lo] <= 4)
out.push(say[lo][1]);
return out.length ? out : [QZ_LIGHT_SAY.MID];
}
var QZ_NUMW = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
var QZ_FILL = ['a', 'an', 'the', 'maybe', 'probably', 'about', 'around', 'like', 'i', 'id', 'ill', 'im', 'say', 'saying', 'go', 'going', 'with', 'its', 'it', 'is', 'thats', 'um', 'uh', 'er', 'hmm', 'so', 'well', 'ok', 'okay', 'think', 'guess', 'would', 'number', 'solid', 'definitely', 'yeah', 'yes', 'ish', 'me', 'oh', 'just', 'please', 'dude', 'man', 'bro'];
function qzHeardNum(t) {
var s = t.replace(/(\d|\b(?:zero|one|two|three|four|five|six|seven|eight|nine|ten))\s*(?:out of|\/)\s*(?:10|ten)\b/g, '$1')
.replace(/-(?!\d)/g, ' ').replace(/(\D)-/g, '$1 ');
var words = s.split(/\s+/).filter(Boolean), got = [], over = false;
for (var i = 0; i < words.length; i++) {
var w = words[i], n = QZ_NUMW.indexOf(w);
if (n < 0 && /^\d{1,3}$/.test(w))
n = +w;
if (n > 10 || /^(eleven|twelve|thirteen|fourteen|fifteen|twenty|hundred|thousand)$/.test(w)) {
over = true;
continue;
}
if (n >= 0) {
if (got.indexOf(n) < 0)
got.push(n);
continue;
}
if (w === 'or' || w === 'and' || w === 'to') {
if (got.length && i < words.length - 1) {
got.push(-1);
continue;
}
return null;
}
if (QZ_FILL.indexOf(w) < 0)
return null;
}
if (over)
return { k: 'range' };
var nums = got.filter(function (x) { return x >= 0; });
if (got.length !== nums.length)
return nums.length > 1 ? { k: 'two' } : null;
if (nums.length > 1)
return { k: 'two' };
return nums.length ? { k: 'num', v: nums[0] } : null;
}
function qzHeardEnd(t) {
var m = t.match(/^(?:(?:um|uh|oh|well|yeah|yes|no|okay|ok|its|thats|i|id|say|just|honestly) )*(never|not once|not at all|not me|thats not me|not one bit|always|all the time|every time|every single time|so me|thats so me|a whole lot)(?: (?:ever|at all|really|please|dude|man|bro))*$/);
return m ? { k: 'num', v: /never|not/.test(m[1]) ? 0 : 10 } : null;
}
var QZ_TWIN = { to: 2, too: 2, 'for': 4, fore: 4, ate: 8, won: 1, tan: 10, tin: 10, sex: 6, sicks: 6 };
function qzHeardLast(t) {
if (Object.prototype.hasOwnProperty.call(QZ_TWIN, t))
return { k: 'num', v: QZ_TWIN[t] };
var w = t.split(' ').filter(Boolean);
while (w.length > 1 && /^(dude|man|bro|please|yeah|okay|ok|maybe|probably)$/.test(w[w.length - 1]))
w.pop();
if (w.length < 2)
return null;
var num = function (x) { var n = QZ_NUMW.indexOf(x); return n >= 0 ? n : /^\d{1,3}$/.test(x) ? +x : -1; };
var hits = w.filter(function (x) { return num(x) >= 0 || /^(eleven|twelve|twenty|hundred|half|\d+\.\d+)$/.test(x); }), v = num(w[w.length - 1]);
if (hits.length !== 1 || v < 0 || v > 10)
return null;
if (/^(not|no|minus|negative|than|over|under|below|above|was|were|age|aged|at|by|since|until|before|after|about|and|or|to|that|this|the|which|any|every|some|each|another|other|number|day|chapter|step|part|for|of|with)$/.test(w[w.length - 2]))
return null;
if (v === 1 && w[w.length - 1] !== '1' && w[w.length - 2] !== 'a')
return null;
return { k: 'num', v: v };
}
function qzHeard(text) {
var t = String(text == null ? '' : text).toLowerCase().replace(/[’']/g, '').replace(/[!?;:,]+/g, ' ')
.replace(/\.(?!\d)/g, ' ').replace(/\s+/g, ' ').trim();
if (!t || t === 'no one')
return null;
if (/^(go back( one)?|back|previous( one| question)?)( please)?$/.test(t))
return { k: 'back' };
if (/^((can|could) you )?(say (it|that) again|repeat( it| that| the question)?|again|sorry what|what was that|pardon)( please)?$/.test(t))
return { k: 'again' };
if (/^(pause|stop|hold on|wait)$/.test(t))
return { k: 'pause' };
if (/^(resume|continue|carry on|go on|next|skip|skip it|skip this)$/.test(t))
return { k: 'go' };
var end = qzHeardEnd(t);
if (end)
return end;
var fix = t.match(/^(?:no|nope|actually|sorry|i meant|i mean|change (?:it|that) to|make (?:it|that))\b ?(.*)$/);
if (fix) {
var ft = fix[1].replace(/^(no |actually |sorry |i meant |i mean )+/, ''), f = qzHeardEnd(ft) || qzHeardNum(ft);
return f && f.k === 'num' ? { k: 'fix', v: f.v } : (f || qzHeardLast(t));
}
return qzHeardNum(t) || qzHeardLast(t);
}
var PMC = {};
BANDS.forEach(function (b) { PMC[b] = PAL[b]; });
var SOMA_PLACE_WORDS = ['chest', 'jaw', 'throat', 'stomach', 'neck', 'shoulder', 'shoulders', 'gut',
'belly', 'heart', 'head', 'back', 'rib', 'ribs', 'spine', 'hip', 'hips', 'arm', 'arms', 'hand',
'hands', 'leg', 'legs', 'foot', 'feet', 'face', 'eyes', 'forehead', 'temples', 'muscles', 'body',
'navel', 'diaphragm', 'abdomen', 'sternum', 'skin', 'celiac', 'hypogastric', 'pudendal', 'plexus'];
var NORM_APOS = /['\u2018\u2019]/;
var NORM_TR_I = /[\u0130\u0131]/;
function normMap(t) {
t = String(t || '');
var body = '', bm = [], i, c;
for (i = 0; i < t.length; i++) {
c = t.charAt(i);
c = NORM_TR_I.test(c) ? 'i' : c.toLowerCase();
if (c.length > 1)
c = c.charAt(0);
if (NORM_APOS.test(c))
continue;
if (!/[a-z ]/.test(c))
c = ' ';
body += c;
bm.push(i);
}
var s = ' ', map = [0], prev = true;
for (i = 0; i < body.length; i++) {
var sp = body.charAt(i) === ' ';
if (sp && prev)
continue;
s += body.charAt(i);
map.push(bm[i]);
prev = sp;
}
if (!prev) {
s += ' ';
map.push(t.length);
}
return normSpell(s, map);
}
function normSpell(s, map) {
var ws = s.split(' '), hit = false, i;
var to = ws.map(function (w) { var r = w ? everySpell(w) : w; if (r !== w)
hit = true; return r; });
if (!hit)
return { s: s, map: map };
var out = [], at = 0;
for (i = 0; i < ws.length; i++) {
var a = ws[i].length, b = to[i].length;
for (var k = 0; k < b; k++)
out.push(map[at + (a === b ? k : k === b - 1 ? a - 1 : Math.min(k, a - 1))]);
at += a;
if (i < ws.length - 1) {
out.push(map[at]);
at++;
}
}
return { s: to.join(' '), map: out };
}
var SENT_END = /[.!?;:\n\r]/;
function clauseEnds(t, nm) {
if (nm._ends && nm._endsT === t)
return nm._ends;
var out = [], s = nm.s;
for (var k = 0; k < s.length; k++)
if (s.charAt(k) === ' ' && SENT_END.test(t.charAt(nm.map[k])))
out.push(k);
nm._ends = out;
nm._endsT = t;
return out;
}
function sortedAtLeast(a, v) {
var lo = 0, hi = a.length;
while (lo < hi) {
var mid = (lo + hi) >> 1;
if (a[mid] < v)
lo = mid + 1;
else
hi = mid;
}
return lo;
}
function clauseFloor(t, nm, at) {
t = String(t || '');
var a = clauseEnds(t, nm), top = Math.min(at, nm.s.length - 1);
if (top < 0)
return -1;
var i = sortedAtLeast(a, top + 1) - 1;
return i >= 0 ? a[i] : -1;
}
function wordsOf(t, nm) {
t = String(t || '');
nm = nm || normMap(t);
var out = [], c = 0, g = 0, s = nm.s;
for (var k = 0; k < s.length; k++) {
if (s.charAt(k) !== ' ')
continue;
var raw = t.charAt(nm.map[k]);
if (k > 0 && SENT_END.test(raw)) {
c++;
g++;
}
else if (k > 0 && raw === ',')
g++;
var j = s.indexOf(' ', k + 1);
if (j < 0 || j === k + 1)
continue;
out.push({ at: k, w: s.slice(k + 1, j), s: nm.map[k + 1], e: nm.map[j - 1] + 1, c: c, g: g });
}
return out;
}
var NEG_NOT_DENY = ['stop', 'stops', 'stopped', 'help'];
function wsAt(ws, v) {
var lo = 0, hi = ws.length;
while (lo < hi) {
var mid = (lo + hi) >> 1;
if (ws[mid].at < v)
lo = mid + 1;
else
hi = mid;
}
return lo;
}
var NEG_STEP = wordSet('really that so very even all actually at being be been feeling feel a the bit i im am was exactly particularly overly especially to or any too');
function everyFrame(ws, i, floor) {
var b = [], j = i - 1, c = ws[i] ? ws[i].c : -1;
for (; j >= 0 && b.length < 8 && ws[j].c === c && ws[j].at >= Math.max(floor, 0); j--)
b.push(ws[j]);
var w = function (k) { return b[k] ? b[k].w : ''; };
if (/^(just|only|merely|simply)$/.test(w(0)) && SRC_NEG.indexOf(w(1)) >= 0)
return 0;
if (w(0) === 'to' && w(1) === 'not' && /^(try|trying|tried|tries)$/.test(w(2)))
return 0;
if (/^(neither|nor)$/.test(w(0)))
return b[0];
if (/^(being|feeling)$/.test(w(0)) && /^(done|stopped|stop|without)$/.test(w(1)))
return b[1];
for (var k = 0; k < b.length; k++) {
if (SRC_NEG.indexOf(b[k].w) >= 0) {
if (k < 2)
return null;
return NEG_NOT_DENY.indexOf(w(k - 1)) >= 0 ? null : b[k];
}
if (/^(think|say|believe|mean|suppose)$/.test(b[k].w) && /^(dont|didnt|wouldnt|not|never)$/.test(w(k + 1)))
return b[k + 1];
if (b[k].w === 'neither')
return b[k];
if (!NEG_STEP[b[k].w] && !(ws[i - 1] && b.slice(0, k).some(function (x) { return x.w === 'or' || x.w === 'nor'; })))
return null;
}
return null;
}
function sniffDeny(t, nm, hits) {
var ws = null, cuts = [];
hits.forEach(function (h) {
if (!ws) {
ws = wordsOf(t, nm);
hits.forEach(function (o) { cuts.push({ at: o.at, end: o.at + 1 + String(o.t).length }); });
for (var i = 0; i + 1 < ws.length; i++)
if (ws[i].c === ws[i + 1].c && SRC_NEG.indexOf(ws[i].w) >= 0 && NEG_NOT_DENY.indexOf(ws[i + 1].w) >= 0)
cuts.push({ at: ws[i].at, end: ws[i + 1].at + 1 + ws[i + 1].w.length });
}
var f = clauseFloor(t, nm, h.at);
cuts.forEach(function (c) { if (c.at < h.at && c.end <= h.at && c.end > f)
f = c.end; });
var fr = everyFrame(ws, wsAt(ws, h.at), f);
if (fr === 0 || (!fr && !srcNegated(nm.s, h.at, f)))
return;
if (fr) {
h.neg = true;
h.negw = fr.w;
h.negAt = fr.at;
return;
}
var lo0 = Math.max(f, 0), j = wsAt(ws, h.at), win = [];
while (j > 0 && win.length < SRC_NEG_W && ws[j - 1].at >= lo0)
win.unshift(ws[--j]);
var ng = win.filter(function (w) { return SRC_NEG.indexOf(w.w) >= 0; })[0] || null;
h.neg = true;
h.negw = ng ? ng.w : null;
h.negAt = ng ? ng.at : null;
});
}
var WHO_ME = ['i', 'im', 'ive', 'id', 'me', 'my', 'mine', 'myself', 'we', 'us', 'our', 'ours', 'ourselves', 'weve'];
var WHO_SUBJ = ['he', 'she', 'they', 'hes', 'shes', 'theyre', 'theyve', 'theyll', 'theyd', 'hed'];
var WHO_POSS = ['his', 'her', 'their'];
var WHO_OBJ = ['him', 'them'];
var WHO_YOU = ['you', 'youre', 'youve', 'youd', 'youll'];
var WHO_DET = ['my', 'his', 'her', 'their', 'our', 'your', 'the', 'a', 'an'];
var WHO_OPEN = ['and', 'but', 'then', 'when', 'while', 'because', 'cause', 'so', 'after', 'before', 'until', 'till',
'as', 'if', 'since', 'or', 'that', 'though', 'although', 'once', 'whenever', 'where', 'why', 'how', 'like',
'now', 'today', 'yesterday', 'tonight', 'again', 'also', 'just', 'still', 'even', 'suddenly', 'finally', 'later'];
var WHO_LOSS = ['died', 'death', 'dying', 'passed away', 'grief', 'mourning', 'mourn', 'bereaved', 'loss', 'funeral',
'buried', 'widowed', 'miscarriage', 'stillborn', 'grieving'];
var WHO_OPENER = ['the', 'a', 'an', 'this', 'that', 'these', 'those', 'it', 'its', 'there', 'here', 'what', 'which', 'who',
'whose', 'why', 'how', 'where', 'when', 'everything', 'nothing', 'something', 'anything', 'everyone', 'someone',
'anyone', 'everybody', 'somebody', 'nobody', 'all', 'some', 'most', 'many', 'much', 'more', 'less', 'one', 'each',
'every', 'both', 'either', 'neither', 'no', 'yes', 'ok', 'okay', 'well', 'oh', 'today', 'tonight', 'yesterday',
'tomorrow', 'morning', 'afternoon', 'evening', 'night', 'week', 'weekend', 'day', 'last', 'next', 'first', 'then',
'after', 'before', 'during', 'since', 'later', 'earlier', 'again', 'still', 'even', 'just', 'only', 'also', 'maybe',
'perhaps', 'probably', 'really', 'honestly', 'sometimes', 'often', 'always', 'usually', 'never', 'work', 'life',
'home', 'school', 'things', 'sleep', 'money', 'dinner', 'lunch', 'breakfast', 'traffic', 'weather', 'coffee', 'job',
'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday', 'january', 'february', 'march',
'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december',
'feel', 'felt', 'feeling', 'was', 'been', 'being', 'got', 'getting', 'woke', 'spent', 'kind', 'kinda', 'sort',
'pretty', 'super', 'bit', 'kept', 'went'];
function whoKnown0(w) {
var own = function (o) { return Object.prototype.hasOwnProperty.call(o, w); };
if (own(LEX) || own(ADJ2CHG) || own(LEXMOD))
return true;
if ([WHO_ME, WHO_SUBJ, WHO_POSS, WHO_OBJ, WHO_YOU, WHO_DET, WHO_OPEN, WHO_LOSS, WHO_OPENER, SOMA_PLACE_WORDS, LEXKIN]
.some(function (l) { return l.indexOf(w) >= 0; }))
return true;
if (typeof SRC_NEG !== 'undefined' && SRC_NEG.indexOf(w) >= 0)
return true;
return Object.keys(SRC_DIM_CUE).some(function (k) { return SRC_DIM_CUE[k].indexOf(w) >= 0; });
}
function whoKnown(w) {
if (whoKnown0(w))
return true;
return w.length > 1 && w.charAt(w.length - 1) === 's' && whoKnown0(w.slice(0, -1));
}
function whoStartName(t, ws, j) {
return (j === 0 || ws[j - 1].c !== ws[j].c) && /^[A-Z][a-z]+$/.test(t.slice(ws[j].s, ws[j].e)) && !whoKnown(ws[j].w);
}
function whoLoss(h) {
var m = LEXMETA[h.t];
return WHO_LOSS.indexOf(h.t) >= 0 || !!(m && m.from && WHO_LOSS.indexOf(m.from) >= 0);
}
function whoPerson(w) {
if (WHO_SUBJ.indexOf(w) >= 0 || WHO_POSS.indexOf(w) >= 0 || WHO_OBJ.indexOf(w) >= 0)
return false;
return LEXKIN.indexOf(w) >= 0 || SRC_DIM_CUE.contact.indexOf(w) >= 0;
}
function whoOpens(ws, k) { return k === 0 || ws[k - 1].g !== ws[k].g || WHO_OPEN.indexOf(ws[k - 1].w) >= 0; }
var WHO_DONE_TO = ['humiliated', 'embarrassed', 'shamed',
'humiliates', 'embarrasses', 'ignored', 'ignores', 'ignoring', 'rejected', 'rejects', 'abandoned', 'abandons', 'betrayed', 'betrays',
'betraying', 'cheated', 'deceived', 'manipulated', 'manipulates', 'bullied', 'bullies', 'belittled', 'patronised', 'patronized', 'insulted', 'insults',
'mocked', 'mocks', 'ridiculed', 'ridicules', 'teased', 'excluded', 'excludes', 'neglected', 'neglects', 'dismissed', 'criticised', 'criticized',
'threatened', 'frightened', 'frightens', 'terrified', 'hurt', 'hurts', 'crushed', 'devastated', 'disrespected', 'conned', 'tricked',
'gaslighted', 'invalidated', 'undervalued', 'deserted', 'interrupted', 'upset', 'upsets', 'disappointed', 'annoys', 'disgusts', 'infuriates', 'irritates'];
function whoDoneToMe(ws, i) {
var nx = ws[i + 1];
return WHO_DONE_TO.indexOf(ws[i].w) >= 0 && !!nx && nx.g === ws[i].g && (nx.w === 'me' || nx.w === 'myself');
}
function whoOf(t, ws, i) {
var g = ws[i].g, j, w, k;
if (whoDoneToMe(ws, i))
return null;
if (i > 0 && ws[i - 1].g === g && (WHO_POSS.indexOf(ws[i - 1].w) >= 0 || WHO_OBJ.indexOf(ws[i - 1].w) >= 0))
return { k: i - 1, j: i - 1 };
for (j = i - 1; j >= 0 && ws[j].g === g; j--) {
w = ws[j].w;
if (WHO_ME.indexOf(w) >= 0)
return null;
if (WHO_SUBJ.indexOf(w) >= 0)
return { k: j, j: j };
if (whoPerson(w)) {
k = j;
if (k > 0 && ws[k - 1].g === g && LEXKIN.indexOf(ws[k - 1].w + ' ' + w) >= 0)
k--;
if (k > 0 && ws[k - 1].g === g && WHO_DET.indexOf(ws[k - 1].w) >= 0)
k--;
if (whoOpens(ws, k))
return { k: k, j: j };
j = k;
continue;
}
if (WHO_POSS.indexOf(w) >= 0 && whoOpens(ws, j))
return { k: j, j: j };
if (WHO_YOU.indexOf(w) >= 0 && whoOpens(ws, j))
return { k: j, j: j, unclear: true };
if (j > 0 && ws[j - 1].c === ws[j].c && /^[A-Z][a-z]+$/.test(t.slice(ws[j].s, ws[j].e)) && whoOpens(ws, j))
return { k: j, j: j };
if (whoStartName(t, ws, j))
return { k: j, j: j, unclear: true };
}
return null;
}
function whoQuestion(t, ws, i) {
var g = ws[i].g, j = i - 1;
function at(k) { return k >= 0 && ws[k].g === g ? ws[k].w : ''; }
if (/^(very|really|so|quite|still)$/.test(at(j)))
j--;
if (at(j) === 'not')
j--;
if (!/^(felt|feel|was|am|were|are|wasnt|arent|werent)$/.test(at(j--)))
return null;
if (!/^(i|we)$/.test(at(j--)))
return null;
if (!/^(if|whether)$/.test(at(j--)))
return null;
if (/^(me|us)$/.test(at(j)))
j--;
if (!/^(asked|asks)$/.test(at(j)))
return null;
return whoOf(t, ws, j);
}
function sniffWho(t, nm, hits) {
var ws = null, byAt = null;
hits.forEach(function (h) {
if (h.received || h.own)
return;
if (h.kind !== 'adj' && / (for|out|down|small|back)$/.test(h.t) && /\bme\b/.test(h.t) && !h.neg)
return;
if (h.theirs) {
h.other = true;
h.whoAt = h.at;
h.who = 'them';
return;
}
if (!ws) {
ws = wordsOf(t, nm);
byAt = {};
ws.forEach(function (w, i) { byAt[w.at] = i; });
}
var i = byAt[h.at];
if (i === undefined)
return;
var q = whoQuestion(t, ws, i);
if (q) {
h.question = true;
h.other = true;
h.whoAt = ws[q.k].at;
h.who = ws.slice(q.k, q.j + 1).map(function (x) { return x.w; }).join(' ');
if (h.neg) {
delete h.neg;
delete h.negw;
delete h.negAt;
}
return;
}
if (h.band === 'coherent' || h.neg || whoLoss(h))
return;
var r = whoOf(t, ws, i);
if (!r)
return;
h.other = true;
h.whoAt = ws[r.k].at;
h.who = ws.slice(r.k, r.j + 1).map(function (x) { return x.w; }).join(' ');
if (r.unclear)
h.unclear = true;
});
}
function wordSet(s) { var o = Object.create(null); s.split(' ').forEach(function (w) { o[w] = 1; }); return o; }
Object.keys(EVERY_MOD).forEach(function (k) { if (LEXMOD[k] === undefined)
LEXMOD[k] = EVERY_MOD[k]; });
var EVERY_SPL = null;
function everyNear(a, b) {
var la = a.length, lb = b.length, i = 0, j = 0;
if (la === lb) {
while (i < la && a.charAt(i) === b.charAt(i))
i++;
if (a.slice(i + 1) === b.slice(i + 1))
return true;
return a.charAt(i) === b.charAt(i + 1) && a.charAt(i + 1) === b.charAt(i) && a.slice(i + 2) === b.slice(i + 2);
}
if (la > lb) {
var x = a;
a = b;
b = x;
la = a.length;
lb = b.length;
}
if (lb - la !== 1)
return false;
while (i < la && a.charAt(i) === b.charAt(i))
i++;
return a.slice(i) === b.slice(i + 1);
}
function everySpell(w) {
if (Object.prototype.hasOwnProperty.call(EVERY_SPELL, w))
return EVERY_SPELL[w];
if (w.length < 7)
return w;
if (!EVERY_SPL) {
EVERY_SPL = { memo: Object.create(null), n: 0, known: Object.create(null), long: [] };
Object.keys(LEX).concat(Object.keys(ADJ2CHG)).forEach(function (k) {
k.split(' ').forEach(function (x) { EVERY_SPL.known[x] = 1; });
if (k.length >= 7 && k.indexOf(' ') < 0 && EVERY_SPL.long.indexOf(k) < 0)
EVERY_SPL.long.push(k);
});
EVERY_REAL.forEach(function (x) { EVERY_SPL.known[x] = 1; });
}
var m = EVERY_SPL.memo;
if (m[w] !== undefined)
return m[w];
var r = w;
if (!EVERY_SPL.known[w]) {
var c = EVERY_SPL.long.filter(function (k) { return k.charAt(0) === w.charAt(0) && Math.abs(k.length - w.length) < 2 && everyNear(w, k); });
if (c.length === 1)
r = c[0];
}
if (EVERY_SPL.n++ > 4000) {
EVERY_SPL.memo = m = Object.create(null);
EVERY_SPL.n = 0;
}
m[w] = r;
return r;
}
var NODE_ADDR = {};
NODES.forEach(function (n) { if (n.n)
NODE_ADDR[n.i] = n.n; });
var SRC_NEG = ['not', 'no', 'never', 'nobody', 'none', 'cannot', 'cant', 'didnt', 'dont',
'doesnt', 'wont', 'wasnt', 'werent', 'isnt', 'arent', 'havent', 'hasnt', 'couldnt', 'wouldnt'];
var SRC_NEG_W = 2;
function srcNegated(src, at, floor) {
var f = (typeof floor === 'number' && floor >= 0) ? floor + 1 : 0;
var s = String(src), w = 32, lo, before;
for (;;) {
lo = Math.max(f, at - w);
before = s.slice(lo, at).trim().split(' ');
if (lo === f || before.length > SRC_NEG_W)
break;
w *= 2;
}
var run = before.slice(Math.max(0, before.length - SRC_NEG_W));
return run.some(function (w) { return SRC_NEG.indexOf(w) >= 0; });
}
var SRC_DIM_CUE = {
trigger: ['when', 'after', 'because', 'as soon as', 'the moment', 'right before', 'just before'],
contact: ['he', 'she', 'they', 'him', 'her', 'them', 'his', 'their', 'someone', 'somebody',
'everyone', 'everybody', 'nobody', 'people', 'boss', 'manager', 'colleague', 'partner',
'husband', 'wife', 'boyfriend', 'girlfriend', 'mother', 'father', 'mum', 'mom', 'dad',
'parents', 'son', 'daughter', 'brother', 'sister', 'friend', 'friends', 'family', 'kids',
'child', 'children', 'teacher', 'client'],
prediction: ['will', 'wont', 'theyll', 'itll', 'ill be', 'ill never', 'ill end up', 'ill lose',
'ill have to', 'ill always', 'going to', 'gonna',
'expect', 'expected', 'expecting', 'what if', 'would happen', 'bound to'],
belief: ['i believe', 'i must', 'i have to', 'i should', 'if i', 'i always', 'i never',
'people always', 'nobody ever'],
meaning: ['means', 'meant', 'mean that', 'says about me', 'proves', 'which means', 'what it means'],
goal: ['i want', 'i wanted', 'i wish', 'i need', 'i needed', 'i hope', 'i would like', 'id like',
'trying to']
};
function safeOf(text) {
var t = String(text || ''), nm = normMap(t), src = nm.s, hits = [];
SAFE_WORDS.forEach(function (row) {
if (!row.on)
return;
row.say.forEach(function (w) {
var at = src.indexOf(' ' + w + ' ');
while (at >= 0) {
hits.push({ t: w, fam: row.k, band: 'safe', at: at, held: row.held[w] });
at = src.indexOf(' ' + w + ' ', at + 1);
}
});
});
if (!hits.length)
return [];
hits.forEach(function (h) {
if (h.held !== undefined)
return;
hits.forEach(function (o) {
if (h.held === undefined && o.held && o.t.length < h.t.length && o.at + o.t.length === h.at + h.t.length && o.at >= h.at)
h.held = o.held;
});
});
hits.forEach(function (h) { if (h.held === undefined)
h.held = null; });
hits = hits.filter(function (h) {
return !hits.some(function (o) {
return o !== h && o.t.length > h.t.length && o.at <= h.at
&& o.at + o.t.length >= h.at + h.t.length;
});
});
hits.forEach(function (h) {
var after = h.at + 1 + h.t.length;
if (h.held && !SENT_END.test(t.charAt(nm.map[after]))
&& h.held.some(function (x) { return src.indexOf(' ' + x + ' ', after) === after; }))
h.why = 'idiom';
});
hits.forEach(function (h) {
var after = h.at + 1 + h.t.length;
if (!h.why && SAFE_ENDS.indexOf(h.t) >= 0 && src.slice(after).trim() && !/[,.!?;:\n\r]/.test(t.charAt(nm.map[after]))
&& !SAFE_THEN.some(function (x) { return src.indexOf(' ' + x + ' ', after) === after; }))
h.why = 'idiom';
});
sniffDeny(t, safeBreaks(t, nm), hits);
hits.forEach(function (h) { if (h.neg && !h.why)
h.why = 'no'; });
var ask = hits.filter(function (h) { return !h.why && !h.t.split(' ').some(function (w) { return WHO_ME.indexOf(w) >= 0; }); });
if (ask.length)
sniffWho(t, nm, ask);
hits.forEach(function (h) { if (h.other && !h.unclear && !h.why)
h.why = 'other'; });
var ws = null;
hits.forEach(function (h) {
if (h.why)
return;
if (!ws)
ws = wordsOf(t, nm);
if (safeQuoted(t, nm, ws, h))
h.why = 'quoted';
});
return hits;
}
function safeBreaks(t, nm) {
var ws = wordsOf(t, nm), ends = clauseEnds(t, nm).slice(), fill = /^(no|nope|nah|yes|yeah|honestly|really|actually|seriously|just)$/;
for (var i = 0; i + 1 < ws.length; i++) {
var w = ws[i].w;
if (SRC_NEG.indexOf(w) < 0 && w !== 'nope' && w !== 'nah')
continue;
var mark = /[,\-\u2013\u2014\u2026]/.test(t.slice(ws[i].e, ws[i + 1].s)), j = i + 1;
while (j + 1 < ws.length && fill.test(ws[j].w))
j++;
var self = /^(i|im|ive|id|ill)$/.test(ws[j].w);
if (/^(no|nope|nah)$/.test(w) ? (mark || self) : (mark && self))
ends.push(ws[i + 1].at);
}
ends.sort(function (a, b) { return a - b; });
return { s: nm.s, map: nm.map, _ends: ends, _endsT: t };
}
function safeQuoted(t, nm, ws, h) {
var i = -1, k;
for (k = 0; k < ws.length; k++)
if (ws[k].at === h.at) {
i = k;
break;
}
if (i < 0)
return false;
var raw = nm.map[h.at + 1], before = t.slice(0, raw), q = -1, n = 0;
for (k = 0; k < before.length; k++)
if (/["“”]/.test(before.charAt(k))) {
n++;
q = k;
}
var inQuote = n % 2 === 1;
var topic = SAFE_TOPIC.indexOf(h.t) >= 0 && ws.slice(Math.max(0, i - 3), i)
.some(function (x) { return x.c === ws[i].c && SAFE_ABOUT.indexOf(x.w) >= 0; });
if (!inQuote && !topic)
return false;
for (k = i - 1; k >= 0; k--) {
if (ws[k].c !== ws[k + 1].c && t.charAt(nm.map[ws[k + 1].at]) !== ':')
break;
var w = ws[k].w;
if (SAFE_WORK.indexOf(w) >= 0 && (topic || ws[k].e <= q))
return true;
if (inQuote && ws[k].e <= q && SAFE_SAY_V.indexOf(w) >= 0) {
var who = whoOf(t, ws, k);
if (who && !who.unclear)
return true;
}
}
return false;
}
function srcSafe(text) {
return safeOf(text).some(function (h) { return !h.why; });
}
const DEG = Math.PI / 180;
function _sin(d) { return Math.sin(d * DEG); }
function _cos(d) { return Math.cos(d * DEG); }
function _norm(d) { return ((d % 360) + 360) % 360; }
function julianDay(y, m, d, hours) {
if (m <= 2) {
y -= 1;
m += 12;
}
var A = Math.floor(y / 100), B = 2 - A + Math.floor(A / 4);
return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1))
+ d + B - 1524.5 + (hours || 0) / 24;
}
function j2000(jd) { return jd - 2451545.0; }
function sunLon(jd) {
var n = j2000(jd);
var L = _norm(280.460 + 0.9856474 * n);
var g = _norm(357.528 + 0.9856003 * n);
return _norm(L + 1.915 * _sin(g) + 0.020 * _sin(2 * g));
}
function moonLon(jd) {
var n = j2000(jd);
var Lp = _norm(218.316 + 13.176396 * n);
var M = _norm(134.963 + 13.064993 * n);
var Ms = _norm(357.529 + 0.98560028 * n);
var D = _norm(297.850 + 12.190749 * n);
var F = _norm(93.272 + 13.229350 * n);
var l = Lp
+ 6.289 * _sin(M)
- 1.274 * _sin(M - 2 * D)
+ 0.658 * _sin(2 * D)
- 0.186 * _sin(Ms)
- 0.059 * _sin(2 * M - 2 * D)
- 0.057 * _sin(M - 2 * D + Ms)
+ 0.053 * _sin(M + 2 * D)
+ 0.046 * _sin(2 * D - Ms)
+ 0.041 * _sin(M - Ms)
- 0.035 * _sin(D)
- 0.031 * _sin(M + Ms)
- 0.015 * _sin(2 * F - 2 * D)
+ 0.011 * _sin(M - 4 * D);
return _norm(l);
}
function gmst(jd) {
var n = j2000(jd), T = n / 36525.0;
return _norm(280.46061837 + 360.98564736629 * n + 0.000387933 * T * T);
}
function ascendant(jd, lat, lon) {
var lst = _norm(gmst(jd) + lon);
var e = 23.4392911;
var y = -_cos(lst), x = _sin(lst) * _cos(e) + Math.tan(lat * DEG) * _sin(e);
var a = Math.atan2(y, x) / DEG;
return _norm(a + 180);
}
function signOf(lon) { return Math.floor(_norm(lon) / 30) % 12; }
const PLACE = {
'Asheville, NC': { lat: 35.595, lon: -82.552, tz: -5, dst: 'us', z: 'America/New_York' },
'Chicago, IL': { lat: 41.878, lon: -87.630, tz: -6, dst: 'us', z: 'America/Chicago' },
'Portland, OR': { lat: 45.515, lon: -122.679, tz: -8, dst: 'us', z: 'America/Los_Angeles' },
'Santa Fe, NM': { lat: 35.687, lon: -105.938, tz: -7, dst: 'us', z: 'America/Denver' },
'Boulder, CO': { lat: 40.015, lon: -105.271, tz: -7, dst: 'us', z: 'America/Denver' },
'Boston, MA': { lat: 42.360, lon: -71.059, tz: -5, dst: 'us', z: 'America/New_York' },
'Oaxaca, MX': { lat: 17.073, lon: -96.727, tz: -6, dst: 'none', z: 'America/Mexico_City' },
'Lisbon, PT': { lat: 38.722, lon: -9.139, tz: 0, dst: 'eu', z: 'Europe/Lisbon' },
'Greenwich, CT': { lat: 41.027, lon: -73.629, tz: -5, dst: 'us', z: 'America/New_York' }
};
function _nthSunday(y, m, n) {
var d = new Date(Date.UTC(y, m - 1, 1));
var shift = (7 - d.getUTCDay()) % 7;
return 1 + shift + (n - 1) * 7;
}
function _lastSunday(y, m) {
var d = new Date(Date.UTC(y, m, 0));
var last = d.getUTCDate();
return last - ((d.getUTCDay() + 7) % 7);
}
function usDST(y, m, d) {
if (y >= 2007) {
var s = _nthSunday(y, 3, 2), e = _nthSunday(y, 11, 1);
return (m > 3 && m < 11) || (m === 3 && d >= s) || (m === 11 && d < e);
}
var s2 = _nthSunday(y, 4, 1), e2 = _lastSunday(y, 10);
return (m > 4 && m < 10) || (m === 4 && d >= s2) || (m === 10 && d < e2);
}
function euDST(y, m, d) {
var s = _lastSunday(y, 3), e = _lastSunday(y, 10);
return (m > 3 && m < 10) || (m === 3 && d >= s) || (m === 10 && d < e);
}
var _ZFMT = {};
function _zfmt(z) {
if (!z || typeof z !== 'string')
return null;
if (_ZFMT[z] !== undefined)
return _ZFMT[z];
var f = null;
try {
f = new Intl.DateTimeFormat('en-US-u-ca-gregory-nu-latn', { timeZone: z, hourCycle: 'h23',
year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric' });
}
catch (e) {
f = null;
}
return (_ZFMT[z] = f);
}
function _zoff(f, t) {
var q = {};
f.formatToParts(new Date(t)).forEach(function (x) { q[x.type] = +x.value; });
return Date.UTC(q.year, q.month - 1, q.day, q.hour, q.minute, q.second) - Math.floor(t / 1000) * 1000;
}
function zoneOffsets(z, y, m, d, hrs) {
var f = _zfmt(z);
if (!f)
return null;
var L = Date.UTC(y, m - 1, d) + Math.round(hrs * 3600000);
var a = _zoff(f, L - 86400000), b = _zoff(f, L + 86400000);
var cand = (a === b) ? [a] : [a, b];
var real = cand.filter(function (o) { return _zoff(f, L - o) === o; });
return (real.length ? real : cand).map(function (o) { return o / 3600000; });
}
const POLAR = 90 - 23.4392911;
var _ZPT = null, _ZCANON = null;
function _dms(s) {
var w = (s.length % 2) ? 3 : 4;
return (s[0] === '-' ? -1 : 1) * (+s.slice(1, w) + (+s.slice(w, w + 2)) / 60 + (+s.slice(w + 2) || 0) / 3600);
}
function _zcanon(z) {
try {
return new Intl.DateTimeFormat('en-US', { timeZone: z }).resolvedOptions().timeZone;
}
catch (e) {
return null;
}
}
function zonePoint(z) {
if (!z || typeof z !== 'string')
return null;
if (!_ZPT) {
_ZPT = {};
Object.keys(ZONEPT).forEach(function (r) {
ZONEPT[r].split(' ').forEach(function (t) {
var m = /^(.+?)([+-]\d{4}(?:\d{2})?)([+-]\d{5}(?:\d{2})?)$/.exec(t);
if (m)
_ZPT[r + '/' + m[1]] = { lat: _dms(m[2]), lon: _dms(m[3]) };
});
});
}
var key = _ZPT[z] ? z : null, c = null;
if (!key) {
c = _zcanon(z);
if (c && _ZPT[c])
key = c;
}
if (!key && c) {
if (!_ZCANON) {
_ZCANON = {};
Object.keys(_ZPT).forEach(function (k) { var kc = _zcanon(k); if (kc && !_ZCANON[kc])
_ZCANON[kc] = k; });
}
key = _ZCANON[c] || null;
}
if (!key)
return null;
var p = _ZPT[key];
if (Math.abs(p.lat) >= POLAR)
return null;
return { lat: p.lat, lon: p.lon, zone: key, approx: true };
}
function bornYMD(s) {
if (typeof s !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(s))
return null;
var p = s.split('-'), y = +p[0], m = +p[1], d = +p[2];
if (y < 1 || m < 1 || m > 12 || d < 1)
return null;
var leap = (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
var dim = [31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m - 1];
return d <= dim ? [y, m, d] : null;
}
function bornHM(s) {
var q = typeof s === 'string' && /^(\d{1,2}):(\d{2})(?::\d{2})?$/.exec(s);
if (!q)
return null;
var h = +q[1], mi = +q[2];
return (h < 24 && mi < 60) ? [h, mi] : null;
}
function birthJD(bt) {
if (!bt || !bt.d)
return null;
var ymd = bornYMD(bt.d);
if (!ymd)
return null;
var y = ymd[0], m = ymd[1], d = ymd[2];
var pl = PLACE[bt.p] || null;
var hrs = 12, timed = false;
if (bt.t) {
var hm = bornHM(bt.t);
if (!hm)
return null;
hrs = hm[0] + hm[1] / 60;
timed = true;
}
var off = pl ? pl.tz : 0, dst = false;
if (pl && pl.dst === 'us')
dst = usDST(y, m, d);
if (pl && pl.dst === 'eu')
dst = euDST(y, m, d);
if (dst)
off += 1;
var last = 23 + 59 / 60;
var zn = bt.z || (pl && pl.z) || '';
var zo = zn ? zoneOffsets(zn, y, m, d, hrs) : null;
if (zo) {
off = zo[0];
dst = null;
var zspan = zo.length > 1 ? [julianDay(y, m, d, hrs - Math.max(zo[0], zo[1])),
julianDay(y, m, d, hrs - Math.min(zo[0], zo[1]))] : null;
if (!timed) {
var z0 = zoneOffsets(zn, y, m, d, 0), z1 = zoneOffsets(zn, y, m, d, last);
zspan = [julianDay(y, m, d, 0 - Math.max.apply(null, z0)), julianDay(y, m, d, last - Math.min.apply(null, z1))];
}
return { jd: julianDay(y, m, d, hrs - off), place: pl || zonePoint(zn), timed: timed, offset: off, dst: dst,
span: zspan, zone: zn };
}
var span = timed ? (pl ? null : [julianDay(y, m, d, hrs - 14), julianDay(y, m, d, hrs + 12)])
: (pl ? [julianDay(y, m, d, 0 - off), julianDay(y, m, d, last - off)]
: [julianDay(y, m, d, 0 - 14), julianDay(y, m, d, last + 12)]);
return { jd: julianDay(y, m, d, hrs - off), place: pl, timed: timed, offset: off, dst: dst, span: span };
}
const ZI = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 0, 1];
function atSpan(b, f) {
if (!b.span)
return f(b.jd);
var a = f(b.span[0]);
return a === f(b.span[1]) ? a : null;
}
function sunSign(d, bt) {
var b = birthJD(bt || { d: d });
if (b) {
var i = atSpan(b, function (jd) { return signOf(sunLon(jd)); });
if (i === null)
return null;
var z = ZSIGN[ZI[i]];
return { nm: z[2], el: z[3], mode: z[4] };
}
var ymd = bornYMD(d);
if (!ymd)
return null;
var m = ymd[1], day = ymd[2];
for (var j = 0; j < ZSIGN.length; j++) {
var a = ZSIGN[j], c = ZSIGN[(j + 1) % 12];
if ((m === a[0] && day >= a[1]) || (m === c[0] && day < c[1]))
return { nm: a[2], el: a[3], mode: a[4] };
}
return null;
}
function moonSign(bt) {
var b = birthJD(bt);
if (!b)
return null;
var i = atSpan(b, function (jd) { return signOf(moonLon(jd)); });
return i === null ? null : ZSIGN[ZI[i]];
}
function risingSign(bt) {
var b = birthJD(bt);
if (!b || !b.place || !b.timed)
return null;
if (b.span && (b.span[1] - b.span[0]) * 24 > 2)
return null;
var P = b.place, i = atSpan(b, function (jd) { return signOf(ascendant(jd, P.lat, P.lon)); });
return i === null ? null : ZSIGN[ZI[i]];
}
function lifePath(d) {
if (!bornYMD(d))
return null;
var v = d.replace(/-/g, '').split('').reduce(function (a, c) { return a + +c; }, 0);
while (v > 9 && v !== 11 && v !== 22 && v !== 33)
v = String(v).split('').reduce(function (a, c) { return a + +c; }, 0);
return v;
}
function chineseElement(y) { return CELEM[y % 10]; }
function chineseYear(bt) {
if (!bornYMD(bt.d))
return null;
var y = +bt.d.split('-')[0], b = birthJD(bt);
if (!b)
return y;
var lc = julianDay(y, 2, 4, 0), guard = 0;
while (guard++ < 8) {
var diff = ((sunLon(lc) - 315 + 540) % 360) - 180;
if (Math.abs(diff) < 1e-4)
break;
lc -= diff / 0.9856474;
}
return atSpan(b, function (jd) { return jd < lc ? y - 1 : y; });
}
const NUM_LET = (function () {
var m = {}, A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
for (var i = 0; i < 26; i++)
m[A[i]] = (i % 9) + 1;
return m;
})();
const NUM_VOW = 'AEIOU';
const NUM_MASTER = [11, 22, 33];
const NUM_DEBT = [13, 14, 16, 19];
function numReduce(n) {
var v = Math.abs(n | 0);
while (v > 9 && NUM_MASTER.indexOf(v) < 0)
v = String(v).split('').reduce(function (a, c) { return a + +c; }, 0);
return v;
}
function numIsVowel(s, i) {
var c = s[i];
if (NUM_VOW.indexOf(c) >= 0)
return true;
if (c !== 'Y')
return false;
var prev = s[i - 1], next = s[i + 1];
if (prev && NUM_VOW.indexOf(prev) >= 0)
return false;
if (next && NUM_VOW.indexOf(next) >= 0)
return false;
return true;
}
function numClean(s) {
return String(s || '').toUpperCase().replace(/[^A-Z ]/g, ' ')
.replace(/\s+/g, ' ').trim();
}
function numParts(s) { var c = numClean(s); return c ? c.split(' ') : []; }
function numSum(part, mode) {
var t = 0;
for (var i = 0; i < part.length; i++) {
var v = NUM_LET[part[i]];
if (!v)
continue;
var vow = numIsVowel(part, i);
if (mode === 'vowel' && !vow)
continue;
if (mode === 'cons' && vow)
continue;
t += v;
}
return t;
}
function numAcross(parts, mode) {
var each = parts.map(function (p) { return numReduce(numSum(p, mode)); });
var flat = parts.reduce(function (a, p) { return a + numSum(p, mode); }, 0);
return { each: each, byPart: numReduce(each.reduce(function (a, v) { return a + v; }, 0)),
flatTotal: flat, flat: numReduce(flat) };
}
function numDebt(total) {
var v = Math.abs(total | 0);
while (v > 9) {
if (NUM_DEBT.indexOf(v) >= 0)
return v;
v = String(v).split('').reduce(function (a, c) { return a + +c; }, 0);
}
return null;
}
const NUM_CORE = {
1: { n: 'The one who starts', ex: 'builds first and asks after', so: 'wants to be the origin of it',
pe: 'arrives direct, and early' },
2: { n: 'The one who joins', ex: 'works through the other person', so: 'wants to be met',
pe: 'arrives quiet, and reads the room' },
3: { n: 'The one who expresses', ex: 'makes the thing visible', so: 'wants to be heard',
pe: 'arrives bright, and talking' },
4: { n: 'The one who builds', ex: 'puts a floor under it', so: 'wants it to hold',
pe: 'arrives solid, and early' },
5: { n: 'The one who moves', ex: 'changes the conditions', so: 'wants the exit unlocked',
pe: 'arrives fast, and unpinned' },
6: { n: 'The one who tends', ex: 'carries what others put down', so: 'wants to be needed',
pe: 'arrives warm, and responsible' },
7: { n: 'The one who looks', ex: 'takes it apart to see it', so: 'wants to know',
pe: 'arrives reserved, and watching' },
8: { n: 'The one who commands', ex: 'moves the resource', so: 'wants the authority real',
pe: 'arrives weighted, and in charge' },
9: { n: 'The one who completes', ex: 'finishes what was handed over', so: 'wants it to mean something',
pe: 'arrives wide, and already leaving' },
11: { n: 'The one who channels', ex: 'carries more current than the wire is rated for',
so: 'wants the signal clean', pe: 'arrives charged, and unsettling' },
22: { n: 'The one who makes it real', ex: 'lands the thing nobody could land',
so: 'wants it built', pe: 'arrives steady, and very large' },
33: { n: 'The one who teaches', ex: 'raises the whole room',
so: 'wants the others through', pe: 'arrives given away' }
};
const NUM_STONE = {
1: 'straight at it', 2: 'alongside it', 3: 'talking about it', 4: 'shoring it up',
5: 'moving around it', 6: 'carrying it', 7: 'studying it', 8: 'owning it', 9: 'releasing it'
};
function numerology(name, birthDate) {
var parts = numParts(name);
if (!parts.length)
return null;
var all = numAcross(parts, 'all'), vow = numAcross(parts, 'vowel'), con = numAcross(parts, 'cons');
var first = parts[0], last = parts[parts.length - 1];
var lp = null, bday = null, bdayR = null;
if (birthDate && /^\d{4}-\d{2}-\d{2}$/.test(birthDate)) {
lp = lifePath(birthDate);
bday = +birthDate.split('-')[2];
bdayR = numReduce(bday);
}
var expr = all.byPart;
var mat = (lp !== null) ? numReduce(lp + expr) : null;
return {
parts: parts,
each: parts.map(function (p, i) {
return { nm: p.charAt(0) + p.slice(1).toLowerCase(),
v: all.each[i], total: numSum(p, 'all'),
debt: numDebt(numSum(p, 'all')),
says: (NUM_CORE[all.each[i]] || {}).n || '',
role: i === 0 ? 'first' : (i === parts.length - 1 ? 'last' : 'middle') };
}),
expression: expr, expressionFlat: all.flat, expressionTotal: all.flatTotal,
soul: vow.byPart, personality: con.byPart,
lifePath: lp, birthday: bday, birthdayReduced: bdayR, maturity: mat,
split: (all.byPart !== all.flat) ? { byPart: all.byPart, flat: all.flat } : null,
debt: numDebt(all.flatTotal),
cornerstone: first.charAt(0), capstone: last.charAt(last.length - 1),
cornerSays: NUM_STONE[NUM_LET[first.charAt(0)]] || '',
capSays: NUM_STONE[NUM_LET[last.charAt(last.length - 1)]] || '',
master: NUM_MASTER.filter(function (m) {
return expr === m || vow.byPart === m || con.byPart === m || lp === m;
})
};
}
var DAY_MS = 86400000;
function pracDay(t) {
var d = new Date(t);
if (isNaN(d))
return null;
return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / DAY_MS);
}
function pracSoon(d, today) { return d !== null && (today === null || d <= today + 1); }
function pracDays(p, now) { return pracDaysAt(p, pracDay(now || Date.now())); }
function pracDaysAt(p, today) {
var seen = {}, out = [];
var put = function (k) { if (!pracSoon(k, today) || seen[k])
return; seen[k] = 1; out.push(k); };
((p && p.rituals) || []).forEach(function (x) {
if (x && x.done === false)
return;
put(pracDay(x && x.t));
});
chalRows(p).forEach(function (r) { r.did.forEach(put); });
mornRows(p).forEach(function (f) { put(pracDay(f.t)); });
return out.sort(function (a, b) { return b - a; });
}
function streakRead(p, now) {
var days = pracDays(p, now), today = pracDay(now || Date.now());
if (!days.length || today === null)
return { run: 0, live: false, last: null, best: 0, days: 0, today: today };
var best = 1, cur = 1;
for (var j = 1; j < days.length; j++) {
if (days[j] === days[j - 1] - 1) {
cur++;
if (cur > best)
best = cur;
}
else
cur = 1;
}
var gap = today - days[0];
return { run: days.length, live: gap <= 1, last: days[0], best: best, days: days.length, gap: gap, today: today };
}
function meterGroundCount(m) {
var seen = {}, n = 0;
((m && m.unique) || []).forEach(function (k) {
var a = String(k).split(':')[0];
if (a && !seen[a]) {
seen[a] = 1;
n++;
}
});
return n;
}
function ledgerRead(p, now) {
var mins = 0, plan = 0, doneN = 0, today = pracDay(now || Date.now());
((p && p.rituals) || []).forEach(function (x) {
var m = (x && +x.min) || 0;
plan += m;
var done = (x && x.done !== undefined) ? !!x.done : true;
if (done && pracSoon(pracDay(x && x.t), today)) {
mins += m;
doneN++;
}
});
var m = (p && p.meter) || {};
var clear = 0, carry = 0;
((p && p.axes) && CHILD.forEach(function (c) {
var a = p.axes[c.nm] || {};
if ((a.opp || 0) >= 4)
clear++;
if ((a.held || 0) >= 4)
carry++;
}));
return { minutes: mins, planned: plan, done: doneN,
rituals: ((p && p.rituals) || []).length,
lines: +m.lines || 0, ground: meterGroundCount(m),
clear: clear, carry: carry, snaps: ((p && p.history) || []).length };
}
var INTENT_DAYS = 7;
function intentionRead(p, now) {
var today = pracDay(now || Date.now()), said = 0, did = 0, broken = [];
((p && p.rituals) || []).forEach(function (x) {
if (!x || x.done === undefined)
return;
var d = pracDay(x.t);
if (d === null || today === null)
return;
if (today - d < 0 || today - d >= INTENT_DAYS)
return;
said++;
if (x.done)
did++;
else
broken.push({ t: x.t, band: x.band || '' });
});
return { said: said, did: did, days: INTENT_DAYS,
pct: said ? 100 * did / said : null, broken: broken };
}
function becomingRead(p) {
var av = (p && p.avatar) || {};
return String(av.description || '').trim() || String(av.name || '').trim() || null;
}
var BACK_GAP = 14;
function pracTracks(p, today) {
var by = {}, seen = {};
((typeof PRACTICE !== 'undefined' && PRACTICE) || []).forEach(function (x) { if (x && x.track)
by[x.k] = x.track; });
((p && p.rituals) || []).forEach(function (x) {
if (!x || x.done === false || !Array.isArray(x.steps))
return;
if (today !== undefined && !pracSoon(pracDay(x.t), today))
return;
x.steps.forEach(function (k) { if (by[k])
seen[by[k]] = 1; });
});
var all = {};
Object.keys(by).forEach(function (k) { all[by[k]] = 1; });
return { done: Object.keys(seen).length, all: Object.keys(all).length };
}
function pracBack(days) {
for (var i = 1; i < days.length; i++)
if (days[i - 1] - days[i] >= BACK_GAP)
return true;
return false;
}
function axesValued(p) {
var n = 0, ax = (p && p.axes) || {};
CHILD.forEach(function (c) {
var a = ax[c.nm] || {}, said = (typeof ixGet === 'function') ? ixGet(p, 'axes', c.nm) : null;
if (said !== null || (+a.held || 0) > AXIS_BLANK || (+a.opp || 0) > 0)
n++;
});
return n;
}
function storyDays(p, today) {
var seen = {}, n = 0;
((p && p.story && p.story.entries) || []).forEach(function (e) {
var k = pracDay(e && e.t);
if (!pracSoon(k, today) || seen[k])
return;
seen[k] = 1;
n++;
});
return n;
}
function embodyKeys(p, seat) {
var n = 0;
((p && p.meter && p.meter.unique) || []).forEach(function (k) {
var node = BY[+String(k).split(':')[0]];
if (node && node.b === seat)
n++;
});
return n;
}
function embodyRead(p) {
var ev = (p && p.practice && p.practice.evidence) || [], by = {};
ev.forEach(function (e) {
if (!e || e.type !== 'behavioral' || e.source !== 'user')
return;
if (e.src !== 'known' && e.src !== 'user_confirmed')
return;
var m = /^addr:(\d{1,4})$/.exec(e.pattern_id || ''), node = m && BY[+m[1]];
if (!node || BANDS.indexOf(node.b) < 0)
return;
if (typeof e.before !== 'number' || !isFinite(e.before))
return;
if (embodyKeys(p, node.b) > e.before && !by[node.b])
by[node.b] = e.id;
});
var seats = BANDS.filter(function (b) { return !!by[b]; });
return { n: seats.length, seats: seats, by: by };
}
function markFirstAt(rows) {
var t = null;
(rows || []).forEach(function (x) { var v = Date.parse(x && x.t); if (!isNaN(v) && (t === null || v < t))
t = v; });
return t;
}
function markQuestDone(p, kind) {
return questRuns(p).filter(function (r) { var d = questRunDef(r); return !!d && d.kind === kind && questState(r).status === 'completed'; })
.map(function (r) { return { t: questState(r).endedAt }; });
}
var FIELD_FIRST = 'from:field';
function centresAt(p) {
var m = (p && p.meter) || {}, open = {}, when = {};
(m.unique || []).forEach(function (k) { var n = BY[+String(k).split(':')[0]]; if (n)
open[n.b] = 1; });
(m.firsts || []).forEach(function (f) {
var a = f && /^addr:(\d+)$/.exec(f.k), n = a && BY[+a[1]], t = n ? Date.parse(f.t) : NaN;
if (!isNaN(t) && (when[n.b] === undefined || t < when[n.b]))
when[n.b] = t;
});
var all = BANDS.every(function (b) { return open[b]; }), dated = BANDS.every(function (b) { return when[b] !== undefined; });
return { all: all, at: all && dated ? Math.max.apply(null, BANDS.map(function (b) { return when[b]; })) : null };
}
var MARKS = [
{ k: 'first', fam: 'Practice', b: 'Root', nm: 'First run',
to: 'Mark one ritual done.',
d: 'You marked one ritual done. The instrument is no longer a thing you are reading about.',
ic: 'M12 21V6 M7 11l5-5 5 5',
t: function (l) { return l.done >= 1; } },
{ k: 'days3', draft: true, fam: 'Practice', b: 'Root', nm: 'Three days',
to: 'Practice on three days. They do not need to be in a row.',
d: 'Three days of practice on the record.',
ic: 'M4 6h16v14H4z M4 11h16 M8 3v4 M16 3v4 M8 15h8',
t: function (l, s) { return s.days >= 3; } },
{ k: 'rit5', draft: true, fam: 'Practice', b: 'Root', nm: 'Five rituals',
to: 'Mark five rituals done.',
d: 'Five rituals marked done.',
ic: 'M12 3a9 9 0 100 18 9 9 0 100-18 M8 12l3 3 5-6',
t: function (l) { return l.done >= 5; } },
{ k: 'rit10', draft: true, fam: 'Practice', b: 'Root', nm: 'Ten rituals',
to: 'Mark ten rituals done.',
d: 'Ten rituals marked done.',
ic: 'M12 3a9 9 0 100 18 9 9 0 100-18 M9 8v8 M15 8v8',
t: function (l) { return l.done >= 10; } },
{ k: 'rit25', draft: true, fam: 'Practice', b: 'Root', nm: 'Twenty five rituals',
to: 'Mark twenty five rituals done.',
d: 'Twenty five rituals marked done.',
ic: 'M12 3a9 9 0 100 18 9 9 0 100-18 M8 8h8v8H8z',
t: function (l) { return l.done >= 25; } },
{ k: 'rit50', draft: true, fam: 'Practice', b: 'Root', nm: 'Fifty rituals',
to: 'Mark fifty rituals done.',
d: 'Fifty rituals marked done.',
ic: 'M12 3a9 9 0 100 18 9 9 0 100-18 M12 7l5 9H7z',
t: function (l) { return l.done >= 50; } },
{ k: 'rit100', draft: true, fam: 'Practice', b: 'Root', nm: 'One hundred rituals',
to: 'Mark one hundred rituals done.',
d: 'One hundred rituals marked done.',
ic: 'M12 3a9 9 0 100 18 9 9 0 100-18 M12 7v10 M7 12h10',
t: function (l) { return l.done >= 100; } },
{ k: 'week', fam: 'Practice', b: 'Root', nm: 'Seven days',
to: 'Practice on seven days. They do not need to be in a row.',
d: 'Seven days of practice on the record. This is where it stops being a decision each morning.',
ic: 'M4 6h16v14H4z M4 11h16 M8 3v4 M16 3v4',
t: function (l, s) { return s.days >= 7; } },
{ k: 'days14', draft: true, fam: 'Practice', b: 'Root', nm: 'Fourteen days',
to: 'Practice on fourteen days. They do not need to be in a row.',
d: 'Fourteen days of practice on the record.',
ic: 'M4 6h16v14H4z M4 11h16 M8 3v4 M16 3v4 M8 15h8 M8 18h8',
t: function (l, s) { return s.days >= 14; } },
{ k: 'month', fam: 'Practice', b: 'Root', nm: 'Thirty days',
to: 'Practice on thirty days. They do not need to be in a row.',
d: 'Thirty days of practice on the record. The nervous system has had long enough to believe you.',
ic: 'M4 6h16v14H4z M4 11h16 M8 3v4 M16 3v4 M9 15l2 2 4-4',
t: function (l, s) { return s.days >= 30; } },
{ k: 'days60', draft: true, fam: 'Practice', b: 'Root', nm: 'Sixty days',
to: 'Practice on sixty days. They do not need to be in a row.',
d: 'Sixty days of practice on the record.',
ic: 'M4 6h16v14H4z M4 11h16 M8 3v4 M16 3v4 M9 14l6 5 M15 14l-6 5',
t: function (l, s) { return s.days >= 60; } },
{ k: 'season', fam: 'Practice', b: 'Root', nm: 'Ninety days',
to: 'Practice on ninety days. They do not need to be in a row.',
d: 'Ninety days of practice on the record. Nothing about this is a beginner number.',
ic: 'M12 3a9 9 0 109 9 M12 3v9h9 M12 12l5 5',
t: function (l, s) { return s.days >= 90; } },
{ k: 'hour', fam: 'Practice', b: 'Root', nm: 'Sixty minutes',
to: 'Put sixty minutes of practice on the record, spread any way you like.',
d: 'An hour of practice on the record, however it was spread.',
ic: 'M12 3a9 9 0 100 18 9 9 0 100-18 M12 7v5l4 2',
t: function (l) { return l.minutes >= 60; } },
{ k: 'tracks', fam: 'Practice', b: 'Root', nm: 'Every track run',
to: 'Mark a ritual done in every track the practice library carries.',
d: 'A ritual marked done in every track the practice library carries.',
ic: 'M12 3v18 M3 12h18 M6 6l12 12',
t: function (l, s, p) { var t = pracTracks(p, s.today); return t.all > 0 && t.done >= t.all; } },
{ k: 'back', fam: 'Practice', b: 'Root', nm: 'Came back',
to: null,
d: 'Two weeks or more away, then a day of practice. Coming back is the practice too.',
ic: 'M9 5L4 10l5 5 M4 10h10a5 5 0 010 10h-4',
t: function (l, s, p) { return pracBack(pracDaysAt(p, s.today)); } },
{ k: 'released', draft: true, fam: 'Ground', b: 'Throat', nm: 'First release',
to: 'Run one release. Stop whenever you like.',
d: 'You ran your first release, at your own pace.',
ic: 'M7 17a5 5 0 0110 0 M9 12.5V8 M12 11.5V6 M15 12.5V8',
on: function (p) { return markFirstAt(((p && p.meter && p.meter.firsts) || []).filter(function (f) { return f && /^addr:/.test(f.k); })); },
t: function (l) { return l.ground >= 1; } },
{ k: 'five', draft: true, fam: 'Ground', b: 'Throat', nm: 'Five addresses',
to: 'Open five different addresses with a release.',
d: 'Five different addresses opened by release.',
ic: 'M12 5v14 M5 12h14 M6 6h2 M16 6h2 M6 18h2 M16 18h2',
t: function (l) { return l.ground >= 5; } },
{ k: 'ten', fam: 'Ground', b: 'Throat', nm: 'Ten addresses',
to: 'Open ten different addresses with a release. An address is one exact place in your body.',
d: 'Ten distinct addresses opened. Not ten runs. Ten places.',
ic: 'M4 4h7v7H4z M13 4h7v7h-7z M4 13h7v7H4z M13 13h7v7h-7z',
t: function (l) { return l.ground >= 10; } },
{ k: 'quarter', draft: true, fam: 'Ground', b: 'Throat', nm: 'Twenty five addresses',
to: 'Open twenty five different addresses with a release.',
d: 'Twenty five different addresses opened by release.',
ic: 'M3 3h18v18H3z M3 12h18 M12 3v18',
t: function (l) { return l.ground >= 25; } },
{ k: 'fifty', fam: 'Ground', b: 'Throat', nm: 'Fifty addresses',
to: 'Open fifty different addresses with a release.',
d: 'Fifty. Close to half your addresses have been opened at least once.',
ic: 'M3 12h18 M3 7h18 M3 17h18 M7 3v18 M17 3v18',
t: function (l) { return l.ground >= 50; } },
{ k: 'hundred', draft: true, fam: 'Ground', b: 'Throat', nm: 'One hundred addresses',
to: 'Open one hundred different addresses with a release.',
d: 'One hundred different addresses opened by release. Nearly the whole body.',
ic: 'M12 2a10 10 0 100 20 10 10 0 100-20 M12 6a6 6 0 100 12 6 6 0 100-12 M12 10a2 2 0 100 4 2 2 0 100-4',
t: function (l) { return l.ground >= 100; } },
{ k: 'mainquest', draft: true, fam: 'Ground', b: 'Throat', nm: 'First main quest',
to: 'Finish one main quest.',
d: 'You finished a main quest.',
ic: 'M3 20l7-11 4 6 3-4 4 9z M17 11V3 M17 3h5l-2 2.5 2 2.5h-5',
on: function (p) { return markFirstAt(markQuestDone(p, 'main')); },
t: function (l, s, p) { return markQuestDone(p, 'main').length > 0; } },
{ k: 'sidequest', draft: true, fam: 'Ground', b: 'Throat', nm: 'First side quest',
to: 'Finish one side quest.',
d: 'You finished a side quest.',
ic: 'M6 21V4 M6 5h11l-3 4 3 4H6 M14 18l2 2 4-4',
on: function (p) { return markFirstAt(markQuestDone(p, 'side')); },
t: function (l, s, p) { return markQuestDone(p, 'side').length > 0; } },
{ k: 'centres', draft: true, fam: 'Ground', b: 'Throat', nm: 'All seven centers',
to: 'Release at least once at each of the seven centers, root to crown.',
d: 'You have released at least once at each of the seven centers, root to crown.',
ic: 'M12 2.5v1 M12 5.7v1 M12 8.9v1 M12 12a1.6 1.6 0 100 3.2 1.6 1.6 0 000-3.2 M12 17.3v1 M12 20.5v1 M7 4a13 13 0 000 16 M17 4a13 13 0 010 16',
on: function (p) { return centresAt(p).at; },
t: function (l, s, p) { return centresAt(p).all; } },
{ k: 'field', draft: true, fam: 'Ground', b: 'Throat', nm: 'From the Field',
to: 'Pick a point on the Field and run its release. Stop whenever you like.',
d: 'You picked a point on the Field and ran its release.',
ic: 'M12 3a9 9 0 100 18 9 9 0 100-18 M12 8.5a3.5 3.5 0 100 7 3.5 3.5 0 000-7 M18.4 5.6l2.6-2.6',
on: function (p) { return markFirstAt(((p && p.meter && p.meter.firsts) || []).filter(function (f) { return f && f.k === FIELD_FIRST; })); },
t: function (l, s, p) { return ((p && p.meter && p.meter.firsts) || []).some(function (f) { return f && f.k === FIELD_FIRST; }); } },
{ k: 'morning', draft: true, fam: 'Ground', b: 'Throat', nm: 'First morning',
to: 'Finish one morning on the Ritual page. Three minutes is enough.',
d: 'You finished your first morning, start to end.',
ic: 'M3 18h18 M7 18a5 5 0 0110 0 M12 6v3 M5 10.5l1.8 1.8 M19 10.5l-1.8 1.8',
on: function (p) { return markFirstAt(mornRows(p)); },
t: function (l, s, p) { return mornDays(p) >= 1; } },
{ k: 'told', fam: 'Ground', b: 'Throat', nm: 'First story',
to: 'Write one story of something that happened, in your own words.',
d: 'You told it something true and let it read the charge out of that.',
ic: 'M4 5h16v11H8l-4 4z',
on: function (p) { return markFirstAt((p && p.story && p.story.entries) || []); },
t: function (l, s, p) { return !!(p && p.story && (p.story.entries || []).length); } },
{ k: 'kept', fam: 'Ground', b: 'Throat', nm: 'Ten stories',
to: 'Write a story on ten different days.',
d: 'Stories on ten different days. The field is being read from your own words and not from a form.',
ic: 'M4 5h16v11H8l-4 4z M8 9h8 M8 12h5',
t: function (l, s, p) { return storyDays(p, s.today) >= 10; } },
{ k: 'told30', draft: true, fam: 'Ground', b: 'Throat', nm: 'Thirty stories',
to: 'Write a story on thirty different days.',
d: 'Stories on thirty different days.',
ic: 'M4 5h16v11H8l-4 4z M8 9h8 M8 12h8 M16 9v3',
t: function (l, s, p) { return storyDays(p, s.today) >= 30; } },
{ k: 'told50', draft: true, fam: 'Ground', b: 'Throat', nm: 'Fifty stories',
to: 'Write a story on fifty different days.',
d: 'Stories on fifty different days.',
ic: 'M4 5h16v11H8l-4 4z M8 9l4 3 4-3',
t: function (l, s, p) { return storyDays(p, s.today) >= 50; } },
{ k: 'told100', draft: true, fam: 'Ground', b: 'Throat', nm: 'One hundred stories',
to: 'Write a story on one hundred different days.',
d: 'Stories on one hundred different days.',
ic: 'M4 5h16v11H8l-4 4z M12 7v7 M8 10.5h8',
t: function (l, s, p) { return storyDays(p, s.today) >= 100; } },
{ k: 'nine', fam: 'Structure', b: 'Heart', nm: 'Nine axes',
to: 'Answer the question for each of the nine axes in the intake. An axis is a feeling and its opposite.',
d: 'Each of the nine axes, a feeling and its opposite, has a value on your record. None is left empty.',
ic: 'M5 5h14v14H5z M5 10h14 M5 15h14 M10 5v14 M15 5v14',
t: function (l, s, p) { return axesValued(p) >= CHILD.length; } },
{ k: 'laws', fam: 'Structure', b: 'Heart', nm: 'Laws measured',
to: 'Answer every question in the intake.',
d: 'The intake is complete, so integrity is measured rather than assumed.',
ic: 'M12 4v4 M4 8h16 M4 8l-2 5h4z M20 8l-2 5h4z',
t: function (l, s, p) { return !!(p && p.intake && p.intake.completedAt); } },
{ k: 'stated', fam: 'Structure', b: 'Heart', nm: 'Blueprint stated',
to: 'Name your four letter type.',
d: 'You named your type, and the field carries that until you move it.',
ic: 'M4 20V8l8-5 8 5v12 M9 20v-7h6v7',
t: function (l, s, p) { return !!(p && p.seed); } },
{ k: 'aimed', fam: 'Structure', b: 'Heart', nm: 'Purpose set',
to: 'Place your six values on the Avatar page.',
d: 'Six values placed. The compass has something to point at.',
ic: 'M12 3a9 9 0 100 18 9 9 0 100-18 M12 8l3 8-3-2-3 2z',
t: function (l, s, p) { return !!(p && p.purpose && purposeReady && purposeReady(p.purpose)); } },
{ k: 'turned', fam: 'Structure', b: 'Heart', nm: 'First clearing',
to: 'Install the opposite on one of the nine axes. Each release builds it up.',
d: 'One of the nine axes has its opposite installed. An axis is a feeling and its opposite.',
ic: 'M4 12a8 8 0 1116 0 8 8 0 01-16 0 M8 12l3 3 5-6',
t: function (l) { return l.clear >= 1; } },
{ k: 'seat', fam: 'Structure', b: 'Heart', nm: 'Five clear',
to: 'Install the opposite on five axes.',
d: 'Five axes have their opposite installed. That is structure, not a good day.',
ic: 'M4 12a8 8 0 1116 0 8 8 0 01-16 0 M12 4v16 M4 12h16',
t: function (l) { return l.clear >= 5; } },
{ k: 'watched', fam: 'Structure', b: 'Heart', nm: 'Ten snapshots',
to: 'Keep ten readings on file. Each story and each release saves one.',
d: 'Ten readings on file, so the movement is yours to see and not to recall.',
ic: 'M3 17l5-6 4 4 3-4 6 6 M3 5h18v14H3z',
t: function (l) { return l.snaps >= 10; } },
{ k: 'body1', fam: 'Embodiment', b: 'Crown', nm: 'First point embodied',
to: 'Do the thing you are becoming at one of your points, tap I did it, then release there.',
d: 'At one point you did what you are becoming, said so, and released ground there after.',
ic: 'M12 3a3 3 0 100 6 3 3 0 100-6 M12 9v7 M8 21l4-5 4 5 M7 12h10',
t: function (l, s, p) { return embodyRead(p).n >= 1; } },
{ k: 'body3', fam: 'Embodiment', b: 'Crown', nm: 'Three points embodied',
to: 'Do the same at three different points.',
d: 'Three points where you did it, said so, and released ground there after.',
ic: 'M12 3a3 3 0 100 6 3 3 0 100-6 M12 9v7 M8 21l4-5 4 5 M4 13h3 M17 13h3',
t: function (l, s, p) { return embodyRead(p).n >= 3; } },
{ k: 'body7', fam: 'Embodiment', b: 'Crown', nm: 'Every point embodied',
to: 'Do the same at all seven points, root to crown.',
d: 'All seven points, root to crown: you did it, said so, and released ground there after.',
ic: 'M12 2v20 M8 5h8 M7 8h10 M8 11h8 M7 14h10 M8 17h8 M9 20h6',
t: function (l, s, p) { return embodyRead(p).n >= BANDS.length; } }
];
var DLY_SCHEMA_V = 1;
function dlyBlank() { return { v: DLY_SCHEMA_V, days: [], events: [] }; }
function seatField() {
return BANDS.map(function (b, k) {
var g = NODES.filter(function (n) { return n.b === b; });
var s = g.reduce(function (a, n) { return a + (+n.sq || 0); }, 0);
return { seat: b, idx: k, n: g.length, mean: g.length ? s / g.length / 10 : 0, ig: clamp(bandIg(b) / 10, 0, 1) };
});
}
function archExpr(i) {
var a = ARCH[i];
if (!a)
return null;
var s = seatField().filter(function (x) { return x.seat === a.b; })[0];
return s ? clamp(1 - s.mean, 0, 1) : null;
}
function archExprAll() { return ARCH.map(function (a, i) { return archExpr(i); }); }
var SHOW_RECS = [], SHOW_REPLAY = 0, SHOW_SAY = null, SHOW_LAST = null, SHOW_N = 0;
function showOnly(rec) {
var r = arguments.length ? rec : ((typeof CURP !== 'undefined') ? CURP : null);
return !!r && SHOW_RECS.indexOf(r) >= 0;
}
function showRefuse(what, rec) {
if (SHOW_REPLAY > 0)
return false;
var r = (rec !== undefined && rec !== null) ? rec : ((typeof CURP !== 'undefined') ? CURP : null);
if (!showOnly(r))
return false;
SHOW_N++;
SHOW_LAST = { what: String(what || 'run'), name: (r && r.name) || '', n: SHOW_N };
if (typeof SHOW_SAY === 'function') {
try {
SHOW_SAY(SHOW_LAST.what);
}
catch (e) { }
}
return true;
}
function archSelfValid(vals) {
return Array.isArray(vals) && vals.length === ARCH.length
&& vals.every(function (v) { return typeof v === 'number' && isFinite(v) && v >= 0 && v <= 1; });
}
function archSeedEmpty(p) {
if (!p || !p.soul)
return false;
var arcs = (p.soul.arcs || []).slice();
var isDefault = arcs.length === 2 && arcs[0] === 0 && arcs[1] === 1;
var seed = p.archSeed && p.archSeed.order;
var isSeed = !!seed && seed.length === arcs.length && seed.every(function (v, i) { return v === arcs[i]; });
return isDefault || isSeed;
}
function archSeedApply(p, vals) {
if (!p || !p.soul || !archSelfValid(vals))
return null;
if (showRefuse('intake', p))
return null;
if (!archSeedEmpty(p))
return null;
var order = vals.map(function (v, i) { return i; })
.sort(function (a, b) { return vals[b] - vals[a]; })
.slice(0, 4);
p.soul.arcs = order;
if (Array.isArray(p.soul.arcNm))
p.soul.arcNm = order.map(function (i) { return (ARCH[i] && ARCH[i].nm) || null; });
p.archSeed = { at: new Date().toISOString(), vals: vals.slice(), order: order.slice() };
return p.archSeed;
}
function archSelfLoad(p, rec) {
var a = p && p.archSeed;
if (!a || !archSelfValid(a.vals) || !Array.isArray(a.order))
return null;
return { rec: rec == null ? null : rec, vals: a.vals.slice(), order: a.order.slice(), no: archRefused(p) };
}
function archRefused(p) { var a = p && p.archSeed; return !!(a && a.said && a.said.yes === false); }
function archLead(vals) {
var o = vals.map(function (v, i) { return i; }).sort(function (a, b) { return vals[b] - vals[a]; }), n = 0;
while (n < 4 && vals[o[n]] > 0 && vals[o[n]] - vals[o[n + 1]] > 1e-9)
n++;
return o.slice(0, n);
}
function archSelfOn() {
var A = S.archSelf;
return !!A && A.rec === S.rec && A.order.length === S.arcs.length && A.order.every(function (v, i) { return v === S.arcs[i]; });
}
const SAB_SELFNAMES = ['Judge', 'Avoider', 'Micromanager', 'Hyper-Achiever', 'Hyper-Rational',
'Hyper-Vigilant', 'Pleaser', 'Restless', 'Stickler', 'Victim',
'Negotiator', 'Control Freak', 'Imposter', 'Overthinker', 'Perfectionist',
'Aggressor', 'Worrywart', 'Martyr', 'Cynic', 'Deflector'];
(function () {
var missing = SAB_SELFNAMES.filter(function (nm) { return !SAB33_BY[KB_KEY(nm)]; });
if (missing.length)
throw new Error('SAB_SELFNAMES names ' + JSON.stringify(missing) + ' SAB33 does not carry');
})();
const SAB_AXIS_FROM_KEY = { fear: 'Fear', anger: 'Anger', shame: 'Shame', disgust: 'Disgust',
apathy: 'Apathy', shock: 'Shock', sadness: 'Sad', surprise: 'Surprise',
anticipation: 'Anticipation', anxiety: 'Anticipation' };
function sabSelfValid(sel) {
if (!sel || typeof sel !== 'object')
return false;
return Object.keys(sel).every(function (nm) {
return SAB_SELFNAMES.indexOf(nm) >= 0
&& typeof sel[nm] === 'number' && isFinite(sel[nm]) && sel[nm] >= 0 && sel[nm] <= 1;
});
}
function sabSeedAxes(sel) {
var out = {}, wsum = {};
CHARGES.forEach(function (c) { out[c] = AXIS_BLANK; wsum[c] = 0; });
if (!sabSelfValid(sel))
return out;
Object.keys(sel).forEach(function (nm) {
var w = sel[nm];
if (!(w > 0))
return;
var row = SAB33_BY[KB_KEY(nm)];
if (!row)
return;
row[1].forEach(function (part) {
var c = SAB_AXIS_FROM_KEY[part[0]];
if (!c || out[c] == null)
return;
var mid = (part[1] + part[2]) / 2;
out[c] = (out[c] * wsum[c] + mid * w) / (wsum[c] + w);
wsum[c] += w;
});
});
CHARGES.forEach(function (c) { out[c] = Math.round(Math.max(0, Math.min(10, out[c])) * 10) / 10; });
return out;
}
function sabSeedEmpty(p) {
if (!p)
return false;
var held = function (c) { return (p.axes && p.axes[c] && p.axes[c].held != null) ? p.axes[c].held : AXIS_BLANK; };
var cur = p.sabSeed && p.sabSeed.axes;
return CHARGES.every(function (c) { return Math.abs(held(c) - AXIS_BLANK) < 1e-9; })
|| (!!cur && CHARGES.every(function (c) { return cur[c] != null && Math.abs(held(c) - cur[c]) < 1e-9; }));
}
function sabSeedApply(p, sel) {
if (!p || !sabSelfValid(sel))
return null;
if (showRefuse('intake', p))
return null;
if (!sabSeedEmpty(p))
return null;
var ax = sabSeedAxes(sel);
CHARGES.forEach(function (c) {
p.axes[c] = p.axes[c] || { held: AXIS_BLANK, opp: 0 };
p.axes[c].held = ax[c];
});
p.sabSeed = { at: new Date().toISOString(),
names: Object.keys(sel).filter(function (nm) { return sel[nm] > 0; }), axes: ax };
return p.sabSeed;
}
var ACH_EVIDENCE = {};
ACH_EVIDENCE.day = function (p, id) {
var m = /^day:(\d+):(ch:.+)$/.exec(id);
if (!m)
return false;
return chalRows(p).some(function (r) { return r.id === m[2] && r.did.indexOf(+m[1]) >= 0; });
};
ACH_EVIDENCE.press = function () { return true; };
function achMarkLive(p, now) {
var l = ledgerRead(p, now), s = streakRead(p, now), out = [];
MARKS.forEach(function (m) { var ok = false; try {
ok = !!m.t(l, s, p);
}
catch (e) {
ok = false;
} if (ok)
out.push(m); });
return out;
}
ACH_EVIDENCE.nm = ACH_EVIDENCE.seq = ACH_EVIDENCE.w = ACH_EVIDENCE.ran = function () { return true; };
ACH_EVIDENCE.state = function (p, id, now) { var k = id.slice(6); return achMarkLive(p, now).some(function (m) { return m.k === k; }); };
ACH_EVIDENCE.pday = function (p, id, now) { return pracDays(p, now).indexOf(+id.slice(5)) >= 0; };
var QUEST_V = 1;
var QUEST_FLOW = { accepted: { from: ['offered'], to: 'accepted' }, declined: { from: ['offered'], to: 'declined' },
started: { from: ['accepted'], to: 'active' }, paused: { from: ['active'], to: 'paused' }, resumed: { from: ['paused'], to: 'active' },
completed: { from: ['active', 'paused'], to: 'completed' }, cancelled: { from: ['accepted', 'active', 'paused'], to: 'cancelled' },
level: { from: ['accepted', 'active', 'paused'], to: null }, proposed: { from: ['accepted', 'active', 'paused'], to: null },
plan_yes: { from: ['accepted', 'active', 'paused'], to: null }, plan_no: { from: ['accepted', 'active', 'paused'], to: null },
did: { from: ['active', 'paused', 'completed'], to: null }, corrected: { from: ['offered', 'accepted', 'active', 'paused', 'completed'], to: null },
lived_said: { from: ['active', 'paused', 'completed'], to: null }, lived_yes: { from: ['active', 'paused', 'completed'], to: null },
lived_no: { from: ['active', 'paused', 'completed'], to: null } };
var QUEST_FIRST = { offered: -3, accepted: -2, started: -1 };
function questDef(id, v) {
var L = QUEST_DEFS.filter(function (d) { return d.id === id && (v === undefined || d.v === v); });
return L.length ? L.reduce(function (a, b) { return b.v > a.v ? b : a; }) : null;
}
function questRunDef(run) {
var d = run ? (run.def || questDef(run.q, run.qv)) : null;
return d && /^QG\./.test(d.id) && /^Close the /.test(d.title) ? Object.assign({}, d, { title: d.title.replace(/^Close/, 'Slay') }) : d;
}
function questRuns(p) {
var Q = p && p.practice && p.practice.quests;
return Q && Q.v === QUEST_V && Array.isArray(Q.runs) ? Q.runs : [];
}
function questState(run) {
var o = { status: null, level: null, embodiment: 'unknown', pauses: [], edits: [], refs: [], corrections: [], proposal: null,
offeredAt: null, acceptedAt: null, endedAt: null };
if (!run || !Array.isArray(run.steps))
return o;
run.steps.map(function (s, i) { return { s: s, i: i, t: Date.parse(s.at) }; })
.sort(function (a, b) { return a.t - b.t || (QUEST_FIRST[a.s.act] || 0) - (QUEST_FIRST[b.s.act] || 0) || a.i - b.i; }).forEach(function (x) {
var s = x.s, F = QUEST_FLOW[s.act];
if (s.act === 'offered') {
if (!o.status) {
o.status = 'offered';
o.offeredAt = s.at;
}
return;
}
if (!F || F.from.indexOf(o.status) < 0)
return;
if (F.to)
o.status = F.to;
if (s.act === 'accepted') {
o.level = s.level;
o.acceptedAt = s.at;
}
else if (s.act === 'level') {
o.edits.push({ at: s.at, what: 'level', from: o.level, to: s.level });
o.level = s.level;
o.proposal = null;
}
else if (s.act === 'proposed')
o.proposal = { ver: s.ver, by: s.by, at: s.at };
else if (s.act === 'plan_yes' || s.act === 'plan_no') {
if (o.proposal && s.act === 'plan_yes')
o.edits.push({ at: s.at, what: 'plan', to: o.proposal.ver, by: o.proposal.by });
o.proposal = null;
}
else if (s.act === 'paused')
o.pauses.push({ from: s.at, to: null });
else if (s.act === 'resumed')
o.pauses[o.pauses.length - 1].to = s.at;
else if (s.act === 'did')
o.refs.push({ kind: s.ref.kind, id: s.ref.id, on: s.on });
else if (s.act === 'corrected') {
if (o.corrections.indexOf(s.about) < 0)
o.corrections.push(s.about);
}
else if (s.act === 'lived_said')
o.embodiment = o.embodiment === 'confirmed' ? 'confirmed' : 'reported';
else if (s.act === 'lived_yes')
o.embodiment = 'confirmed';
else if (s.act === 'lived_no')
o.embodiment = 'unknown';
if (['completed', 'cancelled', 'declined'].indexOf(o.status) >= 0 && !o.endedAt)
o.endedAt = s.at;
});
return o;
}
var MORN_KEY = 'morning:';
function mornRows(p) { return ((p && p.meter && p.meter.firsts) || []).filter(function (f) { return f && typeof f.k === 'string' && f.k.indexOf(MORN_KEY) === 0; }); }
function mornDays(p) { return mornRows(p).length; }
function memBlank() { return { kept: [], no: [] }; }
const SI_SELFQ = {
Truth: { st: "When I describe what happened, the words match what my body actually registered, even when a softer version would land easier." },
Transparency: { st: "People close to me can see my real reasons for doing things. I'm not running a version of events for an audience." },
Justice: { st: "When I'm the one holding power in a situation, I still weigh the other person's side as carefully as my own." },
Unity: { st: "In the middle of a conflict, I can still feel that the other person and I are part of one field, not two opposing teams." },
Awareness: { st: "I notice a sensation starting in my body before the story about it has fully taken over." },
Nature: { st: "I can let a season of my life end on its own schedule, instead of forcing it to last past its time." },
Presence: { st: "I can stay with what's actually happening right now, instead of drafting the next thing in my head." },
Humility: { st: "When I turn out to be right, I bring it up again later so the room remembers it.", rev: true },
Equanimity: { st: "A piece of bad news can land in me without my whole system jumping straight to the worst version of it." },
Compassion: { st: "I can hold real regard for someone even while I'm still genuinely frustrated with them." },
Forgiveness: { st: "When I think of someone who hurt me, the charge has actually gone down over time, not just gone underground." },
Generosity: { st: "I give things away, including attention, without running the math on what I'll get back for it." },
'Aesthetic Beauty': { st: "I notice and make room for what's beautiful, even on an ordinary day with no one to perform it for." },
Courage: { st: "I say the true thing out loud in the room even while I can feel the fear of how it will land." },
Duty: { st: "If I said I'd do it, it gets done, even once the mood that made it easy to promise has worn off." },
Responsibility: { st: "When something I'm part of goes wrong, I look at my own part in it before I look anywhere else." },
Accountability: { st: "When I get something wrong, I say so plainly, out loud, to the person it affected, without waiting to be caught." },
Temperance: { st: "Once I've had enough of something, I keep going anyway, because stopping feels like losing.", rev: true },
Detachment: { st: "After an outcome is already decided, I keep replaying it in my head until I've made it make sense.", rev: true },
'Non-Harm': { st: "If it would get me heard faster, I'll say the thing I know will hurt.", rev: true },
Patience: { st: "I can let a slow process stay slow, without forcing a result it isn't ready to give yet." }
};
(function () {
var names = SINAMES.slice();
var keys = Object.keys(SI_SELFQ);
var missing = names.filter(function (n) { return keys.indexOf(n) < 0; });
var extra = keys.filter(function (k) { return names.indexOf(k) < 0; });
if (missing.length || extra.length)
throw new Error('SI_SELFQ must cover every law and no other, missing '
+ JSON.stringify(missing) + ' extra ' + JSON.stringify(extra));
})();
const ARCH_SELFQ = {
Warrior: "When something threatens what I'm protecting, I move on it first and sort out the cost afterward.",
Sage: "Before I act, I stop long enough to work out what's actually true.",
Rebel: "When a rule was never mine to begin with, I push back on it openly.",
Caregiver: "I'll put my own plans down to help someone else carry theirs.",
Creator: "When something's missing, I build it out of whatever's actually on hand.",
Magician: "I'd rather change the conditions around a problem than fight the problem directly.",
Ruler: "When there's no order yet, I'm the one who sets it so people can move together.",
Explorer: "I keep going past the point where the path everyone else used ran out.",
Lover: "I move toward the person and say what I actually feel, instead of circling it.",
Jester: "In a heavy room, I'm usually the one who lets the pressure out.",
Everyman: "I stay with the group and work to keep it in one piece, even when it's easier to peel off.",
Innocent: "I take what someone tells me at face value, exactly as they said it."
};
(function () {
var names = ARCH.map(function (a) { return a.nm; });
var keys = Object.keys(ARCH_SELFQ);
var missing = names.filter(function (n) { return keys.indexOf(n) < 0; });
var extra = keys.filter(function (k) { return names.indexOf(k) < 0; });
if (missing.length || extra.length)
throw new Error('ARCH_SELFQ must cover every archetype and no other, missing '
+ JSON.stringify(missing) + ' extra ' + JSON.stringify(extra));
})();
function sabSelfStatement(nm) {
var row = SABDEF[KB_KEY(nm)];
if (!row || !row.q)
return null;
return row.q.split('/').map(function (s) { return s.trim(); }).join(' ');
}
(function () {
var missing = SAB_SELFNAMES.filter(function (nm) { return !sabSelfStatement(nm); });
if (missing.length)
throw new Error('sabSelfStatement has no SABDEF.q for ' + JSON.stringify(missing));
})();
const FUNNELQ_BLOCKS = [
{ key: 'si', label: 'Laws', items: SI.map(function (l) {
return { sec: 'law', nm: l.nm, b: l.b, ic: l.ic,
st: SI_SELFQ[l.nm].st, rev: !!SI_SELFQ[l.nm].rev };
}) },
{ key: 'verp', label: 'Action', items: VERP.map(function (g) {
return { sec: 'gate', nm: g.nm, side: g.side,
st: g.d, rev: g.side === 'lower' };
}) },
{ key: 'arch', label: 'Archetypes', items: ARCH.map(function (a, i) {
return { sec: 'arch', nm: a.nm, i: i, b: a.b, ic: a.ic,
st: ARCH_SELFQ[a.nm] };
}) },
{ key: 'sab', label: 'Saboteurs', items: SAB_SELFNAMES.map(function (nm) {
return { sec: 'sab', nm: nm,
st: sabSelfStatement(nm) };
}) }
];
(function () {
var off = 0;
FUNNELQ_BLOCKS.forEach(function (b) { b.start = off; off += b.items.length; });
var total = off;
if (total !== 59)
throw new Error('FUNNELQ_BLOCKS must total 59 questions, got ' + total);
})();
const FUNNELQ = FUNNELQ_BLOCKS.reduce(function (acc, b) { return acc.concat(b.items); }, []);
if (FUNNELQ.length !== 59)
throw new Error('FUNNELQ must total 59, got ' + FUNNELQ.length);
if (typeof module !== 'undefined' && module.exports) {
Object.assign(module.exports, {compute: compute, cqFigure: cqFigure, cqSuff: cqSuff, blankProfile: blankProfile, loadProfile: loadProfile, linkWrap: linkWrap, archSeedApply: archSeedApply, sabSeedApply: sabSeedApply, sunSign: sunSign, moonSign: moonSign, risingSign: risingSign, chineseYear: chineseYear, lifePath: lifePath, chineseElement: chineseElement, numerology: numerology, birthJD: birthJD, SI: SI, ARCH: ARCH, SAB_PI: SAB_PI, SAB33: SAB33, SABDEF: SABDEF, ZSIGN: ZSIGN, CHINESE: CHINESE, CELEM: CELEM, SAB_SELFNAMES: SAB_SELFNAMES, TRACE_CHAIN: TRACE_CHAIN, VERP: VERP, qzAskOrder: qzAskOrder, qzLight: qzLight, QZ_LIGHT_SAY: QZ_LIGHT_SAY, QZ_LIGHT: QZ_LIGHT, qzHeard: qzHeard, srcSafe: srcSafe, CRISIS_LINES: CRISIS_LINES, CRISIS_SAY: CRISIS_SAY, QZ_ITEMS: QZ_ITEMS, QZ_FIXED: QZ_FIXED, qzVer: qzVer, qzItemById: qzItemById, qzItemLens: qzItemLens, qzLens: qzLens, qzItem: qzItem, qzLaws: qzLaws, qzAskSet: qzAskSet, qzAsked: qzAsked, qzSetOf: qzSetOf, qz2Ends: qz2Ends, QZ2_FIXED: QZ2_FIXED, qzActiveSet: qzActiveSet, FUNNELQ: FUNNELQ, FUNNELQ_BLOCKS: FUNNELQ_BLOCKS});
}
