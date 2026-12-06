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
  eyebrow: '03 · Google Ads Evidence · One Source Report',
  heading: 'Paid Search Results, Read Straight Off The Report',
  standfirst:
    'Three figures, taken from one total row of one exported Google Ads report, reproduced with the report in view. The creative examples beside them are shown as examples of work only: no reporting period links them to these figures, so we present the two independently.',
  excludedSources:
    'Duplicate exports, Meta Ads captures and account-management screens were excluded from this feature.',
  summingRule:
    'Totals are never added together across screenshots. Without confirmed, non-overlapping reporting periods, a combined figure would not be verifiable.'
} as const;
