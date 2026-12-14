/* ==========================================================
   story.js – The Great Life Skills Festival: characters, zones,
   dialogue (from L2_EOS_Festival_Story.docx), mission names and
   the screen flow. Dialogue never reveals or hints at answers.
   ========================================================== */
(function () {
  'use strict';
  var App = window.App;

  App.CHARS = {
    principal: { name: 'Principal', gender: 'female', pitch: 0.95, rate: 0.93, img: 'Characters/principal.png', scene: 'Scenes/festival_entrance.jpg' },
    parker: { name: 'Parker', gender: 'female', pitch: 1.2, rate: 1.0, img: 'Characters/parker.png', scene: 'Scenes/discovery_park.jpg', place: 'Discovery Park' },
    noah:   { name: 'Noah', gender: 'male', pitch: 1.15, rate: 1.0,   img: 'Characters/noah.png', happy: 'Characters/noah_happy.png',   scene: 'Scenes/wellness_centre.jpg', place: 'Wellness Centre' },
    ayaan:  { name: 'Ayaan', gender: 'male', pitch: 1.05, rate: 0.96,  img: 'Characters/ayaan.png',  scene: 'Scenes/media_centre.jpg', place: 'Media Centre' },
    ray:    { name: 'Ray', gender: 'male', pitch: 1.25, rate: 1.03,    img: 'Characters/ray.png', happy: 'Characters/ray_happy.png',    scene: 'Scenes/auditorium.jpg', place: 'Auditorium' },
    misha:  { name: 'Misha', gender: 'female', pitch: 1.1, rate: 1.02,  img: 'Characters/misha.png', happy: 'Characters/misha_happy.png',  scene: 'Scenes/drama_studio.jpg', place: 'Drama Studio' },
    hannah: { name: 'Hannah', gender: 'female', pitch: 1.28, rate: 0.97, img: 'Characters/hannah.png', scene: 'Scenes/learning_lab.jpg', place: 'Learning Lab' }
  };

  App.ZONES = [
    { n: 1, name: 'Discover Yourself', place: 'Discovery Park', badge: 'Self-Mastery Badge', chars: ['parker', 'noah'], x: 19, y: 58 },
    { n: 2, name: 'Explore and Express', place: 'Media Centre & Auditorium', badge: 'Explorer Badge', chars: ['ayaan', 'ray'], x: 50, y: 40 },
    { n: 3, name: 'Connect and Achieve', place: 'Drama Studio & Learning Lab', badge: 'Leadership Badge', chars: ['misha', 'hannah'], x: 81, y: 58 }
  ];

  /* one entry per question (Q1..Q18).
     say  = short line the character speaks (scenario, shortened for display)
     ask  = short on-screen question (shortened from the signed-off stem, which stays in content.js)
     guide = what to do, in one short line */
  App.MISSIONS = [
    { title: 'Skill Lens', char: 'parker', cta: 'Equip Lens', say: 'I click pictures of plants and insects every weekend!', ask: 'Which skill is Parker building through photography?', guide: 'Tap a lens to fit it on the camera.' },
    { title: 'Contest Journey', char: 'parker', cta: 'Lock Journey', say: 'I want to enter a nature photography contest!', ask: 'In what order should Parker do these steps?', guide: 'Drag the tiles onto stones 1 to 4.' },
    { title: 'Pack Your Future', char: 'parker', cta: 'Zip Backpack', say: 'I want my photography to shape my future.', ask: 'Which TWO actions would help Parker most?', guide: 'Tap TWO cards to pack them.' },
    { title: 'Emotion Signal', char: 'noah', cta: 'Send Signal', say: 'We lost our match… and I snapped at my family.', ask: 'What does this tell Noah about his emotional fitness?', guide: 'Tap ONE signal light to switch it on.' },
    { title: 'Wellness Stations', char: 'noah', cta: 'Send to Stations', say: 'So many feelings at once. I need help coping!', ask: 'Which coping strategy fits each struggle best?', guide: 'Drag each struggle to a station.' },
    { title: 'Calm Machine', char: 'noah', cta: 'Power Up', say: 'I’ll try the 5-4-3-2-1 Grounding Exercise before my presentation.', ask: 'Which TWO reasons explain why it will calm Noah?', guide: 'Tap TWO power cells to install them.' },
    { title: 'Missing Evidence', char: 'ayaan', cta: 'Flag Evidence', say: 'This article says apples boost memory, but it has no date!', ask: 'Which reliability criterion is broken when there is no date?', guide: 'Move the magnifier and tap ONE glowing spot.' },
    { title: 'Blogger Investigation', char: 'ayaan', cta: 'Run Tool', say: 'A wellness blogger wrote this article.', ask: 'Which REAL-method step checks the source?', guide: 'Tap ONE browser tool.' },
    { title: 'Viral Rumour', char: 'ayaan', cta: 'Approve Stamp', say: 'Thousands of people shared it, so it must be true… right?', ask: 'What is wrong with trusting it because it is widely shared?', guide: 'Tap ONE stamp.' },
    { title: 'Confidence Pose', char: 'ray', cta: 'Activate Animation', say: 'I’m giving the opening speech to a huge crowd!', ask: 'What is the best way for Ray to feel confident before he walks out?', guide: 'Tap ONE animation card.' },
    { title: 'Audience Engagement', char: 'ray', cta: 'Go Live', say: 'Uh-oh… some of the audience are looking away.', ask: 'What should Ray do now?', guide: 'Flip ONE console switch.' },
    { title: 'Missing Preparation', char: 'ray', cta: 'Add to Kit', say: 'I did my superhero pose… but I still froze!', ask: 'What was most likely missing?', guide: 'Tap ONE item to add it to the kit.' },
    { title: 'Talking Stick', char: 'misha', cta: 'Pass the Stick', say: 'Two teammates keep pushing their own script ideas.', ask: 'What does respecting a teammate’s opinion mainly involve?', guide: 'Tap ONE response to pass the stick.' },
    { title: 'Teamwork Bridge', char: 'misha', cta: 'Build Bridge', say: 'Our group needs to work together better.', ask: 'Which actions help the group, and which hurt it?', guide: 'Drag each action to a side of the bridge.' },
    { title: 'Team Director', char: 'misha', cta: 'Action!', say: 'Our skit has fallen behind schedule!', ask: 'Which plan best helps Misha finish the skit well?', guide: 'Tap ONE plan card.' },
    { title: 'Smart Notebook', char: 'hannah', cta: 'Save Notebook', say: 'I’m taking Cornell notes in my history lecture.', ask: 'Where should Hannah write key facts and examples?', guide: 'Drag the fact card into ONE section.' },
    { title: 'Note-Making Factory', char: 'hannah', cta: 'Start Factory', say: 'Help me set up my Cornell note-making steps!', ask: 'In what order do the Cornell Method steps go?', guide: 'Drag the tiles onto machines 1 to 3.' },
    { title: 'Revision Repair', char: 'hannah', cta: 'File Repair Report', say: 'Oops, this notebook has no Cues section.', ask: 'What difficulty will Hannah face when revising?', guide: 'Tap ONE repair report.' }
  ];

  var D = {
    opening: { who: 'principal', scene: 'Scenes/festival_entrance.jpg', lines: [
      'Welcome to our Life Skills Festival! But we are not ready yet. Six friends need help.',
      'Today, YOU are our Life Skills Captain! Here is your festival map.',
      'Visit 3 zones, help your friends and collect 3 badges. Then the celebration can begin!'
    ] },
    parker_in: { who: 'parker', lines: ['Hi Captain! I love photographing butterflies and flowers.', 'Can you help me get ready for my photo exhibition?'] },
    parker_out: { who: 'parker', lines: ['Thanks, Captain! I’m off to set up my exhibition.'] },
    noah_in: { who: 'noah', lines: ['Hey Captain… we lost our match, and I snapped at my family.', 'Now I’m worried about my science presentation too.'] },
    noah_out: { who: 'noah', happy: true, lines: ['Thanks for helping me, Captain. Look, your map is lighting up!'] },
    ayaan_in: { who: 'ayaan', lines: ['I’m making a health poster. This article says apples improve memory!', 'Thousands shared it. Let’s be detectives and check it!'] },
    ayaan_out: { who: 'ayaan', lines: ['Investigation complete! Oh, Ray needs you at the auditorium.'] },
    ray_in: { who: 'ray', lines: ['Captain! I have to give the festival’s opening speech.', 'I’ve never spoken to such a big crowd. Help me rehearse!'] },
    ray_out: { who: 'ray', happy: true, lines: ['Thanks, Captain! Rehearsal complete.'] },
    misha_in: { who: 'misha', lines: ['Two teammates keep arguing over the script. The rest just stay quiet.', 'Our show is coming soon. Can you help?'] },
    misha_out: { who: 'misha', happy: true, lines: ['Thank you, Captain! Our team is ready to plan.'] },
    hannah_in: { who: 'hannah', lines: ['Hi Captain! I’m trying the Cornell Method for my history notes.', 'Can you help me put everything together?'] },
    hannah_out: { who: 'hannah', lines: ['We finished the last activity! Check your festival map!'] },
    finale: { who: 'principal', scene: 'Scenes/celebration.jpg', lines: [
      'The festival begins! All six friends are ready, thanks to you.',
      'Congratulations, Life Skills Captain! You completed all 18 missions.',
      'Remember: use these life skills every day, wherever you go!'
    ] }
  };
  App.DIALOGUE = D;

  /* the screen flow */
  var F = [{ type: 'title' }, { type: 'dialog', id: 'opening' }];
  App.ZONES.forEach(function (z) {
    F.push({ type: 'map', zone: z.n });
    z.chars.forEach(function (c) {
      F.push({ type: 'dialog', id: c + '_in', zone: z.n });
      App.MISSIONS.forEach(function (m, qi) { if (m.char === c) F.push({ type: 'mission', q: qi, zone: z.n }); });
      F.push({ type: 'dialog', id: c + '_out', zone: z.n });
    });
    F.push({ type: 'badge', zone: z.n });
  });
  F.push({ type: 'dialog', id: 'finale' }, { type: 'trophy' }, { type: 'report' });
  App.FLOW = F;
})();
