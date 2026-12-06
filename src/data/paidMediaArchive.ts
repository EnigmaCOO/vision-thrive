/**
 * Vision Thrive - Paid Media Evidence Archive
 *
 * Every usable capture from the owner-supplied "Google Add Results" upload set
 * (32 files, each inspected visually on 2026-11-15), plus the single Meta Ads
 * capture that shipped in the same set.
 *
 * Rules enforced in this data, not just in the UI:
 * - Each capture carries only the figures legible in that capture. Figures are
 *   never carried across captures and never summed: the set contains no
 *   confirmed, non-overlapping reporting periods.
 * - Where a column is cut off by the screenshot edge, it is recorded as a
 *   caveat instead of a figure. Nothing is reconstructed or inferred.
 * - Values keep the platform's own labels, currency symbols and precision,
 *   including abbreviations such as "$2.57M" and fractional conversion counts.
 * - Account IDs, operator email addresses and account holder names are painted
 *   out of the shipped derivative. Originals are retained off-site, unmodified.
 * - Platform conversion counts are not customers, sales or qualified leads.
 */

export type ArchiveCategory =
  | 'account-dashboard'
  | 'performance-report'
  | 'creative'
  | 'meta';

/** Drives the asymmetric mosaic. Not a quality ranking. */
export type ArchiveTile = 'feature' | 'wide' | 'tall' | 'standard';

export interface ArchiveFigure {
  /** Column or tile label exactly as printed by the platform. */
  label: string;
  /** Value exactly as printed. */
  value: string;
}

export interface ArchiveCapture {
  id: string;
  category: ArchiveCategory;
  platform: 'Google Ads' | 'Meta Ads';
  tile: ArchiveTile;
  /** Public media URL of the shipped derivative. */
  src: string;
  /** Original upload filename, for internal verification only. */
  sourceFile: string;
  /** A visually identical re-encode in the same upload set, excluded from display. */
  duplicateOf?: string;
  /** Whether the shipped file was altered, and how. */
  derivative: 'recompressed-only' | 'cropped-to-content' | 'redacted';
  width: number;
  height: number;
  title: string;
  alt: string;
  caption: string;
  /** Figures legible in this capture. Scoped to this capture alone. */
  figures: ArchiveFigure[];
  /** What this capture does not establish, or cannot be read from it. */
  caveats: string[];
  /** Marks the three creatives carried in the verified feature above. */
  featured?: boolean;
}

