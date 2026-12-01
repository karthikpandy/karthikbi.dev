import Image from 'next/image'
import PostShell from '@/components/PostShell'

const IMG = '/blog/card-trend-vs-kpi'

const TITLE = 'The KPI Said 76.7%. The New Card Said 74.8%. Both Were Right.'
const DESCRIPTION =
  "Power BI's card visual now draws its own trend. I put it next to the KPI visual on 1,851,282 flights — same data, two different big numbers. Here's why."
const OG_ALT =
  'KPI visual showing 76.7% next to a card with trend showing 74.8%, a shape map card, and one card per airline'

// Pixel sizes of the images in public/blog/card-trend-vs-kpi/
const SIZE = {
  julyCompare: { width: 554, height: 295 },
  trendsPage: { width: 1211, height: 715 },
}

export const metadata = {
  title: `${TITLE} — karthikbi.dev`,
  description: DESCRIPTION,
  authors: [{ name: 'Karthik Pandy' }],
  alternates: {
    canonical: 'https://karthikbi.dev/card-trend-vs-kpi/',
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: 'https://karthikbi.dev/card-trend-vs-kpi/',
    siteName: 'karthikbi.dev',
    type: 'article',
    publishedTime: '2026-11-30',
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

export default function CardTrendVsKpiPage() {
  return (
    <PostShell slug="card-trend-vs-kpi">

      <div className="space-y-8 text-sm text-gray-600 leading-relaxed">
        <section className="space-y-3">
          <p>
            The November Power BI update gave the card visual a new trick: it can draw its own
            trend.
          </p>
          <p>
            For years, I faked this. A card on top, a line chart underneath, the backgrounds set to
            transparent, and everything nudged pixel by pixel until it looked like one visual. Then
            someone resized the page, and it fell apart.
          </p>
          <p>
            Now you drop a field into the card&apos;s new Trend axis well, and it draws a line,
            column, bar or even a shape map under the number. One visual.
          </p>
          <p>So I added one to my flights report. Then I put the old KPI visual right next to it.</p>
          <p>Same measure. Same trend axis. Same 1,851,282 flights.</p>
          <p>Two different big numbers.</p>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-semibold text-gray-900 mb-3">The test</h2>
          <p>Both visuals: On-Time %, with FlightDate as the trend.</p>
          <Bullets items={['KPI visual: 76.7%', 'Card with trend: 74.8%']} />
          <p>
            74.8% is the right answer for May to July. I know, because it&apos;s the number my
            answer key has used for weeks.
          </p>
          <p>So where did 76.7% come from?</p>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-semibold text-gray-900 mb-3">Why they disagree</h2>
          <p>
            The KPI visual&apos;s big number is the last point on its trend axis. Here, that&apos;s
            31 July. One day.
          </p>
          <p>The card&apos;s big number is the measure for everything in the current filter. All three months.</p>
          <p>
            The July slicer made it obvious. With only July selected, the card dropped to about
            72%, July&apos;s actual on-time rate. The KPI didn&apos;t move, because its last day was
            still 31 July.
          </p>
          <Figure
            src={`${IMG}/july-compare.png`}
            alt="With July selected: the KPI still shows the last day, the card shows July as a whole (taken before I fixed the % formatting)"
            {...SIZE.julyCompare}
          />
        </section>

        <section>
          <blockquote className="border-l-4 border-[#7C7BFF] pl-4 my-5">
            <p className="text-gray-700 font-medium">
              Two visuals, same data, different questions. The KPI answers &quot;where are we
              now?&quot; The card answers &quot;where are we overall?&quot;
            </p>
          </blockquote>
        </section>

        <section className="space-y-3">
          <p>
            Neither one is wrong. But put them on the same page without a label, and someone will
            ask which number is real.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-semibold text-gray-900 mb-3">
            One card, thirteen scorecards
          </h2>
          <p>
            The part I liked most: put Airline in the card&apos;s Categories well, and the card
            repeats once per airline, each with its own trend.
          </p>
          <p>One visual. Thirteen mini scorecards.</p>
          <p>
            It also exposed something straight away. NK&apos;s card is nearly empty. That&apos;s
            the airline with only 354 flights, the same one my data agent called &quot;the
            worst&quot; last week. A trend line makes a small sample impossible to miss.
          </p>
          <p>
            It even does maps. Average arrival delay, with a shape map of origin states under the
            number. Same card visual.
          </p>
          <Figure
            src={`${IMG}/trends-page.png`}
            alt="KPI vs card, the shape map card, and one card per airline"
            {...SIZE.trendsPage}
          />
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-semibold text-gray-900 mb-3">The detour</h2>
          <p>My first screenshots showed 0.75 instead of 75%.</p>
          <p>
            The measures in my model had no percentage format. A live-connected report can&apos;t
            fix that, so I changed the format strings in the semantic model itself. Every visual on
            every report picked it up.
          </p>
          <p>
            That&apos;s the third time this model&apos;s formatting has caught me. It&apos;s fixed
            at the source now.
          </p>
          <p>About an hour in total, including that fix.</p>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-semibold text-gray-900 mb-3">Caveats</h2>
          <Bullets
            items={[
              'The card trend is a preview feature in the November 2026 update. Details may change.',
              'One model, one report page, one evening.',
              'Small cards squash axis labels. Give them room, or hide the axis.',
            ]}
          />
        </section>

        <section>
          <h2 className="text-base font-semibold text-gray-900 mb-3">What I take from this</h2>
          <Bullets
            items={[
              'Know which number a visual shows. The KPI shows the latest point; the card shows the whole selection.',
              'Label it on the page. "As of 31 July" or "May to July" saves a meeting.',
              'Categories turn one card into a scorecard per group, and sparse data shows up immediately.',
              'Fix formatting in the model, not the visual. Every report inherits it.',
              'No more stacking a transparent card on a chart. If your report has that trick, this is the replacement.',
            ]}
          />
        </section>
      </div>
    </PostShell>
  )
}
