/* ============================================================
   HELIOS ELEMENTS — CODEX CONTENT
   The single source of truth for everything written about the
   game: lore, the how-to-play guide, press copy and release notes.

   It is read by two things:
     • the in-game Dawn Codex  (js/ui.js, Lore + How to Play tabs)
     • the public website      (lore/index.html via lore/lore.js)

   UPDATING: when the game changes, edit this file first.
   – new mechanic or mode  -> add to GUIDE and LORE
   – balance numbers       -> prefer the imported constants so the
                              prose cannot drift from js/data.js
   – every release         -> add a CHANGELOG entry at the top
     and bump VERSION in js/data.js
   ============================================================ */

import {
  VERSION, MODES, ELEMENTS, FUSIONS, BOSSES, PACTS, DIFFICULTIES, DESCENT,
  SIEGE, LANE, ESCORT, RITUAL, BLITZ, DUEL, CONTROL_ACTIONS, keyLabel,
  RELIC_SLOTS, RARITY, KEYBINDS, KINDLING, WEAPON_RANK, WARD_MAX_RANK, WARDS, XP_WAVE_CAP,
} from './data.js';

export const META = {
  name: 'Helios Elements',
  version: VERSION,
  tagline: 'Forge the sun. Hold the dark.',
  oneLiner:
    'An elemental survival roguelite for the browser. Pick a sigil, draft a build, and hold the light for twenty waves.',
  shortDescription:
    'Helios Elements is a fast, elemental survival roguelite that runs in your browser. Choose one of six sigils, fuse it into a hybrid form, and hold the Sunforge against the Eclipse for twenty waves — or walk a reliquary home, seal three circles, beat a burning clock, or take the ring against four champions.',
  longDescription: [
    `Every run of Helios Elements starts with one choice: which shard of the sun you carry. Ember burns and detonates. Tide pierces and mends. Gale chains. Stone crushes. Lumen lances through ranks. Umbra hunts and feeds. Six sigils, six rhythms, six ways to survive.`,
    `Level up and the sun offers boons — damage, tempo, projectiles, crit, lifesteal, orbits. Take a second sigil at level three and the two collapse into a hybrid: Magma, Storm, Frost, Void, Verdant. Wardens arrive every fifth wave, wardens and Sunless Vaults offer relics, and shards buy towers you will have to repair by hand while the horde walks in.`,
    `Eight missions change the question. Defend a core. Break three rift gates. Walk a reliquary down a pilgrim road. Hold three ember circles. Outrun a sunset. Stand alone in the ring. Then complete a mission and the Descent takes you one step deeper — the same arena, a little meaner, until you decide to step back.`,
  ],
  keywords: [
    'elemental roguelite', 'browser roguelite', 'survival roguelite', 'wave defense',
    'WebGL game', 'Three.js game', 'free browser game', 'roguelite with meta progression',
    'Helios Elements',
  ],
  playPath: '../',
};

/* ------------------------------------------------------------
   LORE — the mythic record. Short paragraphs, read in order.
   ------------------------------------------------------------ */
export const LORE = {
  intro:
    'The archive below is what the Dawn Codex remembers. It is not a history — the Eclipse took the history. It is what was written down afterwards, by the people who kept the light on.',
  chapters: [
    {
      id: 'long-dawn',
      kicker: 'Before',
      title: 'The Long Dawn',
      paragraphs: [
        `The sun was never a star. It was a promise, kept in crystal by the nine hundred who came before us, and it burned for a thousand years without asking anything in return.`,
        `They called the world Emberfall because the light fell on it constantly, and because everything that grew there grew fast and died bright. Under that light people built without walls. They had forgotten what the dark was for.`,
      ],
    },
    {
      id: 'eclipse',
      kicker: 'The wound',
      title: 'The Eclipse',
      paragraphs: [
        `It was not a moon. A moon at least has the decency to pass. This was a will that stepped between the world and its light, and stayed.`,
        `The Eclipse does not hate you. Hatred would be a kind of attention. It unremembers — it looks at a thing and decides it was never there. What walks out of that forgetting is the horde: Crawlers that were animals, Wisps that were thoughts, Brutes that were walls, Spitters that were people.`,
      ],
    },
    {
      id: 'sunforge',
      kicker: 'The hold',
      title: 'The Sunforge',
      paragraphs: [
        `Nine hundred years of light, folded into one cracked crystal, set in a ring of pedestals. It hums when you stand near it. It remembers every hand that mended it, which is why it mends you back.`,
        `The Sunforge is not a weapon. It is a lamp left on in a house everyone else abandoned. The horde comes for it because the Eclipse cannot stand a thing that refuses to be forgotten.`,
      ],
    },
    {
      id: 'sigils',
      kicker: 'The six',
      title: 'The Six Sigils',
      paragraphs: [
        `When the light broke, it did not scatter. It split along six seams, and each seam kept a habit.`,
        `Ember remembers the first flame and never stops burning. Tide remembers every wound and closes them. Gale remembers being faster than the thing that chased it. Stone remembers being too old to move. Lumen remembers the truth at speed. Umbra remembers the dark, and how to take from it.`,
        `You carry one. It is not a weapon you picked up; it is a thing you agreed to be for the length of a run.`,
      ],
    },
    {
      id: 'forms',
      kicker: 'The fusion',
      title: 'The Forged Forms',
      paragraphs: [
        `A sigil alone is an argument. Two sigils are a conversation, and at level three the sun allows it.`,
        `Ember and Stone become Magma, a walking volcano. Ember and Gale become Storm, violence at the speed of thought. Tide and Gale become Frost, stillness weaponised. Lumen and Umbra become Void, light and dark starving together. Tide and Stone become Verdant, and the ground remembers how to heal.`,
        `The form is not a costume. Your attack, your passive and your ultimate all change with it — and so does the way you have to stand.`,
      ],
    },
    {
      id: 'horde',
      kicker: 'The children',
      title: 'The Horde',
      paragraphs: [
        `Crawlers run. Wisps drift and sting from range. Brutes are slow, and being slow is the only mercy they offer. Spitters keep their distance and spit what the Eclipse made of them.`,
        `They share one thought: the nearest light. In the Siege that means your towers and your core — which is why standing in a Crawler's path is a real tactic and not a brave one.`,
        `The Dawn scholars sorted the children into a field table — motes, crowned, wardens — not because the Eclipse cared about order, but because naming a thing is the first way to survive it. The Periodic Horde records the tell before the strike and the sigil that answers it.`,
      ],
    },
    {
      id: 'wardens',
      kicker: 'The crown',
      title: 'The Wardens',
      paragraphs: [
        `Every fifth wave, the Eclipse sends something with a name.`,
        `The Rift Warden is the First Wound, all volleys and a telegraphed charge. The Ashen Colossus is the Grief of Mountains, and it fights like a landslide with a grudge. The Void Herald is the Quiet Between Stars — it does not shout, it simply removes. Then comes Helios Unbound, the Sun That Remembers, which is what the light becomes when it is left alone too long with its own memory.`,
        `Two more have been crowned since the first record: the Cinder Tyrant, Last Ember King, all pressure and summons; and the Stormglass Seraph, the Sky That Broke, fast volleys and a long charge line. Six wardens rotate through the fifth wave — which one arrives depends on the depth you chose.`,
        `They were keepers once. The Codex does not say of what.`,
      ],
    },
    {
      id: 'pilgrim',
      kicker: 'The road',
      title: 'The Pilgrim Road',
      paragraphs: [
        `Not every piece of the dawn stayed in the Sunforge. One reliquary was carried out before the Eclipse closed, and it has been walking ever since — six waystones, one long loop, no shelter.`,
        `It advances while someone is beside it, and a contested road slows rather than stops it. Melee raiders commit to it and strike it directly, Breakers ignore the peel, and fast Harriers hunt the guardian instead. The eastern rift does not open at the end of the road: it answers with a warden siege. You are not escorting a box. You are escorting the last lit window on the road.`,
      ],
    },
    {
      id: 'circles',
      kicker: 'The ritual',
      title: 'The Ember Circles',
      paragraphs: [
        `Three circles were cut into the arena floor before anyone thought to ask why. Stand in one and it takes your warmth and gives it back as charge. Stand in it while something else is standing in it and it takes nothing at all.`,
        `Seal all three and the ritual completes. Fail, and the flame gutters — which is the polite word for the dark arriving.`,
      ],
    },
    {
      id: 'last-hour',
      kicker: 'The clock',
      title: 'The Last Hour',
      paragraphs: [
        `Sometimes the Eclipse does not bother with a siege. It simply begins to set, and the whole arena becomes a countdown.`,
        `Twelve waves, one sunset. Every kill buys back a heartbeat; every warden buys more. There is no breather built into the Blitz — the only rest you get is the one you make.`,
      ],
    },
    {
      id: 'ring',
      kicker: 'The duel',
      title: 'The Ring',
      paragraphs: [
        `No core. No towers. No road. Four champions, one at a time, each carrying more of the Eclipse than the last.`,
        `The duel is the oldest argument the arena knows: if the light is worth keeping, then a single person holding it should be able to say so out loud, with nothing between them and the dark.`,
      ],
    },
    {
      id: 'descent',
      kicker: 'The climb down',
      title: 'The Descent',
      paragraphs: [
        `The Codex does not record victories as endings. Every mission completed is a step further down — a descent, not a fall. The Eclipse leans in a little closer each time: the horde arrives with more health and heavier hands.`,
        `There are five steps before the arena stops counting. You can always step back. The road remembers the way up, and it does not hold it against you.`,
        `And the dawn pays for the depth. Every rank multiplies the sunmarks a run earns — the Descent is the one place in the game where the risk and the reward are the same number.`,
      ],
    },
    {
      id: 'archive',
      kicker: 'The account',
      title: 'The Dawn Codex',
      paragraphs: [
        `Sunmarks are what the dawn owes you for the runs it did not survive. They are paid out when a run ends, they are never lost, and they buy permanent things: a relic choice, a reroll, a head start, a second wind.`,
        `The Codex also keeps a list of things you have already done once — achievements, best waves per tier, every relic you have been offered. It is the only part of the game that outlives a death. Treat it kindly.`,
      ],
    },
  ],
};

