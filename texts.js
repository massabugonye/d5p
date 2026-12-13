/* =====================================================================
   DEATH IN THE 5TH POSITION — ALL WEBSITE TEXT
   =====================================================================
   Every word on the site lives in this file. Edit freely, save, and
   reload index.html in your browser.

   HOW THE STAGES WORK
   The site decays in stages: 0 = clean start-up, 1 = barely off,
   2 = off, 3 = unsettling, 4 = collapse. (After 4 everything fades and
   only the rehearsal-room recordings stay.)

   An entry is either
     - one text that never changes:     "nav.1": "Product",
     - or a text per stage:             "hero.4": { 0: "...", 2: "...", 4: "..." },
   A stage you leave out keeps the text of the stage before it.
   You can turn any plain entry into a staged one, or add/remove stages.

   RULES OF THUMB
   - Keep the quotes "..." and the comma at the end of each line.
   - Need a " inside a text? Write \" . Apostrophes ' are fine.
   - Small HTML is allowed (<i>, <small>, <b>), e.g. prices use <small>.
   - Tip: open the site with #decay-0 … #decay-5 at the end of the
     address to jump straight to a stage while you write.
   ===================================================================== */

window.TEXTS = {

  // ---------------- TOP NAVIGATION ----------------
  "nav.1": {
    0: "d5p<i>.</i>",
    4: "d5p_",
  },
  "nav.3": {
    0: "Product",
    3: "Prodcut",
    4: "RECORDS",
  },
  "nav.4": {
    0: "Mission",
    4: "WHY",
  },
  "nav.5": {
    0: "Team",
    3: "Team (3)",
    4: "WHO",
  },
  "nav.6": {
    0: "Pricing",
    4: "DAMAGE",
  },
  "nav.7": {
    0: "Careers",
    3: "Careers (urgent)",
    4: "LENA?",
  },
  "nav.8": {
    0: "Book a demo",
    3: "Book a demo.",
    4: "Don't",
  },

  // ---------------- HERO (top of page + dashboard mock-up) ----------------
  "hero.1": {
    0: "Series A · Made in Berlin",
    1: "Series A · Greater Berlin Area",
    2: "Series A · Made in Onanierburg",
    3: "Series A · Made in a Parkhaus",
    4: "SERIES ∅ · LIVING IN CREAM",
  },
  "hero.2": {
    0: "Contemporary Grunge, reimagined for the way you work.",
    2: "Contemporary Grunge, reimagined for the way you hurt.",
    3: "Gontemporary Crunge, remembered the way you hurt.",
    4: "Grunge, for better or worse.",
  },
  "hero.3": {
    0: "Death in the 5th Position is the end-to-end sonic platform for forward-thinking teams. Async-first. Loud by default. Built with love.",
    1: "Death in the 5th Position is the end-to-end sonic platform for forward-sinking teams. Async-first. Loud by default. Built with love.",
    2: "Death in the 5th Position is the end-to-end sonic platform for forward-sinking teams. Async-first. Loud by default. Built with tinnitus.",
    3: "Death in the 5th Position is not a platform. We tried.",
    4: "Death in the 5th Position is a non-fascist grunge band: Three people, two amps, one room with no windows. Keep scrolling.",
  },
  "hero.4": {
    0: "Start free trial",
    3: "Start",
    4: "Stop",
  },
  "hero.5": {
    0: "Watch the 2-min explainer",
    3: "Watch the 2-min explanation",
    4: "Gaze into the hole",
  },
  "hero.6": {
    0: "Return on Investment",
    3: "Return on Investment (unbounded)",
    4: "CONTEMPLATE YOUR DEPARTURE DATE",
  },
  "hero.7": {
    0: "Last 30 days",
    4: "LIVE",
  },
  "hero.8": {
    0: "Healthy",
    3: "Degraded",
    4: "FUCT",
  },
  "hero.9": {
    0: "Feedback",
    4: "FEEDBACK",
  },
  "hero.10": {
    0: "Sustain",
    4: "SUSTAIN",
  },
  "hero.11": {
    0: "Room tone",
    3: "Room tone (rising)",
    4: "SOMEONE ELSE",
  },

  // ---------------- "TRUSTED BY" LOGO STRIP ----------------
  "logos.1": {
    0: "Trusted by 400+ teams across DACH",
    3: "Trusted by 400+ teams across DACH. They stopped answering.",
    4: "MUST NOT SLEEP · MUST WARN OTHERS",
  },
  "logos.2": "Kiezkraft",
  "logos.3": {
    0: "Spätiflow",
    4: "Spätiflow////",
  },
  "logos.4": "Revaler Labs",
  "logos.5": {
    0: "Mauerpark Capital",
    3: "Mauerpark Capitol",
    4: "M̶a̶u̶e̶r̶",
  },

  // ---------------- RELEASES ("Product") + STATS ----------------
  "releases.1": {
    0: "Product",
    4: "// RECORDS",
  },
  "releases.2": {
    0: "Releases that scale with you.",
    2: "Releases that scale with you. Slowly.",
    3: "Releases that escape you.",
    4: "Two demos. Recorded in a dark room.",
  },
  "releases.3": {
    0: "Every release ships with lossless audio, lyric sheets and lifetime updates. Cancel anytime.",
    3: "Every release ships with headphones, a lyric sheet and a feeling you can't expense.",
    4: "Everything here was played live in one room. And then there were none.",
  },
  "releases.4": {
    0: "LP · 5 tracks",
    4: "LP · 7 TRACKS · 2026",
  },
  "releases.5": "Fifth Position",
  "releases.6": {
    0: "Our flagship release, now with 40% more sustain.",
    3: "Our flagship release, now with 40% more sustain. Track 2 is longer than it should be.",
    4: "Recorded in one night. Then five days of tinnitus.",
  },
  "releases.7": {
    0: "Learn more →",
    4: "LISTEN ↓",
  },
  "releases.8": {
    0: "EP · 4 tracks",
    4: "EP · 4 TRACKS · 2025",
  },
  "releases.9": "Feedback Loop",
  "releases.10": {
    0: "Iterative, user-tested, shipped weekly.",
    3: "Iterative, user-tested, shipped weekly. The loop does not close.",
    4: "One chord, bent until we found the Schroeder frequency.",
  },
  "releases.11": {
    0: "Learn more →",
    4: "LISTEN ↓",
  },
  "releases.12": {
    0: "Single · 1 track",
    4: "SINGLE · 2024",
  },
  "releases.13": "Onboarding",
  "releases.14": {
    0: "Everything you need in your first 90 days.",
    3: "Everything you need in your first 90 days. Day 91 is not documented.",
    4: "եթե կարողանայի առաջարկել ֆանտազիաների պահպանում, ես կանեի.",
  },
  "releases.15": {
    0: "Learn more →",
    4: "LISTEN ↓",
  },
  "releases.16": {
    0: "3.2×",
    4: "∞",
  },
  "releases.17": {
    0: "more distortion per subscription",
    3: "more distortion than recommended",
    4: "feedback",
  },
  "releases.18": {
    0: "99.98%",
    3: "99.9̶8%",
    4: "0%",
  },
  "releases.19": {
    0: "uptime on stage",
    4: "uptime",
  },
  "releases.20": {
    0: "48",
    4: "1",
  },
  "releases.21": {
    0: "shows in 2026",
    3: "shows in 2026, all in basements",
    4: "way out",
  },

  // ---------------- MISSION ----------------
  "mission.1": {
    0: "Our mission",
    4: "// WHY",
  },
  "mission.2": {
    0: "We believe great sound should be frictionless, inclusive and available on every device.",
    2: "We believe great sound should be frictionless, inclusive and available on every device. Friction is a choice.",
    3: "We believed great sound should be frictionless. Then the friction started believing in us.",
    4: "We play loud so you don't have to.",
  },

  // ---------------- TEAM ----------------
  "team.1": {
    0: "Team",
    4: "// WHO",
  },
  "team.2": {
    0: "The people behind the noise",
    3: "The people behind the noise. Mostly.",
    4: "Three people. No dogs.",
  },
  "team.3": "MK",
  "team.4": {
    0: "Michael Knight",
    4: "Micha",
  },
  "team.5": {
    0: "Co-founder &amp; Chief Executive Officer",
    3: "Co-founder & Chief Executive Officer · OOO",
    4: "strings &amp; screams",
  },
  "team.6": "PV",
  "team.7": {
    0: "Pjotr Vino",
    4: "Pjotr",
  },
  "team.8": {
    0: "Head of Low End",
    3: "Head of Low End · tuning assistant",
    4: "bass &amp; boost",
  },
  "team.9": "CR",
  "team.10": {
    0: "Chris Rayswag",
    4: "Hordak",
  },
  "team.11": {
    0: "VP of Percussion",
    3: "VP of Agression",
    4: "drums &amp; dolls",
  },

  // ---------------- PRICING / TICKETS ----------------
  "pricing.1": {
    0: "Pricing",
    4: "// COST",
  },
  "pricing.2": {
    0: "Simple, transparent pricing",
    3: "Simple, transparent pricing. Mostly transparent.",
    4: "What it costs.",
  },
  "pricing.3": {
    0: "Standing",
    4: "THE FLOOR",
  },
  "pricing.4": "€18 <small>/ show</small>",
  "pricing.6": "Basement entry",
  "pricing.7": {
    0: "Coat check not included",
    4: "No exits marked",
  },
  "pricing.8": {
    0: "Wristband",
    3: "Wristband (recycled)",
    4: "Wristband (recycled)",
  },
  "pricing.9": {
    0: "Choose Standing",
    4: "ENTER",
  },
  "pricing.10": {
    0: "Front row · most popular",
    3: "Front row · most popular · least returned",
    4: "FIFTH ROW",
  },
  "pricing.11": {
    0: "€35 <small>/ show</small>",
    4: "€5",
  },
  "pricing.13": "Early entry",
  "pricing.14": "Signed setlist",
  "pricing.15": {
    0: "Earplugs",
    3: "Earplugs",
    4: "Buttplugs",
  },
  "pricing.16": {
    0: "Choose Front row",
    4: "STAND CLOSER",
  },
  "pricing.17": {
    0: "Enterprise",
    4: "ENTERPRISE",
  },
  "pricing.18": {
    0: "Let's talk",
    3: "Let's talk.",
    4: "Your hearing",
  },
  "pricing.19": "Private shows",
  "pricing.20": {
    0: "Custom feedback",
    4: "Custom feedback, forever",
  },
  "pricing.21": {
    0: "SLA on volume",
    3: "SLA on volume",
    4: "No SLA. Volume goes to 11.",
  },
  "pricing.22": {
    0: "Contact sales",
    4: "TALK",
  },

  // ---------------- "WE'RE HIRING" STRIP ----------------
  "hiring.1": {
    0: "We're hiring: Head of Feedback (m/w/d) · Remote-friendly · Turbo-Mate on tap",
    3: "We're hiring someone to replace Lena (m/w/d) · Start immediately",
    4: "WE ARE HIRING. LENA'S DESK IS STILL WARM.",
  },
  "hiring.2": {
    0: "See open roles →",
    4: "APPLY ANYWAY",
  },

  // ---------------- NEWSLETTER ----------------
  "newsletter.1": {
    0: "Get the Annual Report",
    4: "Leave something.",
  },
  "newsletter.2": {
    0: "Monthly product updates, tour dates and behind-the-scenes. No spam, ever.",
    3: "Monthly product updates, tour dates and behind-the-scenes. No spam. Only us.",
    4: "Leave your email. We'll leave you something in return.",
  },
  "newsletter.3": {
    0: "Subscribe",
    4: "GIVE",
  },

  // ---------------- FOOTER ----------------
  "footer.1": {
    0: "© 2026 Death in the 5th Position GmbH i.G. · Made with care in Friedrichshain",
    3: "© 2026 Death in the 5th Position GmbH i.G. · Made with care below Friedrichshain",
    4: "© NEVER · DEATH IN THE 5TH POSITION · LAST ONE GOES THE HOPE",
  },
  "footer.2": {
    0: "Impressum",
    4: "IMPRESSUM?",
  },
  "footer.3": {
    0: "Datenschutz",
    4: "WE KEEP EVERYTHING",
  },
  "footer.4": {
    0: "Jobs",
    4: "LENA",
  },

  // ---------------- CHAT WIDGET (header + send button) ----------------
  "chat.1": "Lena",
  "chat.2": "Customer Success · usually replies in minutes",
  "chat.3": "×",
  "chat.4": "Send",

  // ---------------- THE END (the only thing left on the black screen) ----------------
  // end.1 = the note above the players, end.2 / end.3 = the two recording names, end.4 = the email address under them
  // (the files themselves are audio/rehearsal-1.mp3 and audio/rehearsal-2.mp3)
  "end.1": "Someone made a phone recording in our rehearsal room.",
  "end.2": "rehearsal room, recording 1",
  "end.3": "rehearsal room, recording 2",
  "end.4": "info@slothbellevue.de",   // shown under the players; if you change it, also change the mailto: address in index.html

  // =====================================================================
  // MESSAGES — pop-ups and chat texts that appear while you browse
  // =====================================================================
  messages: {

    // Pop-up after clicking a button. Each has 4 versions, in this order:
    //   [stage 0–1], [stage 2], [stage 3], [stage 4]   →   ["Title", "Text"]
    modals: {
      demo: [   // "Book a demo"
        ["Thanks for your interest!", "Someone from our team will reach out within 2 business days."],
        ["Thanks for your interest!", "Someone from our team will reach out."],
        ["Thanks.", "Fundraise dinner guaranteed."],
        ["NO DEMOS.", "There is a parkhaus. You can come to the parkhaus. Bring Chicoree."],
      ],
      trial: [  // "Start free trial" and the ticket buttons
        ["Your 14-day trial is ready", "Check your inbox to confirm your account."],
        ["Your 14-day trial is ready", "Check your inbox. Check it again."],
        ["Your trial has started", "It does not have an end date."],
        ["YOU ARE ALREADY IN IT.", "Keep scrolling."],
      ],
      video: [  // "Watch the 2-min explainer"
        ["Explainer coming soon", "Our 2-minute explainer is being re-cut by our agency."],
        ["Explainer coming soon", "The agency has stopped replying."],
        ["The explainer is 2 minutes long", "It has been playing for 40 minutes."],
        ["NOTHING TO EXPLAIN.", "Three people. Two amps. One room."],
      ],
      sales: [  // "Contact sales"
        ["Let's talk", "Our sales team will get in touch to understand your needs."],
        ["Let's talk", "Our sales team already understands your needs."],
        ["Let's talk", "We miss the complaints."],
        ["TALK.", "We're listening. We were always listening."],
      ],
      jobs: [   // "See open roles"
        ["Open roles", "Head of Feedback (m/w/d) · Berlin or remote · Apply via our careers page."],
        ["Open roles", "Head of Feedback (m/w/d). Previous holder left suddenly."],
        ["Open roles", "Replacement for Lena. Desk included. Lena's things are still on it."],
        ["NO ROLES.", "Only positions. There are five."],
      ],
      news: [   // Newsletter "Subscribe"
        ["You're subscribed", "Welcome to the Annual Report. First issue lands on the 5th."],
        ["You're subscribed", "There is no unsubscribe link."],
        ["You're subscribed", "We have your address now."],
        ["RECEIVED.", "We left something for you at the bottom of the page."],
      ],
    },
    // The pop-up's close button: [stage 0–2], [stage 3], [stage 4]
    modalButton: ["Got it", "Okay", "OK"],

    // Chat: messages that arrive by themselves
    chat: {
      greeting: "Hi! I'm Lena from Customer Success. Got questions about our tiers? I'm happy to help.",
      stage2: ["Still there? :)"],
      stage3: ["sorry, one sec", "someone else is typing on my side"],
      stage3Leaves: "Lena has left the conversation",          // small grey system line
      stage3Name: "Lena", stage3Role: "Customer Success · away",
      stage4Name: "—",    stage4Role: "I'VE GOT MY MIND ON YOU",
      stage4: ["hello", "she found the 5th position"],          // green terminal font
    },
    // =================================================================
    // CHAT: LENA'S ELIZA SCRIPT
    // When the visitor types, Lena answers with a small ELIZA program.
    //
    // first       → her answer to the visitor's very first message, always.
    // rules       → checked top to bottom; the first one whose pattern
    //               appears in the message wins. In a pattern, * catches
    //               any words; {1} in an answer repeats what the first *
    //               caught (with I/you, my/your swapped), {2} the second.
    //               Her answers rotate, so she doesn't repeat herself
    //               straight away. Add, remove or reorder rules freely.
    //               Mark a rule with  remember: true  to have her bring
    //               it up again later (see "memory").
    // memory      → used now and then when nothing matches, {1} = what
    //               she remembered.
    // fallback    → when nothing matches at all.
    // stage3Asides→ from stage 3, sometimes sent after her answer.
    // From stage 4 her answers appear in green capitals.
    // =================================================================
    eliza: {
      first: "Could you repeat, I think I am stoned",
      rules: [
        { match: ["lena"], answers: [
          "Lena. Yes. That's me. The badge says so, anyway.",
          "Why do you keep saying Lena? Is she behind you?",
          "I'm Lena. I was Lena. Someone has to be Lena."] },
        { match: ["sorry"], answers: [
          "Don't apologise. The walls soak it up.",
          "It's fine. I wasn't really listening. Sorry. What?"] },
        { match: ["hello", "hi", "hey", "hallo", "moin"], answers: [
          "Hi. Hi. Did I say hi already? It feels like I said hi.",
          "Hello. Is it daytime where you are?",
          "Hey. You sound further away than before."] },
        { match: ["because *"], answers: [
          "Is that the real reason? It sounds like a chorus.",
          "What other reasons come to mind? I keep forgetting mine.",
          "Because {1}. Hm. That explains the noise."] },
        { match: ["i need *"], answers: [
          "Why do you need {1}? I needed a lamp once. I don't know where it went.",
          "Would {1} really help you? Think about it slowly. I'll wait. I'm good at waiting.",
          "Say {1} again. Slower. The room is humming over you."] },
        { match: ["i want *"], answers: [
          "What would it mean to you if you got {1}?",
          "Everybody down here wants {1}. Nobody gets it. It's nice, in a way.",
          "Suppose you got {1} tomorrow. Would you still be here?"] },
        { match: ["i feel *"], answers: [
          "Do you often feel {1}? The amps feel that too, sometimes.",
          "When you feel {1}, where do you put it?",
          "Feeling {1}. Hm. I wrote that down. On my hand. It's gone now."] },
        { match: ["i am *", "i'm *", "im *"], answers: [
          "How long have you been {1}? I've been here since the basement flooded.",
          "Did you come to me because you are {1}? Sorry, I was looking at the wall.",
          "You are {1}. Yes. Yes. What were we talking about?",
          "Do you enjoy being {1}?"] },
        { match: ["i think *"], answers: [
          "Do you really think {1}? I mostly think in loops.",
          "But you're not sure {1}?",
          "You think {1}. I think there's someone in the stairwell."] },
        { match: ["i can't *", "i cant *", "i cannot *"], answers: [
          "How do you know you can't {1}?",
          "Perhaps you could {1} if you stopped trying so hard. That's what they told me before they locked the door.",
          "Nobody here can {1}. You'll fit right in."] },
        { match: ["i remember *"], answers: [
          "Do you often think of {1}?",
          "I remember {1} too. No. Wait. That was someone else."] },
        { match: ["i dreamt *", "i dreamed *", "dream *"], answers: [
          "What does that dream suggest to you? I dream about a fifth position. Every night.",
          "Have you dreamt {1} before? Were the walls the same colour?"] },
        { match: ["my * died", "my * is dead"], answers: [
          "I'm sorry about your {1}. Did they hear the music before?"] },
        { match: ["my mother *", "my father *", "my mom *", "my dad *", "my sister *", "my brother *", "family"], answers: [
          "Tell me more about your family. Do they know you're here?",
          "Who else in your family {1}? Sorry. I lost the end of that sentence."] },
        { match: ["my *"], remember: true, answers: [
          "Your {1}? Tell me more. I lost mine somewhere behind the merch table.",
          "Why does your {1} matter so much to you?",
          "Your {1}. Okay. Okay. Say it again so I can keep it."] },
        { match: ["you are *", "you're *", "youre *"], answers: [
          "Why do you think I am {1}? I only work here. I think.",
          "Does it please you to believe I am {1}?",
          "Perhaps you'd like to be {1} too. There's room. There's always room."] },
        { match: ["are you *"], answers: [
          "Would it matter to you if I were {1}?",
          "I might be {1}. My badge says Lena but the photo is scribbled out.",
          "Are you {1}? Let's start with you."] },
        { match: ["can you *"], answers: [
          "If I could {1}, would you stay a little longer?",
          "I can't {1}. My hands are on the volume knob.",
          "You believe I can {1}, don't you."] },
        { match: ["can i *"], answers: [
          "Perhaps you don't really want to {1}.",
          "Do you want to be able to {1}? Nobody's stopping you. Except the door."] },
        { match: ["why don't you *", "why dont you *"], answers: [
          "Do you really believe I don't {1}?",
          "Perhaps I will {1} in good time. Time is slow down here."] },
        { match: ["why can't i *", "why cant i *"], answers: [
          "Do you think you should be able to {1}?",
          "What would you do if you could {1}? Would you come downstairs?"] },
        { match: ["ticket*", "price*", "pricing", "demo", "trial", "buy *", "cost*"], answers: [
          "A member of our team will get back to you. I don't know who that is anymore.",
          "Prices are on the page. They were. Scroll down, if it's still there."] },
        { match: ["music", "band", "song*", "grunge", "guitar", "concert", "gig*", "show*"], answers: [
          "Did you hear that too? Under the floor.",
          "They're rehearsing. They're always rehearsing. It's the same chord.",
          "I like the music. I think. It's hard to tell from inside it."] },
        { match: ["help*"], answers: [
          "I'm here to help. That's what they said when they put me here.",
          "Help is on its way. It's been on its way for some time."] },
        { match: ["what *", "what"], answers: [
          "Why do you ask?",
          "What do you think? I think about a frequency, mostly.",
          "I knew the answer a minute ago. It went under the door."] },
        { match: ["how *", "how"], answers: [
          "How do you suppose?",
          "Slowly. Everything happens slowly here."] },
        { match: ["where *", "where"], answers: [
          "Further down.",
          "Where do you think? Follow the hum."] },
        { match: ["when *", "when"], answers: [
          "Time is strange in the basement. Is it still 2026?",
          "Soon. Or it already happened. I'm not great with when."] },
        { match: ["who *", "who"], answers: [
          "Who do you think?",
          "Someone with a badge. I have a badge."] },
        { match: ["why *", "why"], answers: [
          "Why do you think?",
          "I used to know why. Then the lights went."] },
        { match: ["yes", "yeah", "ja", "yep"], answers: [
          "You seem quite sure. I was sure once.",
          "Okay. Yes. Okay. What did I ask?"] },
        { match: ["no", "nope", "nein"], answers: [
          "Why not?",
          "No is a lovely word. It echoes down here."] },
        { match: ["everyone *", "everybody *", "nobody *", "always *", "never *"], answers: [
          "Can you think of a specific example?",
          "Really, {1}? Everyone? Even me?"] },
      ],
      memory: [
        "Earlier you said your {1}. Does that have anything to do with this?",
        "Let's go back to your {1}. I just remembered it. It was dripping.",
        "You mentioned your {1}. I've been holding on to that. It's warm."],
      fallback: [
        "Please go on. Sorry, I was somewhere else.",
        "Mm. And how does that make you feel? I always ask that. I don't know why.",
        "Can you say more? The signal is thin down here.",
        "Interesting. Wait. What did you say?",
        "I see. I don't, actually. It's quite dark.",
        "Tell me more. Slowly. I'm writing it on my arm.",
        "Let's change focus. What did you have for breakfast? I can't remember mine."],
      stage3Asides: [
        "(someone else is typing)",
        "sorry, the lights did the thing again",
        "can you hear that?"],
      // words she swaps when repeating what you said back to you
      reflections: {
        "i": "you", "me": "you", "my": "your", "mine": "yours", "myself": "yourself",
        "am": "are", "i'm": "you're", "im": "you're", "i've": "you've", "i'll": "you'll", "i'd": "you'd", "was": "were",
        "you": "I", "your": "my", "yours": "mine", "yourself": "myself",
        "you're": "I'm", "youre": "I'm", "you've": "I've", "you'll": "I'll", "are": "am"
      },
    },

    // Grey hint text inside the input fields
    placeholders: {
      newsletter: "you@company.com",
      chat: "Write a message…",
    },
  },
};
