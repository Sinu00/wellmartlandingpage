// Client content is stored as JSON in src/content and edited in the CMS at /admin.
// This module reads it and exposes the values the components use.

import site from './content/site.json';
import plan from './content/club/plan.json';
import clubPage from './content/club/page.json';
import clubTerms from './content/club/terms.json';
import home from './content/pages/home.json';
import about from './content/pages/about.json';
import furniture from './content/pages/furniture.json';
import electronics from './content/pages/electronics.json';
import emi from './content/pages/emi.json';
import offers from './content/pages/offers.json';
import { fillTokens, formatINR, monthWinners, planFigures, planTokens } from './lib/plan';

export { formatINR, monthWinners };

// Winner totals, the month count and the plan total are computed from the prize lists,
// so editing a prize or the fee updates every figure on the site.
const figures = planFigures(plan);
export const MONTHLY_FEE = figures.monthlyFee;
export const MONTH_COUNT = figures.monthCount;
export const PLAN_TOTAL = figures.planTotal;
export const TOTAL_WINNERS = figures.totalWinners;

const tokens = planTokens(plan);
/** Fills {fee}, {total}, {months}, {winners} and {breakdown} in content text. */
const fill = (content) => fillTokens(content, tokens);

const digits = (text) => String(text).replace(/\D/g, '');

export const COMPANY = {
  legalName: site.legalName,
  tagline: site.tagline,
  addressLines: site.addressLines,
  phone: `+${digits(site.phone)}`,
  phoneDisplay: site.phone,
  email: site.email,
  mapsUrl: site.mapsUrl,
  postalAddress: site.postalAddress,
};

const whatsapp = (text) => `https://wa.me/${digits(site.whatsapp.number)}?text=${encodeURIComponent(fill(text))}`;
export const SHOP_LINK = whatsapp(site.whatsapp.shopMessage);
export const EMI_LINK = whatsapp(site.whatsapp.emiMessage);
export const JOIN_LINK = whatsapp(site.whatsapp.joinMessage);
export const FULL_PAY_LINK = whatsapp(site.whatsapp.fullPayMessage);

/** Copy for the shop pages, keyed by page. */
export const PAGES = fill({ home, about, furniture, electronics, emi, offers });

/** Copy for the Winners Club page, keyed by section. */
export const CLUB = fill(clubPage);

export const MONTHS = fill(plan.months);
export const TICKER = CLUB.ticker;
export const STEPS = CLUB.how.steps;

const CHANNEL_STYLES = {
  youtube: { key: 'yt', icon: 'youtube' },
  whatsapp: { key: 'wa', icon: 'whatsapp' },
  instagram: { key: 'ig', icon: 'instagram' },
};
export const CHANNELS = CLUB.draw.channels.map((c) => ({ ...CHANNEL_STYLES[c.type], name: c.name, note: c.note }));

const terms = fill(clubTerms);
export const TERMS = terms.items;
export const TERMS_INTRO = { eyebrow: terms.eyebrow, title: terms.title, text: terms.intro };