export const PAID_MEDIA_ARCHIVE: ArchiveCapture[] = [
  // -------------------------------------------------------------------------
  // Account-level dashboards (redacted)
  // -------------------------------------------------------------------------
  {
    id: 'acct-manager-alltime',
    category: 'account-dashboard',
    platform: 'Google Ads',
    tile: 'feature',
    src: '/media/paid-media/gads-account-manager-alltime-redacted-1534.webp',
    sourceFile: '1a2ac642-37e8-4f30-bcd7-df184f3a1d33.JPG',
    duplicateOf: '975df0ac-aa22-4912-afa8-a154621dc55d.JPG',
    derivative: 'redacted',
    width: 1534,
    height: 730,
    title: 'Manager account, all-time view',
    alt:
      'Google Ads manager account dashboard with the account name and ID painted out, showing 103 campaigns over an all-time range of December 2015 to November 2026, with headline tiles reading 198,141,095 impressions, CA$677,376.37 cost and 31,825.00 conversions.',
    caption:
      'Manager-account dashboard. Account name and ID are painted out of the shipped file; the figures and the date range are untouched.',
    figures: [
      { label: 'Impr.', value: '198,141,095' },
      { label: 'Cost', value: 'CA$677,376.37' },
      { label: 'Conversions', value: '31,825.00' },
      { label: 'Date range', value: 'All time · Dec 1, 2015 – Nov 10, 2026' },
      { label: 'Campaigns', value: '103' }
    ],
    caveats: [
      'A manager account rolls up every campaign in it across roughly eleven years. Nothing in the capture separates work Vision Thrive delivered from work it did not.',
      'The TrueView avg. CPV tile is cut off by the screenshot edge and is not recorded.'
    ]
  },
  {
    id: 'acct-overview-custom-range',
    category: 'account-dashboard',
    platform: 'Google Ads',
    tile: 'wide',
    src: '/media/paid-media/gads-account-overview-redacted-818.webp',
    sourceFile: 'c12c7121-0033-4ef1-a0dc-f1fe265c9b0d.JPG',
    derivative: 'redacted',
    width: 818,
    height: 334,
    title: 'Account overview, Apr 2023 – Apr 2024',
    alt:
      'Google Ads account overview with the account holder name, account ID and email painted out, showing tiles for $2.57M cost, 124K conversions, $20.64 cost per conversion and a 1.26% conversion rate over a custom range of 1 April 2023 to 30 April 2024.',
    caption:
      'Single-account overview on a custom 13-month range. Account holder name, ID and email are painted out of the shipped file.',
    figures: [
      { label: 'Cost', value: '$2.57M' },
      { label: 'Conversions', value: '124K' },
      { label: 'Cost / conv.', value: '$20.64' },
      { label: 'Conv. rate', value: '1.26%' },
      { label: 'Date range', value: 'Custom · Apr 1, 2023 – Apr 30, 2024' }
    ],
    caveats: [
      'The platform abbreviates these tiles. "$2.57M" and "124K" are rounded by Google Ads, not by us, and the exact values are not legible in the capture.',
      'Campaign status filter is set to Enabled, so paused campaigns are excluded from these totals.'
    ]
  },

  // -------------------------------------------------------------------------
  // Performance reports
  // -------------------------------------------------------------------------
  {
    id: 'rep-usd-headline',
    category: 'performance-report',
    platform: 'Google Ads',
    tile: 'feature',
    src: '/media/paid-media/gads-report-performance-totals-1600.webp',
    sourceFile: '3353210d-384b-43e0-b26b-83586934e310.JPG',
    derivative: 'recompressed-only',
    width: 1600,
    height: 645,
    title: 'USD report · the verified headline source',
    alt:
      'Google Ads performance table with four campaign rows and a shaded total row reading 151,202 clicks, 2,603,774 impressions and a 5.81% click-through rate.',
    caption:
      'The report behind the three headline figures at the top of this section. Column labels and total row shown together, unedited.',
    figures: [
      { label: 'Clicks', value: '151,202' },
      { label: 'Impr.', value: '2,603,774' },
      { label: 'CTR', value: '5.81%' },
      { label: 'Avg. CPC', value: '$0.40' },
      { label: 'Cost', value: '$60,198.69' },
      { label: 'Cost / conv.', value: '$8.78' },
      { label: 'Conversions', value: '6,858.45' },
      { label: 'Conv. value', value: '247,170.42' },
      { label: 'Conv. value / cost', value: '4.11' }
    ],
    caveats: [
      'No reporting period, advertiser or account name appears in the capture.',
      'Cost columns print a bare "$" with no currency code in view.'
    ]
  },
  {
    id: 'rep-gbp-381k',
    category: 'performance-report',
    platform: 'Google Ads',
    tile: 'wide',
    src: '/media/paid-media/gads-report-gbp-381k-impr-1600.webp',
    sourceFile: '46a6c52e-2de2-4cd8-bcfe-5d9ca0b7f045.JPG',
    derivative: 'recompressed-only',
    width: 1600,
    height: 730,
    title: 'GBP report · six rows, 9.19% CTR',
    alt:
      'Google Ads performance table in pounds sterling with six campaign rows and a total row reading 381,584 impressions, 35,084 clicks and a 9.19% click-through rate.',
    caption:
      'Sterling report. Individual rows reach a 14.61% click-through rate; the total row reads 9.19%.',
    figures: [
      { label: 'Impr.', value: '381,584' },
      { label: 'Clicks', value: '35,084' },
      { label: 'CTR', value: '9.19%' },
      { label: 'Avg. CPC', value: '£0.28' },
      { label: 'Cost', value: '£9,904.12' },
      { label: 'Cost / conv.', value: '£10.93' },
      { label: 'Conversions', value: '906.00' },
      { label: 'Conv. value', value: '474,672.00' },
      { label: 'Conv. value / cost', value: '47.93' }
    ],
    caveats: ['No reporting period or account name appears in the capture.']
  },
  {
    id: 'rep-gbp-158k',
    category: 'performance-report',
    platform: 'Google Ads',
    tile: 'wide',
    src: '/media/paid-media/gads-report-gbp-158k-impr-1570.webp',
    sourceFile: 'f03d261a-6d64-40ea-b15b-3e9ac03cf711.JPG',
    derivative: 'recompressed-only',
    width: 1570,
    height: 721,
    title: 'GBP report · 9.04% CTR',
    alt:
      'Google Ads performance table in pounds sterling with six rows and a total row reading 158,258 impressions, 14,301 clicks and a 9.04% click-through rate.',
    caption:
      'Second sterling report. Two conversion figures in this table are flagged by the platform as modelled estimates.',
    figures: [
      { label: 'Impr.', value: '158,258' },
      { label: 'Clicks', value: '14,301' },
      { label: 'CTR', value: '9.04%' },
      { label: 'Avg. CPC', value: '£0.28' },
      { label: 'Cost', value: '£3,955.85' },
      { label: 'Cost / conv.', value: '£16.40' },
      { label: 'Conversions', value: '241.21' },
      { label: 'Conv. value', value: '126,643.29' },
      { label: 'Conv. value / cost', value: '32.01' }
    ],
    caveats: [
      'Two row-level conversion values are underlined in the capture, which Google Ads uses to mark estimated or modelled figures.',
      'No reporting period or account name appears in the capture.'
    ]
  },
  {
    id: 'rep-gbp-rollup',
    category: 'performance-report',
    platform: 'Google Ads',
    tile: 'tall',
    src: '/media/paid-media/gads-report-gbp-account-rollup-782.webp',
    sourceFile: '6c521374-e82d-4f48-b082-0cb3af391b20.JPG',
    derivative: 'recompressed-only',
    width: 782,
    height: 783,
    title: 'GBP report · ten rows with account roll-up',
    alt:
      'Google Ads performance table in pounds sterling with ten campaign rows, an enabled-campaigns total of 605,649 clicks across 7,693,730 impressions, and an account total of 826,728 clicks.',
    caption:
      'The largest sterling report in the set. It carries two totals: enabled campaigns in view, and the account as a whole.',
    figures: [
      { label: 'Clicks (enabled campaigns)', value: '605,649' },
      { label: 'Impr. (enabled campaigns)', value: '7,693,730' },
      { label: 'CTR (enabled campaigns)', value: '7.87%' },
      { label: 'Cost (enabled campaigns)', value: '£221,942.14' },
      { label: 'Conversions (enabled campaigns)', value: '33,586.05' },
      { label: 'Clicks (account)', value: '826,728' },
      { label: 'CTR (account)', value: '5.22%' },
      { label: 'Cost (account)', value: '£285,672.51' },
      { label: 'Conversions (account)', value: '38,324.05' }
    ],
    caveats: [
      'The account-total impressions cell is truncated in the capture ("15,823,0…") and is therefore not recorded.',
      'The two totals overlap: the account row contains the enabled-campaigns row. They must never be added together.'
    ]
  },
  {
    id: 'rep-eur-875k',
    category: 'performance-report',
    platform: 'Google Ads',
    tile: 'wide',
    src: '/media/paid-media/gads-report-eur-875k-impr-1206.webp',
    sourceFile: '9cb0654e-d5a5-4800-8e8f-b3f30cef81c0.JPG',
    derivative: 'recompressed-only',
    width: 1206,
    height: 767,
    title: 'EUR report · view total and account total',
    alt:
      'Google Ads performance table in euros with seven campaign rows, a view total of 10,999 clicks across 875,467 impressions, and an account total of 18,078 clicks across 1,665,506 impressions.',
    caption:
      'Euro report. Three of its seven rows recorded zero conversions, and the capture shows both totals.',
    figures: [
      { label: 'Clicks (view)', value: '10,999' },
      { label: 'Impr. (view)', value: '875,467' },
      { label: 'CTR (view)', value: '1.26%' },
      { label: 'Cost (view)', value: '€4,555.72' },
      { label: 'Conversions (view)', value: '94.28' },
      { label: 'Clicks (account)', value: '18,078' },
      { label: 'Impr. (account)', value: '1,665,506' },
      { label: 'CTR (account)', value: '1.09%' },
      { label: 'Cost (account)', value: '€9,293.28' },
      { label: 'Conversions (account)', value: '139.40' }
    ],
    caveats: [
      'The account total contains the view total. They overlap and are not additive.',
      'Three rows show 0.00 conversions and €0.00 conversion value.'
    ]
  },
  {
    id: 'rep-chf',
    category: 'performance-report',
    platform: 'Google Ads',
    tile: 'tall',
    src: '/media/paid-media/gads-report-chf-12953-clicks-948.webp',
    sourceFile: '20f73ec6-addd-479c-89bd-ac23c820fabb.JPG',
    derivative: 'recompressed-only',
    width: 948,
    height: 742,
    title: 'CHF report · ROAS-sorted rows',
    alt:
      'Google Ads performance table in Swiss francs sorted by return on ad spend, with rows reaching 17,401.03% and a total row reading 12,953 clicks at a 1.11% click-through rate.',
    caption:
      'Swiss franc report sorted by ROAS. The highest row shows 17,401.03% on 24 clicks, which is why small rows are not quotable on their own.',
    figures: [
      { label: 'Clicks', value: '12,953' },
      { label: 'CTR', value: '1.11%' },
      { label: 'Avg. CPC', value: 'CHF0.99' },
      { label: 'Conv By Time', value: '165.00' },
      { label: 'Cost/Conv By Time', value: 'CHF77.65' },
      { label: 'Conv. Value By Time', value: '55,769.82' },
      { label: 'ROAS By Time', value: '435.26%' }
    ],
    caveats: [
      'The total-row impressions cell is truncated at the screenshot edge ("…169,488") and is not recorded.',
      'The total-row cost cell is truncated ("CHF12,813…") and is not recorded.'
    ]
  },
  {
    id: 'rep-aud',
    category: 'performance-report',
    platform: 'Google Ads',
    tile: 'wide',
    src: '/media/paid-media/gads-report-aud-28k-impr-1467.webp',
    sourceFile: 'dbe3bf9d-c8e2-4d6e-bc76-fc5fcaeea893.JPG',
    derivative: 'recompressed-only',
    width: 1467,
    height: 652,
    title: 'AUD report · small-volume account',
    alt:
      'Google Ads performance table in Australian dollars with three rows and a total of 28,044 impressions, 564 clicks and a 2.01% click-through rate.',
    caption:
      'Australian dollar report, included because the set should show small accounts as well as large ones.',
    figures: [
      { label: 'Impr.', value: '28,044' },
      { label: 'Clicks', value: '564' },
      { label: 'CTR', value: '2.01%' },
      { label: 'Avg. CPC', value: 'A$2.21' },
      { label: 'Cost', value: 'A$1,245.60' },
      { label: 'Conv by Time', value: '16.00' },
      { label: 'Conv Value by Time', value: 'A$21,972.00' },
      { label: 'ROAS by time (NEW)', value: '1,763.97%' }
    ],
    caveats: ['One of the three rows recorded zero impressions and zero spend.']
  },
  {
    id: 'rep-usd-419k',
    category: 'performance-report',
    platform: 'Google Ads',
    tile: 'standard',
    src: '/media/paid-media/gads-report-usd-419k-impr-1080.webp',
    sourceFile: '27bda672-5918-4eb4-9c87-7b9b8817ed98.JPG',
    derivative: 'recompressed-only',
    width: 1080,
    height: 768,
    title: 'USD report · seven rows',
    alt:
      'Google Ads performance table in US dollars with seven rows and a total of 419,296 impressions, 7,196 clicks and a 1.72% click-through rate.',
    caption:
      'US dollar report. One row shows 10 clicks on 12 impressions, an 83.33% click-through rate on volume too small to generalise from.',
    figures: [
      { label: 'Impr.', value: '419,296' },
      { label: 'Clicks', value: '7,196' },
      { label: 'CTR', value: '1.72%' },
      { label: 'Avg. CPC', value: 'US$0.41' },
      { label: 'Cost', value: 'US$2,959.01' },
      { label: 'Conversions By Time', value: '110.00' },
      { label: 'Conversion Value By Time', value: 'US$20,856.07' },
      { label: 'ROAS By Time', value: '704.83%' }
    ],
    caveats: ['The final two rows of the capture repeat the same total.']
  },
  {
    id: 'rep-usd-1-5m',
    category: 'performance-report',
    platform: 'Google Ads',
    tile: 'standard',
    src: '/media/paid-media/gads-report-usd-1-5m-impr-1200.webp',
    sourceFile: 'a9128e1c-bca8-4607-a95a-63b09e71b5ce.JPG',
    derivative: 'recompressed-only',
    width: 1200,
    height: 662,
    title: 'USD report · 1.5M impressions',
    alt:
      'Google Ads performance table in US dollars with five rows and a total of 1,522,499 impressions, 29,452 clicks and a 1.93% click-through rate.',
    caption:
      'US dollar report at 1.5 million impressions, with a 349.06% return on ad spend on the total row.',
    figures: [
      { label: 'Impr.', value: '1,522,499' },
      { label: 'Clicks', value: '29,452' },
      { label: 'CTR', value: '1.93%' },
      { label: 'Avg. CPC', value: 'US$1.03' },
      { label: 'Cost', value: 'US$30,302.37' },
      { label: 'Conv by Time', value: '1,446.03' },
      { label: 'Conv Value By Time', value: 'US$105,772.36' },
      { label: 'ROAS by Time', value: '349.06%' }
    ],
    caveats: [
      'The capture shows two near-identical total rows differing only in conversions (1,446.03 and 1,447.07).'
    ]
  },
  {
    id: 'rep-usd-829k',
    category: 'performance-report',
    platform: 'Google Ads',
    tile: 'wide',
    src: '/media/paid-media/gads-report-usd-829k-impr-847.webp',
    sourceFile: '5cfb81d9-7438-4446-99be-8309c89d3d22.JPG',
    duplicateOf: 'e778c4d5-3bd0-4e16-a14f-1a7443542314.JPG',
    derivative: 'recompressed-only',
    width: 847,
    height: 340,
    title: 'USD report · four rows, 4.12% CTR',
    alt:
      'Google Ads performance table in US dollars with four rows and a total of 34,187 clicks across 829,473 impressions at a 4.12% click-through rate.',
    caption:
      'US dollar report. A re-encode of the same screen also appears in the upload set and is excluded.',
    figures: [
      { label: 'Clicks', value: '34,187' },
      { label: 'Impr.', value: '829,473' },
      { label: 'CTR', value: '4.12%' },
      { label: 'Avg. CPC', value: '$0.44' },
      { label: 'Cost', value: '$15,044.84' },
      { label: 'Cost / conv.', value: '$7.83' },
      { label: 'Conversions', value: '1,922.04' },
      { label: 'Conv. value', value: '58,652.94' },
      { label: 'Conv. value / cost', value: '3.90' }
    ],
    caveats: ['No reporting period or account name appears in the capture.']
  },
  {
    id: 'rep-usd-roas-rows',
    category: 'performance-report',
    platform: 'Google Ads',
    tile: 'wide',
    src: '/media/paid-media/gads-report-usd-roas-rows-1408.webp',
    sourceFile: '013062c8-68df-4054-bc2a-5b1d3c8ffb55.JPG',
    derivative: 'recompressed-only',
    width: 1408,
    height: 446,
    title: 'USD rows · no total in frame',
    alt:
      'Google Ads performance table in US dollars showing four campaign rows with impressions from 891 to 82,875 and return on ad spend from 705.13% to 2,484.60%, with no total row inside the frame.',
    caption:
      'Four rows only. The capture is cropped above the total row, so no total is claimed from it.',
    figures: [
      { label: 'Row 1 — Impr. / Clicks / CTR', value: '59,266 / 631 / 1.06%' },
      { label: 'Row 2 — Impr. / Clicks / CTR', value: '891 / 239 / 26.82%' },
      { label: 'Row 3 — Impr. / Clicks / CTR', value: '60,157 / 870 / 1.45%' },
      { label: 'Row 4 — Impr. / Clicks / CTR', value: '82,875 / 1,133 / 1.37%' }
    ],
    caveats: [
      'No total row is visible, so these rows are shown individually and are not added together.',
      'Row 2 reaches a 26.82% click-through rate on 891 impressions, a volume too small to generalise from.'
    ]
  },
  {
    id: 'rep-usd-deltas',
    category: 'performance-report',
    platform: 'Google Ads',
    tile: 'wide',
    src: '/media/paid-media/gads-report-usd-campaign-deltas-1058.webp',
    sourceFile: '9fbd667f-22cb-4a00-8882-76618cf69436.JPG',
    derivative: 'recompressed-only',
    width: 1058,
    height: 325,
    title: 'USD campaigns · period-over-period change',
    alt:
      'Google Ads campaign table listing a branded search campaign and two Performance Max campaigns with percentage change against the previous period, and an account total of 6,374 clicks at a 1.91% click-through rate.',
    caption:
      'Three named campaigns with period-over-period change. The branded search row shows a 64.81% click-through rate.',
    figures: [
      { label: 'Clicks (account)', value: '6,374' },
      { label: 'CTR (account)', value: '1.91%' },
      { label: 'Avg. CPC (account)', value: 'US$0.90' },
      { label: 'Cost (account)', value: 'US$5,750.52' },
      { label: 'Conversions (account)', value: '311.00' },
      { label: 'Conv Value By Time (account)', value: '25,696.63' },
      { label: 'ROAS by Time (account)', value: '4.47' }
    ],
    caveats: [
      'There is no impressions column in this view, so impressions are not recorded.',
      'The bracketed percentages are change against the previous period, not performance rates.',
      'Branded search traffic is demand that already knows the brand, so its 64.81% click-through rate is not a prospecting benchmark.'
    ]
  },
  {
    id: 'rep-usd-pmax',
    category: 'performance-report',
    platform: 'Google Ads',
    tile: 'wide',
    src: '/media/paid-media/gads-report-usd-pmax-rollup-832.webp',
    sourceFile: '76435908-29b4-4df8-8fd8-beb84dc1d3c2.JPG',
    duplicateOf: 'f56b509a-f020-40ce-9b4e-a35769e52463.JPG',
    derivative: 'recompressed-only',
    width: 832,
    height: 328,
    title: 'USD campaigns · PMax, branded search, demand gen',
    alt:
      'Google Ads campaign table listing a Performance Max campaign, a branded search campaign and a demand generation campaign, with an account total of $80,972.97 cost and 9,339.90 conversions.',
    caption:
      'Three campaign types side by side, with cost, conversions and return on ad spend per campaign and an account roll-up.',
    figures: [
      { label: 'Cost (account)', value: '$80,972.97' },
      { label: 'Conversions (account)', value: '9,339.90' },
      { label: 'Cost/Conv By Time (account)', value: '$8.67' },
      { label: 'Conv. rate, current model (account)', value: '1.95%' },
      { label: 'Conv Value By Time (account)', value: '$351,848.81' },
      { label: 'ROAS by time (account)', value: '434.53%' }
    ],
    caveats: [
      'This view has no clicks or impressions column, so neither is recorded.',
      'Three drafts in progress are listed but carry no figures.',
      'The enabled-campaigns total and the account total overlap and are not additive.'
    ]
  },

  // -------------------------------------------------------------------------
  // Meta
  // -------------------------------------------------------------------------
  {
    id: 'meta-manager',
    category: 'meta',
    platform: 'Meta Ads',
    tile: 'tall',
    src: '/media/paid-media/meta-ads-manager-spend-reach-634.webp',
    sourceFile: 'a50be329-6d84-48ae-9788-c9d312bf7c49.JPG',
    derivative: 'recompressed-only',
    width: 634,
    height: 420,
    title: 'Meta Ads Manager · spend and reach',
    alt:
      'Meta Ads Manager table showing per-ad-set spend and a bottom summary row of $465,601.47 total spent, 24,731,625 impressions, $18.83 CPM, 6,106,854 reach and a 3.77% click-through rate.',
    caption:
      'The one Meta capture in the set. Kept apart from the Google Ads figures and never combined with them.',
    figures: [
      { label: 'Amount spent (total)', value: '$465,601.47' },
      { label: 'Impressions (total)', value: '24,731,625' },
      { label: 'CPM (cost per 1,000 impressions)', value: '$18.83' },
      { label: 'Reach', value: '6,106,854' },
      { label: 'CTR (all)', value: '3.77%' },
      { label: 'Date range', value: 'Maximum · Mar 23, 2023 – Apr 23, 2026' }
    ],
    caveats: [
      'This is Meta, not Google. Its figures are never added to any Google Ads figure on this page.',
      'The capture labels reach as "Accounts Center accounts", which counts accounts rather than people.',
      'Several ad sets in view recorded $0.00 spend and no delivery.'
    ]
  },

  // -------------------------------------------------------------------------
  // Creative
  // -------------------------------------------------------------------------
  {
    id: 'cre-bs-booking',
    category: 'creative',
    platform: 'Google Ads',
    tile: 'standard',
    featured: true,
    src: '/media/paid-media/gads-creative-body-sculpting-uk-booking-470.webp',
    sourceFile: '099499a4-ac67-4b84-b39b-b6c8ddd5afbe.JPG',
    derivative: 'cropped-to-content',
    width: 470,
    height: 410,
    title: 'Body Sculpting UK Ltd. · booking ad',
    alt:
      'Mobile Google search ad preview for Body Sculpting UK Ltd. headlined "Book Now - Body Sculpting Uk - Smoothing & Relaxing Treatment", with a promotion extension reading "50% off On all Treatments".',
    caption: 'Booking-intent search ad with a promotion extension.',
    figures: [
      { label: 'Brand as shown', value: 'Body Sculpting UK Ltd.' },
      { label: 'Display URL', value: 'www.bodysculptinguk.com/body-sculpting/uk' },
      { label: 'Headline', value: 'Book Now - Body Sculpting Uk - Smoothing & Relaxing Treatment' },
      { label: 'Extension', value: 'Promotion · 50% off On all Treatments' }
    ],
    caveats: ['The headline prints "Body Sculpting Uk" while the business name prints "Body Sculpting UK Ltd."']
  },
  {
    id: 'cre-bs-consultation',
    category: 'creative',
    platform: 'Google Ads',
    tile: 'standard',
    src: '/media/paid-media/gads-creative-body-sculpting-uk-consultation-502.webp',
    sourceFile: '2e962890-3e6f-4c33-a994-b9c8773949e8.JPG',
    derivative: 'recompressed-only',
    width: 502,
    height: 511,
    title: 'Body Sculpting UK Ltd. · consultation offer',
    alt:
      'Mobile Google search ad preview headlined "Up to 70% Off Sale - Book Your Free Consultation", with sitelinks Xtreme Fat Loss, Our Clinics and Bodysculpting Uk, a call extension and a London location extension.',
    caption:
      'Offer-led ad carrying sitelink, call and location extensions together.',
    figures: [
      { label: 'Brand as shown', value: 'Body Sculpting UK Ltd.' },
      { label: 'Headline', value: 'Up to 70% Off Sale - Book Your Free Consultation' },
      { label: 'Sitelinks', value: 'Xtreme Fat Loss · Our Clinics · Bodysculpting Uk' },
      { label: 'Location extension', value: 'London · 63 Saint Mary Axe' }
    ],
    caveats: ['The call extension shows the advertiser’s own published business number.']
  },
  {
    id: 'cre-bs-fat-removal',
    category: 'creative',
    platform: 'Google Ads',
    tile: 'standard',
    src: '/media/paid-media/gads-creative-body-sculpting-uk-fat-removal-559.webp',
    sourceFile: '4418fc30-2158-4486-a1ff-e5e4cfea12f9.JPG',
    derivative: 'recompressed-only',
    width: 559,
    height: 553,
    title: 'Body Sculpting UK Ltd. · treatment ad',
    alt:
      'Mobile Google search ad preview headlined "Non-Surgical Fat Removal - Smoothing & Relaxing Treatment", with sitelinks Skin Tightening, Xtreme Fat Loss and Our Clinics.',
    caption: 'Treatment-led variant of the same account, different headline pairing.',
    figures: [
      { label: 'Brand as shown', value: 'Body Sculpting UK Ltd.' },
      { label: 'Headline', value: 'Non-Surgical Fat Removal - Smoothing & Relaxing Treatment' },
      { label: 'Sitelinks', value: 'Skin Tightening · Xtreme Fat Loss · Our Clinics' }
    ],
    caveats: []
  },
  {
    id: 'cre-bs-solutions',
    category: 'creative',
    platform: 'Google Ads',
    tile: 'standard',
    src: '/media/paid-media/gads-creative-body-sculpting-uk-solutions-604.webp',
    sourceFile: 'd2bd9d15-d8d3-41c2-ace9-15ec3666a2f5.JPG',
    derivative: 'recompressed-only',
    width: 604,
    height: 507,
    title: 'Body Sculpting UK Ltd. · image extension',
    alt:
      'Mobile Google search ad preview headlined "Non-Surgical Fat Removal - Non-Surgical Solutions of Fat" with a clinical treatment image extension and sitelinks Contact Us, Skin Tightening and Bodysculpting Uk.',
    caption: 'Same account with an image extension attached to the search result.',
    figures: [
      { label: 'Brand as shown', value: 'Body Sculpting UK Ltd.' },
      { label: 'Headline', value: 'Non-Surgical Fat Removal - Non-Surgical Solutions of Fat' },
      { label: 'Extension', value: 'Image · sitelinks Contact Us, Skin Tightening, Bodysculpting Uk' }
    ],
    caveats: []
  },
  {
    id: 'cre-bs-sale-desktop',
    category: 'creative',
    platform: 'Google Ads',
    tile: 'wide',
    src: '/media/paid-media/gads-creative-body-sculpting-uk-sale-desktop-780.webp',
    sourceFile: 'fc8368e6-2d55-415b-a960-e76f46d2193e.JPG',
    derivative: 'recompressed-only',
    width: 780,
    height: 355,
    title: 'Body Sculpting UK Ltd. · desktop layout',
    alt:
      'Desktop Google search ad preview headlined "Up to 70% Off Sale - Book Your Free Consultation" with an image extension and inline sitelinks.',
    caption:
      'The desktop rendering of the offer ad, showing how the same copy reflows on a wider result.',
    figures: [
      { label: 'Brand as shown', value: 'Body Sculpting UK Ltd.' },
      { label: 'Headline', value: 'Up to 70% Off Sale - Book Your Free Consultation' },
      { label: 'Surface', value: 'Desktop search result' }
    ],
    caveats: []
  },
  {
    id: 'cre-bs-call-mobile',
    category: 'creative',
    platform: 'Google Ads',
    tile: 'standard',
    src: '/media/paid-media/gads-creative-body-sculpting-uk-call-mobile-595.webp',
    sourceFile: '464aff5f-e12c-4fa9-93df-b97c19545d5b.JPG',
    derivative: 'recompressed-only',
    width: 595,
    height: 372,
    title: 'Body Sculpting UK Ltd. · call-only ad',
    alt:
      'Mobile call-only Google ad preview leading with a tappable phone number, an "Ad" label, the business name and four text links.',
    caption:
      'Call-only format. The whole unit is the phone number, so there is no landing page in the click path.',
    figures: [
      { label: 'Brand as shown', value: 'Body Sculpting UK Ltd.' },
      { label: 'Format', value: 'Call-only ad' },
      { label: 'Links', value: 'Contact Us · Xtreme Fat Loss · Our Clinics · Body Sculpting Uk' }
    ],
    caveats: []
  },
  {
    id: 'cre-bs-call-desktop',
    category: 'creative',
    platform: 'Google Ads',
    tile: 'wide',
    src: '/media/paid-media/gads-creative-body-sculpting-uk-call-desktop-1036.webp',
    sourceFile: 'b3d5d989-e67e-4ec0-84d0-9b5e218e51a6.JPG',
    derivative: 'recompressed-only',
    width: 1036,
    height: 397,
    title: 'Body Sculpting UK Ltd. · desktop call unit',
    alt:
      'Desktop Google search ad preview with a call extension headline reading "Body Sculpting UK Ltd. · Body Sculpting UK - Non-Surgical Fat Reduction" and a Visit website link.',
    caption: 'Desktop call unit pairing the phone number with a website link.',
    figures: [
      { label: 'Brand as shown', value: 'Body Sculpting UK Ltd.' },
      { label: 'Display URL', value: 'https://bodysculptinguk.com/body-sculpting/uk' },
      { label: 'Format', value: 'Call extension with Visit website' }
    ],
    caveats: []
  },
  {
    id: 'cre-bs-serp',
    category: 'creative',
    platform: 'Google Ads',
    tile: 'wide',
    src: '/media/paid-media/gads-creative-body-sculpting-uk-serp-1335.webp',
    sourceFile: 'e4b7f033-c61a-40a7-8a77-887f7fb60a8d.JPG',
    derivative: 'recompressed-only',
    width: 1335,
    height: 703,
    title: 'Body Sculpting UK · live result in context',
    alt:
      'Google search results page showing refinement chips, a location line reading "Results for Lda Avenue Phase 1 Lda Avenue, Lahore", and the sponsored Body Sculpting UK result with Contact Us and Our Clinics sitelinks.',
    caption:
      'The ad as it appears on a real results page, rather than in a preview panel.',
    figures: [
      { label: 'Brand as shown', value: 'Body Sculpting UK' },
      { label: 'Display URL', value: 'https://www.bodysculptinguk.com' },
      { label: 'Headline', value: 'Body Sculpting UK | Non Surgical Treatments' }
    ],
    caveats: [
      'The results page was loaded from Lahore, so the location line reflects where the screenshot was taken, not where the campaign targeted.'
    ]
  },
  {
    id: 'cre-ghl-automation',
    category: 'creative',
    platform: 'Google Ads',
    tile: 'standard',
    featured: true,
    src: '/media/paid-media/gads-creative-ghl-starboys-automation-644.webp',
    sourceFile: '38e7d263-48de-4d76-96ed-8616f4ff6960.JPG',
    derivative: 'cropped-to-content',
    width: 644,
    height: 538,
    title: 'GHL STARBOYS · automation ad',
    alt:
      'Google search ad preview for GHL STARBOYS headlined "GHL Media Planning Services - GHL Lead Connector Automations", with an illustration and the sitelinks Book Now, Home! GHL Star Boys and Snapshots.',
    caption: 'Automation-led search ad with an image extension.',
    figures: [
      { label: 'Brand as shown', value: 'GHL STARBOYS' },
      { label: 'Display URL', value: 'www.ghlstarboys.com/gohighlevel/expert-va' },
      { label: 'Headline', value: 'GHL Media Planning Services - GHL Lead Connector Automations' },
      { label: 'Sitelinks', value: 'Book Now · Home! GHL Star Boys · Snapshots' }
    ],
    caveats: ['The sitelinks print "GHL Star Boys" while the business name prints "GHL STARBOYS".']
  },
  {
    id: 'cre-ghl-va-rate',
    category: 'creative',
    platform: 'Google Ads',
    tile: 'standard',
    src: '/media/paid-media/gads-creative-ghl-starboys-va-rate-752.webp',
    sourceFile: '410e03d2-1d57-4803-bbfd-a9394e8df084.JPG',
    derivative: 'recompressed-only',
    width: 752,
    height: 556,
    title: 'GHL STARBOYS · rate-led ad',
    alt:
      'Google search ad preview for GHL STARBOYS headlined "GHL VA Starting from $2/hour - HighLevel Online Marketing Lab", with sitelinks Snapshots, Affiliate, Book Now and a call extension.',
    caption: 'Rate-led variant leading with price in the headline.',
    figures: [
      { label: 'Brand as shown', value: 'GHL STARBOYS' },
      { label: 'Headline', value: 'GHL VA Starting from $2/hour - HighLevel Online Marketing Lab' },
      { label: 'Sitelinks', value: 'Snapshots · Affiliate · Book Now · Home! GHL Star…' }
    ],
    caveats: ['The call extension shows the advertiser’s own published business number.']
  },
  {
    id: 'cre-ghl-va-desktop',
    category: 'creative',
    platform: 'Google Ads',
    tile: 'wide',
    src: '/media/paid-media/gads-creative-ghl-starboys-va-desktop-759.webp',
    sourceFile: '55364dba-d7e7-4cf1-ac4d-5abd9e02e0ef.JPG',
    derivative: 'recompressed-only',
    width: 759,
    height: 369,
    title: 'GHL STARBOYS · desktop rate ad',
    alt:
      'Desktop Google search ad preview for GHL STARBOYS headlined "GHL VA Starting from $2/hour - Manage Your Business Le…" with an illustration and inline sitelinks.',
    caption: 'Desktop rendering of the rate-led ad, headline truncated by the surface.',
    figures: [
      { label: 'Brand as shown', value: 'GHL STARBOYS' },
      { label: 'Headline', value: 'GHL VA Starting from $2/hour - Manage Your Business Le…' },
      { label: 'Surface', value: 'Desktop search result' }
    ],
    caveats: ['Google truncates the headline on this surface; the full headline is not visible.']
  },
  {
    id: 'cre-ghl-workflow',
    category: 'creative',
    platform: 'Google Ads',
    tile: 'wide',
    src: '/media/paid-media/gads-creative-ghl-starboys-workflow-1059.webp',
    sourceFile: '96327ddd-5c47-49e4-886c-7f5744666ce6.JPG',
    derivative: 'recompressed-only',
    width: 1059,
    height: 384,
    title: 'GHL STARBOYS · workflow ad',
    alt:
      'Desktop Google search ad preview for GHL STARBOYS headlined "HighLevel Workflow &Automation - Manage Your Busines…" with an illustration and inline sitelinks.',
    caption: 'Workflow-led headline on the desktop surface.',
    figures: [
      { label: 'Brand as shown', value: 'GHL STARBOYS' },
      { label: 'Headline', value: 'HighLevel Workflow &Automation - Manage Your Busines…' },
      { label: 'Sitelinks', value: 'Affiliate · Snapshots · Book Now · Home! GHL Star Boys' }
    ],
    caveats: ['The headline prints "&Automation" without a space, as served.']
  },
  {
    id: 'cre-rozi',
    category: 'creative',
    platform: 'Google Ads',
    tile: 'tall',
    featured: true,
    src: '/media/paid-media/gads-creative-rozi-academy-va-360.webp',
    sourceFile: 'b629ee6b-e86e-463d-a48e-5b22b89fdb96.JPG',
    derivative: 'cropped-to-content',
    width: 360,
    height: 396,
    title: 'Rozi Academy · virtual-assistant ad',
    alt:
      'Mobile Google search ad preview for roziacademy.com headlined "Book a Call Now | Online appointments available | Hiring Virtual Assistant", with the sitelinks Home! Rozi Academy, Our Services, Book online VA and Contact Us.',
    caption: 'Virtual-assistant search ad built around booking a call.',
    figures: [
      { label: 'Brand as shown', value: 'Rozi Academy' },
      { label: 'Display URL', value: 'www.roziacademy.com/virtual/assistant' },
      { label: 'Headline', value: 'Book a Call Now | Online appointments available | Hiring Virtual Assistant' },
      { label: 'Sitelinks', value: 'Home! Rozi Academy · Our Services · Book online VA · Contact Us' }
    ],
    caveats: ['Part of the description is greyed out in the capture and is not transcribed.']
  }
];

export const ARCHIVE_FILTERS: { id: ArchiveCategory | 'all'; label: string; blurb: string }[] = [
  { id: 'all', label: 'Everything', blurb: 'Every capture we can show, in one stage.' },
  { id: 'performance-report', label: 'Reports', blurb: 'Exported performance tables, each read on its own.' },
  { id: 'creative', label: 'Creative', blurb: 'Live search ads as they were served.' },
  { id: 'account-dashboard', label: 'Dashboards', blurb: 'Account-level views, identifiers painted out.' },
  { id: 'meta', label: 'Meta', blurb: 'Kept separate from every Google figure.' }
];

/** Upload-set files intentionally not shipped, and why. */
export const ARCHIVE_EXCLUSIONS = [
  { file: '975df0ac-aa22-4912-afa8-a154621dc55d.JPG', reason: 'Re-encode of the manager-account dashboard already shown.' },
  { file: 'e778c4d5-3bd0-4e16-a14f-1a7443542314.JPG', reason: 'Re-encode of the four-row USD report already shown.' },
  { file: 'f56b509a-f020-40ce-9b4e-a35769e52463.JPG', reason: 'Re-encode of the PMax campaign roll-up already shown.' }
] as const;
