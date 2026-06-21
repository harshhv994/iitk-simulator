// data.js - Edit these values to balance the game!

const PC = ['var(--p1)', 'var(--p2)', 'var(--p3)', 'var(--p4)'];
const TW = 8; // Total Semesters

const EV = [
  { s: 'SEM 1', n: "Mid-Semester Examinations", e: {health:-1, study:-2, stress: 2}, fl: "The first wave of exams hits. Everyone is sleep-deprived." },
  { s: 'SEM 2', n: "Techkriti / Tech Fest", e: {health:-1, study:1, social:2, money:-1}, fl: "Hackathons, drone fights, and workshops everywhere." },
  { s: 'SEM 3', n: "Antaragni / Cultural Fest", e: {health:-1, study:-1, social:3, money:-2, stress:-1}, fl: "The campus comes alive. Hard to study with the pronites happening." },
  { s: 'SEM 4', n: "Gymkhana Elections", e: {health:-1, study:-1, social:2, money:-1, stress:1}, fl: "Rooms are knocked. Promises are made. Time is lost." },
  { s: 'SEM 5', n: "Internship Season Panic", e: {health:-1, study:0, social:-1, money:0, stress:3}, fl: "Everyone is grinding LeetCode. The pressure is immense." },
  { s: 'SEM 6', n: "End-Semester Finals", e: {health:-2, study:-3, social:-2, money:0, stress:3}, fl: "Make or break time. The library is full." },
  { s: 'SEM 7', n: "Placement Week", e: {health:-2, study:0, social:-1, money:0, stress:4}, fl: "Suits, ties, and heartbreaks." },
  { s: 'SEM 8', n: "The Final Board", e: {health:1, study:-1, social:4, money:-2, stress:-2}, fl: "The journey ends. Final thesis submitted." }
];

const LC = [
  { name: "Common Cold", type: "negative", cb: -2, e: { health:-2, study:-1, stress: 1 }, d: "Caught a bug. Lose 2 blocks." },
  { name: "Perfect Timetable", type: "positive", cb: 0, e: { study:2, stress:-1 }, d: "God schedule unlocked. Free study." },
  { name: "Lost ID Card", type: "negative", cb: -1, e: { money:-2, stress: 1 }, d: "Spend 1 block at DOSA office." },
  { name: "Senior Guidance", type: "positive", cb: 0, e: { study:1, social:2 }, d: "Got notes and prof tips from a 3rd year." },
  { name: "Cycle Puncture", type: "negative", cb: -1, e: { stress: 1 }, d: "Lost a block fixing the puncture." },
  { name: "Spotlight Moment", type: "positive", cb: 0, e: { social:3, stress:-1 }, d: "Shined on stage. Campus knows you." },
  { name: "Mess Food Strike", type: "negative", cb: 0, e: { health:-1, money:-2 }, d: "Ordered outside. Wallet hurts." },
  { name: "Cracked Study Group", type: "positive", cb: 0, e: { study:3, social:1 }, d: "Massive productivity gain." }
];

const OPP = [
  { id: "op1", n: "Junior Executive (Fests)", icon: "🎪", cat: "POR", cpw: 4, e: { health:-1, stress: 1 }, ben: { por: 1, social: 2 } },
  { id: "op2", n: "Full Stack Website", icon: "🌐", cat: "Prod", cpw: 3, e: { health:-1, stress: 1 }, ben: { algo: 1, prod: 1 } },
  { id: "op3", n: "CP Ladder Grind", icon: "💻", cat: "Algo", cpw: 5, e: { health:-2, stress: 2 }, ben: { algo: 2 } },
  { id: "op4", n: "SURGE Research Fellow", icon: "🔭", cat: "Res", cpw: 4, e: { health:-1, stress: 1 }, ben: { res: 2 } },
  { id: "op5", n: "Festival Head", icon: "👑", cat: "POR", cpw: 6, e: { health:-2, stress: 3 }, ben: { por: 2 } },
  { id: "op6", n: "SDE Intern (Tier 1)", icon: "💼", cat: "Algo/Prod", cpw: 5, e: { health:-2, stress: 2 }, ben: { algo: 1, prod: 1 } },
  { id: "op7", n: "Deep Learning Research", icon: "🧠", cat: "AI/ML", cpw: 5, e: { health:-2, stress: 2 }, ben: { algo: 1, res: 2 } },
  { id: "op8", n: "Found a Startup", icon: "🚀", cat: "Product", cpw: 6, e: { health:-3, stress: 3, money:-5 }, ben: { prod: 3, por: 1 } },
  { id: "op9", n: "ICPC Regionalist", icon: "🏅", cat: "Algo", cpw: 6, e: { health:-2, stress: 3 }, ben: { algo: 3 } },
  { id: "op10", n: "Gymkhana President", icon: "🏛️", cat: "POR", cpw: 7, e: { health:-3, stress: 4 }, ben: { por: 3 } }
];

