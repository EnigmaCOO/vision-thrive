# Paid-media section — source for the AI Studio workspace

**Do not attach this as a `.zip`.** Two earlier attempts failed that way: AI Studio
returned `Invalid argument` after 0s, which is the API rejecting the request payload
before the agent runs. A `.webp` upload failed the same way — AI Studio showed the
files with generic document icons rather than image thumbnails, so it never recognised
them as images.

The captures are therefore shipped as **JPEG**, and this source is shipped as **plain
text**.

## Before uploading 29 images, test with 2

Attach just two JPEGs and send. If that fails, the attachment path is the problem and
no amount of reformatting will help — use the workspace's own code/file panel (the
`</>` and folder icons in the toolbar) to create files directly, which bypasses the
chat attachment pipeline entirely.

## Instructions for the agent

Create the four files below at exactly the paths given, with exactly the contents
given. Do not summarise, reformat, re-indent or "improve" them. The numbers, column
labels and caveat strings in the two `src/data` files are transcribed from source
screenshots and must stay byte-for-byte as written.

Create the two `src/data` files first; the two components import from them.

Then make three edits to files that already exist in the workspace:

1. `src/App.tsx` — add the import and render the section right after
   `<DigitalWorkSection ... />`:

       import { PaidMediaProofSection } from './components/PaidMediaProofSection';

       <PaidMediaProofSection onOpenQuoteWithDraft={handleOpenQuoteWithDraft} />

2. `src/components/Footer.tsx` — after the "Digital Engineering & Portals" list item:

       <li><a href="#paid-media" className="hover:text-[#F5CA12] transition-colors">Google Ads Performance Evidence</a></li>

3. `src/components/Header.tsx` — optional nav entry, matching the existing label style:

       <TextRollLink href="#paid-media" className="tracking-wide whitespace-nowrap shrink-0">
         Paid Media
       </TextRollLink>

## Two dependencies on work already in the workspace

`PaidMediaArchive.tsx` imports `useBodyScrollLock` and `useReveal` from `../motion`,
and `StageFloat` from `./StageFrame`.

`StageFloat` is called with `src`, `alt`, `width`, `height`, `parallax` and
`className="absolute inset-0"`. **Its root element must not hardcode `relative`.** If
it does, the conflicting Tailwind position utility collapses the root to zero height
and every tile renders empty with no error. The root should be
`className={`overflow-hidden ${className}`}` with the default prop `className = 'relative'`.

## The 29 images

Every `*.jpg` in `public/media/paid-media/` — 1.9 MB in total, largest 134 KB. They
must land at that exact path; the registries reference `/media/paid-media/<name>.jpg`.

Two are redacted derivatives. After they land, confirm the two dashboard captures still
show solid REDACTED blocks over the account identifiers. If they do not, the wrong
files were copied, and the unredacted originals must never ship.

---

## `src/data/paidMediaRegistry.ts`

