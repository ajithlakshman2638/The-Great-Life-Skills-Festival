# The Great Life Skills Festival – L2 Life Skills EOS (gamified)

A gamified HTML5 version of the Level 2 Life Skills end-of-stage (EOS) assessment. The learner is the **Life Skills Captain**. They visit 3 festival zones, help 6 friends through 18 missions and collect 3 badges.

Open `index.html` through any static web server, for example `python -m http.server`. The game uses no network, no build step and no libraries.

## Structure
| Path | Purpose |
|---|---|
| `index.html` | Header (from the sample), workspace, floating actions, modals |
| `css/style.css` | Tokens and the 1280×720 stage. Header-only layout, no footer bar |
| `css/components.css` | Buttons, header tools, progress, story screens, report |
| `css/missions.css` | Mission frame and the 18 mini-game looks |
| `js/content.js` | **Verbatim** question bank from `level_2_life_skills_eos_assessment_v2.html` |
| `js/core.js` | State, seeded shuffle, scoring (ported `evaluateAssessment`), SCORM adapter, sound, voice-over, drag & drop |
| `js/story.js` | Characters, zones, dialogue (Festival Story doc), mission names, screen flow |
| `js/missions.js` | The 18 missions |
| `js/app.js` | Screens: title, dialogue, map, mission, badge, trophy, report; plus navigation |
| `Assets/Images` | Characters, scenes and objects generated with Codex (image generation) |

## Missions (question → task)
| Zone | Q | Mission | Interaction |
|---|---|---|---|
| 1 Discover Yourself | 1 | Skill Lens | Fit 1 of 3 illustrated lenses on Parker's camera |
| | 2 | Contest Journey | Place 4 tiles on stepping stones (sequence) |
| | 3 | Pack Your Future | Pack 2 of 4 picture cards into a backpack (MRQ) |
| | 4 | Emotion Signal | Switch on 1 dashboard signal light |
| | 5 | Wellness Stations | Drag 3 struggles to 3 station booths (match) |
| | 6 | Calm Machine | Install 2 of 4 power cells (MRQ) |
| 2 Explore and Express | 7 | Missing Evidence | Magnifying glass over a webpage; flag 1 evidence spot |
| | 8 | Blogger Investigation | Pick 1 browser tool |
| | 9 | Viral Rumour | Stamp 1 editorial decision on the article |
| | 10 | Confidence Pose | Load 1 animation card onto the rehearsal screen |
| | 11 | Audience Engagement | Flip 1 stage-console switch |
| | 12 | Missing Preparation | Move 1 item from the backstage bag into the kit |
| 3 Connect and Achieve | 13 | Talking Stick | Hand Misha the stick with 1 response |
| | 14 | Teamwork Bridge | Drag 4 actions to the Helps / Hurts sides (categories) |
| | 15 | Team Director | Clip 1 plan card onto the clapperboard |
| | 16 | Smart Notebook | Drop the fact card into a Cornell section |
| | 17 | Note-Making Factory | Load 3 tiles onto machines 1→2→3 (sequence) |
| | 18 | Revision Repair | Clip 1 repair report onto the notebook with no Cues section |

## Assessment safeguards
- Question wording, IDs, LO, Bloom and thinking level, answer keys and weights are unchanged. Responses are stored as original option indices.
- There is no right/wrong feedback, no timer and no forced retry. Each mission locks when its action button is pressed.
- Badges unlock on completion, not correctness. Scores appear only after **Submit & See Results**.
- Option order is shuffled per attempt with the same seeded method as the original. Two places use fixed real-world positions instead: the webpage areas in Q7 and the Cornell layout in Q16.
- The result payload uses `ulipsu.eos-result.v1`. It is sent to a SCORM 1.2 / 2004 API when one is present and is also viewable from the report screen.

- **Display wording:** each mission shows a short character line (`say`) and a shortened question (`ask`) in a chat bubble at the top. Both are in `js/story.js` and are read aloud. The signed-off scenario and stem stay unchanged in `js/content.js` and are used for scoring and results. Answer options are shown word-for-word.

Content QC is still required: check that the shortened questions, images and interactions do not change the difficulty of any item.
