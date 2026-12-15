import PostShell from '@/components/PostShell'

const TITLE = 'Same 1.85M Rows, 276 Files Instead of 9. My Query Got 10x Slower.'
const DESCRIPTION =
  'I loaded the same flights data once, then again day by day like a real pipeline. Same rows, 276 files instead of 9, and a query about 10x slower. One command fixed it.'

export const metadata = {
  title: `${TITLE} — karthikbi.dev`,
  description: DESCRIPTION,
  authors: [{ name: 'Karthik Pandy' }],
  alternates: {
    canonical: 'https://karthikbi.dev/small-files-daily-loads/',
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: 'https://karthikbi.dev/small-files-daily-loads/',
    siteName: 'karthikbi.dev',
    type: 'article',
    publishedTime: '2026-12-14',
    authors: ['Karthik Pandy'],
  },
  twitter: {
    card: 'summary',
    title: TITLE,
    description: DESCRIPTION,
  },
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

const ROWS: [string, string, string, string][] = [
  ['Loaded once', '9', '15.0 MB', '~0.65–0.97 s'],
  ['Loaded daily (92 appends)', '276', '27.1 MB', '~6.9–8.1 s'],
  ['Daily, after OPTIMIZE', '1', '13.0 MB', '~0.65–0.82 s'],
]

export default function SmallFilesDailyLoadsPage() {
  return (
    <PostShell slug="small-files-daily-loads">

      <div className="space-y-8 text-sm text-gray-600 leading-relaxed">
        <section className="space-y-3">
          <p>
            &quot;Fabric is slow&quot; comes up a lot. Often the answer isn&apos;t the engine.
            It&apos;s the files underneath.
          </p>
          <p>I wanted to see it on my own data.</p>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-semibold text-gray-900 mb-3">My tables were fine</h2>
          <p>First I checked the two tables in my lakehouse.</p>
          <Bullets
            items={[
              'Flights: 1,851,282 rows in 9 files, about 15 MB.',
              'Contoso online sales: 18 files, about 116 MB.',
            ]}
          />
          <p>
            Both were created in one go, with a single CREATE TABLE AS SELECT. No small-file
            problem at all.
          </p>
          <p>
            That was the first lesson. Small files don&apos;t come from how much data you have.
            They come from how often you write it.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-semibold text-gray-900 mb-3">So I replayed a daily pipeline</h2>
          <p>Most real tables aren&apos;t loaded once. They&apos;re loaded every day.</p>
          <p>
            So I took the same flights data and loaded it into a new table one day at a time: 92
            days, 92 appends, the way a daily pipeline would over three months.
          </p>
          <p>Same rows. Different history.</p>
          <table>
            <thead>
              <tr>
                <th></th>
                <th>Files</th>
                <th>Size</th>
                <th>Query (warm)</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map(([label, files, size, query]) => (
                <tr key={label}>
                  <td>{label}</td>
                  <td>{files}</td>
                  <td>{size}</td>
                  <td>{query}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p>
            The daily table had 30 times more files, was 80% bigger, and the same simple query
            took about 10 times longer.
          </p>
        </section>

        <section>
          <blockquote className="border-l-4 border-[#7C7BFF] pl-4 my-5">
            <p className="text-gray-700 font-medium">
              Same data. Same rows. The only difference was how often it was written.
            </p>
          </blockquote>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-semibold text-gray-900 mb-3">One command fixed it</h2>
          <p>
            OPTIMIZE with V-Order compacted the 276 files into one. The table shrank to 13 MB,
            smaller than the one-shot load, and the query went back to under a second.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-semibold text-gray-900 mb-3">Two things that tripped me up</h2>
          <p>
            The first time I timed the optimized table, it took 2.19 seconds. I nearly wrote that
            one big file was slower than nine small ones. It wasn&apos;t. That was warm-up. Run it
            three times and it matched the original.
          </p>
          <p>
            The first time I timed the 276-file version was a cold run too. To retest it fairly
            after OPTIMIZE, I used Delta time travel to query the version just before compaction.
            Warm, it was still 7 to 8 seconds.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-semibold text-gray-900 mb-3">If you try it</h2>
          <p>Checking takes seconds:</p>
          <pre className="p-4">
            <code>{`DESCRIBE DETAIL your_table
DESCRIBE HISTORY your_table`}</code>
          </pre>
          <p>
            If the history shows lots of small appends and the file count keeps climbing, schedule
            an OPTIMIZE, weekly or after your loads.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-semibold text-gray-900 mb-3">Caveats</h2>
          <Bullets
            items={[
              "One table, one query, Spark on a small F2 capacity. I didn't measure Direct Lake reports here.",
              "The old 276 files are still in storage until a VACUUM, which I deliberately didn't run.",
              '1.85 million rows is small. On bigger tables, the gap only gets wider.',
            ]}
          />
        </section>

        <section>
          <h2 className="text-base font-semibold text-gray-900 mb-3">What I take from this</h2>
          <Bullets
            items={[
              'Small files come from how often you write, not how much.',
              'If you load daily, plan for compaction from day one.',
              'Always time things more than once. My first numbers told the wrong story.',
            ]}
          />
        </section>
      </div>
    </PostShell>
  )
}
