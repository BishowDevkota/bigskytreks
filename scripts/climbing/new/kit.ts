/**
 * Shared building blocks for the climbs added in November 2026 (the peaks the
 * October catalogue did not cover, and the combined programmes).
 *
 * The October files wrote every day by hand. The new expeditions are long —
 * K2 runs to 60 days — and a third of an expedition is base-camp days whose
 * job is the same on every mountain: recover, wait for weather, hold a reserve.
 * Those are generated here from the mountain's own names and heights, with
 * the wording varied by position so no page repeats a paragraph. Every day
 * that is specific to a route (approach, rotations, summit push) is still
 * written by hand in the region files.
 */
import { AIRPORT, AIRPORT_PLACE, KATHMANDU, KTM_RETURN_PLACE, p, type ClimbDay } from "../types";

export type Pt = { lng: number; lat: number };

/** A named stop: where a night is spent, with its height and map position. */
export type Stop = Pt & { name: string; m: number; desc: string };

export const m = (n: number) => `${n.toLocaleString("en-US")} m`;
export const at = (s: Stop) => `${s.name} (${m(s.m)})`;

export const stop = (name: string, height: number, pt: Pt, desc: string): Stop => ({ name, m: height, ...pt, desc });

/** A day that ends at `s`. `pin` moves the map point (a summit, or a pass crossed). */
export function day(title: string, s: Stop, paras: string[], opts: { elevation?: number; pin?: Pt } = {}): ClimbDay {
  const pin = opts.pin ?? s;
  return {
    title,
    elevation: m(opts.elevation ?? s.m),
    accommodation: s.name,
    placeDescription: s.desc,
    lng: pin.lng,
    lat: pin.lat,
    html: p(...paras),
  };
}

const ORDINAL = ["First", "Second", "Third", "Fourth", "Fifth", "Sixth", "Seventh", "Eighth"];

// ── Kathmandu ────────────────────────────────────────────────────────────────

export const KTM: Stop = stop("Kathmandu", 1400, KATHMANDU, KTM_RETURN_PLACE);

/** The last day of every Nepal itinerary. `next` is the closing sentence. */
export function departure(next: string): ClimbDay {
  return {
    title: "Departure from Nepal",
    elevation: "1,400 m",
    accommodation: "Tribhuvan International Airport",
    placeDescription: AIRPORT_PLACE,
    ...AIRPORT,
    html: p(
      "The trip ends today. Depending on your flight time there may be a last morning in Kathmandu — Boudhanath, Patan Durbar Square, or a slow breakfast on a roof terrace in Thamel.",
      "Our representative collects you from the hotel and drives you to <strong>Tribhuvan International Airport</strong> around three hours before departure.",
      `If you are staying on in Nepal, we are glad to arrange Chitwan, Pokhara, Lumbini or a Kathmandu valley tour. ${next}`,
    ),
  };
}

/**
 * Days 1 to 3 of a Department of Tourism expedition outside the Khumbu:
 * arrival, the equipment inspection, and the ministry briefing with the cargo
 * dispatched toward the mountain. `planWord` is the length quoted in the
 * briefing; `cargo` says how the barrels travel.
 */
