import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')
const docsJsonPath = path.join(rootDir, 'src', 'data', 'docs.json')
const thumbsDir = path.join(rootDir, 'public', 'docs', 'thumbs')
const filesDir = path.join(rootDir, 'public', 'docs', 'files')

const CERT_STYLES = {
  'clowde-cloud-practitioner': {
    accent: '#2c5270',
    layout: 'A',
    label: 'Professional Certification',
    credentialId: 'ID: CLW-2026-0481',
    signature: 'E. Vance',
    signerTitle: 'Director of Cloud Credentials',
  },
  'nimbus-associate-developer': {
    accent: '#2c6b62',
    layout: 'B',
    label: 'Professional Certification',
    credentialId: 'ID: NMB-2025-1934',
    signature: 'M. Lindqvist',
    signerTitle: 'VP of Developer Certification',
  },
  'pythonia-python-fundamentals': {
    accent: '#3e4a7a',
    layout: 'A',
    label: 'Certificate of Completion',
    credentialId: 'ID: PYT-2025-3307',
    signature: 'R. Subramanian',
    signerTitle: 'Lead Curriculum Instructor',
  },
  'dataloom-sql-analysis': {
    accent: '#6f4258',
    layout: 'B',
    label: 'Certificate of Completion',
    credentialId: 'ID: DLM-2025-7120',
    signature: 'H. Takahashi',
    signerTitle: 'Head of Data Education',
  },
  'gitlane-git-workshop': {
    accent: '#395d46',
    layout: 'A',
    label: 'Certificate of Completion',
    credentialId: 'ID: GTL-2025-0852',
    signature: 'S. Gallagher',
    signerTitle: 'Principal Engineering Facilitator',
  },
  'pixelforge-uiux-sprint': {
    accent: '#7c5329',
    layout: 'B',
    label: 'Certificate of Completion',
    credentialId: 'ID: PXF-2026-1149',
    signature: 'T. Kovacs',
    signerTitle: 'Design Sprint Lead',
  },
  'hacknova-runner-up': {
    accent: '#7d3632',
    layout: 'A',
    label: 'Certificate of Achievement',
    credentialId: 'ID: HNV-2025-0209',
    signature: 'A. Moreau',
    signerTitle: 'HackNova Judging Chair',
  },
  'codearena-top-10': {
    accent: '#424c59',
    layout: 'B',
    label: 'Certificate of Achievement',
    credentialId: 'ID: CDA-2026-0648',
    signature: 'D. Okafor',
    signerTitle: 'Algorithm Contest Director',
  },
}

const fullDateFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
})

function formatFullDate(isoMonth) {
  const [year, month] = isoMonth.split('-').map(Number)
  return fullDateFormatter.format(new Date(Date.UTC(year, month - 1, 1)))
}

function escapeXml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;')
}

function renderSeal(cx, cy, accent, year) {
  return `
  <g transform="translate(${cx}, ${cy})">
    <circle cx="0" cy="0" r="54" fill="${accent}" fill-opacity="0.08" stroke="${accent}" stroke-width="2.5" />
    <circle cx="0" cy="0" r="44" fill="none" stroke="${accent}" stroke-width="1.2" stroke-dasharray="4 3" />
    <text x="0" y="-8" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="11" font-weight="700" letter-spacing="2" fill="${accent}">VERIFIED</text>
    <text x="0" y="14" text-anchor="middle" font-family="Georgia, serif" font-size="18" font-weight="700" fill="${accent}">${escapeXml(year)}</text>
  </g>`
}

