// Loads the real engine out of index.html so the tests exercise the code that ships, not a copy.
// It takes the inline script from "const FPS" up to "function render(){" (everything that is pure logic, no DOM) and runs it with
// the data files and a tiny localStorage stub.
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(root, f), 'utf8');

function load() {
  const html = read('index.html');
  const a = html.indexOf('const FPS = 30');
  const b = html.indexOf('function render0(){');
  if (a < 0 || b < 0) throw new Error('could not find the engine section of index.html');
  const engine = html.slice(a, b);
  const body = `
    const localStorage = {getItem(){return null;}, setItem(){}};
    const document = {querySelector(){ return {value:'100'}; }};
    ${read('data.js')}
    ${read('bosses.js')}
    ${read('rotations.js')}
    ${read('skills.js')}
    ${engine}
    return {SCHALE, BOSSES, state, team, tset, ueOf, capOf, levelOf, regenInfo, regenWindows, regenAdv, resolve, simBasics, costModel, costAt,
            castsExcept, slotFloor, castable, chainKids, placeByCost, rowOrder, opSetTime, opClearTime, opNudgeTime, opToggleChain, opSetWho, opRemove, opLock, opStepCost, stepWant, opInsert, opAddCast, timed, ownBusy, animDur, ENTITY, aimableEnts, STANCE, stanceOf, MARKS, markOf, basicCC, CCNAME, CCCOLOR, teamText, sname, teamClip, readTeamClip, opPasteTeam, opAddGap, keepGaps, gapHeight, gapRowHtml, PASSIVE_EX, passiveAt, cardForm, swapSummary, setSkillLv, lvSliderHtml, lvLabel,starOf, setStar, setUe, starIcon, STARLEVELS,actsOf, opAddAct,opMoveAct, opRemoveAct, startCards, cardStep, cardStrips, cardsShown, fullFrom, retimeByCost, timeForCost, cardsHtml, cardsNote, cardsRowHtml, isCopy, whoOptions, pendingCopy, copyable, COPYERS, GAUGE, aimNote, aimOk, aimsAtEnemyCast, formOfCast, whoText, healsRelic, buffsAllies, thingsOf, blockGuess, BLOCK_LAND, BLOCK_END, opSwapStudent, swapPlan, DRAW_DELAY, drawLog, drawnAt, drawWait, floor2, COPY_DELAY, copySource, copyWait, INPLACE, REDRAWERS, formIdx, SKILLDB, skillTextHtml, skillCardHtml, skillPanelHtml, skillLevelsFor, skillPillsHtml, skillHitsTip, insideIds, relicHeals, entLife, healsRelic, winCache, aimsAtEnemy, allyTargetable, entKills, timeForCost, castWindows, allWindows, targetsAlly, dropCarry, CRED, TIMED_REGEN, PERM_REGEN, SEQ, cid, setSpend, setForm, spendOf, ownSpend, costCuts, cutLabel, spendMap, formIdx, baseCost, exLv, MODEL_V, timed, overOnFor, FRIENDERS, designates, designator, friendsOf, friendsCellHtml, friendsText, opSetFriend, forgetTarget, SEASHELL, seashells, hasFlower, friendBasicFx, firstDesignation, BASIC_AFTER_EX, firstAffordable, applyChains, allResolved, bossOf, bossDiff, buffLabel, shortName, OUTFIT, FPS,
            clock: () => ({TOTAL, BATTLE0, COST0}),
            setTotal: v => { TOTAL = +v; BATTLE0 = TOTAL - 0.4; COST0 = TOTAL - 1.98; }};`;
  return new Function(body)();
}
module.exports = { load, root, read };