/* ------------------------------------------------------------
   GUIDE — how to play, in the order a new player needs it.
   ------------------------------------------------------------ */
export const GUIDE = {
  intro:
    'Everything below is true of the current build. If you only read one section, read the first one and the tips at the end.',
  sections: [
    {
      id: 'start',
      kicker: 'First run',
      title: 'Start here',
      body: [
        `Settings → Interface → Menus decides how much this screen asks of you: Simple (four missions, Solar only), Default (six missions and every difficulty tier) or Complex (all eight missions with Eclipse Pacts and Skill Runs). Nothing is locked away — change the depth whenever you like.`,
        `Pick a sigil on the mission screen. All six are viable; they differ in rhythm. Ember and Stone hit slowly and hard, Gale and Lumen hit fast and precise, Tide and Umbra trade damage for sustain.`,
        `Pick a mission. Sunforge Siege is the default and the best place to learn: there is a core to defend, so your mistakes are survivable for a while. Warden Duel is the opposite — one champion, no adds, nothing to hide behind.`,
        `Pick a difficulty. Solar is the balance point. Kindled is a gentler descent. Umbral and Hardcore unlock as you prove the run can be finished, and they pay more sunmarks for it.`,
        `Then hold the line. A Siege run is ${SIEGE.goalWave} waves; a Blitz is ${BLITZ.goalWave} on a clock; a Caravan is a road that ends in a rift siege; a Hunt is four courts; a Duel is four champions.`,
      ],
    },
    {
      id: 'controls',
      kicker: 'Hands',
      title: 'Controls',
      body: [
        `You fire automatically at whatever is nearest, so your hands are for movement, timing and the three buttons that matter: Dash, Surge, Ultimate.`,
        'On a phone or tablet the same three buttons sit under your right thumb, with the Forge and a hold-to-repair button beside them, and a floating stick under the left. Drag anywhere in the lower-left of the arena and the stick appears under your thumb; release and it recentres. Begin Wave appears between waves, and pause lives in the top-right corner.',
        'On a desktop you can play one-handed as well: hold the left mouse button anywhere on the arena and drag. The same ring appears, the guardian follows the drag exactly as it follows a thumb, and letting go stops him. WASD and the mouse still work together, so you can steer with one and nudge with the other.',
        'The camera has three stops: Distant, Close and First person. Scroll the mouse wheel up to pull in and down to pull back out, click the View pill in the top-right, or press V. On a phone or tablet, the View button under Pause shows the current stop and advances on each tap. Close is a fixed closer angle that follows your position but never rotates. First person is a cockpit view — the guardian’s body is hidden behind a framed glass canopy, side pillars, a reticle and an instrument panel that shows the flight controls. The glass tones down arena glare so enemies stay readable up close, and fallen enemies burst away instead of leaving bodies on the ground. In first person W/S move forward and back along the view, while A/D turn the cockpit left and right; there is no strafing in the cockpit. The canopy’s gunsight only fires at what the reticle covers — the ring lights up when a target is locked — and the sealed canopy’s optics pay for the missing strafe with +20% weapon range and +10% critical chance. Distant and Close keep their existing world-axis controls.',
        `Every wave scatters three glowing arena caches. Walk over one to claim an upgrade: Solar Bloom restores health, Titan Seed makes you larger for a short time with wider shots and pickup reach, War Ember adds temporary damage, and Dawn Mote grants bonus essence. The essence needed for the next level compounds by 15% each wave, then holds at ${XP_WAVE_CAP}× base from wave five so late drafts still arrive.`,
      ],
      controls: true,
      note: `Every key can be rebound in Settings. The defaults are ${KEYBINDS.map(([k, v]) => k + ' for ' + v.toLowerCase()).slice(0, 4).join('; ')}. Settings → Interface → Touch controls (Auto, On, Off) decides whether the thumb layer appears; Auto turns it on for touch screens.`,
    },
    {
      id: 'screen',
      kicker: 'Reading it',
      title: 'Reading the screen',
      body: [
        `Top left is you: sigil, health, shield, level. Top centre is the wave — and, during a boss, the warden's health underneath it. Top right is the clock in Blitz, the core's integrity in the Siege, or the objective counter for the other missions.`,
        `Bottom left is your build: the boons you have taken and how many times. Bottom centre is your kit: Dash, Surge, and the Ultimate charge. Bottom right is your shards and the Forge.`,
        `If the objective bar turns red, something is being lost. Read the objective line before you read anything else.`,
      ],
    },
    {
      id: 'levels',
      kicker: 'The draft',
      title: 'Levels and boons',
      body: [
        `Kills drop essence; essence levels you. Every level opens a draft of three boons — damage, tempo, projectiles, pierce, crit, lifesteal, movement, health, shields, thorns, orbs.`,
        `Boons stack up to their own limit, and the card tells you which rarity you are being offered: common, rare, epic, legendary. Some runs give you rerolls; spend them on a draft you cannot use.`,
        `A draft you cannot use can be skipped with ${keyLabel('KeyS')} or the Skip button. Every skip banks one Swap; ${keyLabel('KeyX')} or the Swap button spends a banked skip on three fresh cards without giving up the level. Swap is disabled until you have skipped at least once, the button always shows how many you hold, and banked swaps are saved even if the run ends before you spend them.`,
        `You can store a level-up with ${keyLabel('KeyL')} and open it later, which is how you avoid drafting in the middle of a warden's charge.`,
      ],
    },
    {
      id: 'fusion',
      kicker: 'The second seam',
      title: 'Fuse at level three',
      body: [
        `From level three, drafts can offer an Attune card: a second sigil. Take it and the two elements collapse into a hybrid form with its own attack, passive and ultimate.`,
        `There are five forms — ${Object.values(FUSIONS).map(f => f.name).join(', ')} — and each one changes how you should be standing, not just how hard you hit. A fusion is the single biggest power spike in a run, and the run is usually built around it.`,
      ],
    },
    {
      id: 'weapons',
      kicker: 'In hand',
      title: 'Two arms and a ward',
      body: [
        `You carry two weapons and one defence: a firing hand, a second arm that fires on its own beat for ${Math.round(WEAPON_RANK.sidearmDamage * 100)}% damage at ${Math.round(WEAPON_RANK.sidearmRange * 100)}% reach, and a ward — ${Object.values(WARDS).map(w => w.name).join(', ')}. Drafts offer an empty slot before anything else, and two options each time, so the pick is yours.`,
        `Ranks are earned, not handed out. A weapon holds ${WEAPON_RANK.max} ranks worth +${Math.round(WEAPON_RANK.perRank * 100)}% damage each, and the second arm's ranks also buy ${Math.round(WEAPON_RANK.sidearmRankTempo * 100)}% fire rate and ${Math.round(WEAPON_RANK.sidearmRankReach * 100)}% reach; a ward holds ${WARD_MAX_RANK}, and each of its ranks multiplies its whole effect — the card prints the numbers. Every level's draft offers a rank to the piece that is furthest behind, so focusing one arm to legendary costs the other its growth. The firing hand cannot be left behind, though: while it sits below one rank per ${WEAPON_RANK.step} levels, its rank card is guaranteed in the draft. Rarity follows rank — common, rare, epic, legendary — and at levels ${WEAPON_RANK.swapLevels.join(', ')} a rival weapon is offered outright, or the second arm is promoted into the firing hand and the old blade drops one slot instead of being lost. A replacement starts again at rank 1: a swap is a commitment.`,
        `Range is short on purpose. A shot loosed at a target within ${WEAPON_RANK.closeRange} paces hits ${Math.round((WEAPON_RANK.closeBonus - 1) * 100)}% harder, which rewards standing your ground instead of kiting; Long Shot (+15%) and Far Sight (+25%) are the boons that buy reach back. The HUD shows the firing hand, its rank and rarity, then the second arm and the ward.`,
        `A rank card is not a new weapon: it says RANK UP at the top and prints the exact R1 → R2 step under the piece name. The rank-up toast repeats it, so a growth pick never has to be guessed from a percentage.`,
        `Your shots are not guaranteed: a 5% base critical (1.8x), 4% miss cleanly and 10% graze for 55% damage, while enemy blows miss 8%, graze 12% and crit for 160% 5% of the time. The floating number names the result — CRIT, GRAZE or MISS — so a lucky or unlucky exchange is legible.`,
      ],
    },
    {
      id: 'relics',
      kicker: 'The hoard',
      title: 'Relics',
      body: [
        `Wardens and Sunless Vault guardians always offer a relic draft; elites rarely do, and only once per wave. There are three slots — ${Object.values(RELIC_SLOTS).map(s => s.name.toLowerCase()).join(', ')} — and a relic can be ranked up when you meet it again.`,
        `Relics are where a build becomes a build. A run with three ranked signets and no fusion is a different animal from a run with one crown and nothing else.`,
      ],
    },
    {
      id: 'economy',
      kicker: 'Shards',
      title: 'Shards, the Forge and repairs',
      body: [
        `Clearing waves, felling wardens and calling waves early all pay sun shards. Shards buy towers on the pedestals around the core (${keyLabel('KeyB')} opens the Forge) and upgrades for the towers you already own.`,
        `Hold ${keyLabel('KeyE')} near the core or a damaged tower to repair it by hand. It is free and it is slow, and standing still with your hands full is exactly what the horde wants. Mending takes both hands: neither weapon fires until you let go.`,
        `Towers hold; they do not win. In Sunfall Lanes only your own fire can break a Rift Gate, and in the Siege only your own fire kills the warden.`,
        `Objectives now pay in drafts as well as shards: Sunforge Rites on waves 5, 10 and 15, a waystone bargain at every Caravan stone, a trophy after every Lanes gate and every felled Hunt or Duel champion, and a boon at each of the first two Ritual seals.`,
        `Every wave carries a dominant element. The horde's badge, ground ring and halo show it before the first hit: your shots hit harder or softer against that element, and its attacks use the same wheel against your founding sigil.`,
        `Wardens and crowned enemies now announce one element set piece: Cinder Eruption, Tidal Mend, Squall Sprint, Stone Slam, Solar Judgment, Nightfall or Void Pull. A warning names it two seconds before it starts; the ground ring is the tell, so move out of it or dash through it.`,
        `Horde silhouettes are more readable at a glance: carapaces, mandibles, cores, pauldrons, muzzles and crowns separate regulars, crowned enemies and wardens without relying on the name plate alone.`,
      ],
    },
    {
      id: 'waves',
      kicker: 'Pressure',
      title: 'Waves, wardens and bonuses',
      body: [
        `Every fifth wave is a warden: ${BOSSES.map(b => b.name).join(', ')}. Deeper difficulty tiers start further along that list, so a Hardcore run meets different wardens than a Solar one.`,
        `Every third wave sends a crowned sub-boss ahead of the horde — one of six: Cinder Herald, Glass Revenant, Brine Custodian, Squall Matron, Dawn Inquisitor or Granite Sentinel. They rotate with the wave and the difficulty rank, a second one joins from wave six, and they hit like elites, carry far more health, and always drop a shard.`,
        `Shooters are a real share of the horde now: Spitters arrive more often from wave three, prefer the guardian to a tower, and elites and crowned sub-bosses throw their own bolts or a three-shot fan. Kill the ones with lenses first.`,
        `Kills can shed kindling — a burning mote that drifts to you if you are close and pulls itself in if you are not. Elites drop three and wardens drop four. Collect ${KINDLING.need} and the dawn answers with a Dawn Gift: +${Math.round(KINDLING.boostDamage * 100)}% damage for ${KINDLING.boostTime} seconds, plus what the mission actually needs — two shards and a mended core in Sunforge, four seconds on the clock in Blitz, reliquary repairs in Caravan, a circle charge in Ritual. Every second gift sends a wisp to fight beside you.`,
        `Bodies no longer carpet the arena. Fallen enemies ash out in a few seconds — a puff of ash, a sink, and they are gone.`,
        `From wave two, a wave can arrive blessed: more enemies for more shards, faster enemies for more marks, or a thinner horde with a smaller purse. The bonus is shown in the wave pill before the wave starts.`,
        `Every run opens on an empty arena and begins on its own after three seconds — enough to read the tier and see the ground. Press ${keyLabel('Enter')} to start wave one immediately.`,
        `You can always tell what you are looking at: your sigil and element name float above your head, and every enemy wears its element's sigil with a red ring underfoot. Weapons fire their own silhouettes — bolts, blades, needles and boulders.`,
        `Press ${keyLabel('Enter')} during the breather to call the next wave early for bonus essence. It is the fastest way to level, and the fastest way to die.`,
      ],
    },
    {
      id: 'death',
      kicker: 'After',
      title: 'Death, dawn and the Descent',
      body: [
        `A run ends when you die, when the core falls, or when the clock or the ritual runs out. What it earned is banked as sunmarks and achievements — nothing you did is wasted.`,
        `Complete a mission and the Descent rises one step, up to ${DESCENT.max}. Each step makes the next run harder: +${Math.round(DESCENT.hp * 100)}% enemy health and +${Math.round(DESCENT.damage * 100)}% enemy damage per rank. It also pays: every sunmark a run earns is multiplied by +${Math.round(DESCENT.markStep * 100)}% per rank, and the results screen shows the multiplier you were paid. You can step back down from the results screen or the mission select at any time.`,
        `Winning is not the end if you do not want it to be. The results screen offers Ascend: the same guardian, build, weapons and shards carry into the next tier — Tier I, then II, III, IV, V and beyond — and the mission starts again with the horde 10% stronger for every tier. The HUD always shows the tier you are playing. Ascension is optional: Descend Again starts a fresh Tier I, and Change Sigil takes you back to the mission screen.`,
        `Sunmarks buy permanent rewards in the Dawn Codex: extra relic choices, boon rerolls, starting shards, a second wind, and more.`,
      ],
    },
    {
      id: 'tips',
      kicker: 'Field notes',
      title: 'Ten things that will save a run',
      tips: [
        `Stand inside the Sunforge Aegis when something is breaching it: +30% damage dealt, 25% less taken.`,
        `Dash through an attack, not away from it — the dash is the invulnerability, not the distance.`,
        `Kill the Spitters first. Everything else has to walk to you.`,
        `Bank a level-up before a warden wave and open it after the first volley.`,
        `Do not spend every shard on new towers; a rank-2 tower you repair beats two rank-1 towers you do not.`,
        `In the Caravan, the arrow above the reliquary points at the next checkpoint — the next unlit waystone, then the eastern rift — and the soft ground ring marks exactly where you must stand. It tints red when the road is contested, but contested only slows the stone. Shoot a raider to peel it onto you for a moment; the fast Harrier wisps are already hunting you.`,
        `In the Ritual, a sealed circle becomes a solar ward that burns the horde around it. The first two seals also open a boon, so sealing is a build step, not only a win condition.`,
        `In Sunfall Lanes, every broken gate adds crossfire damage to the remaining gates and clears its lane with a backlash. In the Hunt, clear the court first: the last escort falling exposes the warden.`,
        `In the Duel, dash through a champion's wind-up or charge for a Duelist's Read and +18 ultimate charge. Every champion felled makes the next round hit harder in your favour.`,
        `In the Blitz, the clock is fed by kills, so the last three enemies of a wave are worth more than the first ten.`,
        `A fusion at level three is worth more than four damage boons. Plan the draft around it.`,
        `If the Descent is biting, step back a rank. The records are kept per tier, not per pride.`,
      ],
    },
  ],
};