export function expeditionKathmanduDays(planWord: string, cargo: string): ClimbDay[] {
  return [
    day("Arrival in Nepal – Kathmandu (1,400 m)", KTM, [
      "You land at <strong>Tribhuvan International Airport</strong> in <strong>Kathmandu (1,400 m)</strong>, where our representative meets you in the arrivals hall and drives you to your hotel.",
      "Rest is the only item on today's schedule. Most climbers arrive with two or three duffels of equipment; unpack tonight and lay everything out, because the next two days turn it into a working expedition load.",
      "Your expedition leader calls at the hotel in the evening to introduce themselves and set the plan for the morning. Overnight in Kathmandu.",
    ]),
    day("Kathmandu (1,400 m) – Expedition Briefing and Equipment Inspection", KTM, [
      `A full working day. Your leader takes the ${planWord} plan apart stage by stage — the approach, base camp, the rotations, the summit window and the reserve days — and then goes through the route itself, camp by camp.`,
      "The <strong>equipment inspection</strong> is item by item and takes hours: boots, crampons, harness, ascender, belay device, screwgates, down suit or jacket, mitts, goggles, headlamps and batteries. Anything missing or unsuitable is bought or hired in Kathmandu today, not discovered on the mountain.",
      "Where the expedition uses oxygen, masks and regulators are fitted and tested against your own face and hood. Overnight in Kathmandu.",
    ]),
    day("Kathmandu (1,400 m) – Ministry Briefing, Permits and Cargo Dispatch", KTM, [
      "The formal side of an expedition. The team attends the <strong>briefing at the Department of Tourism</strong> with the liaison officer, where the permit is issued, the rules are read out and the waste-management deposit is registered.",
      `Meanwhile the expedition cargo is weighed, sealed into barrels and sent ahead — ${cargo}.`,
      "The afternoon is free, and it is the last one for weeks with hot water, restaurants and thick air. Overnight in Kathmandu.",
    ]),
  ];
}

/** A rest day in Kathmandu after an expedition, with the certificate. */
export function kathmanduRecovery(peak: string, office: string): ClimbDay {
  return day(`Rest Day in Kathmandu (1,400 m) and Summit Certificate`, KTM, [
    `A day held in Kathmandu after the expedition, and one most climbers are glad of. Sleep late, eat a great deal, and let the first proper shower in weeks do its work.`,
    `The formal side happens at the ${office}, where the expedition is debriefed, the summit is verified from the photographs and the leader's report, and the <strong>${peak} summit certificate</strong> is issued.`,
    "In the evening the team meets for a farewell dinner with the expedition leader and the climbing Sherpas who are in town. Overnight in Kathmandu.",
  ]);
}

// ── Generated base-camp days ─────────────────────────────────────────────────

/** `label` names the camp the climb is run from, e.g. "Advanced Base Camp" on the Tibet side. */
type BaseCamp = { bc: Stop; peak: string; label?: string };
const bcLabel = (x: BaseCamp) => x.label ?? `${x.peak} Base Camp`;

const REST: ((x: BaseCamp, after: string) => string[])[] = [
  ({ bc }, after) => [
    `A genuine rest day at <strong>${at(bc)}</strong> after the ${after}. The fatigue of a climb above base camp arrives a day late, and most people feel worse this morning than they did last night — that is normal and it passes.`,
    "The work today is eating, drinking four litres and sleeping. Your leader takes saturation and resting pulse readings in the morning and evening and compares them with the figures from before the rotation.",
    "A short walk on the moraine in the afternoon keeps the legs moving without spending anything. Overnight at base camp.",
  ],
  ({ bc, peak }, after) => [
    `The second day of recovery at <strong>${at(bc)}</strong>. Appetite starts to come back, sleep improves, and the headache from the high camps is gone.`,
    `Kit from the ${after} is dried and checked — crampon straps, harness stitching, the zips on the down suit — and anything damaged is repaired or replaced from the expedition stores.`,
    `The cook team usually produces something special around now, and the mess tent is where the plan for the next stage on ${peak} gets talked through informally, long before it is briefed. Overnight at base camp.`,
  ],
  ({ bc, peak }) => [
    `A last rest day at <strong>${at(bc)}</strong>. The difference between a climber who has recovered and one who has merely waited shows on the next rotation, so this day is protected rather than spent.`,
    `Personal loads for the next stage on ${peak} are packed and weighed in the afternoon. Your leader goes through the plan for the following days camp by camp, with the turnaround rules restated so nobody has to think about them later at altitude.`,
    "Early dinner and an early night, with the alarm set for a start in the small hours. Overnight at base camp.",
  ],
  ({ bc }) => [
    `Another day of rest at <strong>${at(bc)}</strong>, which on a long expedition is part of the climbing rather than a break from it.`,
    "The morning is for washing, letters home on the satellite connection and a slow breakfast in the sun. The afternoon is a short walk up the moraine to keep the lungs working without gaining any real height.",
    "Your leader reviews the team's readings over dinner and confirms who is ready for the next stage and who needs one more day. Overnight at base camp.",
  ],
];

