# Blue Archive Boss Timeline Viewer: everything it does

A planner for raid rotations. You pick a team and a boss, lay out EX casts, and the page shows when each effect is
active, what the team's cost is at every moment, and which EX cards are in your hand.

How sure each game rule is (recorded in game, from SchaleDB's data, or a guess) is listed in [MECHANICS.md](MECHANICS.md).

**Contents:** [The screen](#the-screen) · [Teams and files](#teams-and-files) · [Team tab](#team-tab) ·
[Rotation tab](#rotation-tab) · [Timeline](#timeline) · [Cost](#cost) · [Boss tab](#boss-tab) ·
[Student mechanics](#student-mechanics) · [Notes and reference images](#notes-and-reference-images) ·
[Settings](#settings) · [Keys and mouse](#keys-and-mouse) · [Good to know](#good-to-know)

## The screen

- **Header:** one tab per team, **+ New team**, Undo and Redo, **New / Open / Save as**, the name of your file (click it
  to save), **Sidebar** and the gear (settings).
- **Timeline:** on the left, the whole fight as lanes.
- **Sidebar:** the tabs **Team**, **Boss**, **Rotation** and **Notes**. Drag its edge to resize it. With **Sidebar: off**
  the same sections are stacked under the timeline instead.

The clock counts down, as in the game: a bigger time is earlier in the fight.

## Teams and files

- **+ New team:** name it, pick up to 4 Strikers and 2 Specials, press Create.
- **Autosave:** teams are kept in your browser as you work.
- **Save (Ctrl+S):** writes all teams, with their reference images, to one file. In Chrome and Edge the first save asks
  where, and later saves go to the same file. Other browsers download a copy each time. A dot by the file name means
  there are unsaved changes.
- **Save as:** saves to a different file.
- **Open:** loads a saved file in place of the teams on screen. It asks first if you have unsaved changes.
- **New:** starts an empty file. Your saved file is not touched.
- **Replace the file?:** you are asked before a save would remove a team (with casts) that is already in the file.
- **Copy team / Paste team** (Team tab): moves one team between files. Press **Copy team**, open the other file, press
  **Paste team**. Everything goes with it: students and levels, starting skills, rotation, boss and events, notes and
  reference images. It is added as a new team; a name already in the file gets " (2)". If the browser does not let the
  page read the clipboard, a box appears to press Ctrl+V into.
- **Undo / Redo:** up to 100 steps.

## Team tab

- **Name**, **Delete team** (at least one team is always kept).
- **Copy team as text:** plain text to paste elsewhere, in the order of the cards: Strikers, a blank line, Specials, a
  blank line, then `Starting Skills: A | B | C | D | E`. Each name has her UE level (`C. Hare UE40`) or, without UE, her
  star level (`Hikari 4★`) when set.
- **Add / remove:** add a Striker or Special from the drop-down; ✕ on a card removes the student and her casts.
- **Reorder:** drag a card onto another in the same row.
- **Swap for...:** puts another student in this one's place. The new student takes her spot in the team and starting
  skills, and her casts keep their time, tie, lock, note and planned cost. You are shown what will change first. The old
  student's own settings (levels, UE) are kept, so swapping back finds them.

### On each student card

- Portrait, EX name, EX cost, attack and armour type.
- **Star** (1 to 5) and **UE** (none, or a level). Choosing a UE level sets 5 stars; choosing fewer than 5 stars removes
  UE; choosing 5 stars gives at least UE30. Star level changes no timing. UE matters where it is modelled: Lv 40 unlocks
  the + passive, and Lv 60 on a Special adds 0.5 max cost.
- **Buff Retention** (students who have it, UE40 and up): sets how much longer her buffs last.
- **more → basic skill extra wait:** delays a "every N seconds" Basic Skill by the seconds you give.
- **Skills:** her skills worded and coloured as on SchaleDB, with a level slider on each (EX 1-5, the others 1-10, Sub 0
  = locked). All start at max. Levels change durations, percentages and the team's cost regen.

### Starting skills and skill activations

- **Starting skills:** the order of your first five EX cards, as set in the team selection menu. The Cards in hand rows
  need all five.
- **Skill activations:** for a Basic Skill the rules cannot predict (Fubuki's, for example). Pick the student, press
  **+ Add activation**, then drag its bar on the timeline or type its time.

## Rotation tab

One row per EX cast, in the order they happen.

### Adding rows

- **Add cast:** press a student's button; the cast goes at the end, at the first moment the team can pay for it.
- **New casts chain:** when ticked, each new cast is tied to the one above.
- **Right-click a row:** Add row above, Add row below, Add space below, Add reference image.

### Spaces

A space is a band between rows, to find your place at a glance (for example where Phase 1 ends).

- **Add:** right-click the row it should go under and pick **Add space below**.
- **Label:** type in the space; the text is centered.
- **Resize:** drag its bottom edge. The label grows with it.
- **Remove:** the ✕ that shows when you point at it, or right-click the row above.

It changes no timing. It stays with the row above it; a row added below that row goes above the space, and new casts
added at the end go after it. It is saved with the team.

### Columns

| Column | What it does |
|---|---|
| **#** | Row number. |
| **Cost** | Cost in the bar before the cast. Type the cost you want and the time moves to match (Up / Down = 1, Shift = 0.1). |
| **Chain** (⏩) | Tie the cast to the row above: it goes off the moment the team can pay for it. |
| **Student** | Who casts. After Rio's EX it also offers her copy of a card. |
| **Target** | The ally a buff, Cost Over or cost cut goes to, or the thing on the field an attack or heal is aimed at. |
| **EX cost** | What this cast spends. Blank = normal; type a number to override. Students with several EX skills get a box to pick which one. |
| **Note** | Free text for the row. |
| **Ref** | Reference images for the row. |
| **Approx. Time** | The clock time. Type it, or use Up / Down (1 s, Shift = 0.1 s). A yellow box is a time you set yourself. Empty the box to go back to planning by cost. |
| 🔒 / ✕ | Lock the row (nothing on it can change or be moved), or delete it. |

- **Lock all / Unlock all** sits at the top of the last column.
- **Columns:** show or hide columns. Drag a heading to move a column.
- **Click a row** (not one of its boxes) to mark where you are: its bar is outlined on the timeline.
- **Full screen:** the table fills the window (Esc to leave).

### Re-timing

- **full N s** under a cost: the bar had been full for that long and regen was lost. Click it to move the cast to the
  moment the bar filled.
- **Re-time by cost:** puts every unlocked row planned by a cost back at the moment the team has that cost, top to
  bottom. Tied rows follow the row they are tied to. Locked rows and rows with a time you typed stay where they are.

### Warnings in the table

- **Red cost:** not enough cost. **Pink cost:** paid with Cost Over.
- **Red time:** the card is not there yet (her EX is still playing, Rio's copy is still being made, or the card is still
  being drawn). The tooltip gives the earliest moment.
- **Red outline on a Target box:** nothing is picked, so the effect does not count.

### Cards in hand

Once the five starting skills are set, a row under each cast shows the three cards in your hand after it, the cards
waiting behind them, and the card just drawn. A red line means the card is not in the hand at that point, or that a
redraw depends on something the tool does not follow (Toki, Hiyori (Swimsuit), Shun (Swimsuit)). Untick **Show cards in
hand under each cast** to hide the rows, or tick **only under the latest cast**.

## Timeline

- **Boss lane:** the events you placed (Groggy, Phase Change, boss skills, things on the field, notes).
- **One lane per student:** EX bars, and under them Basic Skill bars.
- **Bars:** the striped part is the start-up before the effect lands; the coloured part is how long the effect lasts.
  An EX that is only an attack takes her attack-type colour. A red border means a buff was recast while the old one was
  still running. A dashed outline is an estimate. A padlock marks a locked cast.
- **Extra bars:** Neru's mark, Kurumi's stance and stun, stun / fear / provoke durations from Basic Skills, and the
  cost cut at the start of a cost-cutter's bar ("U. Neru's next 2 EX: cost -50%").
- **Cost graph:** the team's cost over the whole fight, with a dot after each cast (red = not enough, pink = Cost Over).
  Hover to read the cost at any moment.

### Working on the timeline

- **Drag a bar** to move that cast (this unties it). Locked bars do not move.
- While dragging a boss event or a hand-added activation, guide lines show its start and end with the clock time and cost.
- **Click a bar** for its full details in a small window you can drag around (Esc or a click elsewhere closes it).
- **Drag the background** to scroll; **Ctrl + mouse wheel** to zoom. The finer the zoom, the finer the snap (0.1 to 0.01 s).

## Cost

- **Cost regen /s:** worked out from the team (700 Cost Recovery per student, plus permanent bonuses and Sub Skills at
  their level). ⓘ shows the sum. Type your own value to override it; **Reset** goes back.
- **Start cost** and **Time limit** can be set by hand.
- The model includes the cap (10, more with a Special's UE Lv 60), Cost Over, cost cuts, Rio's copy, lantern kills, and
  boss or field effects on Cost Recovery.

## Boss tab

- **Boss, Difficulty, Terrain, Armor** (for Grand Assault). Picking a boss sets the time limit and shows its HP, types,
  groggy length, phase thresholds, passive skills and cost-related effects. **Clear boss** removes it.
- **Add event:** Groggy, Phase Change (no casting during it), Fight End (the rest is greyed out), Note.
- **Things on the field:** lanterns, relics, pillars, erosion towers, the heater and other boss objects. Set when each
  appears and leaves, who stands in its area, and heals where they apply. Casts can be aimed at them in the Target column.
- **Boss skills:** click one to put it on the timeline, then drag it to when it happens (the game data has no cast times).
  A skill can be marked as cancelled.
- **Copy events from** another team.
- **Event table:** time, type, label, length, skill; duplicate or delete.

Events can be added without picking a boss.

## Student mechanics

Handled automatically:

- **Rio:** her EX becomes a copy of a Striker's card, costing 1 less, usable 3.87 s after her cast.
- **Cost cutters** (Seia, Ui, Fuuka (New Year), Kisaki (Swimsuit) and others): the cut applies to the picked target's
  next EX casts.
- **Neru (School):** her EX marks her for 70 s, and her card is the follow-up while marked.
- **Ibuki (Swimsuit):** pick her two Friends on her first EX. Seashells, the Seashell Flower and her Basic Skill follow.
- **Mika (Swimsuit):** choose the EX in the EX cost column; her 30 s passive, redraws and rising cost are followed.
- **Hanako (Swimsuit):** the water gauge and the redraw it gives.
- **Aris (Armed), Hina (Dress), Neru (School), Ibuki (Swimsuit):** EX skills that come straight back to the hand.

The details and evidence for each are in the [README](README.md) and [MECHANICS.md](MECHANICS.md).

## Notes and reference images

- **Notes tab:** free text for the team.
- **Reference images** (a screenshot of where to stand, for example): add with the camera button in the Ref column,
  by right-clicking a row, by dropping an image file on a row, or by selecting a row and pressing Ctrl+V.
- **Viewer:** arrow keys move between images, click an image for actual size, and there is a full screen button.
- Images are shrunk to at most 1600 px and are saved inside your file.

## Settings

Under the gear:

- **Zoom** of the timeline.
- **Student Basic Skills:** predicted by the rules, or off (the ones you added by hand are still drawn).
- **Follow selected cast:** clicking a row scrolls the timeline to its bar.
- **UI size:** 100% to 175%.
- **Reload the bundled rotations:** throws away the teams on screen and starts over with an empty team. Your saved file
  is not changed.

## Keys and mouse

| Do this | To |
|---|---|
| Ctrl+S | Save |
| Ctrl+Z / Ctrl+Y (or Ctrl+Shift+Z) | Undo / redo (not while typing in a box) |
| Ctrl+V with an image on the clipboard | Add it to the selected row |
| Up / Down in a Cost or Time box | Step the value (Shift for small steps) |
| Ctrl + wheel on the timeline | Zoom |
| Drag the timeline background | Scroll |
| Right-click a row | Add a row above or below, or an image |
| Esc | Close the open window, menu or full screen |

## Good to know

- Teams are saved per browser and per address. Save to a file to move them or keep a backup.
- Two tabs of the same site share the saved teams and do not update each other, so work in one.
- The tool assumes the whole team stays alive, and SchaleDB has no boss cast times, so boss skills are placed by hand.
- Unofficial fan project, not affiliated with Nexon Games or Yostar. Student, skill and boss data come from
  [SchaleDB](https://schaledb.com).
