import Image from 'next/image'
import PostShell from '@/components/PostShell'

const IMG = '/blog/data-driven-visibility'

const TITLE = "A Page That Only Speaks Up When Something's Wrong"
const DESCRIPTION =
  "Hiding a visual based on the data is one of Power BI's most-voted ideas. In a Fabric App it's an if-statement. Here's the page I built on 1,851,282 flights."
const OG_ALT =
  'Spirit (NK) view: the small-sample banner, "Why late?" and "Cancellations" panels appear, and the route table is hidden'

// Pixel sizes of the images in public/blog/data-driven-visibility/
const SIZE = {
  adaptiveGif: { width: 1568, height: 687 },
  nk: { width: 1568, height: 687 },
}

export const metadata = {
  title: `${TITLE} — karthikbi.dev`,
  description: DESCRIPTION,
  authors: [{ name: 'Karthik Pandy' }],
  alternates: {
    canonical: 'https://karthikbi.dev/data-driven-visibility/',
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: 'https://karthikbi.dev/data-driven-visibility/',
    siteName: 'karthikbi.dev',
    type: 'article',
    publishedTime: '2026-12-06',
    authors: ['Karthik Pandy'],
    images: [{ url: `${IMG}/og.jpg`, width: 1200, height: 630, alt: OG_ALT }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: [`${IMG}/og.jpg`],
  },
}

function Figure({
  src,
  alt,
  width,
  height,
}: {
  src: string
  alt: string
  width: number
  height: number
}) {
  return (
    <figure className="my-6">
      <div className="rounded-xl overflow-hidden border border-gray-100 shadow-sm mx-auto">
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading="lazy"
          className="w-full h-auto"
        />
      </div>
    </figure>
  )
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2 pl-0">
      {items.map((point) => (
        <li key={point} className="flex items-start gap-3">
          <span className="mt-0.5 w-1.5 h-1.5 rounded-full bg-[#7C7BFF] flex-shrink-0" />
          <span>{point}</span>
        </li>
      ))}
    </ul>
  )
}

// Bullets with a bold lead-in sentence
function LeadBullets({ items }: { items: [string, string][] }) {
  return (
    <ul className="space-y-2 pl-0">
      {items.map(([lead, rest]) => (
        <li key={lead} className="flex items-start gap-3">
          <span className="mt-0.5 w-1.5 h-1.5 rounded-full bg-[#7C7BFF] flex-shrink-0" />
          <span>
            <strong className="text-gray-900">{lead}</strong> {rest}
          </span>
        </li>
      ))}
    </ul>
  )
}