/** Recovery days at base camp after a rotation. `after` names what was just done. */
export function restDays(x: BaseCamp, count: number, after: string): ClimbDay[] {
  return Array.from({ length: count }, (_, i) =>
    day(`Rest Day at ${bcLabel(x)} (${m(x.bc.m)})`, x.bc, REST[i % REST.length](x, after)),
  );
}

const WAIT: ((x: BaseCamp) => string[])[] = [
  ({ bc, peak }) => [
    `The waiting begins. The team is acclimatised and the ropes are fixed, and from here the summit is decided by the jet stream rather than by anyone at <strong>${at(bc)}</strong>.`,
    `Your leader studies the mountain forecasts twice a day, compares notes with any other teams on ${peak}, and looks for the two or three days of low wind that a summit push needs above the high camp.`,
    "In the meantime the routine is rest, short walks, food and sleep. Waiting well is a skill, and the climbers who manage it are usually the ones who summit. Overnight at base camp.",
  ],
  ({ bc }) => [
    `A second day of watching the weather at <strong>${at(bc)}</strong>. A promising window can close overnight and a poor one can improve; nothing is committed until the forecasts agree for several runs in a row.`,
    "The camp settles into a rhythm of books, cards, short walks and long meals. The climbing Sherpas check that the high camps are stocked and that the oxygen and fuel caches are where the plan says they are.",
    "Patience at this stage costs nothing; impatience above the high camp can cost everything. Overnight at base camp.",
  ],
  ({ bc, peak }) => [
    `A further weather day at <strong>${at(bc)}</strong>. If the window is forming, this is the day the summit plan for ${peak} is briefed in detail: the push day by day, the start time from the top camp, the turnaround time, and what happens if anyone is slow.`,
    "Personal summit kit is laid out and checked one last time — down suit, mitts, spare goggles, headlamp batteries, and the food and drink you will carry on the summit day.",
    "If the window is not forming, it is another day of rest, and nobody minds. Overnight at base camp.",
  ],
];

/** Days at base camp waiting for a summit window. */
export function weatherWaits(x: BaseCamp, count: number): ClimbDay[] {
  return Array.from({ length: count }, (_, i) =>
    day(`Weather Window Wait at ${bcLabel(x)} (${m(x.bc.m)})`, x.bc, WAIT[i % WAIT.length](x)),
  );
}

const RESERVE: ((x: BaseCamp, n: number, total: number) => string[])[] = [
  ({ bc, peak }) => [
    `The first of the reserve days at <strong>${at(bc)}</strong>. They exist because the weather on ${peak} does not keep a schedule, and an expedition without them is one that pushes in a bad window because the calendar says so.`,
    "If the summit push went to plan, this is a day of rest after it — and a slow, happy one. If it was turned back by wind or conditions, these are the days the second attempt is made from.",
    "Your leader decides each morning how the remaining reserve is spent. Overnight at base camp.",
  ],
  ({ bc }) => [
    `A second reserve day at <strong>${at(bc)}</strong>. When a second attempt is under way, the team is somewhere on the mountain today, retracing the push on ropes that are already fixed.`,
    "When the summit is already done, the day goes on recovery and on the start of the clean-up: rubbish is sorted and bagged for carrying out, and the climbing Sherpas begin stripping the high camps.",
    "Either way, nothing about the day is wasted. Overnight at base camp.",
  ],
  ({ bc, peak }) => [
    `Another day held in reserve at <strong>${at(bc)}</strong>, kept for a late window on ${peak} or for a member who needs one more chance.`,
    "Late windows are common — a forecast that closed a week ago can reopen, and some of the best summit days in any season come right at its end, after most teams have gone home.",
    "If the expedition is complete, the day is spent packing personal kit and helping the crew dismantle the lower camps. Overnight at base camp.",
  ],
  ({ bc }) => [
    `A further reserve day at <strong>${at(bc)}</strong>. By now the high camps are cleared, the fixed rope is coming down, and the yak drivers or porters have been called up for the walk out.`,
    "Climbers who summited early often use the day for a last walk up the moraine to look back at the route — it reads very differently from below once you have been up it.",
    "The last evening at base camp is traditionally a party, with the cook team, the climbing Sherpas and the kitchen staff. Overnight at base camp.",
  ],
];

