/* ==========================================================
   content.js – the signed-off L2 Life Skills EOS question bank.
   Copied verbatim from level_2_life_skills_eos_assessment_v2.html
   (qid, LO, Bloom, thinking level, options, answer keys, scoring).
   Names Payal (L2LS09) and Rohan (L2LS10) follow the L2_LS content sheet.
   Do NOT edit wording or keys here without content QC.
   ========================================================== */
window.CONTENT = {
  schema: "ulipsu.eos-content.v1",
  eosId: "EOS_L2_LS",
  packageId: "EOS_L2_LS_v1.0.0",
  title: "Level 2 · Life Skills EOS",
  level: 2,
  theme: "LS",
  themeName: "Life Skills",
  version: "1.0.0",
  estimatedMinutes: 20,
  scoringConfig: {
    weightsByThinkingLevel: {
      "Recall/Understand": 4,
      "Application": 6,
      "HOTS": 10
    },
    maxPerIlm: 20,
    maxRankPoints: 120,
    bands: [
      { minPercent: 85, band: "Gold", title: "Master Pathfinder", cssClass: "band-gold" },
      { minPercent: 70, band: "Silver", title: "Skill Navigator", cssClass: "band-silver" },
      { minPercent: 50, band: "Bronze", title: "Rising Explorer", cssClass: "band-bronze" },
      { minPercent: 0,  band: "Explorer", title: "Curious Explorer", cssClass: "band-explorer" }
    ]
  },
  ilms: [
    { code: "L2LS09", name: "Be a Play-fessional: Make Your Hobby Count!" },
    { code: "L2LS10", name: "Inner Quotient: The Key to Emotional Fitness" },
    { code: "L2LS11", name: "Fact or Fiction: Mastering Information Literacy" },
    { code: "L2LS12", name: "Own the Stage: Cultivate Relationship Skills" },
    { code: "L2LS13", name: "Norms and Social Awareness: Building a Culture of Respect" },
    { code: "L2LS14", name: "Note-Taking Mastery: Unlocking Academic Growth" }
  ],
  questions: [
    /* ---------------- ILM 1: L2LS09 · Be a Play-fessional: Make Your Hobby Count! ---------------- */
    {
      qid: "L2-LS-001",
      number: 1,
      ilmCode: "L2LS09",
      ilmName: "Be a Play-fessional: Make Your Hobby Count!",
      lo: "LS.L2.09.1",
      bloom: "Understand",
      thinkingLevel: "Recall/Understand",
      difficulty: "Easy",
      type: "mcq-single",
      lockOptionOrder: false,
      scenario: "Payal loves photography and clicks pictures of plants and insects in her neighbourhood every weekend.",
      stem: "Which skill is Payal most likely developing through her photography hobby?",
      options: [
        "Observation and attention to detail",
        "Speed and physical coordination",
        "Memorising facts and test strategies"
      ],
      correct: [0]
    },
    {
      qid: "L2-LS-002",
      number: 2,
      ilmCode: "L2LS09",
      ilmName: "Be a Play-fessional: Make Your Hobby Count!",
      lo: "LS.L2.09.2",
      bloom: "Apply",
      thinkingLevel: "Application",
      difficulty: "Medium",
      type: "sequence",
      lockOptionOrder: false,
      scenario: "Payal loves photography and clicks pictures of plants and insects in her neighbourhood every weekend.",
      stem: "Arrange the steps Payal should follow to enter a nature photography contest in the correct order.",
      options: [
        "Research what past contest winners focused on",
        "Keep shooting even when early photos don't look great",
        "Set a goal — pick one subject to photograph well",
        "Submit and reflect on what is learned"
      ],
      correct: [0, 2, 1, 3]
    },
    {
      qid: "L2-LS-003",
      number: 3,
      ilmCode: "L2LS09",
      ilmName: "Be a Play-fessional: Make Your Hobby Count!",
      lo: "LS.L2.09.3",
      bloom: "Evaluate",
      thinkingLevel: "HOTS",
      difficulty: "Hard",
      type: "mcq-multiple",
      requiredCount: 2,
      lockOptionOrder: false,
      scenario: "Payal loves photography and clicks pictures of plants and insects in her neighbourhood every weekend.",
      stem: "Which TWO actions would best help Payal use her photography to shape her future?",
      options: [
        "Sharing her photos to connect with others",
        "Focusing on taking photos for fun",
        "Learning about careers that use visual storytelling",
        "Seeking feedback but not making any changes"
      ],
      correct: [0, 2]
    },

    /* ---------------- ILM 2: L2LS10 · Inner Quotient: The Key to Emotional Fitness ---------------- */
    {
      qid: "L2-LS-004",
      number: 4,
      ilmCode: "L2LS10",
      ilmName: "Inner Quotient: The Key to Emotional Fitness",
      lo: "LS.L2.10.1",
      bloom: "Understand",
      thinkingLevel: "Recall/Understand",
      difficulty: "Easy",
      type: "mcq-single",
      lockOptionOrder: false,
      scenario: "Rohan has been struggling with mood swings after losing a football match and is worried about an upcoming science presentation.",
      stem: "What does Rohan snapping at his family after the match tell him about his emotional fitness?",
      options: [
        "His feelings are a sign of weakness that he should overcome.",
        "His body is signalling that his feelings require his attention.",
        "His reaction is natural and does not require any action."
      ],
      correct: [1]
    },
    {
      qid: "L2-LS-005",
      number: 5,
      ilmCode: "L2LS10",
      ilmName: "Inner Quotient: The Key to Emotional Fitness",
      lo: "LS.L2.10.2",
      bloom: "Apply",
      thinkingLevel: "Application",
      difficulty: "Medium",
      type: "match-pairs",
      lockOptionOrder: false,
      scenario: "Rohan has been struggling with mood swings after losing a football match and is worried about an upcoming science presentation.",
      stem: "Drag each of Rohan's struggles to the coping strategy that fits best.",
      leftItems: [
        "Feels left out and can't share his feelings with his friends",
        "Feels stressed out and can't sleep well before his presentation",
        "Feels restless and angry after losing the match"
      ],
      options: [
        "Social Support",
        "Mindfulness",
        "Physical Activity"
      ],
      /* correct[leftIndex] = origOptionIndex */
      correct: [0, 1, 2]
    },
    {
      qid: "L2-LS-006",
      number: 6,
      ilmCode: "L2LS10",
      ilmName: "Inner Quotient: The Key to Emotional Fitness",
      lo: "LS.L2.10.3",
      bloom: "Evaluate",
      thinkingLevel: "HOTS",
      difficulty: "Hard",
      type: "mcq-multiple",
      requiredCount: 2,
      lockOptionOrder: false,
      scenario: "Rohan has been struggling with mood swings after losing a football match and is worried about an upcoming science presentation.",
      stem: "Which TWO statements explain why the 5-4-3-2-1 Grounding Exercise would help Rohan feel calmer before his presentation?",
      options: [
        "It clears his mind by helping him forget what is stressing him.",
        "It gives his brain a structured way to slow down racing thoughts.",
        "It permanently removes his anxiety about all presentations.",
        "It uses his senses to steady his mind during a stressful moment."
      ],
      correct: [1, 3]
    },

    /* ---------------- ILM 3: L2LS11 · Fact or Fiction: Mastering Information Literacy ---------------- */
    {
      qid: "L2-LS-007",
      number: 7,
      ilmCode: "L2LS11",
      ilmName: "Fact or Fiction: Mastering Information Literacy",
      lo: "LS.L2.11.1",
      bloom: "Understand",
      thinkingLevel: "Recall/Understand",
      difficulty: "Easy",
      type: "mcq-single",
      lockOptionOrder: false,
      scenario: "Ayaan reads an undated article by a wellness blogger claiming that eating apples daily improves memory, with no sources beyond itself.",
      stem: "Which reliability criterion is violated when an article has no publication date?",
      options: [
        "Appearance — the site looks unprofessional",
        "Date — reliable sources state when they were published",
        "Claims — the article makes unverifiable statements"
      ],
      correct: [1]
    },
    {
      qid: "L2-LS-008",
      number: 8,
      ilmCode: "L2LS11",
      ilmName: "Fact or Fiction: Mastering Information Literacy",
      lo: "LS.L2.11.2",
      bloom: "Apply",
      thinkingLevel: "Application",
      difficulty: "Medium",
      type: "mcq-single",
      lockOptionOrder: false,
      scenario: "Ayaan reads an undated article by a wellness blogger claiming that eating apples daily improves memory, with no sources beyond itself.",
      stem: "Using the REAL method, which step should Ayaan apply to evaluate the source of the article?",
      options: [
        "Check whether the article's language is simple and clear",
        "Look up the blogger's qualifications and area of expertise",
        "Count how many links are listed at the bottom of the page"
      ],
      correct: [1]
    },
    {
      qid: "L2-LS-009",
      number: 9,
      ilmCode: "L2LS11",
      ilmName: "Fact or Fiction: Mastering Information Literacy",
      lo: "LS.L2.11.3",
      bloom: "Evaluate",
      thinkingLevel: "HOTS",
      difficulty: "Hard",
      type: "mcq-single",
      lockOptionOrder: false,
      scenario: "Ayaan reads an undated article by a wellness blogger claiming that eating apples daily improves memory, with no sources beyond itself.",
      stem: "What is the flaw in Ayaan assuming the article is true just because it has been widely shared online?",
      options: [
        "Popular content is usually reviewed by experts before being shared widely",
        "Articles shared often tend to link back to more reliable sources",
        "Widespread sharing does not confirm a source is accurate or credible"
      ],
      correct: [2]
    },

    /* ---------------- ILM 4: L2LS12 · Own the Stage: Cultivate Relationship Skills ---------------- */
    {
      qid: "L2-LS-010",
      number: 10,
      ilmCode: "L2LS12",
      ilmName: "Own the Stage: Cultivate Relationship Skills",
      lo: "LS.L2.12.1",
      bloom: "Understand",
      thinkingLevel: "Recall/Understand",
      difficulty: "Easy",
      type: "mcq-single",
      lockOptionOrder: false,
      scenario: "Ray has to give the opening speech for his school's annual fest to a large audience he has never spoken to before.",
      stem: "What is the best way for Ray to feel confident before he walks out?",
      options: [
        "Take a few quick, shallow breaths to stay alert",
        "Stand tall with hands on hips and chin up",
        "Limit practising so he doesn't overthink it"
      ],
      correct: [1]
    },
    {
      qid: "L2-LS-011",
      number: 11,
      ilmCode: "L2LS12",
      ilmName: "Own the Stage: Cultivate Relationship Skills",
      lo: "LS.L2.12.2",
      bloom: "Apply",
      thinkingLevel: "Application",
      difficulty: "Medium",
      type: "mcq-single",
      lockOptionOrder: false,
      scenario: "Ray has to give the opening speech for his school's annual fest to a large audience he has never spoken to before.",
      stem: "What should Ray do if the audience looks disengaged during his speech?",
      options: [
        "Look at his notes and continue speaking",
        "Speak louder and faster to regain attention",
        "Pause, make eye contact, and vary his tone"
      ],
      correct: [2]
    },
    {
      qid: "L2-LS-012",
      number: 12,
      ilmCode: "L2LS12",
      ilmName: "Own the Stage: Cultivate Relationship Skills",
      lo: "LS.L2.12.3",
      bloom: "Evaluate",
      thinkingLevel: "HOTS",
      difficulty: "Hard",
      type: "mcq-single",
      lockOptionOrder: false,
      scenario: "Ray has to give the opening speech for his school's annual fest to a large audience he has never spoken to before.",
      stem: "What was most likely missing if Ray freezes despite doing the superhero pose?",
      options: [
        "He hadn't prepared what he wanted to say.",
        "He needed to repeat the pose one more time.",
        "He should have used dragon breath instead."
      ],
      correct: [0]
    },

    /* ---------------- ILM 5: L2LS13 · Norms and Social Awareness: Building a Culture of Respect ---------------- */
    {
      qid: "L2-LS-013",
      number: 13,
      ilmCode: "L2LS13",
      ilmName: "Norms and Social Awareness: Building a Culture of Respect",
      lo: "LS.L2.13.1",
      bloom: "Understand",
      thinkingLevel: "Recall/Understand",
      difficulty: "Easy",
      type: "mcq-single",
      lockOptionOrder: false,
      scenario: "Misha's group is preparing a skit. Two members keep pushing their own script ideas and won't budge, while the others wait silently.",
      stem: "What does respecting a teammate's opinion mainly involve?",
      options: [
        "Waiting for your turn to prove you’re right",
        "Listening fully before forming your own view",
        "Agreeing with whatever the group decides"
      ],
      correct: [1]
    },
    {
      qid: "L2-LS-014",
      number: 14,
      ilmCode: "L2LS13",
      ilmName: "Norms and Social Awareness: Building a Culture of Respect",
      lo: "LS.L2.13.2",
      bloom: "Apply",
      thinkingLevel: "Application",
      difficulty: "Medium",
      type: "drag-categories",
      lockOptionOrder: false,
      scenario: "Misha's group is preparing a skit. Two members keep pushing their own script ideas and won't budge, while the others wait silently.",
      stem: "Drag and drop the actions that would help or hurt Misha’s group in working together effectively.",
      categories: [
        "Helps the group",
        "Hurts the group"
      ],
      options: [
        "Set a shared goal first",
        "Keep pushing your own script",
        "Give each member a role",
        "Dismiss ideas without hearing them out"
      ],
      correctCategories: [0, 1, 0, 1]
    },
    {
      qid: "L2-LS-015",
      number: 15,
      ilmCode: "L2LS13",
      ilmName: "Norms and Social Awareness: Building a Culture of Respect",
      lo: "LS.L2.13.3",
      bloom: "Evaluate",
      thinkingLevel: "HOTS",
      difficulty: "Hard",
      type: "mcq-single",
      lockOptionOrder: false,
      scenario: "Misha's group is preparing a skit. Two members keep pushing their own script ideas and won't budge, while the others wait silently.",
      stem: "Given that the group has fallen behind, which option best helps Misha ensure the skit is completed effectively?",
      options: [
        "Restart the planning so every idea gets equal time",
        "Let the group decide naturally without stepping in",
        "Assign roles by strength and move the group forward"
      ],
      correct: [2]
    },

    /* ---------------- ILM 6: L2LS14 · Note-Taking Mastery: Unlocking Academic Growth ---------------- */
    {
      qid: "L2-LS-016",
      number: 16,
      ilmCode: "L2LS14",
      ilmName: "Note-Taking Mastery: Unlocking Academic Growth",
      lo: "LS.L2.14.1",
      bloom: "Understand",
      thinkingLevel: "Recall/Understand",
      difficulty: "Easy",
      type: "mcq-single",
      lockOptionOrder: false,
      scenario: "Hannah is attending a history lecture and wants to try the Cornell Method to capture and organise what she learns.",
      stem: "Which section of the Cornell Method should Hannah use to write key facts and examples during the lecture?",
      options: [
        "The Notes section",
        "The Summary section",
        "The Cues section"
      ],
      correct: [0]
    },
    {
      qid: "L2-LS-017",
      number: 17,
      ilmCode: "L2LS14",
      ilmName: "Note-Taking Mastery: Unlocking Academic Growth",
      lo: "LS.L2.14.2",
      bloom: "Apply",
      thinkingLevel: "Application",
      difficulty: "Medium",
      type: "sequence",
      lockOptionOrder: false,
      scenario: "Hannah is attending a history lecture and wants to try the Cornell Method to capture and organise what she learns.",
      stem: "Arrange the steps of the Cornell Method in the correct order.",
      options: [
        "Write 2–3 sentences capturing the main idea of the lesson",
        "Jot down key facts and examples during the lesson",
        "Add questions and key terms based on what was noted"
      ],
      correct: [1, 2, 0]
    },
    {
      qid: "L2-LS-018",
      number: 18,
      ilmCode: "L2LS14",
      ilmName: "Note-Taking Mastery: Unlocking Academic Growth",
      lo: "LS.L2.14.3",
      bloom: "Evaluate",
      thinkingLevel: "HOTS",
      difficulty: "Hard",
      type: "mcq-single",
      lockOptionOrder: false,
      scenario: "Hannah is attending a history lecture and wants to try the Cornell Method to capture and organise what she learns.",
      stem: "What difficulty will Hannah likely face during revision without a Cues section?",
      options: [
        "Difficulty in testing her understanding and identifying gaps",
        "Difficulty recalling the structure of her notes at a glance",
        "Difficulty fitting all of her notes onto a single page"
      ],
      correct: [0]
    }
  ]
};