```ts
/**
 * Vision Thrive - Paid Media Evidence Registry (Google Ads)
 *
 * Sourced directly from owner-supplied Google Ads screen captures
 * ("Google Add Results" upload set, inspected visually on 2026-11-15).
 *
 * Strict boundary rules:
 * - One source report only. Totals are never summed across screenshots, because
 *   the captures carry no confirmed, non-overlapping reporting periods.
 * - Headline figures are limited to the three values verified on a single total row.
 * - Platform conversion counts are reported with their source column label and
 *   precision, and are never restated as customers, sales or qualified leads.
 * - Creative examples carry no confirmed mapping to the source report, so the
 *   report figures and the creative examples are presented independently.
 * - Only cropped derivatives ship. Original captures are retained off-site,
 *   unmodified, for internal verification.
 * - Duplicate reports, Meta Ads captures and account-management screens
 *   (which carry account IDs and operator email addresses) are excluded.
 */

export interface PaidMediaImageAsset {
  /** Public media URL served from /public. */
  src: string;
  /** Original upload filename, retained for internal verification only. */
  sourceFile: string;
  /** Descriptive alternative text for assistive technology. */
  alt: string;
  /** Short factual caption rendered beside the asset. */
  caption: string;
  width: number;
  height: number;
  /** How the shipped file differs from the original capture. */
  derivative: 'cropped-to-content' | 'recompressed-only';
  /** Result of the pre-ship redaction inspection. */
  sensitiveDataCheck: 'no-account-ids-emails-or-billing-visible';
}

export interface PaidMediaMetric {
  id: string;
  /** Column label exactly as printed in the source report. */
  sourceLabel: string;
  /** Value exactly as printed, including separators and precision. */
  value: string;
  /** Numeric form used only for the reveal animation. */
  numeric: number;
  decimals: number;
  prefix: string;
  suffix: string;
  /** Plain-language reading of the figure. */
  readAs: string;
}

export interface PaidMediaReport extends PaidMediaImageAsset {
  id: string;
  /** Column labels, left to right, exactly as printed. */
  columnLabels: string[];
  /** The single total row, aligned to columnLabels, exactly as printed. */
  totalRow: string[];
  /** Rows above the total row, for transparency about what the total covers. */
  rowCount: number;
  /** Figures cleared for public headline use. */
  headlineMetrics: PaidMediaMetric[];
  /** Figures held back from the headline, shown only in the detailed view. */
  withheldFromHeadline: {
    sourceLabel: string;
    value: string;
    qualifier: string;
  }[];
  /** Attribution that the capture itself does not establish. */
  unresolvedAttribution: string[];
}

export interface PaidMediaCreative extends PaidMediaImageAsset {
  id: string;
  /** Brand name exactly as spelled in the ad preview. */
  brandAsShown: string;
  /** Display URL exactly as shown in the preview. */
  displayUrl: string;
  /** Ad headline exactly as shown in the preview. */
  headlineAsShown: string;
  /** What the example demonstrates. */
  format: string;
}

// ---------------------------------------------------------------------------
// 1. Source Report (single report, verified total row)
// ---------------------------------------------------------------------------
export const GOOGLE_ADS_REPORT: PaidMediaReport = {
  id: 'gads-report-01',
  src: '/media/paid-media/gads-report-performance-totals-1600.jpg',
  sourceFile: '3353210d-384b-43e0-b26b-83586934e310.JPG',
  alt:
    'Google Ads performance table showing the column labels Clicks, Impr., CTR, Avg. CPC, Cost, Cost per conversion, Conversions, Conversion value and Conversion value per cost, four campaign rows, and a shaded total row reading 151,202 clicks, 2,603,774 impressions and a 5.81% click-through rate.',
  caption:
    'Single exported Google Ads performance report. Column labels and the shaded total row are shown together, unedited.',
  width: 1600,
  height: 645,
  derivative: 'recompressed-only',
  sensitiveDataCheck: 'no-account-ids-emails-or-billing-visible',
  columnLabels: [
    'Clicks',
    'Impr.',
    'CTR',
    'Avg. CPC',
    'Cost',
    'Cost / conv.',
    'Conversions',
    'Conv. value',
    'Conv. value / cost'
  ],
  totalRow: [
    '151,202',
    '2,603,774',
    '5.81%',
    '$0.40',
    '$60,198.69',
    '$8.78',
    '6,858.45',
    '247,170.42',
    '4.11'
  ],
  rowCount: 4,
  headlineMetrics: [
    {
      id: 'clicks',
      sourceLabel: 'Clicks',
      value: '151,202',
      numeric: 151202,
      decimals: 0,
      prefix: '',
      suffix: '',
      readAs: 'Clicks recorded on the report total row.'
    },
    {
      id: 'impressions',
      sourceLabel: 'Impr.',
      value: '2,603,774',
      numeric: 2603774,
      decimals: 0,
      prefix: '',
      suffix: '',
      readAs: 'Impressions recorded on the same total row.'
    },
    {
      id: 'ctr',
      sourceLabel: 'CTR',
      value: '5.81%',
      numeric: 5.81,
      decimals: 2,
      prefix: '',
      suffix: '%',
      readAs: 'Click-through rate as printed, not recalculated by us.'
    }
  ],
  withheldFromHeadline: [
    {
      sourceLabel: 'Conversions',
      value: '6,858.45',
      qualifier:
        'Platform-reported conversion count, reproduced with the source column label and precision. It does not establish a count of customers, sales or qualified leads.'
    }
  ],
  unresolvedAttribution: [
    'The capture does not show a reporting period, so no date range is claimed.',
    'The capture does not show an advertiser or account name, so the report is not attributed to a named client.',
    'Cost columns print a bare "$" with no currency code visible in the view.',
    'There is no confirmed mapping between this report and the creative examples below.'
  ]
};

// ---------------------------------------------------------------------------
// 2. Creative Examples (independent of the report figures)
// ---------------------------------------------------------------------------
export const GOOGLE_ADS_CREATIVES: PaidMediaCreative[] = [
  {
    id: 'gads-creative-body-sculpting-uk',
    src: '/media/paid-media/gads-creative-body-sculpting-uk-booking-470.jpg',
    sourceFile: '099499a4-ac67-4b84-b39b-b6c8ddd5afbe.JPG',
    brandAsShown: 'Body Sculpting UK Ltd.',
    displayUrl: 'www.bodysculptinguk.com/body-sculpting/uk',
    headlineAsShown: 'Book Now - Body Sculpting Uk - Smoothing & Relaxing Treatment',
    format: 'Search ad with promotion extension',
    alt:
      'Mobile Google search ad preview for Body Sculpting UK Ltd. headlined "Book Now - Body Sculpting Uk - Smoothing & Relaxing Treatment", with a promotion extension reading "50% off On all Treatments".',
    caption:
      'Booking-intent search ad. Brand shown in the preview as "Body Sculpting UK Ltd."; the headline itself prints "Body Sculpting Uk".',
    width: 470,
    height: 410,
    derivative: 'cropped-to-content',
    sensitiveDataCheck: 'no-account-ids-emails-or-billing-visible'
  },
  {
    id: 'gads-creative-ghl-starboys',
    src: '/media/paid-media/gads-creative-ghl-starboys-automation-644.jpg',
    sourceFile: '38e7d263-48de-4d76-96ed-8616f4ff6960.JPG',
    brandAsShown: 'GHL STARBOYS',
    displayUrl: 'www.ghlstarboys.com/gohighlevel/expert-va',
    headlineAsShown: 'GHL Media Planning Services - GHL Lead Connector Automations',
    format: 'Search ad with image and sitelink extensions',
    alt:
      'Google search ad preview for GHL STARBOYS headlined "GHL Media Planning Services - GHL Lead Connector Automations", with an illustration and the sitelinks Book Now, Home! GHL Star Boys and Snapshots.',
    caption:
      'Automation-led search ad. Brand shown in the preview as "GHL STARBOYS"; sitelinks print "GHL Star Boys".',
    width: 644,
    height: 538,
    derivative: 'cropped-to-content',
    sensitiveDataCheck: 'no-account-ids-emails-or-billing-visible'
  },
  {
    id: 'gads-creative-rozi-academy',
    src: '/media/paid-media/gads-creative-rozi-academy-va-360.jpg',
    sourceFile: 'b629ee6b-e86e-463d-a48e-5b22b89fdb96.JPG',
    brandAsShown: 'Rozi Academy',
    displayUrl: 'www.roziacademy.com/virtual/assistant',
    headlineAsShown: 'Book a Call Now | Online appointments available | Hiring Virtual Assistant',
    format: 'Search ad with sitelink extensions',
    alt:
      'Mobile Google search ad preview for roziacademy.com headlined "Book a Call Now | Online appointments available | Hiring Virtual Assistant", with the sitelinks Home! Rozi Academy, Our Services, Book online VA and Contact Us.',
    caption:
      'Virtual-assistant search ad. Preview shows the domain "roziacademy.com" and the brand written as "Rozi Academy" in the description and sitelinks.',
    width: 360,
    height: 396,
    derivative: 'cropped-to-content',
    sensitiveDataCheck: 'no-account-ids-emails-or-billing-visible'
  }
];

// ---------------------------------------------------------------------------
// 3. Public Evidence Statement
// ---------------------------------------------------------------------------
export const PAID_MEDIA_EVIDENCE_NOTE = {
  eyebrow: 'Google Ads Evidence · One Source Report',
  heading: 'Paid Search Results, Read Straight Off The Report',
  standfirst:
    'Three figures, taken from one total row of one exported Google Ads report, reproduced with the report in view. The creative examples beside them are shown as examples of work only: no reporting period links them to these figures, so we present the two independently.',
  excludedSources:
    'Duplicate exports, Meta Ads captures and account-management screens were excluded from this feature.',
  summingRule:
    'Totals are never added together across screenshots. Without confirmed, non-overlapping reporting periods, a combined figure would not be verifiable.'
} as const;
```