/**
 * Reserve days at the end of the climbing period. The last one breaks camp
 * unless `breakCampAfter` is set, in which case the caller adds its own.
 */
export function reserveDays(x: BaseCamp, count: number, breakLast = true): ClimbDay[] {
  return Array.from({ length: count }, (_, i) => {
    const last = breakLast && i === count - 1;
    const paras = RESERVE[i % RESERVE.length](x, i, count);
    if (last) {
      paras.splice(
        paras.length - 1,
        1,
        "Once the decision is made that the climbing is over, camp comes down: tents struck, barrels packed, rubbish counted and weighed for the waste deposit, and loads made up for the porters or yaks tomorrow. Overnight at base camp.",
      );
    }
    const title = last
      ? `${ORDINAL[i]} Reserve Day and Break Camp at ${x.label ?? "Base Camp"} (${m(x.bc.m)})`
      : `${ORDINAL[i]} Reserve Day at ${bcLabel(x)} (${m(x.bc.m)})`;
    return day(title, x.bc, paras);
  });
}

/** Arrival at base camp: tents, the kitchen, comms, the medical tent. */
export function settleIn(x: BaseCamp, extra: string): ClimbDay {
  const { bc, peak } = x;
  return day(`${x.label ?? "Base Camp"} (${m(bc.m)}) – Settling In and Systems Check`, bc, [
    `A full day at <strong>${at(bc)}</strong> with no climbing in it. Personal tents are pitched and levelled properly, because you will sleep in yours for weeks, and the mess tent, kitchen, shower and toilet tents go up around them.`,
    `The communications and power are tested — satellite internet, radios, solar panels — and the medical kit, oxygen and Gamow bag are checked and laid out where everybody knows to find them. ${extra}`,
    `Your leader walks the team to the foot of the route on ${peak} in the afternoon to look at the first section. Overnight at base camp.`,
  ]);
}

/** The puja at base camp, without which no Sherpa will set foot on the mountain. */
export function puja(x: BaseCamp): ClimbDay {
  const { bc, peak } = x;
  return day(`Puja Ceremony at ${bcLabel(x)} (${m(bc.m)})`, bc, [
    `The <strong>puja</strong>. A lama, or a climbing Sherpa trained to lead it, conducts the ceremony at the stone altar the crew has built at <strong>${at(bc)}</strong>, asking the mountain for safe passage and blessing the ice axes, crampons and harnesses laid out before it.`,
    "Prayer flags are run out from a central pole to the tents, juniper is burned, rice and tsampa are thrown, and everyone is marked on the face with flour — climbers included.",
    "No Sherpa sets foot on the route before it, and few climbers who have attended one would want to either. The afternoon is rest. Overnight at base camp.",
  ]);
}

/** A skills day at base camp before the first rotation. */
export function trainingDay(x: BaseCamp, focus: string): ClimbDay {
  const { bc, peak } = x;
  return day(`Training Day at ${bcLabel(x)} (${m(bc.m)})`, bc, [
    `A day on the ice near <strong>${at(bc)}</strong> working on the skills the route on ${peak} actually asks for. ${focus}`,
    "Every climber is checked on the basics regardless of experience — crampon technique, clipping and unclipping at an anchor in mitts, ascending fixed line on a jumar, abseiling on a figure-of-eight or an ATC, and passing a rope change without coming off the line.",
    "The afternoon is rest, and an oxygen system demonstration where the expedition uses it. Overnight at base camp.",
  ]);
}