/* ------------------------------------------------------------
   MARKETING — press kit copy and the fact sheet.
   ------------------------------------------------------------ */
export const MARKETING = {
  hook: 'One sigil. Twenty waves. A sun that will not go out quietly.',
  elevator:
    'A browser roguelite about holding a light in a world that has decided to forget it. Six elemental sigils, five hybrid forms, eight missions and a descent that gets harder every time you win.',
  features: [
    { icon: '✦', title: 'Six sigils, five fusions', text: 'Every element plays differently, and any two can collapse into a hybrid form with its own attack, passive and ultimate.' },
    { icon: '◈', title: 'Eight ways to lose', text: 'Defend a core, break three rift gates, walk a reliquary home, seal three circles, outrun a sunset, or take the ring against four champions.' },
    { icon: '⚔', title: 'Wardens with names', text: 'Six wardens rotate through the fifth wave, each with its own telegraphs, volleys and reinforcements.' },
    { icon: '✺', title: 'Kindling and Dawn Gifts', text: 'Kills shed burning motes. Eight of them summon a gift that answers the mission — a damage surge, a wisp helper, shards, seconds or repairs.' },
    { icon: '☀', title: 'Builds that snowball', text: 'Boons, relics and pacts stack into runs that end very differently from how they started.' },
    { icon: '⬢', title: 'A Descent that remembers', text: 'Every completed mission raises the difficulty one step — and you can always step back down.' },
    { icon: '✧', title: 'Runs, not grinds', text: 'A mission is ten to twenty-five minutes. Sunmarks and achievements carry between runs; nothing else has to.' },
  ],
  factSheet: [
    ['Genre', 'Action survival roguelite'],
    ['Platform', 'Desktop, tablet and phone (WebGL)'],
    ['Price', 'Free to play'],
    ['Players', 'Single player'],
    ['Missions', '8 modes, 4 difficulty tiers, 5 descent ranks'],
    ['Menus', 'Simple, Default or Complex depth'],
    ['Kindling', '8 motes summon a mode-aware Dawn Gift'],
    ['Session', '10–25 minutes per mission'],
    ['Controls', 'Keyboard, mouse or touch — all rebindable'],
    ['Engine', 'Three.js / WebGL, no install'],
    ['Version', VERSION],
    ['Language', 'English'],
  ],
  assets: [
    { label: 'Storyboard sheet', path: '../marketing/helios-elements-storyboard.png', note: 'Five 1080p panels with captions' },
    { label: 'Sunfall Lanes', path: '../marketing/storyboard/01-sunfall-lanes.png', note: '1920×1080' },
    { label: 'Rift Warden', path: '../marketing/storyboard/02-warden.png', note: '1920×1080' },
    { label: 'Solar Caravan', path: '../marketing/storyboard/03-solar-caravan.png', note: '1920×1080' },
    { label: 'Eclipse Blitz', path: '../marketing/storyboard/04-eclipse-blitz.png', note: '1920×1080' },
    { label: 'Dawn Restored', path: '../marketing/storyboard/05-dawn-restored.png', note: '1920×1080' },
  ],
  // Add a real address before publishing; the site hides the row while this is null.
  contact: null,
};