export default function DataDrivenVisibilityPage() {
  return (
    <PostShell slug="data-driven-visibility">

      <div className="space-y-8 text-sm text-gray-600 leading-relaxed">
        <section className="space-y-3">
          <p>
            Some of Power BI&apos;s most-voted ideas aren&apos;t new visuals. They&apos;re
            behaviours.
          </p>
          <p>
            One of them: show or hide a visual based on the data. The idea on the Fabric Ideas
            board is literally titled &quot;Dynamic Visual Visibility via DAX Expression — Reduce
            Bookmark dependency.&quot;
          </p>
          <p>So I built it. Not in a report. In a Fabric App.</p>
          <p>This is the first of a small series: most-voted Power BI ideas, built.</p>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-semibold text-gray-900 mb-3">Why it&apos;s hard in a report</h2>
          <p>
            In a report, a visual is either visible or hidden. You can switch it with bookmarks,
            but a bookmark needs a click. It can&apos;t react to what the numbers say.
          </p>
          <p>
            So we build workarounds. A transparent shape, coloured by a measure. A measure that
            blanks a visual&apos;s content. A &quot;No issues&quot; text box layered on top.
          </p>
          <p>The visual never actually goes away. It just pretends.</p>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-semibold text-gray-900 mb-3">The rules</h2>
          <p>In my Flight Delay Atlas app, I added one page with three rules:</p>
          <Bullets
            items={[
              'On-time below 70% → a "Why late?" panel appears, with delay minutes by cause.',
              'Cancellations above 3% → a "Cancellations" panel appears.',
              'Fewer than 1,000 flights → an amber "Small sample — read with care" banner appears, and the route ranking disappears.',
            ]}
          />
          <p>
            Each threshold lives in one config object. The page shows a small footnote listing the
            rules, so nobody has to guess why a panel is there.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-semibold text-gray-900 mb-3">What it looks like</h2>
          <Figure
            src={`${IMG}/adaptive-view-all-dl-nk.gif`}
            alt="All flights, then DL, then NK: the page changes as the data does"
            {...SIZE.adaptiveGif}
          />
          <p>
            <strong className="text-gray-900">All flights:</strong> 74.8% on time, 1.74%
            cancelled, 1,851,282 flights. No extra panels. Just the route ranking.
          </p>
          <p>
            <strong className="text-gray-900">Delta (DL):</strong> 79.5% on time, 1.60% cancelled,
            276,342 flights. Still calm.
          </p>
          <p>
            <strong className="text-gray-900">Spirit (NK):</strong> 68.4% on time, 14.12%
            cancelled, 354 flights. All three rules fire at once.
          </p>
          <Figure
            src={`${IMG}/nk.jpg`}
            alt={'NK: the small-sample banner, "Why late?" and "Cancellations" all appear, and the route table is hidden'}
            {...SIZE.nk}
          />
        </section>

        <section>
          <blockquote className="border-l-4 border-[#7C7BFF] pl-4 my-5">
            <p className="text-gray-700 font-medium">
              A page that stays quiet when things are fine is a page people actually read when it
              speaks up.
            </p>
          </blockquote>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-semibold text-gray-900 mb-3">
            It surfaced a question I didn&apos;t ask
          </h2>
          <p>
            The Cancellations panel for NK showed something I hadn&apos;t noticed: all 50 of
            NK&apos;s cancellations fall in May.
          </p>
          <p>
            I didn&apos;t build a &quot;check this airline&apos;s months&quot; feature. The page
            only showed that chart because the cancel rate crossed 3%, and the chart did the rest.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-semibold text-gray-900 mb-3">My take</h2>
          <p>
            Fabric Apps don&apos;t replace reports. But they do solve some of the workarounds
            we&apos;ve lived with in Power BI for years. This was one of them.
          </p>
          <p>
            If you have Fabric Apps access at work, pick one of your own bookmark mazes and try it
            in an app. You might be surprised how little code it takes.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-semibold text-gray-900 mb-3">If you try it</h2>
          <p>
            The app was written entirely by an agent. That&apos;s fine, but it changes how you
            work:
          </p>
          <LeadBullets
            items={[
              [
                'Keep it in Git.',
                'Commit after every change. When the agent breaks something, and it will, rollback is one command.',
              ],
              [
                'Use a second agent to review the code.',
                'Not the one that wrote it. A fresh pair of eyes catches what the author keeps missing.',
              ],
              [
                'Do it systematically, not one-off.',
                'Same steps every time: build, review, test, deploy.',
              ],
              [
                'Test against an answer key.',
                'Pick a few numbers you know are right (mine was 74.8% on time) and check them after every change.',
              ],
              [
                'Keep the logic in the model.',
                'Let the semantic model do the maths; the app just shows it. That way every report and app agrees.',
              ],
              [
                'Put the rules in one place.',
                'My thresholds live in one config object, so changing 70% to 75% is one line, not a hunt.',
              ],
            ]}
          />
        </section>

        <section>
          <h2 className="text-base font-semibold text-gray-900 mb-3">What I take from this</h2>
          <Bullets
            items={[
              'Some of the most-voted Power BI ideas are already possible today, just not in a report.',
              'Show the rules on the page, so people know why a panel appeared.',
            ]}
          />
        </section>
      </div>
    </PostShell>
  )
}