// ── Generated expedition block ───────────────────────────────────────────────

export type ExpeditionPlan = {
  x: BaseCamp;
  /** Camps above base camp, lowest first; the last is the top camp. */
  camps: Stop[];
  /** One sentence or two per camp: how the route climbs to it from the camp below. */
  legs: string[];
  /** The summit itself, and the summit-day paragraphs (route, top, descent). */
  summit: { at: Pt; m: number; paras: [string, string, string] };
  /** Camp the summit day descends to (index into camps). */
  descendTo: number;
  /** Camp the summit push sleeps at first (index into camps); 0 by default. */
  pushStartsAt?: number;
  /** Camp from which oxygen is used on the push (index into camps), if any. */
  oxygenFrom?: number;
  /** Line for the settling-in day. */
  settle: string;
  /** Line for the training day; omit to skip it (a second peak on the same trip). */
  training?: string;
  /** 1 skips the second rotation, for a second peak climbed already acclimatised. */
  rotations?: 1 | 2;
  /** Camp the day after the summit descends to before base camp (index), on the long routes. */
  descentVia?: number;
  rest1: number;
  rest2: number;
  waits: number;
  reserves: number;
  /** Second rotation sleeps at this camp and touches the next (index); 1 by default. */
  rotation2SleepsAt?: number;
};

const ROTATION_WORDS = ["Camp 1", "Camp 2", "Camp 3", "Camp 4"];

/**
 * Base camp to break camp for a standard two-rotation expedition: settling in,
 * the puja, a training day, a first rotation that sleeps at Camp 1 and touches
 * Camp 2, a second rotation that sleeps higher and touches the camp above,
 * rest days, the weather wait, the summit push and the reserve days.
 */