function buildFormalCertificateSvg(doc, style, recipientName) {
  const year = doc.date.slice(0, 4)
  const formattedDate = formatFullDate(doc.date)
  const titleFontSize = doc.title.length > 34 ? 32 : 36

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="850" viewBox="0 0 1200 850" role="img" aria-label="${escapeXml(doc.title)}">
  <rect width="1200" height="850" fill="#fbf8f3" />
  <rect x="34" y="34" width="1132" height="782" fill="none" stroke="${style.accent}" stroke-width="4" />
  <rect x="48" y="48" width="1104" height="754" fill="none" stroke="${style.accent}" stroke-opacity="0.45" stroke-width="1.5" />

  <text x="600" y="128" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="24" font-weight="700" letter-spacing="3" fill="${style.accent}">${escapeXml(doc.issuer.toUpperCase())}</text>
  <line x1="470" y1="152" x2="730" y2="152" stroke="${style.accent}" stroke-opacity="0.4" stroke-width="2" />

  <text x="600" y="210" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="18" font-weight="700" letter-spacing="2.5" fill="#545e75">${escapeXml(style.label.toUpperCase())}</text>

  <text x="600" y="282" text-anchor="middle" font-family="Georgia, serif" font-size="22" fill="#4f5666">This is to certify that</text>

  <text x="600" y="372" text-anchor="middle" font-family="Georgia, serif" font-size="68" font-weight="700" fill="#161512">${escapeXml(recipientName)}</text>
  <line x1="360" y1="398" x2="840" y2="398" stroke="#161512" stroke-opacity="0.18" stroke-width="1.5" />

  <text x="600" y="454" text-anchor="middle" font-family="Georgia, serif" font-size="20" fill="#4f5666">has successfully met all requirements for</text>

  <text x="600" y="518" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="${titleFontSize}" font-weight="700" fill="#161512">${escapeXml(doc.title)}</text>

  <text x="600" y="576" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="20" fill="#545e75">Awarded ${escapeXml(formattedDate)}</text>

  <text x="160" y="698" font-family="Georgia, serif" font-size="28" font-style="italic" fill="#161512">${escapeXml(style.signature)}</text>
  <line x1="140" y1="712" x2="380" y2="712" stroke="#161512" stroke-opacity="0.4" stroke-width="1.5" />
  <text x="140" y="736" font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#545e75">${escapeXml(style.signerTitle)}</text>

  ${renderSeal(600, 696, style.accent, year)}

  <text x="1060" y="712" text-anchor="end" font-family="Arial, Helvetica, sans-serif" font-size="16" font-weight="700" fill="#161512">${escapeXml(style.credentialId)}</text>
  <text x="1060" y="738" text-anchor="end" font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#545e75">${escapeXml(formattedDate)}</text>
</svg>
`
}

function buildModernCertificateSvg(doc, style, recipientName) {
  const year = doc.date.slice(0, 4)
  const formattedDate = formatFullDate(doc.date)
  const titleFontSize = doc.title.length > 34 ? 32 : 36

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="850" viewBox="0 0 1200 850" role="img" aria-label="${escapeXml(doc.title)}">
  <rect width="1200" height="850" fill="#ffffff" />
  <rect x="0" y="0" width="96" height="850" fill="${style.accent}" />
  <rect x="96" y="0" width="8" height="850" fill="${style.accent}" fill-opacity="0.25" />
  <rect x="36" y="36" width="1128" height="778" fill="none" stroke="#161512" stroke-opacity="0.12" stroke-width="2" />

  <text x="164" y="132" font-family="Arial, Helvetica, sans-serif" font-size="24" font-weight="700" letter-spacing="2.5" fill="${style.accent}">${escapeXml(doc.issuer.toUpperCase())}</text>
  <rect x="164" y="158" width="72" height="4" fill="${style.accent}" />

  <text x="164" y="220" font-family="Arial, Helvetica, sans-serif" font-size="18" font-weight="700" letter-spacing="2" fill="#545e75">${escapeXml(style.label.toUpperCase())}</text>

  <text x="164" y="294" font-family="Arial, Helvetica, sans-serif" font-size="22" fill="#545e75">This is to certify that</text>

  <text x="164" y="384" font-family="Georgia, serif" font-size="68" font-weight="700" fill="#161512">${escapeXml(recipientName)}</text>

  <text x="164" y="454" font-family="Arial, Helvetica, sans-serif" font-size="20" fill="#545e75">has demonstrated proficiency and earned</text>

  <text x="164" y="516" font-family="Arial, Helvetica, sans-serif" font-size="${titleFontSize}" font-weight="700" fill="#161512">${escapeXml(doc.title)}</text>

  <text x="164" y="574" font-family="Arial, Helvetica, sans-serif" font-size="20" fill="#545e75">Issued ${escapeXml(formattedDate)}</text>

  <text x="164" y="698" font-family="Georgia, serif" font-size="28" font-style="italic" fill="#161512">${escapeXml(style.signature)}</text>
  <line x1="164" y1="712" x2="420" y2="712" stroke="#161512" stroke-opacity="0.4" stroke-width="1.5" />
  <text x="164" y="738" font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#545e75">${escapeXml(style.signerTitle)}</text>

  <text x="480" y="712" font-family="Arial, Helvetica, sans-serif" font-size="16" font-weight="700" fill="#161512">${escapeXml(style.credentialId)}</text>
  <text x="480" y="738" font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#545e75">${escapeXml(formattedDate)}</text>

  ${renderSeal(1030, 694, style.accent, year)}
</svg>
`
}