## `src/data/paidMediaArchive.ts`

```ts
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
    src: '/media/paid-media/gads-account-manager-alltime-redacted-1534.jpg',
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
    src: '/media/paid-media/gads-account-overview-redacted-818.jpg',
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
    src: '/media/paid-media/gads-report-performance-totals-1600.jpg',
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
    src: '/media/paid-media/gads-report-gbp-381k-impr-1600.jpg',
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
    src: '/media/paid-media/gads-report-gbp-158k-impr-1570.jpg',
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
    src: '/media/paid-media/gads-report-gbp-account-rollup-782.jpg',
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
    src: '/media/paid-media/gads-report-eur-875k-impr-1206.jpg',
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
    src: '/media/paid-media/gads-report-chf-12953-clicks-948.jpg',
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
    src: '/media/paid-media/gads-report-aud-28k-impr-1467.jpg',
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
    src: '/media/paid-media/gads-report-usd-419k-impr-1080.jpg',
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
    src: '/media/paid-media/gads-report-usd-1-5m-impr-1200.jpg',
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
    src: '/media/paid-media/gads-report-usd-829k-impr-847.jpg',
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
    src: '/media/paid-media/gads-report-usd-roas-rows-1408.jpg',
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
    src: '/media/paid-media/gads-report-usd-campaign-deltas-1058.jpg',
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
    src: '/media/paid-media/gads-report-usd-pmax-rollup-832.jpg',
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
    src: '/media/paid-media/meta-ads-manager-spend-reach-634.jpg',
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
    src: '/media/paid-media/gads-creative-body-sculpting-uk-booking-470.jpg',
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
    src: '/media/paid-media/gads-creative-body-sculpting-uk-consultation-502.jpg',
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
    src: '/media/paid-media/gads-creative-body-sculpting-uk-fat-removal-559.jpg',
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
    src: '/media/paid-media/gads-creative-body-sculpting-uk-solutions-604.jpg',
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
    src: '/media/paid-media/gads-creative-body-sculpting-uk-sale-desktop-780.jpg',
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
    src: '/media/paid-media/gads-creative-body-sculpting-uk-call-mobile-595.jpg',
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
    src: '/media/paid-media/gads-creative-body-sculpting-uk-call-desktop-1036.jpg',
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
    src: '/media/paid-media/gads-creative-body-sculpting-uk-serp-1335.jpg',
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
    src: '/media/paid-media/gads-creative-ghl-starboys-automation-644.jpg',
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
    src: '/media/paid-media/gads-creative-ghl-starboys-va-rate-752.jpg',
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
    src: '/media/paid-media/gads-creative-ghl-starboys-va-desktop-759.jpg',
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
    src: '/media/paid-media/gads-creative-ghl-starboys-workflow-1059.jpg',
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
    src: '/media/paid-media/gads-creative-rozi-academy-va-360.jpg',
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
```