export function expeditionBlock(e: ExpeditionPlan): ClimbDay[] {
  const { x, camps, legs } = e;
  const bcName = `${bcLabel(x)} (${m(x.bc.m)})`;
  const base = x.label ?? "Base Camp";
  const c = (i: number) => camps[i];
  const cn = (i: number) => `${ROTATION_WORDS[i]} (${m(c(i).m)})`;
  const out: ClimbDay[] = [settleIn(x, e.settle), puja(x), ...(e.training ? [trainingDay(x, e.training)] : [])];

  // First rotation: sleep at Camp 1 twice, touch Camp 2.
  out.push(
    day(`First Rotation – Climb from ${base} (${m(x.bc.m)}) to ${cn(0)}`, c(0), [
      `The first time on the mountain. ${legs[0]}`,
      `<strong>${cn(0)}</strong> is ${c(0).desc.charAt(0).toLowerCase()}${c(0).desc.slice(1, -1)}. The climbing Sherpas have the tents up; the job today is to arrive steadily, drink, and sleep at a height the team has not slept at yet.`,
      "Early dinner and a cold, restless night, which is normal on a first night this high. Overnight at Camp 1.",
    ]),
    day(`First Rotation – Climb Toward ${cn(1)} and Return to Camp 1`, c(0), [
      `Climb high, sleep low. ${legs[1]} The team climbs to around ${m(c(1).m)}, leaves a load of personal kit for later, and turns round.`,
      "Back at Camp 1 for a second night, which is the point of this rotation — the body learns to sleep at a height by being made to.",
      `Your leader checks everyone's saturation and appetite in the evening. Six to seven hours. Overnight at Camp 1.`,
    ], { elevation: c(1).m, pin: c(1) }),
    day(`First Rotation – Descend from ${cn(0)} to ${base} (${m(x.bc.m)})`, x.bc, [
      "Down in the cold of the morning, while the snow is firm, on the fixed line the team climbed two days ago. The descent is quicker than the climb but no less careful: clipped in at every anchor, and moving steadily rather than fast.",
      `The first rotation is done: two nights at ${m(c(0).m)} and a carry toward ${m(c(1).m)}. It is the foundation for everything that follows on ${x.peak}.`,
      `Back at <strong>${bcName}</strong> by late morning, to a hot meal and a shower. Overnight at base camp.`,
    ]),
    ...restDays(x, e.rest1, "first rotation"),
  );

  // Second rotation: sleep at Camp (k+1), touch the camp above.
  const k = e.rotation2SleepsAt ?? 1;
  if (e.rotations !== 1) {
  out.push(
    day(`Second Rotation – Climb from ${base} (${m(x.bc.m)}) to ${cn(0)}`, c(0), [
      "Back up to Camp 1, noticeably faster than the first time, with the route familiar and the body adjusted to the height. Climbers who struggled on the first rotation usually find this the day they realise the acclimatisation is working.",
      "The climbing Sherpas have pushed the fixed line higher since the first rotation and report on the snow and the higher camps by radio, and your leader adjusts the plan for the next two days to what they find.",
      "Early dinner and sleep — tomorrow goes higher than anyone has been on this trip. Overnight at Camp 1.",
    ]),
  );
  for (let i = 1; i <= k; i++) {
    out.push(
      day(`Second Rotation – Climb from ${cn(i - 1)} to ${cn(i)}`, c(i), [
        legs[i],
        `<strong>${cn(i)}</strong> is ${c(i).desc.charAt(0).toLowerCase()}${c(i).desc.slice(1, -1)}. The tents are pitched on platforms dug into the snow, and everything outside them is done clipped in.`,
        `The afternoon routine is the same at every high camp: melt snow, drink at least three litres, eat what you can even without an appetite, and rest with your feet up in your sleeping bag. Overnight at Camp ${i + 1}.`,
      ]),
    );
  }
  out.push(
    day(`Second Rotation – Climb Toward ${cn(k + 1)} and Return to Camp ${k + 1}`, c(k), [
      `The highest point of the acclimatisation. ${legs[k + 1]} The team touches about ${m(c(k + 1).m)}, rests briefly, and comes back down to sleep.`,
      "It is a hard day at altitude, and it is the one that makes the summit push possible — the body that has touched this height will carry you above it.",
      `Around six to eight hours. Overnight at Camp ${k + 1}.`,
    ], { elevation: c(k + 1).m, pin: c(k + 1) }),
    day(`Second Rotation – Descend from ${cn(k)} to ${base} (${m(x.bc.m)})`, x.bc, [
      "A long descent through the lower camps in the cold of the morning, clipped to the fixed line all the way, with personal kit for the summit push left cached at the higher camps to lighten the loads later.",
      `Both rotations are done: the team has slept at ${m(c(k).m)} and touched ${m(c(k + 1).m)}. What remains on ${x.peak} is rest and weather.`,
      `Back at <strong>${bcName}</strong> by early afternoon. Overnight at base camp.`,
    ]),
    ...restDays(x, e.rest2, "second rotation"),
  );
  }
  out.push(...weatherWaits(x, e.waits));

  // The summit push.
  const start = e.pushStartsAt ?? 0;
  out.push(
    day(`Summit Push – Climb from ${base} (${m(x.bc.m)}) to ${cn(start)}`, c(start), [
      `The window is forecast and the push begins. Out of base camp early, on ground everyone now knows, to <strong>${cn(start)}</strong>. The pace is deliberately steady — nothing gained today is worth what it would cost on summit day.`,
      "The climbing Sherpas confirm by radio that the top camp is stocked with tents, stoves, fuel and, where the plan uses it, oxygen. Your leader checks the latest forecast in the evening and confirms that the window is holding.",
      `Early dinner and as much sleep as the height allows. Overnight at Camp ${start + 1}.`,
    ]),
  );
  for (let i = start + 1; i < camps.length; i++) {
    const oxygen = e.oxygenFrom !== undefined && i >= e.oxygenFrom;
    const top = i === camps.length - 1;
    out.push(
      day(`Summit Push – Climb from ${cn(i - 1)} to ${cn(i)}`, c(i), [
        `${legs[i]}${oxygen ? " Oxygen goes on for the climb or for the night, at the flow your leader sets." : ""}`,
        top
          ? `<strong>${cn(i)}</strong> is the top camp: small, exposed, and somewhere to rest rather than sleep. Melt snow, drink, eat what you can and lay out summit kit.`
          : `<strong>${cn(i)}</strong> again, this time on the way up. The routine is the same — drink, eat, rest — with the summit now close enough to think about, and every climber's kit checked by their Sherpa before dark.`,
        top
          ? "Your leader confirms the start time, the turnaround time and the rope order. Rest from early evening until the alarm. Overnight at the top camp."
          : `The forecast is checked again by radio in the evening; if the window has moved, this is where the team waits. Overnight at Camp ${i + 1}.`,
      ]),
    );
  }
  let d = e.descendTo;
  out.push(
    day(`Summit ${x.peak} (${m(e.summit.m)}) and Descend to ${cn(d)}`, c(d), [...e.summit.paras], {
      elevation: e.summit.m,
      pin: e.summit.at,
    }),
  );
  if (e.descentVia !== undefined) {
    const v = e.descentVia;
    out.push(
      day(`Descend from ${cn(d)} to ${cn(v)}`, c(v), [
        "A slow morning after the longest day of the expedition, and then down — on the fixed line, clipped in at every anchor, each climber with their Sherpa. Tiredness is the hazard now, and the pace is set by the slowest member of the team.",
        `The descent passes the camps of the rotations, now being cleared by the Sherpa team, to <strong>${cn(v)}</strong>, where the air already feels easier.`,
        `Drink, eat and sleep — properly, for the first time in days. Overnight at Camp ${v + 1}.`,
      ]),
    );
    d = v;
  }
  out.push(
    day(`Descend from ${cn(d)} to ${base} (${m(x.bc.m)})`, x.bc, [
      "The last descent through the lower camps, with care that matters more than ever on tired legs. Most accidents happen on the way down, and the fixed line is used all the way.",
      "The climbing Sherpas clear the high camps behind the climbers, bringing down tents, rubbish and every empty bottle.",
      `Back at <strong>${bcName}</strong> to a welcome from the kitchen crew that is worth the whole expedition. Overnight at base camp.`,
    ]),
    ...reserveDays(x, e.reserves),
  );
  return out;
}