function buildResumeSvg(recipientName) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="850" viewBox="0 0 1200 850" role="img" aria-label="${escapeXml(recipientName)} Resume">
  <rect width="1200" height="850" fill="#f7f1ea" />
  <rect x="210" y="42" width="780" height="766" rx="4" fill="#ffffff" stroke="#545e75" stroke-opacity="0.24" stroke-width="2" />

  <text x="270" y="122" font-family="Georgia, serif" font-size="48" font-weight="700" fill="#161512">${escapeXml(recipientName)}</text>
  <rect x="270" y="142" width="260" height="12" rx="6" fill="#545e75" fill-opacity="0.32" />
  <line x1="270" y1="176" x2="930" y2="176" stroke="#161512" stroke-opacity="0.16" stroke-width="2" />

  <rect x="270" y="208" width="140" height="14" rx="4" fill="#161512" fill-opacity="0.72" />
  <rect x="270" y="236" width="640" height="12" rx="6" fill="#545e75" fill-opacity="0.22" />
  <rect x="270" y="260" width="580" height="12" rx="6" fill="#545e75" fill-opacity="0.22" />

  <rect x="270" y="314" width="160" height="14" rx="4" fill="#161512" fill-opacity="0.72" />
  <rect x="270" y="346" width="280" height="13" rx="6" fill="#161512" fill-opacity="0.45" />
  <rect x="780" y="346" width="150" height="12" rx="6" fill="#545e75" fill-opacity="0.28" />
  <rect x="270" y="372" width="610" height="11" rx="5.5" fill="#545e75" fill-opacity="0.2" />
  <rect x="270" y="394" width="560" height="11" rx="5.5" fill="#545e75" fill-opacity="0.2" />

  <rect x="270" y="432" width="240" height="13" rx="6" fill="#161512" fill-opacity="0.45" />
  <rect x="780" y="432" width="150" height="12" rx="6" fill="#545e75" fill-opacity="0.28" />
  <rect x="270" y="458" width="625" height="11" rx="5.5" fill="#545e75" fill-opacity="0.2" />
  <rect x="270" y="480" width="540" height="11" rx="5.5" fill="#545e75" fill-opacity="0.2" />

  <rect x="270" y="538" width="150" height="14" rx="4" fill="#161512" fill-opacity="0.72" />
  <rect x="270" y="568" width="320" height="13" rx="6" fill="#161512" fill-opacity="0.42" />
  <rect x="270" y="592" width="460" height="11" rx="5.5" fill="#545e75" fill-opacity="0.2" />

  <rect x="270" y="648" width="110" height="14" rx="4" fill="#161512" fill-opacity="0.72" />
  <rect x="270" y="678" width="120" height="22" rx="4" fill="#545e75" fill-opacity="0.18" />
  <rect x="404" y="678" width="140" height="22" rx="4" fill="#545e75" fill-opacity="0.18" />
  <rect x="558" y="678" width="110" height="22" rx="4" fill="#545e75" fill-opacity="0.18" />
  <rect x="682" y="678" width="150" height="22" rx="4" fill="#545e75" fill-opacity="0.18" />
  <rect x="270" y="714" width="160" height="22" rx="4" fill="#545e75" fill-opacity="0.18" />
  <rect x="444" y="714" width="130" height="22" rx="4" fill="#545e75" fill-opacity="0.18" />
</svg>
`
}

const manifest = JSON.parse(fs.readFileSync(docsJsonPath, 'utf8'))

fs.mkdirSync(thumbsDir, { recursive: true })
fs.mkdirSync(filesDir, { recursive: true })

const resumeTarget = path.join(thumbsDir, path.basename(manifest.resume.thumb))
fs.writeFileSync(resumeTarget, buildResumeSvg(manifest.profile.name), 'utf8')

for (const doc of manifest.docs) {
  const style = CERT_STYLES[doc.id]
  if (!style) {
    throw new Error(`Missing certificate artwork style entry for doc "${doc.id}"`)
  }
  const svg =
    style.layout === 'A'
      ? buildFormalCertificateSvg(doc, style, manifest.profile.name)
      : buildModernCertificateSvg(doc, style, manifest.profile.name)
  const targetPath = path.join(thumbsDir, path.basename(doc.thumb))
  fs.writeFileSync(targetPath, svg, 'utf8')
}

console.log(`Generated ${manifest.docs.length + 1} SVGs (1 resume + ${manifest.docs.length} certificates) in ${thumbsDir}`)
