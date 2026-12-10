// security.txt : comment signaler une faille de sécurité du site (norme RFC 9116, https://securitytxt.org/).
// Écrit au build dans dist/.well-known/security.txt par build/projectPages.js.
// La norme impose une date d'expiration de moins d'un an : elle est recalculée à chaque build,
// donc chaque mise en ligne (y compris un enregistrement dans /admin/) la repousse.
import { SITE_URL } from '../src/js/render/projectPage.js';

// Signalement privé de GitHub : à activer dans Settings > Security du dépôt (« Private vulnerability reporting »).
const GITHUB_REPORT = 'https://github.com/pideillou/pideillou.github.io/security/advisories/new';
const VALIDITY_DAYS = 360;

export function renderSecurityTxt({ base, now = new Date() }) {
  const expires = new Date(now);
  expires.setUTCDate(expires.getUTCDate() + VALIDITY_DAYS);
  expires.setUTCHours(0, 0, 0, 0);
  return `# Signaler une faille de sécurité de ce site / Report a security issue on this site
Contact: ${SITE_URL}${base}#contact
Contact: ${GITHUB_REPORT}
Expires: ${expires.toISOString().replace('.000Z', 'Z')}
Preferred-Languages: fr, en
Canonical: ${SITE_URL}${base}.well-known/security.txt
`;
}
