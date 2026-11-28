import fs from 'node:fs';

const frHtml = fs.readFileSync('dist/index.html', 'utf8');
const enHtml = fs.readFileSync('dist/en/index.html', 'utf8');

console.log('=== Checking FR Page ===');
console.log('Has lang="fr":', frHtml.includes('lang="fr"'));
console.log('Has Password Gate Overlay:', frHtml.includes('id="password-gate-overlay"'));
console.log('Has Password Gate Input:', frHtml.includes('id="gate-password-input"'));
console.log('Has Reset Endpoint link in footer:', frHtml.includes('href="/reset"'));
console.log('Has Swiss nLPD & EU GDPR Compliance text:', frHtml.includes('Protection des Données &amp; Conformité Légale (Suisse nLPD &amp; UE RGPD)') || frHtml.includes('Protection des Données & Conformité Légale (Suisse nLPD & UE RGPD)'));
console.log('Has Dynamic Profile Data Attributes:', 
  frHtml.includes('data-profile-headline') && 
  frHtml.includes('data-profile-bio') &&
  frHtml.includes('data-profile-hero-cv')
);
console.log('Has French Headline:', frHtml.includes('Ingénieur Systèmes &amp; Automatisation') || frHtml.includes('Ingénieur Systèmes & Automatisation'));
console.log('Has Unified CV Light link:', frHtml.includes('ROGER_GARCIA_PAGES_Unified_Resume_Light.pdf'));
console.log('Has Unified CV Dark link:', frHtml.includes('ROGER_GARCIA_PAGES_Unified_Resume_Dark.pdf'));
console.log('Has Theme toggle button:', frHtml.includes('id="theme-toggle"'));
console.log('Has Interactive CV Modal:', frHtml.includes('id="cv-modal"'));

console.log('\n=== Checking EN Page ===');
console.log('Has lang="en":', enHtml.includes('lang="en"'));
console.log('Has Password Gate Overlay EN:', enHtml.includes('id="password-gate-overlay"'));
console.log('Has English Reset link:', enHtml.includes('href="/reset"'));
console.log('Has English GDPR / FADP Compliance:', enHtml.includes('Data Protection &amp; Legal Compliance') || enHtml.includes('Data Protection & Legal Compliance'));

console.log('\n=== Checking /reset Endpoint Output ===');
const resetExists = fs.existsSync('dist/reset/index.html') || fs.existsSync('dist/reset.html');
console.log('Reset page generated:', resetExists);
if (resetExists) {
  const resetHtml = fs.readFileSync(fs.existsSync('dist/reset/index.html') ? 'dist/reset/index.html' : 'dist/reset.html', 'utf8');
  console.log('Reset clears sessionStorage:', resetHtml.includes("sessionStorage.removeItem('rgp_profile')"));
  console.log('Reset redirects to /:', resetHtml.includes("window.location.replace('/')"));
}

console.log('\n=== Checking Profiles & Passwords Configuration ===');
const profilesModule = fs.readFileSync('src/i18n/profiles.ts', 'utf8');
console.log('Has Data Analytics password 4855:', profilesModule.includes("'4855': 'data'"));
console.log('Has Tech Engineering password 7521:', profilesModule.includes("'7521': 'tech'"));
console.log('Has Revenue Management password 9210:', profilesModule.includes("'9210': 'revenue'"));
console.log('Has Master Profile password 2027:', profilesModule.includes("'2027': 'master'"));

console.log('\n=== Checking PDF & Static Files ===');
console.log('Unified Resume Light exists:', fs.existsSync('public/cv/ROGER_GARCIA_PAGES_Unified_Resume_Light.pdf'));
console.log('Unified Resume Dark exists:', fs.existsSync('public/cv/ROGER_GARCIA_PAGES_Unified_Resume_Dark.pdf'));
console.log('Tailored CV 1 (Tech) exists:', fs.existsSync('public/cv/ROGER_GARCIA_PAGES_v1_Tech_Automation.pdf'));
console.log('Tailored CV 2 (Revenue) exists:', fs.existsSync('public/cv/ROGER_GARCIA_PAGES_v2_Revenue_Business.pdf'));
console.log('Tailored CV 3 (Data) exists:', fs.existsSync('public/cv/ROGER_GARCIA_PAGES_v3_Data_Analytics.pdf'));
console.log('Authentic Profile photo exists:', fs.existsSync('public/images/roger-profile.jpg'));