// ── Shared detail sections ───────────────────────────────────────────────────

export type Section = { heading: string; content: string };

export function insuranceSection(height: string, extra: string): Section {
  return {
    heading: "Travel Insurance",
    content:
      `<p>Insurance covering <strong>mountaineering to ${height}</strong> is mandatory, and we check the policy before the permit is applied for. The cover has to name mountaineering and fixed-rope climbing, not just trekking — a trekking policy that stops at 4,000 or 6,000 m does not cover this climb, however comprehensive it looks.</p>` +
      `<p>The policy must include <strong>emergency helicopter evacuation, medical treatment and repatriation</strong>. ${extra} We take your policy number and the insurer's 24-hour emergency line at the briefing, and your leader carries a copy on the mountain.</p>`,
  };
}

export const KIT_PEAK: Section = {
  heading: "Packing List & Climbing Equipment",
  content:
    "<p>Bring <strong>insulated mountaineering boots that take a crampon</strong> — a single boot with a built-in gaiter is enough on most peaks of this height in season — plus a <strong>-20°C sleeping bag</strong>, a down jacket, waterproof shell jacket and trousers, warm mid-layers, liner gloves and insulated gloves or mitts, a warm hat, a buff, category 4 glacier glasses, a headlamp and factor 50 sunscreen. Trekking boots and poles cover the approach.</p>" +
    "<p>We supply the group equipment — fixed and main ropes, snow bars, ice screws and anchors. <strong>Personal hardware — harness, crampons, ice axe, jumar, descender, helmet and locking carabiners — can be rented as an add-on</strong> and is fitted in Kathmandu at the briefing, so nothing is discovered to be the wrong size at high camp.</p>",
};