/* ------------------------------------------------------------
   FAQ — the questions a new player actually asks.
   ------------------------------------------------------------ */
export const FAQ = [
  {
    q: 'Is Helios Elements free?',
    a: 'Yes. It runs in the browser with no install, no account and no purchase. Open the page and play.',
  },
  {
    q: 'Do I need an account?',
    a: 'No. Progress is saved in your browser’s local storage — sunmarks, achievements, unlocks, settings and your descent rank.',
  },
  {
    q: 'Does it work on mobile?',
    a: 'Yes. On a phone or tablet the game switches to a thumb layout — a floating movement stick on the left, and Dash, Surge, Ultimate, the Forge and hold-to-repair under the right — with menus, drafts and the camera sized for the screen. Settings → Interface → Touch controls can force the layer on or off.',
  },
  {
    q: 'How long is a run?',
    a: 'A Sunforge Siege is twenty waves, roughly fifteen to twenty-five minutes. Blitz and Duel are shorter; a Caravan is a road and a rift siege, and a Hunt is four warden courts.',
  },
  {
    q: 'What carries between runs?',
    a: 'Sunmarks, achievements, unlockable rewards, per-tier best waves and your descent rank. Boons, relics and shards do not.',
  },
  {
    q: 'What is the Descent?',
    a: 'A difficulty rank that rises by one each time you complete a mission, up to five. Each rank adds enemy health and damage — and multiplies the sunmarks every run pays by 15%, so the deeper descent is also the better-paid one. You can step back down from the results screen or the mission select.',
  },
  {
    q: 'What are sunmarks?',
    a: 'The permanent currency. Runs pay them out when they end; the Dawn Codex spends them on rewards like extra relic choices, rerolls, starting shards and a second wind.',
  },
  {
    q: 'Why can’t I see every mission?',
    a: 'Settings → Interface → Menus sets how much the game shows you. Simple offers four missions on one difficulty, Default offers six with every tier and the Descent, and Complex opens all eight missions plus Eclipse Pacts, Skill Runs and the full Codex. Nothing is removed — change the depth whenever you like.',
  },
  {
    q: 'Can I lose my progress?',
    a: 'Only by clearing the site’s stored data or using a private window. There is no cloud save yet, but Settings → Save can copy your progress as text or download it as a file, and import it back on any browser.',
  },
  {
    q: 'Are the keys rebindable?',
    a: 'Yes — Settings has a full rebind list for movement, dash, surge, ultimate, Forge, repair, wave call, level-up and pause.',
  },
  {
    q: 'Is there a story?',
    a: 'There is a whole archive of it in the Dawn Codex, and the lore section of this site is the same text. Nothing is gated behind progress.',
  },
];

