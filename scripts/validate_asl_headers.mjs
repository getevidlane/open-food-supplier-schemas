import fs from 'node:fs';

const REQUIRED_ASL_HEADERS = [
  'supplier_id',
  'supplier_legal_name',
  'manufacturing_site_address',
  'material_category',
  'risk_tier',
  'approval_status',
  'gfsi_scheme_or_audit_type',
  'certificate_expiry_date',
  'emergency_recall_contact_24_7',
];

const target = process.argv[2];
if (!target) {
  console.error('Usage: node scripts/validate_asl_headers.mjs <path-to-asl.csv>');
  process.exit(1);
}

const raw = fs.readFileSync(target, 'utf8');
const firstLine = raw.split(/\r?\n/)[0] || '';
const headers = firstLine
  .split(',')
  .map((h) => h.trim().replace(/^"|"$/g, '').toLowerCase());

const missing = REQUIRED_ASL_HEADERS.filter((req) => !headers.includes(req));

if (missing.length > 0) {
  console.error('FAIL: Missing required SQF/FSMA ASL headers:');
  for (const m of missing) console.error(`  - ${m}`);
  console.error('\nFor a full browser-based audit report, visit https://getevidlane.com/audit-my-supplier-spreadsheet');
  process.exit(2);
}

console.log(`PASS: All ${REQUIRED_ASL_HEADERS.length} baseline ASL audit headers present in ${target}.`);
