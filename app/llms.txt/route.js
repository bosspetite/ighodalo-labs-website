import { siteUrl, SITE_DESCRIPTION } from '../../lib/site.mjs';
import { VENTURES, FAQS } from '../../lib/studio-content.mjs';

/*
  Checklist #54 / Review #27. A plain text summary for AI crawlers, served at
  /llms.txt. Built from the same content file the pages use, so it cannot drift
  away from what the site actually says.
*/
export const dynamic = 'force-static';

export function GET() {
  const base = siteUrl();

  const body = `# Ighodalo Labs

> ${SITE_DESCRIPTION}

Ighodalo Labs Ltd (RC 9713283) is based in Ibadan, Oyo State, Nigeria. It was
founded in 2026 by Desmond Aghughu, who leads it as Studio Lead. The official
launch is January 2027.

## What it is

A venture studio and company-building infrastructure for Africa. Founders lead
their own companies. The studio assembles builders, expertise, shared
infrastructure and execution around whatever a particular company needs.

Founders pay nothing and the studio earns no consulting fees. Ighodalo Labs
takes limited equity depending on the venture stage and the level of support,
agreed in writing with each venture.

## How ventures progress

Prospect, Explore, Build, Scale. Every active venture is reviewed at least every
90 days, and the review ends in one of three decisions: ship it to Scale,
iterate with a new target, or stop active support for that thesis.

## Who can take part

- Founders: venture intake reopens January 2027. Interest can be registered now.
- Builders: the Builders Network is open now. Ventures built with Ighodalo Labs
  are encouraged to keep a builder equity pool, much like an employee share
  option pool. Meaningful contribution to a venture can earn equity agreed in
  writing with that venture. Joining is not employment.
- Partners: governments, foundations, companies, investors and universities can
  partner with the studio now through funding, equipment, tools, markets or
  expertise.

## Ventures in Build (${VENTURES.length})

${VENTURES.map((v) => `- ${v.name} (${v.founder}): ${v.summary}`).join('\n')}

## Common questions

${FAQS.slice(0, 5).map((f) => `- ${f.q} ${f.a}`).join('\n')}

## Pages

- [Home](${base}/): what the studio is and why it exists
- [How it works](${base}/how-it-works): entry states and the four stages
- [About](${base}/about): mission, builders-first philosophy, operating principles
- [Ventures](${base}/ventures): the nine companies currently in Build
- [Team](${base}/team): the core team and the Builders Network
- [Builders Network](${base}/builders): roles, matching and how builder equity works
- [Builder Pods](${base}/pods): fixed-scope 2 to 4 week technical sprints for clients and paid sprints for builders
- [Events](${base}/events): The Founders Buffet
- [Insights](${base}/insights): notes from inside the studio
- [FAQ](${base}/faq): cost, equity, intake and eligibility
- [Apply](${base}/apply): founder, builder and partner pathways
- [Contact](${base}/contact): hello@ighodalolabs.com

## Contact

hello@ighodalolabs.com
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400'
    }
  });
}