## `src/components/PaidMediaArchive.tsx`

```tsx
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Info, Layers, Maximize2, ShieldAlert, X } from 'lucide-react';
import {
  ARCHIVE_EXCLUSIONS,
  ARCHIVE_FILTERS,
  ArchiveCapture,
  ArchiveCategory,
  PAID_MEDIA_ARCHIVE
} from '../data/paidMediaArchive';
import { useBodyScrollLock, useReveal } from '../motion';
import { StageFloat } from './StageFrame';

const TILE_SPAN: Record<ArchiveCapture['tile'], string> = {
  feature: 'col-span-12 lg:col-span-8 row-span-2',
  wide: 'col-span-12 sm:col-span-6 lg:col-span-6',
  tall: 'col-span-12 sm:col-span-6 lg:col-span-4 row-span-2',
  standard: 'col-span-12 sm:col-span-6 lg:col-span-4'
};

const TILE_FRAME: Record<ArchiveCapture['tile'], string> = {
  feature: 'aspect-[16/9]',
  wide: 'aspect-[16/10]',
  tall: 'aspect-[4/5]',
  standard: 'aspect-[4/3]'
};

const CATEGORY_LABEL: Record<ArchiveCategory, string> = {
  'account-dashboard': 'Dashboard',
  'performance-report': 'Report',
  creative: 'Creative',
  meta: 'Meta'
};

const ArchiveTileCard: React.FC<{
  capture: ArchiveCapture;
  index: number;
  onOpen: () => void;
}> = ({ capture, index, onOpen }) => {
  const { ref, shown } = useReveal<HTMLDivElement>();
  const headline = capture.figures[0];

  return (
    <div
      ref={ref}
      className={`${TILE_SPAN[capture.tile]} transition-all duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)]`}
      style={{
        opacity: shown ? 1 : 0,
        transform: shown ? 'translateY(0) scale(1)' : 'translateY(42px) scale(0.975)',
        transitionDelay: `${Math.min(index, 8) * 70}ms`
      }}
    >
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Open ${capture.title}`}
        className="group relative block w-full h-full text-left bg-[#053E4A] border border-white/10 hover:border-[#F5CA12]/60 transition-colors duration-500 cursor-zoom-in overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5CA12]"
      >
        {/* Staged capture */}
        <div className={`relative ${TILE_FRAME[capture.tile]} overflow-hidden`}>
          <StageFloat
            src={capture.src}
            alt={capture.alt}
            width={capture.width}
            height={capture.height}
            parallax={capture.tile === 'feature' ? 26 : 14}
            className="absolute inset-0"
          />

          {/* Badges */}
          <span className="absolute top-3 left-3 px-2 py-0.5 bg-[#032A33]/90 border border-white/20 text-[9px] font-mono uppercase tracking-wider text-[#F5CA12]">
            {CATEGORY_LABEL[capture.category]}
          </span>
          {capture.derivative === 'redacted' && (
            <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2 py-0.5 bg-[#032A33]/90 border border-[#F5CA12]/40 text-[9px] font-mono uppercase tracking-wider text-[#F5CA12]">
              <ShieldAlert className="w-2.5 h-2.5" />
              Redacted
            </span>
          )}
          {capture.featured && capture.derivative !== 'redacted' && (
            <span className="absolute top-3 right-3 px-2 py-0.5 bg-[#F5CA12] text-[9px] font-mono uppercase tracking-wider text-[#053E4A] font-bold">
              Featured
            </span>
          )}

          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2 py-1 bg-[#032A33]/90 text-[10px] font-mono uppercase tracking-wider text-[#F5CA12] border border-white/15 opacity-100 md:opacity-0 md:group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity">
            <Maximize2 className="w-3 h-3" />
            Open
          </span>
        </div>

        {/* Caption rail */}
        <div className="p-4 sm:p-5 space-y-2 border-t border-white/10">
          <h4 className="text-sm sm:text-base font-bold text-white group-hover:text-[#F5CA12] transition-colors leading-snug">
            {capture.title}
          </h4>
          {headline && (
            <div className="flex items-baseline gap-2 font-mono">
              <span className="text-[9px] uppercase tracking-wider text-slate-400 shrink-0">
                {headline.label}
              </span>
              <span className="text-xs font-bold text-[#F5CA12] tabular-nums truncate">
                {headline.value}
              </span>
            </div>
          )}
          <p className="text-[11px] text-slate-300 leading-relaxed line-clamp-2">
            {capture.caption}
          </p>
        </div>

        {/* Hairline sweep */}
        <span className="absolute left-0 bottom-0 h-px w-0 bg-[#F5CA12] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:w-full" />
      </button>
    </div>
  );
};