/* ------------------------------------------------------------
   CHANGELOG — newest first. Add an entry every release.
   ------------------------------------------------------------ */
export const CHANGELOG = [
  {
    version: '1.16.1',
    date: '2026-12-04',
    title: 'The Desktop, Held',
    items: [
      'The desktop save now survives a restart. Quitting and reopening the app used to start from an empty save, because each launch served the game on a random local port and browser storage is kept per port. The app now uses a fixed port, so the save, settings and cloud link carry over.',
      'Fullscreen works in the app: F11 or Alt+Enter fills the screen from anywhere, and Settings → Fullscreen adds a toggle that works in the browser too. The Lore page opens inside the app with its images and press kit packaged, and the Play link back no longer makes the app offer itself a download. The defeat screen no longer shows the VICTORY badge, the SOLAR pill or the Ascend button.',
    ],
  },
  {
    version: '1.16.0',
    date: '2026-12-04',
    title: 'The Desktop Dawn',
    items: [
      'Play in the browser, or download the app. The title screen opens with a choice — Play in Browser, and Download for Windows — in the title column, clear of the bottom-right badge corner. The welcome screen and Settings → Desktop app carry the same link, and the desktop app hides it.',
      'One Setup.exe, three clicks. The Windows installer asks for a folder (no administrator prompt), adds a Play shortcut to the Start menu and the desktop, and launches the app when it finishes. The app is the same game in a native window, running on the machine’s graphics card, offline, with no browser or Node.js needed. Saves and cloud slots live in %APPDATA%\\helios-elements, so updates never touch them.',
      'The Windows warning, answered. A new installer has no download reputation, so Windows shows “Windows protected your PC”; the game now says to press More info → Run anyway, and ships a SHA-256 checksum next to the installer. The build is wired for code signing: set CSC_LINK and CSC_KEY_PASSWORD and npm run dist signs Setup.exe and the app, timestamps them, and fails unless the signature is Valid. Without a certificate it still builds, and says it is unsigned.',
    ],
  },
  {
    version: '1.15.1',
    date: '2026-12-03',
    title: 'Keyed Slots',
    items: [
      'A cloud slot is now keyed. The code still reads a slot, which is what lets another tab or another machine pick up the guardian, but every write must carry the write key that claimed it. The key is minted when the slot is created, stays on that device unless you press Copy key, and the server keeps only a SHA-256 of it, so a code alone can read and merge but never overwrite.',
      'Linking a protected slot from a machine without the key pulls and merges as usual, then reports the slot as protected and asks for the key. Use key turns that device into a writer; a wrong key is refused and the slot is left untouched. Keep a copy of the key before switching machines, because a lost key leaves the slot readable and read-only.',
    ],
  },
  {
    version: '1.15.0',
    date: '2026-12-03',
    title: 'The Aegis Mends',
    items: [
      'Holding the core now mends the guardian. Playing the Daily Dawn by hand showed the trade plainly: standing in the breach was the only way to keep the horde off the Sunforge, and it cost health the run never got back, while running away kept the guardian alive and left the core to die. The Aegis now restores 5% of maximum health a second — about six at 120 — so defending is a loop instead of a slow one-way trade. It is not free: a surrounded guardian still loses more than it mends.',
      'Cloud saves are a code, not an account. Settings → Cloud saves creates a slot code that keeps the guardian on the server, and the same code in another tab or another machine brings it back. Linking merges before it writes, so a typed code can never blind-overwrite a slot, and forgetting a slot leaves the save in the browser untouched.',
      'A run can carry across tabs. The slot keeps a resume snapshot of the live run — wave, health, level and draft, weapon ranks, relics, second arm, ward, towers, core integrity and seed — and Resume cloud run rebuilds it in the other tab. A Daily Dawn replays its seeded stream up to the resumed wave, so the horde arriving there is the horde the first tab would have met; the bodies, the shots and any open draft are rolled fresh.',
    ],
  },
  {
    version: '1.14.0',
    date: '2026-12-03',
    title: 'The Daily Dawn',
    items: [
      'The mission screen opens with the Daily Dawn: today\'s date, a seed code built from it, today\'s best wave and a single button that starts the day\'s siege. It is always a Sunforge Siege, whatever mission is selected beside it.',
      'The horde\'s plan is drawn from the date on a small seeded stream: the enemy mix, the elites, the lane every body walks in, the level bonus and the mini-boss rotation come out the same for everyone who plays today, in the same order, instead of depending on the frame the wave began on. Particles, enemy jitter, critical rolls and damage are not seeded, so the plan is shared and the fight is not.',
      'A Daily Dawn run pays 25% more sunmarks, and today\'s best wave is kept in the save beside the date and the seed. The mission card names the seed and the day\'s best, the opening toast and the pause panel repeat them, and the results screen stamps the date, the seed and a new daily best.',
      'Descend Again restarts the same daily seed, Ascend leaves it behind for a new tier, and every other mission, difficulty, pact, relic and the Descent itself are untouched. A normal run still rolls its waves live.',
    ],
  },
  {
    version: '1.13.3',
    date: '2026-12-03',
    title: 'Level Ground',
    items: [
      'Drafts keep arriving. The essence for the next level compounded 20% a wave and capped at five times base from wave ten, which asked for 775 essence at wave ten while a wave paid about 130 — so the guardian stopped levelling exactly when the horde began compounding, and a run reached wave ten with five upgrades against enemies four times their opening health.',
      'The wave multiplier now climbs 15% and holds at 1.6x from wave five, roughly a draft every other wave to the last warden. Enemy health and density are unchanged: the late waves still compound, but the guardian now grows with them.',
      'Brutes hit softer. The Obsidian Brute’s contact blow drops from 16 to 14, and an elite brute carries the same cut. Damage logs from Solar runs put almost all of the guardian’s damage on brute contact — 196 from one Tide Obsidian Brute, about 170 across the elites, against 33 from a whole warden — but depth did not follow, because the Sunforge’s log is led by the warden’s own blow in fifteen of sixteen runs.',
      'The Rift Warden answers softer too. Its blow drops from 22 to 19 as well, with the brute cut left in place. Depth follows, but not on every seed: across eight seeds played twice each on the scripted Solar runs, the average reach rose from 10.3 waves at 22 to 11.6 at 19. Three seeds went further (one by two waves, two by four to six), three held level, and two finished a single wave short — inside the five-wave spread that repeats of one seed show. The deepest run moved from 12 to 15, and the warden’s share of Sunforge damage fell from about 41% to 33%, though it still leads most logs. Mini-boss and horde stats did not move.',
    ],
  },
  {
    version: '1.13.2',
    date: '2026-11-26',
    title: 'Clear Glass',
    items: [
      'Hit flashes no longer bleach an enemy white under sustained fire. The old flash pinned the whole body at one bright emissive value for its whole duration; it now peaks briefly, decays, and softens on close targets so the shell and the tracer over it stay readable.',
      'The cockpit acquires at 52° but holds a target it already has out to 60°, so a strafing enemy no longer breaks the lock between shots and forces the pilot to chase it with the whole canopy.',
      'The cockpit dash now names the nearest threat outside the reticle — which way to turn and how far — and falls back to the closest Rift Gate and its remaining integrity in the Lanes. CANOPY CLEAR means nothing is within 22 units.',
    ],
  },
  {
    version: '1.13.1',
    date: '2026-11-24',
    title: 'The Canopy Sight',
    items: [
      'First person now fires where the canopy is pointed. Auto-aim used to lock enemies anywhere around the guardian, so in the cockpit every tracer left 130° or more off-screen and the weapons looked silent even while they were killing.',
      'The gunsight only acquires targets inside a 52° cone out to 24 units, holds fire when nothing is in the reticle, and sends shots from the canopy’s sight line instead of the hidden body’s hand.',
      'The reticle dims when there is no lock and flares gold when a target is in the sights, and the instrument panel prints LOCK or NO LOCK beside the optics readout.',
      'An enemy that reaches the canopy is hidden at contact range, so a body against the glass can no longer swallow the whole view. Its health bar, damage numbers and the gunsight still track it.',
      'The sealed canopy now carries a benefit: +20% weapon range and +10% critical chance in first person, applied to both arms, to offset the lost strafe and slower turn.',
    ],
  },
  {
    version: '1.13.0',
    date: '2026-11-24',
    title: 'Read the Silhouette',
    items: [
      'Refined every horde silhouette: crawler carapace, mandibles and tail; wisp core, shard ring and trailing shards; brute head, pauldrons, forearms and jaw; spitter muzzle, side pods and tendrils.',
      'Mini-bosses gained a coloured mantle, a pulsing core, a six-point crown and a crown gem on top of their existing aura, so a crowned enemy reads before its health bar does.',
      'Wardens gained secondary silhouettes: rift blades, colossus pauldrons and shoulder spikes, herald cages, a solar disc and embers, a tyrant crown and shoulders, and seraph glass feathers.',
      'Crawler legs, back spikes and eyes are batch-drawn as instanced meshes; a 50-crawler live check fell from about 1,295 to 886 draw calls.',
      'Mechanic set pieces now issue a larger two-second warning toast with the mechanic name and a warning ring, then reset the warning for the next rotation.',
    ],
  },
  {
    version: '1.12.0',
    date: '2026-11-24',
    title: 'The Wheel Answers',
    items: [
      'Every wave now has a dominant element, with a deliberate minority of adjacent elements. Enemy badges, ground rings and halos carry the colour and sigil, and enemy attacks use the same elemental advantage as the player\'s shots.',
      'Wardens and crowned enemies gained element set pieces: Cinder Eruption, Tidal Mend, Squall Sprint, Stone Slam, Solar Judgment, Nightfall and Void Pull. Each has a ground tell and a real answer.',
      'Boss volleys, charges and summons were spaced out so the set piece is the event, not another fan of shots.',
      'Ascend is now gated on a living victorious guardian, and a death clears the old victory flag so the results screen can never offer a broken ascension. The results screen only hides after a successful ascend.',
    ],
  },
  {
    version: '1.11.0',
    date: '2026-11-24',
    title: 'The Long Road Answers',
    items: [
      'Solar Caravan rebuilt around six waystones: each stone wakes an ambush, offers a waystone bargain draft and mends the reliquary. A contested road now slows the stone instead of pinning it, and the last stretch is a rift siege against a warden. Breakers ignore the peel; Harriers hunt the guardian.',
      'Sunforge Siege added a core rebuke below half integrity and Sunforge Rites at waves 5, 10 and 15. A wounded core now pushes the breach back on a long cadence.',
      'Sunfall Lanes added crossfire: every broken gate makes the remaining gates take +18% damage, clears its lane with a backlash and opens a boon draft.',
      'Warden Hunt now exposes the warden when the last escort falls (+18% damage), and every felled warden grants a trophy draft plus permanent Hunt Momentum (+12% damage, +8% speed).',
      'Ember Ritual sealed circles became solar wards that pulse damage. The first two seals open a boon draft, so holding a circle is now part of the build.',
      'Warden Duel added the Duelist\'s Read — dash through a champion\'s wind-up or charge for +18 ultimate charge — and Champion Tempo (+15% damage and a trophy draft after every champion).',
      'Short missions now share a checkpoint boon cadence, so a run no longer ends before its draft can matter.',
    ],
  },
  {
    version: '1.10.1',
    date: '2026-11-24',
    title: 'Read the Rift',
    items: [
      'Each of the six wardens now arrives on its own motif: a violet tear, a furnace exhale, a hollow bell, a solar chord, a hot-iron crown and snapping glass wings. Crowned sub-bosses also announce themselves.',
      'Objectives have their own language: waystones, ritual seals and broken gates each resolve differently, while the Sunforge and Reliquary raise distinct alarms as their integrity falls.',
      'Level-up and relic drafts now sound different on open and on pick, so a reward choice never sounds like a menu click.',
      'Wardens are no longer one obelisk in six colours. The Rift Warden, Ashen Colossus, Void Herald, Helios Unbound, Cinder Tyrant and Stormglass Seraph each have a distinct body, crown or wings, with a stronger core and a thin elemental rim on bosses, crowned enemies and regulars.',
      'The cockpit glass now keeps the centre clear and sharp while darkening the edges, with a brighter reticle and instrument panel and less double vignette over the arena.',
    ],
  },
  {
    version: '1.10.0',
    date: '2026-11-24',
    title: 'The Periodic Horde',
    items: [
      'The Bestiary is now the Periodic Horde: a field table of four motes, six crowned sub-bosses and six named wardens. Every entry has a role, threat rating, combat pattern, tell, base stats and the elements that counter it.',
      'The Codex now carries all eight arenas with their shape, size, attunement and host mission, plus a build note and the three armaments for every sigil and fusion.',
      'Weapon cards on the mission screen print hit damage, rate, volley, pierce, blast and chain, so the three arms for a sigil can be compared without decoding prose.',
      'The archive now matches the game: six wardens, 25 boons, and the Cinder Tyrant and Stormglass Seraph are named in the lore as well as the table.',
    ],
  },
  {
    version: '1.9.11',
    date: '2026-11-24',
    title: 'Recover the lost step',
    items: [
      'Saves created before the reversible Step Back fix now recover one lost Descent rank on load. A save sitting at Descent 3 with no record of 4 will allow Step Up to 4 again.',
      'The recovery is a one-time migration: the save is marked once processed, so it cannot keep granting free ranks. This also covers saves that v1.9.10 had already normalised to a best of 3.',
    ],
  },
  {
    version: '1.9.10',
    date: '2026-11-24',
    title: 'Step back up',
    items: [
      'The menu remembers the deepest Descent rank earned. Stepping back from 4 to 3, or down to 0, now leaves a Step Up button that returns to the rank you left.',
      'Step Up cannot exceed the highest rank already earned, so the Descent remains a record of progress rather than a free difficulty selector. Old saves adopt their current rank as their earned maximum.',
    ],
  },
  {
    version: '1.9.9',
    date: '2026-11-24',
    title: 'Clear the fallen',
    items: [
      'Killed enemies now remain on the arena floor for two seconds, fade out, and are removed. The cleanup keeps running while level-up, relic and forge overlays are open, so defeated bodies cannot stay behind between waves.',
    ],
  },
  {
    version: '1.9.8',
    date: '2026-11-24',
    title: 'The tightening ring',
    items: [
      'The next level now costs 20% more than the wave before, compounding each wave. The curve caps at 5× base from wave ten, and wave-clear essence rises to 12 + 6 per wave so drafts still arrive at a steady pace through twenty waves.',
      'Relics are rarer: elites have a 5% chance and can only drop one relic per wave, and Sunless Vaults surface every sixth cleared wave instead of every fourth. Wardens still always offer one.',
      'Damage sticks: wave-clear healing falls from 12% to 7% of max health, warden kills heal 9% instead of 15%, and empty relic drafts mend less. Solar Bloom caches and lifesteal matter more.',
      'Objectives ask more: core repairs cost 3 shards for 24%, passive core regen and wave-clear core healing are lower, lane gates have more health, and every mode gets a sharper clock or tougher objective.',
    ],
  },
  {
    version: '1.9.7',
    date: '2026-11-24',
    title: 'Caches on the ring',
    items: [
      'Each wave lays out three arena caches that grant an upgrade when walked over: Solar Bloom heals, Titan Seed grants temporary size with wider shots and pickup reach, War Ember grants temporary damage, and Dawn Mote grants bonus essence.',
      'Caches are marked by a coloured beacon, ground ring and floating label, with a toast stating the exact heal, bonus or duration when collected.',
      'The essence required for the next level now rises 20% each wave, making deep waves demand more kills and caches before the next draft.',
    ],
  },
  {
    version: '1.9.6',
    date: '2026-11-24',
    title: 'Seal the canopy',
    items: [
      'First person now reads as a cockpit window: a framed glass canopy with heavy side pillars, a sealed-canopy readout and a metal instrument panel showing Yaw, Thrust, Surge, Dash and Ultimate controls.',
      'The canopy glass dims and desaturates the arena in first person, toning down the glare from close enemies so the view stays readable.',
      'Killed enemies now vanish into their death burst instead of leaving bodies on the ground, removing corpse clutter in every camera view.',
    ],
  },
  {
    version: '1.9.5',
    date: '2026-11-24',
    title: 'Turn the cockpit',
    items: [
      'First person turns instead of strafing: A/D and the arrow keys rotate the cockpit left and right, while W/S move forward and back along the view. Auto-aim keeps firing at the nearest target independently of the camera.',
      'Close is now a fixed closer angle: it follows the guardian’s position but no longer swings around with movement or aim.',
      'Mouse wheel direction is reversed to the usual convention: up pulls in toward First person, down pulls back out toward Distant.',
      'Banked Swaps are saved. A Skip adds one swap to the save, the level-up header prints how many are banked, and the Swap button remains available on the next draft even after restarting a run.',
    ],
  },
  {
    version: '1.9.4',
    date: '2026-11-24',
    title: 'Scars cost marks',
    items: [
      'The Solar Caravan can be mended by hand. Hold E within 5.8 units of a damaged reliquary to restore 30 integrity per second; the repair channel silences both weapons, so every second of mending is a second not spent clearing the road. The repair prompt turns green and shows the caravan’s integrity.',
      'Caravan damage now costs sunmarks. A run that brings the reliquary home above 90% integrity pays in full; below that the final payout slides down toward ×0.40 at zero integrity. The reliquary shatters at zero, ending the run — and the payout is cut to the floor.',
      'The Sunforge pays for the state of the hold. Core integrity above 80% pays in full, below it the final payout scales toward ×0.50. Every destroyed defense takes another 4% off, up to a 40% cut, so tower losses follow you to the results screen.',
      'Damage is visible before the result. The pause screen shows the final payout multiplier and defenses lost, the caravan HUD shows integrity and the current payout cut, and the results screen explains exactly how much integrity cost you.',
    ],
  },
  {
    version: '1.9.3',
    date: '2026-11-24',
    title: 'Look where you walk',
    items: [
      'First person now moves relative to the cockpit view: W follows the camera’s forward, S backs away, and A/D strafe across the screen. The fixed Distant and over-the-shoulder views keep their existing world-axis controls.',
      'When no target is held, the cockpit keeps its last look direction instead of turning to follow a strafe, so moving sideways no longer swings the view around with it.',
    ],
  },
  {
    version: '1.9.2',
    date: '2026-11-24',
    title: 'Skip, swap, and the near miss',
    items: [
      'Mending takes both hands: while you hold the repair channel on a damaged structure, neither weapon fires. Let go and the firing hand picks the fight back up immediately.',
      'Every shot can miss. Player fire has a 5% base crit chance, misses 4% of the time and grazes for 55% damage 10% of the time; enemy blows miss 8%, graze 12%, and crit for 160% damage 5% of the time. Floating text now reads CRIT, GRAZE or MISS so the roll is visible.',
      'The horde shoots back more often. Spitters are more common from wave three and claim the player from 15 paces instead of hugging a tower; elites and crowned sub-bosses also throw a bolt or a three-shot fan at the guardian.',
      'Rank cards are unmistakable: the card wears RANK UP and prints a large R1 → R2 delta beside the piece name, and the rank-up toast repeats the old and new rank.',
      'Drafts can be skipped. Skip banks one Swap and advances the draft without a pick; Swap spends a stored skip to roll three fresh options without using up the level. Swap stays disabled until you have skipped. S skips and X swaps on the keyboard.',
    ],
  },
  {
    version: '1.9.1',
    date: '2026-11-24',
    title: 'Three ways to see',
    items: [
      'The camera has three stops. Distant is the whole ring; Close comes down over the guardian’s shoulder and follows the way he is moving; First person puts you at his eye line, hides his body and frames the arena behind a cockpit canopy, side struts and a reticle.',
      'Mouse wheel down pulls in through the stops and up pulls back out. The View pill in the top-right (or V) cycles them on desktop, and on a phone the View button under Pause shows Distant, Close or First person and advances on each tap. The last view is remembered for the next run.',
    ],
  },
  {
    version: '1.9.0',
    date: '2026-11-24',
    title: 'Ascension',
    items: [
      'A victory no longer ends the run. The results screen offers Ascend: keep the guardian, every boon, weapon rank, relic and shard you carry, and the mission rebuilds itself at the next tier. Tiers are numbered I, II, III, IV, V and onward, and each step compounds +10% enemy health and damage (and +2% speed), so Tier II is a little crueller than the run that earned it.',
      'Every mode ascends on its own terms: a new Sunforge and pedestals, new rift gates, a new caravan road, new ritual circles, or the next set of wardens and champions. Progress pays marks every tier, and the best tier reached is recorded.',
      'Six crowned sub-bosses now walk the horde: the Cinder Herald, Glass Revenant, Brine Custodian, Squall Matron, Dawn Inquisitor and Granite Sentinel. They rotate every third wave, a second one joins from wave six, and lanes and hunts send their own.',
      'Enemies read better at a glance: orbiting shards of their element, crawled spines, brute shoulder horns and lit chests, spitter lens fins, and a rune aura around every crowned sub-boss.',
      'The guardian’s armament is visible: the weapon in hand changes silhouette with the firing hand — maul, fan, lance or caster orb — with a glowing grip rune and two elemental motes in orbit. The desktop next-wave countdown also clears the hosted badge’s corner.',
    ],
  },
  {
    version: '1.8.2',
    date: '2026-11-24',
    title: 'Clear of the badge',
    items: [
      'The right thumb cluster sits higher — 48 pixels in portrait and 44 in landscape — clear of the fixed badge that the hosted site puts in the bottom-right corner. The Begin Wave pill rises with the pad so the gap stays even.',
      'Page feet keep to the left: Enter the Arena no longer sits in the bottom-right corner of the mission select, and the pause, results, forge and settings action rows start from the left. The lore site footer stacks left with clearance beneath it.',
    ],
  },
  {
    version: '1.8.1',
    date: '2026-11-24',
    title: 'One hand on the mouse',
    items: [
      'Mouse movement: hold the left mouse button anywhere on the arena and drag. The guardian moves with the drag exactly as he moves with a thumb — the same ring appears under the cursor, the same 52-pixel throw is the full speed, and releasing stops him. It needs no setting and works whether or not the touch pad is on.',
      'WASD and the mouse drag share the same movement, so you can hold a direction with the keys and nudge with the mouse, or play the whole run with the mouse alone.',
    ],
  },
  {
    version: '1.8.0',
    date: '2026-11-24',
    title: 'The pocket arena',
    items: [
      'Touch controls: a floating movement stick under the left thumb — drag anywhere in the lower-left of the arena and the stick appears where you press — and an action pad under the right with Dash, Surge, the Ultimate (showing its charge), the Forge, a hold-to-repair button and Begin/Call Wave. Pause sits in the top-right corner.',
      'The thumb layer turns itself on for touch screens and off for a mouse. Settings → Interface → Touch controls (Auto, On, Off) overrides it, and keyboard and touch keep working together on the same run.',
      'Portrait play gets its own view: the camera lifts and pulls back when the screen is taller than it is wide, and the in-run HUD folds into a top rail — vitals, XP, wave, core and objective — so both thumbs keep the arena clear.',
      'Menus are sized for fingers: larger tap targets on every button, tab and card, full-width panels, stacked settings rows, scrolling panels and drafts, and the keyboard shortcuts (1 · 2 · 3, Enter) no longer printed on touch screens.',
    ],
  },
  {
    version: '1.7.7',
    date: '2026-11-24',
    title: 'What you carried out',
    items: [
      'The results screen now ends a run with its final loadout in three tiles: the firing hand with its rank and rarity, the second arm with its rank, and the ward at the rank it reached — printing the shield, mending and pulse numbers it was actually giving.',
      'An empty second arm or ward says so in its tile instead of vanishing, and a Skill Run reports bare hands rather than a weapon it never drafted.',
    ],
  },
  {
    version: '1.7.6',
    date: '2026-11-23',
    title: 'What the dead leave behind',
    items: [
      'Kindling: kills can shed a burning mote. Eight motes summon a Dawn Gift — +35% damage for 18 seconds, shown in the HUD meter beside the shard count. Elites drop three, wardens four.',
      'Dawn Gifts answer the mission: two shards and a mended core in Sunforge Siege, four seconds back on the clock in Eclipse Blitz, reliquary repair in Solar Caravan, a circle charge in Blind Ritual — and every second gift calls a wisp to fight beside you.',
      'Fallen enemies now dissolve in seconds instead of lingering: a puff of ash at the moment of death, then a shrink and sink that clears the arena in seven seconds (ten for elites, sixteen for wardens).',
      'Runs begin on their own: wave one starts three seconds after the arena opens, with the countdown in the HUD — Enter starts it immediately.',
      'Characters and weapons read better: the guardian carries its sigil and element name overhead, enemies wear their element sigil and a red hostile ring, and each weapon class fires its own projectile silhouette from a crystal focus that recoils.',
      'Two new wardens (Cinder Tyrant, Stormglass Seraph) and two crowned mini-bosses: every third wave sends a Cinder Herald or Glass Revenant ahead of the horde, and deeper tiers meet the newer wardens.',
      'Essence buys less: the level curve is roughly 60% longer, and drafts earned during a live wave are stored and opened when the wave clears instead of freezing the fight.',
      'A loadout instead of a single gun: two weapons (the second fires slower for 60% damage and 85% range, and each of its ranks adds 6% fire rate and 4% reach) and one ward — Aegis, Briar, Pyre or Tidewell — with three ranks of its own, all shown in the HUD.',
      'Ranks are drafted, not automatic: each level offers a rank to the piece furthest behind (+20% damage per weapon rank, rarity follows rank), so where you spend growth is a decision. The firing hand’s rank card is guaranteed while it falls behind one rank per four levels, so it can no longer stall; replacement weapons at levels 5, 9 and 13 still restart at rank 1. Rank cards now print what the pick buys — damage, rate and reach for an arm, the real shield and pulse numbers for a ward.',
      'Shorter reach, closer fights: projectiles travel about a quarter less far and lock on at 17 paces, but a shot fired inside six paces hits 14% harder, and waves now trickle in over a longer window instead of arriving as one wall.',
      'The first draft now offers one second arm and one ward side by side — two arm cards used to fill the draft on their own and hide the ward until an arm was taken.',
      'Rank cards print the real numbers a pick buys, and the draft header carries the loadout with it (WEAPON I R3 · WEAPON II R1 · PYRE R2) so the choice is made with the ranks in view.',
      'At a swap level the second arm can be promoted to the firing hand; the outgoing weapon drops into the second arm instead of vanishing. A flat +damage pick also now survives a swap, as its card always promised.',
      'The second arm picks and aims at its own target, preferring one the firing hand is not already shooting, so two weapons cover two sides of a crowd instead of the same enemy twice.',
      'The ward in the HUD now prints what it actually gives at its current rank — 135 shield, 3.3 hp/s, 27 pulse damage — from the same numbers the draft cards use.',
      'Solar Caravan has a wayfinder: an arrow that floats above the reliquary and points at the next checkpoint — the next unlit waystone, then the eastern rift — with a soft ground zone showing exactly where you must stand, green when clear and red when contested.',
    ],
  },
  {
    version: '1.7.5',
    date: '2026-11-23',
    title: 'Three depths of menu',
    items: [
      'Settings → Interface → Menus. Simple shows four missions and one difficulty; Default shows six missions, every difficulty, the Descent and weapon choice; Complex opens all eight missions, Eclipse Pacts, Skill Runs and the whole Codex.',
      'A run only ever uses what the chosen depth shows: hidden pacts, skill runs, weapon choices and difficulty tiers are switched off for that run instead of silently applying.',
      'The first wave no longer starts on its own — the arena opens empty and waits for Enter or the Begin button.',
    ],
  },
  {
    version: '1.7.4',
    date: '2026-11-23',
    title: 'The Descent pays, and progress is portable',
    items: [
      'The Descent now pays: every sunmark a run earns is multiplied by +15% per descent rank (rank 5 pays ×1.75), shown on the results screen and explained in the Codex.',
      'Settings → Save: export your progress as text or a downloadable file, and import one to restore it or move between browsers.',
    ],
  },
  {
    version: '1.7.3',
    date: '2026-11-23',
    title: 'The Descent and the long road',
    items: [
      'Added the Descent: every completed mission raises a persistent difficulty rank (0–5), +7% enemy health and +5% damage per rank, with a Step Back control on the results screen and the mission select.',
      `Rebuilt Solar Caravan on an eight-point pilgrim road (${Math.round(ESCORT.route.reduce((n, p, i, a) => i ? n + Math.hypot(p[0] - a[i - 1][0], p[1] - a[i - 1][1]) : 0, 0))} m) with five waystones, 800 integrity and a faster reliquary.`,
      'Warden waves in Eclipse Blitz now scale their sunset clock to the warden’s health, so boss fights are set by health rather than the horde timer.',
      'Codex: new Lore and How to Play chapters, and the public site now renders from the same content file.',
    ],
  },
];

