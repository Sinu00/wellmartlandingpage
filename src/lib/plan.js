// Figures worked out from the Winners Club plan (src/content/club/plan.json).
// Shared by the app (src/data.js) and the build (vite.config.js), so it must not import anything.

export const formatINR = (n) => `₹${n.toLocaleString('en-IN')}`;

const count = (n) => Number(n) || 0;

export const monthWinners = (m) => count(m.headline.winners) + m.prizes.reduce((sum, p) => sum + count(p.winners), 0);

export function planFigures(plan) {
  const monthlyFee = count(plan.monthlyFee);
  const monthCount = plan.months.length;
  return {
    monthlyFee,
    monthCount,
    planTotal: monthlyFee * monthCount,
    totalWinners: plan.months.reduce((sum, m) => sum + monthWinners(m), 0),
  };
}

const NUMBER_WORDS = ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];

/** "26 in month one, 21 in month two, 26 in month three and 27 in the bumper month" */
function winnersBreakdown(months) {
  const parts = months.map(
    (m, i) => `${monthWinners(m)} in ${m.bumper ? 'the bumper month' : `month ${NUMBER_WORDS[i] ?? i + 1}`}`
  );
  return parts.length > 1 ? `${parts.slice(0, -1).join(', ')} and ${parts.at(-1)}` : parts.join('');
}

/** The placeholders editors can type into any text in the CMS, e.g. "Pay {fee} a month". */
export function planTokens(plan) {
  const { monthlyFee, monthCount, planTotal, totalWinners } = planFigures(plan);
  return {
    fee: formatINR(monthlyFee),
    total: formatINR(planTotal),
    months: String(monthCount),
    winners: String(totalWinners),
    breakdown: winnersBreakdown(plan.months),
  };
}

/**
 * Returns a copy of `content` with the {placeholders} filled in every string it holds.
 * Capitals and spaces inside the braces are accepted, since editors type these by hand.
 */
export function fillTokens(content, tokens) {
  if (typeof content === 'string') {
    return content.replace(/\{\s*(\w+)\s*\}/g, (match, name) => {
      const key = name.toLowerCase();
      return Object.hasOwn(tokens, key) ? tokens[key] : match;
    });
  }
  if (Array.isArray(content)) return content.map((item) => fillTokens(item, tokens));
  if (content && typeof content === 'object') {
    return Object.fromEntries(Object.entries(content).map(([key, value]) => [key, fillTokens(value, tokens)]));
  }
  return content;
}