export const KIT_EXPEDITION: Section = {
  heading: "Packing List & Climbing Equipment",
  content:
    "<p>A 7,000 m peak needs <strong>double mountaineering boots</strong> or a high-altitude single boot rated for the cold, a <strong>down suit or a down jacket and salopettes</strong>, a -30°C sleeping bag for the high camps, expedition mitts with liners, two pairs of goggles and glacier glasses, and a full set of layers for base camp. Bring everything broken in and tested — base camp is not the place to find a pressure point.</p>" +
    "<p>We supply and fix the ropes, anchors and high-camp tents, stoves and fuel. Your <strong>personal climbing hardware</strong> — harness, crampons, ice axe, jumar, descender, helmet and screwgates — is your own or rented in Kathmandu, and every item is inspected at the briefing before it is packed into the expedition barrels.</p>",
};

export const KIT_8000: Section = {
  heading: "Packing List & Climbing Equipment",
  content:
    "<p>The personal list for an 8,000 m peak is long, and the expedition sends a full version on booking. The items that matter most: an <strong>8,000 m boot</strong> (an integrated-gaiter triple boot), a <strong>one-piece down suit</strong>, a -40°C sleeping bag, expedition down mitts with spare liners, two pairs of high-altitude goggles, a balaclava and a full set of base-camp clothing for six to eight weeks.</p>" +
    "<p>We supply the <strong>oxygen system</strong> — bottles, mask and regulator, fitted and tested before departure — together with the high-camp tents, stoves, fuel and fixed ropes. Personal climbing hardware is your own or supplied with the package, and every item is inspected in the briefing before it is packed, because nothing can be replaced above base camp.</p>",
};

// ── Shared FAQs ──────────────────────────────────────────────────────────────

export type Faq = { question: string; answer: string };

export const FAQ_COMPANY: Faq = {
  question: "Who organises this climb?",
  answer:
    "Big Sky Treks and Expedition Pvt. Ltd, a trekking and expedition company based in Pokhara and registered in Nepal under registration no. 155491. Every climb is led by government-licensed guides, and you can reach us by phone or WhatsApp on +977 9846139572.",
};

export const FAQ_GEAR_RENTAL: Faq = {
  question: "Can I rent climbing equipment in Kathmandu?",
  answer:
    "Yes. Harness, crampons, ice axe, jumar, descender, helmet and carabiners can all be rented as an add-on and are fitted at the briefing in Kathmandu. Boots are the exception — rental boots exist, but your own broken-in pair is far more likely to keep your toes warm and your feet blister-free on summit day.",
};

export function faqSherpa(ratio: string): Faq {
  return {
    question: "How many climbing Sherpas go with the group?",
    answer: `${ratio} They fix the rope ahead of the group, carry the group equipment, and climb alongside you on summit day — the ratio is set by how technical the ground is, not by how many people are booked.`,
  };
}

export const FAQ_COMMS: Faq = {
  question: "Is there phone signal or internet on the climb?",
  answer:
    "Lodges on the approach usually sell Wi-Fi by the hour or the day, and mobile data works in most villages. Above the last lodge there is no signal; the guide carries a satellite device for emergencies and weather updates, and on expeditions base camp has a satellite internet connection you can buy data on.",
};

export const FAQ_OXYGEN_8000: Faq = {
  question: "How much oxygen is included?",
  answer:
    "Each climber's allocation is set in the package and stated before booking, together with the climbing Sherpa's own bottles. It is enough for the standard push from the top camp with a reserve, and extra bottles can be added as an add-on and are refunded if they come back unused. Masks and regulators are fitted and tested in the briefing.",
};

export const FAQ_SUMMIT_BONUS: Faq = {
  question: "What is the summit bonus, and is it included?",
  answer:
    "A payment each climbing Sherpa receives when they reach the summit with you. It is customary on every Himalayan expedition, it is paid by the climber rather than the company, and it is not part of the package price. We give you the going rate for this mountain before departure so you can bring it in cash.",
};
