export const DD_EVAL_WINTER_CONFIG = {
  // Update TELEGRAM_POST_URL once the specific Telegram post URL is published.
  TELEGRAM_POST_URL: 'https://t.me/deksden_notes',
  TELEGRAM_HANDLE: '@deksden_notes',
  ROUTES: {
    base: '/dd-eval/2026-winter-start',
    eval: '/dd-eval/2026-winter-start/eval',
    judge: '/dd-eval/2026-winter-start/judge',
    siteHome: '/',
  },
  DOWNLOADS: {
    evalPdf: '/dd-eval-assets/2026-winter-start/dd-eval-2026-winter-eval.pdf',
    matrixXlsx: '/dd-eval-assets/2026-winter-start/dd-eval-2026-winter-matrix.xlsx',
    judgePdf: '/dd-eval-assets/2026-winter-start/dd-eval-2026-winter-judge.pdf',
    judgesXlsx: '/dd-eval-assets/2026-winter-start/dd-eval-2026-winter-judges.xlsx',
  },
} as const