export const PaidMediaArchive: React.FC = () => {
  const [filter, setFilter] = useState<ArchiveCategory | 'all'>('all');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const visible = useMemo(
    () =>
      filter === 'all'
        ? PAID_MEDIA_ARCHIVE
        : PAID_MEDIA_ARCHIVE.filter((c) => c.category === filter),
    [filter]
  );

  const counts = useMemo(() => {
    const map: Record<string, number> = { all: PAID_MEDIA_ARCHIVE.length };
    for (const c of PAID_MEDIA_ARCHIVE) map[c.category] = (map[c.category] || 0) + 1;
    return map;
  }, []);

  const active = activeIndex === null ? null : visible[activeIndex] ?? null;

  useBodyScrollLock(active !== null);

  const step = useCallback(
    (delta: number) => {
      setActiveIndex((i) => {
        if (i === null) return i;
        return (i + delta + visible.length) % visible.length;
      });
    },
    [visible.length]
  );

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active, step]);

  return (
    <div className="space-y-10">
      {/* Archive header + filter rail */}
      <div className="space-y-6">
        <div className="space-y-2 max-w-3xl">
          <div className="text-xs font-mono uppercase tracking-widest text-[#F5CA12]">
            The Full Archive · {PAID_MEDIA_ARCHIVE.length} Captures
          </div>
          <h3 className="text-2xl sm:text-4xl font-black tracking-tight text-white uppercase">
            Every screen we can show you
          </h3>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Dashboards, exported reports and live ads, each opened on its own stage with the
            figures legible in that one capture. Nothing here is added to anything else: the set
            carries no confirmed, non-overlapping reporting periods.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-y border-white/10 py-4">
          {ARCHIVE_FILTERS.map((f) => {
            const isActive = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => {
                  setFilter(f.id);
                  setActiveIndex(null);
                }}
                aria-pressed={isActive}
                className={`group/filter relative flex items-baseline gap-2 text-lg sm:text-2xl font-black uppercase tracking-tight transition-colors duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5CA12] ${
                  isActive ? 'text-[#F5CA12]' : 'text-slate-500 hover:text-white'
                }`}
              >
                <span>{f.label}</span>
                <span className="text-[10px] font-mono tabular-nums text-slate-500">
                  {counts[f.id] ?? 0}
                </span>
                <span
                  className={`absolute -bottom-1.5 left-0 h-px bg-[#F5CA12] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isActive ? 'w-full' : 'w-0 group-hover/filter:w-full'
                  }`}
                />
              </button>
            );
          })}
        </div>

        <p className="text-[11px] font-mono text-slate-400">
          {ARCHIVE_FILTERS.find((f) => f.id === filter)?.blurb}
        </p>
      </div>

      {/* Asymmetric mosaic */}
      <div className="grid grid-cols-12 gap-4 sm:gap-5 [grid-auto-flow:dense]">
        {visible.map((capture, i) => (
          <ArchiveTileCard
            key={capture.id}
            capture={capture}
            index={i}
            onOpen={() => setActiveIndex(i)}
          />
        ))}
      </div>

      {/* Exclusions */}
      <div className="border-t border-white/10 pt-5 space-y-2">
        <div className="text-[10px] font-mono uppercase tracking-widest text-slate-400">
          Held back from the archive
        </div>
        <ul className="space-y-1">
          {ARCHIVE_EXCLUSIONS.map((x) => (
            <li key={x.file} className="text-[11px] font-mono text-slate-500 leading-relaxed">
              <span className="text-slate-400">{x.file}</span> — {x.reason}
            </li>
          ))}
        </ul>
      </div>

      {/* Immersive viewer */}
      {active && (
        <div
          className="fixed inset-0 z-[60] bg-[#021F26]/97 backdrop-blur-xl animate-[fadeIn_0.2s_ease-out] flex flex-col"
          role="dialog"
          aria-modal="true"
          aria-label={`${active.title} — evidence capture`}
        >
          {/* Viewer chrome */}
          <div className="flex items-center justify-between gap-4 px-4 sm:px-8 py-3 border-b border-white/10 shrink-0">
            <div className="flex items-center gap-3 min-w-0">
              <span className="px-2 py-0.5 bg-[#F5CA12] text-[9px] font-mono uppercase tracking-wider text-[#053E4A] font-bold shrink-0">
                {CATEGORY_LABEL[active.category]}
              </span>
              <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 truncate">
                {active.platform} · {activeIndex! + 1} / {visible.length}
              </span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous capture"
                className="p-2 text-slate-300 hover:text-[#053E4A] hover:bg-[#F5CA12] border border-white/15 transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next capture"
                className="p-2 text-slate-300 hover:text-[#053E4A] hover:bg-[#F5CA12] border border-white/15 transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close viewer"
                className="p-2 text-slate-300 hover:text-white bg-white/10 hover:bg-white/20 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Viewer body */}
          <div className="flex-1 overflow-y-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-8 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
              {/* Stage */}
              <div className="lg:col-span-8">
                <div className="bg-white p-3 sm:p-6 flex items-center justify-center border border-white/15">
                  <img
                    key={active.id}
                    src={active.src}
                    alt={active.alt}
                    width={active.width}
                    height={active.height}
                    className="max-w-full h-auto animate-[fadeIn_0.35s_ease-out]"
                  />
                </div>
                <p className="mt-3 text-xs text-slate-300 leading-relaxed">{active.caption}</p>
              </div>

              {/* Read-out */}
              <div className="lg:col-span-4 space-y-6">
                <div>
                  <h4 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight leading-tight">
                    {active.title}
                  </h4>
                </div>

                <div className="border border-white/10">
                  <div className="px-3 py-2 border-b border-white/10 text-[10px] font-mono uppercase tracking-widest text-slate-400">
                    Legible in this capture
                  </div>
                  <dl className="divide-y divide-white/5">
                    {active.figures.map((f) => (
                      <div key={f.label} className="px-3 py-2.5 flex items-baseline justify-between gap-4">
                        <dt className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                          {f.label}
                        </dt>
                        <dd className="text-xs font-bold text-[#F5CA12] tabular-nums text-right">
                          {f.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                {active.caveats.length > 0 && (
                  <ul className="space-y-2">
                    {active.caveats.map((c) => (
                      <li key={c} className="flex items-start gap-2.5 text-[11px] text-slate-300 leading-relaxed">
                        <Info className="w-3.5 h-3.5 text-[#F5CA12] shrink-0 mt-0.5" />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="p-3 bg-[#053E4A] border border-white/10 space-y-1.5 text-[10px] font-mono text-slate-400 leading-relaxed">
                  <div className="flex items-center gap-1.5 text-[#F5CA12]">
                    <Layers className="w-3 h-3" />
                    <span className="uppercase tracking-wider">Provenance</span>
                  </div>
                  <div>Source file: {active.sourceFile}</div>
                  <div>Shipped file: {active.derivative.replace(/-/g, ' ')}</div>
                  {active.duplicateOf && <div>Re-encode held back: {active.duplicateOf}</div>}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
```

## `src/components/PaidMediaProofSection.tsx`

```tsx
import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  FileSearch,
  Info,
  Maximize2,
  ShieldCheck,
  X
} from 'lucide-react';
import {
  GOOGLE_ADS_REPORT,
  PAID_MEDIA_EVIDENCE_NOTE,
  PaidMediaImageAsset,
  PaidMediaMetric
} from '../data/paidMediaRegistry';
import { PaidMediaArchive } from './PaidMediaArchive';
import { useBodyScrollLock } from '../motion';
import { MaskedHeading } from './MaskedHeading';
import { QuoteDraft } from '../types';

interface PaidMediaProofSectionProps {
  onOpenQuoteWithDraft: (draft: QuoteDraft) => void;
}

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Reveals a figure by counting up to its printed value. Never alters the value. */
const useRevealedFigure = (metric: PaidMediaMetric, active: boolean) => {
  const [display, setDisplay] = useState(active ? metric.value : null);

  useEffect(() => {
    if (!active) return;

    if (prefersReducedMotion()) {
      setDisplay(metric.value);
      return;
    }

    let frame = 0;
    const start = performance.now();
    const duration = 1400;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      // Cinematic ease-out so the figure settles rather than stops.
      const eased = 1 - Math.pow(1 - progress, 4);
      const current = metric.numeric * eased;

      setDisplay(
        progress === 1
          ? metric.value
          : metric.prefix +
            current.toLocaleString('en-US', {
              minimumFractionDigits: metric.decimals,
              maximumFractionDigits: metric.decimals
            }) +
            metric.suffix
      );

      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);

    // Guarantee the printed value lands exactly, even if rAF is throttled
    // (background tab, reduced refresh rate) and the loop never reaches 1.
    const settle = window.setTimeout(() => setDisplay(metric.value), duration + 200);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(settle);
    };
  }, [active, metric]);

  return display ?? (metric.prefix + '0' + metric.suffix);
};

const MetricReadout: React.FC<{ metric: PaidMediaMetric; active: boolean; index: number }> = ({
  metric,
  active,
  index
}) => {
  const display = useRevealedFigure(metric, active);

  return (
    <div
      className="group/metric relative border-t border-white/10 pt-5 transition-colors duration-500 hover:border-[#F5CA12]/50"
      style={{ transitionDelay: `${index * 60}ms` }}
    >
      <div className="flex items-baseline justify-between gap-3">
        <div
          className="text-xs font-mono uppercase tracking-widest text-[#F5CA12]"
          title="Column label as printed in the source report"
        >
          {metric.sourceLabel}
        </div>
        <div className="text-[10px] font-mono uppercase tracking-widest text-slate-500">
          Total row
        </div>
      </div>

      <div
        className="mt-1 font-black tracking-tighter text-white tabular-nums leading-none text-[clamp(2.75rem,7vw,4.75rem)]"
        aria-label={`${metric.sourceLabel}: ${metric.value}`}
      >
        <span aria-hidden="true">{display}</span>
      </div>

      <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed max-w-md">
        {metric.readAs}
      </p>

      {/* Hairline sweep on hover */}
      <span className="absolute left-0 -top-px h-px w-0 bg-[#F5CA12] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/metric:w-full" />
    </div>
  );
};

export const PaidMediaProofSection: React.FC<PaidMediaProofSectionProps> = ({
  onOpenQuoteWithDraft
}) => {
  const [figuresRevealed, setFiguresRevealed] = useState(false);
  const [detailOpen, setDetailOpen] = useState(false);
  const [lightbox, setLightbox] = useState<PaidMediaImageAsset | null>(null);
  const metricsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = metricsRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setFiguresRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useBodyScrollLock(lightbox !== null);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox]);

  const handleRequestPaidMedia = useCallback(() => {
    onOpenQuoteWithDraft({
      serviceId: 'digital-marketing',
      serviceName: 'Digital Marketing & Paid Media',
      serviceFamily: 'digital-growth',
      projectReference: 'Google Ads performance engagement'
    });
  }, [onOpenQuoteWithDraft]);

  const report = GOOGLE_ADS_REPORT;

  return (
    <section
      id="paid-media"
      className="relative py-24 sm:py-32 bg-[#032A33] border-t border-white/10 overflow-hidden"
    >
      {/* Ambient depth — pure CSS, no synthetic data implied */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-10%] h-[28rem] w-[28rem] rounded-full bg-[#F5CA12]/5 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-6 space-y-16">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-8 border-b border-white/10">
          <div className="space-y-4 max-w-3xl">
            <div className="text-xs font-mono uppercase tracking-widest text-[#F5CA12]">
              {PAID_MEDIA_EVIDENCE_NOTE.eyebrow}
            </div>
            <MaskedHeading
              text={PAID_MEDIA_EVIDENCE_NOTE.heading}
              as="h2"
              className="text-3xl sm:text-5xl font-black tracking-tight text-white uppercase"
            />
            <p className="text-base text-slate-200 leading-relaxed">
              {PAID_MEDIA_EVIDENCE_NOTE.standfirst}
            </p>
          </div>

          <div className="p-3 bg-[#053E4A] border border-white/10 text-xs font-mono text-slate-300 max-w-sm shrink-0">
            <div className="flex items-center gap-2 text-[#F5CA12] font-bold">
              <ShieldCheck className="w-4 h-4 text-[#F5CA12]" />
              <span>Figure Integrity</span>
            </div>
            <p className="text-[11px] text-slate-300 mt-1">
              {PAID_MEDIA_EVIDENCE_NOTE.summingRule}
            </p>
          </div>
        </div>

        {/* Evidence Stage: figures beside the report they came from */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: the three verified headline figures */}
          <div ref={metricsRef} className="lg:col-span-5 space-y-8 lg:sticky lg:top-28">
            {report.headlineMetrics.map((metric, i) => (
              <MetricReadout
                key={metric.id}
                metric={metric}
                active={figuresRevealed}
                index={i}
              />
            ))}

            <button
              type="button"
              onClick={handleRequestPaidMedia}
              className="group inline-flex items-center gap-2 px-6 py-3 bg-[#F5CA12] text-[#053E4A] hover:bg-[#FFD738] text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5CA12] focus-visible:ring-offset-2 focus-visible:ring-offset-[#032A33]"
            >
              <span>Brief Us On Paid Search</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>

          {/* Right: the source report itself */}
          <div className="lg:col-span-7 space-y-5">
            <figure className="bg-[#053E4A] border border-white/10 shadow-2xl">
              <figcaption className="flex items-center justify-between gap-3 px-4 py-2.5 border-b border-white/10 text-[10px] font-mono uppercase tracking-widest text-slate-300">
                <span className="flex items-center gap-2 text-[#F5CA12]">
                  <FileSearch className="w-3.5 h-3.5" />
                  Source Report · Column Labels + Total Row
                </span>
                <span className="hidden sm:inline text-slate-500">
                  {report.rowCount} rows + total
                </span>
              </figcaption>

              <button
                type="button"
                onClick={() => setLightbox(report)}
                aria-label="Enlarge the source Google Ads report"
                className="group relative block w-full bg-white cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#F5CA12]"
              >
                <img
                  src={report.src}
                  alt={report.alt}
                  width={report.width}
                  height={report.height}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.015]"
                />
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#032A33]/90 text-[10px] font-mono uppercase tracking-wider text-[#F5CA12] border border-white/15 opacity-100 md:opacity-0 md:group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity">
                  <Maximize2 className="w-3 h-3" />
                  Enlarge
                </span>
              </button>

              <p className="px-4 py-3 text-[11px] font-mono text-slate-400 border-t border-white/10">
                {report.caption}
              </p>
            </figure>

            {/* The total row, transcribed with its own column labels */}
            <div className="border border-white/10 bg-[#053E4A]">
              <div className="flex items-center justify-between gap-3 px-4 py-2.5 border-b border-white/10 text-[10px] font-mono uppercase tracking-widest text-slate-400">
                <span>Total row, transcribed</span>
                <span className="sm:hidden text-slate-500">Scroll →</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <caption className="sr-only">
                    Total row of the source Google Ads performance report, with the report's own
                    column labels.
                  </caption>
                  <thead>
                    <tr>
                      {report.columnLabels.map((label) => (
                        <th
                          key={label}
                          scope="col"
                          className="px-2 py-2 text-[9px] sm:text-[10px] font-mono uppercase tracking-wide text-slate-400 align-bottom border-b border-white/10"
                        >
                          {label}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      {report.totalRow.map((value, i) => (
                        <td
                          key={report.columnLabels[i]}
                          className={`px-2 py-3 text-[13px] font-semibold tabular-nums whitespace-nowrap ${
                            i < 3 ? 'text-[#F5CA12]' : 'text-slate-200'
                          }`}
                        >
                          {value}
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Detailed view: withheld figures and open attribution questions */}
              <button
                type="button"
                onClick={() => setDetailOpen((v) => !v)}
                aria-expanded={detailOpen}
                className="w-full flex items-center justify-between gap-3 px-4 py-3 border-t border-white/10 text-[11px] font-mono uppercase tracking-wider text-slate-300 hover:text-[#F5CA12] transition-colors cursor-pointer"
              >
                <span>What this report does and does not establish</span>
                <ChevronDown
                  className={`w-4 h-4 shrink-0 transition-transform duration-300 ${
                    detailOpen ? 'rotate-180 text-[#F5CA12]' : ''
                  }`}
                />
              </button>

              <div
                className={`grid transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  detailOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                }`}
              >
                <div className="overflow-hidden">
                  <div className="px-4 pb-4 space-y-4 border-t border-white/5 pt-4">
                    {report.withheldFromHeadline.map((item) => (
                      <div
                        key={item.sourceLabel}
                        className="p-3 bg-[#032A33] border border-white/10 space-y-1"
                      >
                        <div className="flex items-baseline gap-2 font-mono">
                          <span className="text-[10px] uppercase tracking-wider text-slate-400">
                            {item.sourceLabel}
                          </span>
                          <span className="text-sm font-bold text-white tabular-nums">
                            {item.value}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-300 leading-relaxed">
                          {item.qualifier}
                        </p>
                      </div>
                    ))}

                    <ul className="space-y-2">
                      {report.unresolvedAttribution.map((note) => (
                        <li
                          key={note}
                          className="flex items-start gap-2.5 text-[11px] text-slate-300 leading-relaxed"
                        >
                          <Info className="w-3.5 h-3.5 text-[#F5CA12] shrink-0 mt-0.5" />
                          <span>{note}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* The full capture archive, on its own stage */}
        <div className="pt-8 border-t border-white/10">
          <PaidMediaArchive />
        </div>
      </div>

      {/* Evidence Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-black/90 backdrop-blur-md animate-[fadeIn_0.2s_ease-out]"
          role="dialog"
          aria-modal="true"
          aria-label="Enlarged evidence capture"
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative w-full max-w-5xl bg-[#053E4A] border border-white/20 shadow-2xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 px-5 py-3 border-b border-white/10">
              <div className="text-[10px] font-mono uppercase tracking-widest text-[#F5CA12]">
                Evidence Capture · Cropped Derivative
              </div>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close enlarged capture"
                className="p-1.5 text-slate-300 hover:text-white bg-white/10 hover:bg-white/20 rounded-full transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-white p-3 sm:p-6 flex items-center justify-center">
              <img
                src={lightbox.src}
                alt={lightbox.alt}
                width={lightbox.width}
                height={lightbox.height}
                className="max-w-full h-auto"
              />
            </div>

            <p className="px-5 py-4 text-xs text-slate-300 leading-relaxed">
              {lightbox.caption}
            </p>
          </div>
        </div>
      )}
    </section>
  );
};
```