/* ------------------------------------------------------------
   Derived helpers — keep prose honest about the live data.
   ------------------------------------------------------------ */
export const MODE_LIST = Object.values(MODES).map(m => ({
  key: m.key, name: m.name, sigil: m.sigil, css: m.css,
  kicker: m.kicker, tagline: m.tagline, goal: m.goal, desc: m.desc, steps: m.steps || [],
}));

export const SIGIL_LIST = Object.values(ELEMENTS).map(el => ({
  key: el.key, name: el.name, sigil: el.sigil, css: el.css, role: el.role,
  tagline: el.tagline, blurb: el.blurb, passive: el.passive,
  surge: el.surge?.name, ult: el.ult?.name,
}));

export const FORM_LIST = Object.values(FUSIONS).map(f => ({
  key: f.key, name: f.name, sigil: f.sigil, css: f.css, role: f.role,
  tagline: f.tagline, blurb: f.blurb, passive: f.passive,
  pair: f.pair.map(k => ELEMENTS[k]?.name || k), ult: f.ult?.name,
}));

export const WARDEN_LIST = BOSSES.map((b, i) => ({
  name: b.name, title: b.title, css: b.css, wave: (i + 1) * 5, element: ELEMENTS[b.element]?.name || '',
}));

export const TIER_LIST = Object.entries(DIFFICULTIES).map(([key, d]) => ({
  key, name: d.name, icon: d.icon, css: d.css, short: d.short, tagline: d.tagline, desc: d.desc,
}));

export const PACT_LIST = Object.values(PACTS).map(p => ({ key: p.key, name: p.name, icon: p.icon, desc: p.desc, max: p.max }));

export const CONTROL_LIST = CONTROL_ACTIONS.map(a => ({ name: a.name, key: keyLabel(a.def) }));

export const RARITY_LIST = Object.entries(RARITY).map(([key, r]) => ({ key, name: r.name, css: r.css }));

export const DESCENT_INFO = {
  max: DESCENT.max,
  hp: DESCENT.hp,
  damage: DESCENT.damage,
  text: `Each completed mission adds one rank, up to ${DESCENT.max}. Each rank makes the next run +${Math.round(DESCENT.hp * 100)}% enemy health and +${Math.round(DESCENT.damage * 100)}% enemy damage.`,
};