const LOCS = [
  { id: "lhc", n: "LHC", fn: "Lecture Hall Complex", icon: "🏛️", z: "academic", cost: 3, e: {study: 4, social: 1}, d: "3→+4 Study", x: "5%", y: "8%", w: "13%", h: "13%", col: "var(--study)", bc: "rgba(59,158,255,.4)" },
  { id: "ncl", n: "NCL", fn: "New Core Lab", icon: "🔭", z: "academic", cost: 3, e: {health:-1, study:4, stress:1}, d: "3→+4 Study", x: "20%", y: "8%", w: "13%", h: "13%", col: "var(--study)", bc: "rgba(59,158,255,.4)" },
  { id: "ccd", n: "CCD", fn: "CCD / Subway", icon: "☕", z: "academic", cost: 2, e: {study: 1, social: 2, money:-2}, d: "2→+1S+2Soc", x: "35%", y: "8%", w: "13%", h: "13%", col: "var(--study)", bc: "rgba(59,158,255,.4)" },
  { id: "plab", n: "Project Lab", fn: "Project Lab", icon: "🔧", z: "academic", cost: 2, e: {study: 2, social: 1, stress:1}, d: "2→+2 Study", x: "50%", y: "8%", w: "13%", h: "13%", col: "var(--study)", bc: "rgba(59,158,255,.4)" },
  { id: "pkk", n: "PKK Library", fn: "P.K. Kelkar Library", icon: "📚", z: "academic", cost: 3, e: {health:-1, study: 5, social:-1, stress:1}, d: "3→+5 Study", x: "65%", y: "8%", w: "13%", h: "13%", col: "var(--study)", bc: "rgba(59,158,255,.4)" },
  { id: "rlab", n: "Research Labs", fn: "Research Labs", icon: "🔬", z: "academic", cost: 2, e: {study: 2, social: 1}, d: "2→+2 Study", x: "80%", y: "8%", w: "13%", h: "13%", col: "var(--study)", bc: "rgba(59,158,255,.4)" },
  { id: "hostel", n: "Hostel", fn: "Hall Hostel Wing", icon: "🏠", z: "hostel", cost: 2, e: {health:1, social: 3, stress:-1}, d: "2→+3 Social", x: "5%", y: "38%", w: "13%", h: "13%", col: "var(--social)", bc: "rgba(46,204,113,.4)" },
  { id: "rest", n: "Rest", fn: "Rest & Sleep", icon: "🌙", z: "hostel", cost: 2, e: {health: 3, stress:-3}, d: "2→+3H −3Str", x: "35%", y: "38%", w: "13%", h: "13%", col: "var(--health)", bc: "rgba(239,68,68,.4)" },
  { id: "sports", n: "Sports", fn: "Sports Complex", icon: "🏃", z: "sports", cost: 2, e: {health: 2, social: 2, stress:-2}, d: "2→+2H+2S", x: "50%", y: "38%", w: "13%", h: "13%", col: "var(--social)", bc: "rgba(46,204,113,.4)" },
  { id: "sac", n: "SAC", fn: "Students' Activity Centre", icon: "🎭", z: "sac", cost: 2, e: {social: 3, money:-1}, d: "2→+3 Social", x: "65%", y: "38%", w: "13%", h: "13%", col: "var(--social)", bc: "rgba(46,204,113,.4)" },
  { id: "work", n: "TA/Work", fn: "Part-Time / TA Work", icon: "💼", z: "external", cost: 3, e: {money: 5, stress:1}, d: "3→+5₹", x: "5%", y: "68%", w: "13%", h: "13%", col: "var(--money)", bc: "rgba(245,158,11,.4)" }
];

/* THE PLACEMENT TREE */
function getPlacement(p) {
    const { cpi, algo, por, res, prod } = p;
    if (cpi >= 9.0 && algo >= 3 && res >= 2) return { t: "God-Tier Quant", ctc: "90+ LPA" };
    if (cpi >= 8.5 && algo >= 3 && por >= 1 && res >= 1) return { t: "Elite SDE", ctc: "60–144 LPA" };
    if (cpi >= 8.0 && algo >= 2 && res >= 3) return { t: "Elite AI/ML", ctc: "50–70 LPA" };
    if (cpi >= 7.5 && algo >= 1 && por >= 3 && res >= 1 && prod >= 1) return { t: "Top Consulting", ctc: "23–47 LPA" };
    if (cpi >= 7.0 && algo >= 1 && por >= 2 && prod >= 3) return { t: "Top Product", ctc: "26–56 LPA" };
    if (cpi >= 8.0 && algo >= 2 && por >= 1 && res >= 1 && prod >= 1) return { t: "Tier 1 SDE", ctc: "38–51 LPA" };
    if (cpi >= 7.5 && algo >= 1 && por >= 1 && res >= 1) return { t: "Tier 1 Analytics", ctc: "17–36 LPA" };
    if (cpi >= 6.5 && algo >= 1) return { t: "Baseline Safe", ctc: "12–15 LPA" };
    return { t: "Unplaced", ctc: "0 LPA" };
}