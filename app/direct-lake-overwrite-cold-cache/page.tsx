import PostShell from '@/components/PostShell'

const TITLE = 'Same Data, Same Refresh. Overwrite Made My Model Forget Everything.'
const DESCRIPTION =
  'Append kept my Direct Lake model warm. Overwriting identical data wiped it. One small query after the refresh brought it back.'

export const metadata = {
  title: `${TITLE} — karthikbi.dev`,
  description: DESCRIPTION,
  authors: [{ name: 'Karthik Pandy' }],
  alternates: {
    canonical: 'https://karthikbi.dev/direct-lake-overwrite-cold-cache/',
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: 'https://karthikbi.dev/direct-lake-overwrite-cold-cache/',
    siteName: 'karthikbi.dev',
    type: 'article',
    publishedTime: '2026-12-22',
    authors: ['Karthik Pandy'],
  },
  twitter: {
    card: 'summary',
    title: TITLE,
    description: DESCRIPTION,
  },
}

function Bullets({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="space-y-2 pl-0">
      {items.map((point, i) => (
        <li key={i} className="flex items-start gap-3">
          <span className="mt-0.5 w-1.5 h-1.5 rounded-full bg-[#7C7BFF] flex-shrink-0" />
          <span>{point}</span>
        </li>
      ))}
    </ul>
  )
}

const ROWS: [string, string, string][] = [
  ['Fully cold', '21', '0.35 s'],
  ['Refresh, no data change', '66', '0.15 s'],
  ['Append one day (21,285 rows) + refresh', '69', '0.19 s'],
  ['Overwrite with the same data + refresh', '20', '0.51 s'],
  ['Overwrite + refresh + one warm-up query', '60', '0.14 s'],
]

const WARMUP = `import sempy.fabric as fabric

fabric.evaluate_dax("BTS Flights", """
EVALUATE
ROW(
    "airlines", COUNTROWS(VALUES('flights'[Airline])),
    "flights", [Flights],
    "ontime", [On-Time %],
    "cancel", [Cancel %],
    "delay", [Avg Arr Delay]
)
""", workspace="karthikbi-dev")`

export default function DirectLakeOverwriteColdCachePage() {
  return (
    <PostShell slug="direct-lake-overwrite-cold-cache">

      <div className="space-y-8 text-sm text-gray-600 leading-relaxed">
        <section className="space-y-3">
          <p>The refresh succeeded. The row count matched. The data was identical.</p>
          <p>The first query after it was still the slowest of the night.</p>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-semibold text-gray-900 mb-3">The scenario</h2>
          <p>
            A notebook reloads a fact table every night. The semantic model refreshes. Next
            morning, the first person to open the report waits. Everyone after them is fast.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-semibold text-gray-900 mb-3">How Direct Lake remembers</h2>
          <p>
            A Direct Lake model loads a column into memory the first time a query needs it. The
            column stays there.
          </p>
          <p>
            On refresh, the model reads the Delta log and drops only what changed. Unchanged data
            stays in memory.
          </p>
          <p>So the question is: what counts as changed?</p>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-semibold text-gray-900 mb-3">What I tested</h2>
          <p>
            My flights model on an F2 capacity: 1,851,282 rows. Same query every time: airline
            plus four measures.
          </p>
          <p>
            After each step I counted how many column segments were in memory (
            <code>INFO.STORAGETABLECOLUMNSEGMENTS()</code>) and timed the first query from a
            notebook.
          </p>
          <table>
            <thead>
              <tr>
                <th>Scenario</th>
                <th>Segments in memory after refresh</th>
                <th>First query</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map(([scenario, segments, query]) => (
                <tr key={scenario}>
                  <td>{scenario}</td>
                  <td>{segments}</td>
                  <td>{query}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-semibold text-gray-900 mb-3">What it shows</h2>
          <p>
            <strong className="text-gray-900">A refresh on its own no longer resets the model.</strong>{' '}
            No data change, nothing dropped.
          </p>
          <p>
            <strong className="text-gray-900">Append keeps memory.</strong> The new day loaded.
            Everything else stayed.
          </p>
          <p>
            <strong className="text-gray-900">Overwrite wipes it.</strong> Same 1,851,282 rows,
            same values. The model still forgot the whole table, because every file was new. The
            first query was slower than a fully cold start.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-semibold text-gray-900 mb-3">
            The fix: warm it before your users do
          </h2>
          <p>
            Run one small query right after the refresh, touching the columns your first page
            uses:
          </p>
          <pre className="p-4">
            <code>{WARMUP}</code>
          </pre>
          <p>
            It took 0.42 s. Segments in memory went from 20 back to 60. The next query, the one a
            user would run, took 0.14 s.
          </p>
          <p>
            Put it in the pipeline, right after the refresh step. The pipeline pays the cold cost,
            not your first user.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-semibold text-gray-900 mb-3">
            At scale it&apos;s a spike, not one slow user
          </h2>
          <p>
            On 1.85M rows this is fractions of a second. On a large model the cold load takes
            longer, and it isn&apos;t one person who hits it.
          </p>
          <p>
            Everyone who opens the report, or whose open report re-queries, right after the refresh
            lands hits the same cold columns at the same time. That&apos;s a spike on the capacity
            and a wave of slow first pages.
          </p>
          <p>
            Warm the model before they get there. And where you can, append instead of overwrite,
            so there&apos;s less to warm.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-gray-900 mb-3">If you try it</h2>
          <Bullets
            items={[
              <>
                To get a truly cold model for testing, a normal refresh isn&apos;t enough anymore.
                Run a <code>clearValues</code> refresh followed by a <code>full</code> refresh. I
                learned that from{' '}
                <a
                  href="https://blog.crossjoin.co.uk/2025/08/31/performance-testing-power-bi-direct-lake-models-revisited-ensuring-worst-case-performance/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-signal underline hover:no-underline"
                >
                  Chris Webb&apos;s post on Direct Lake performance testing
                </a>
                .
              </>,
              <>
                Use <code>INFO.STORAGETABLECOLUMNSEGMENTS()</code> to see what&apos;s in memory.
                The timings tell you something is slow. The segment count tells you why.
              </>,
              <>Warm the columns your first page uses, not the whole model.</>,
              <>
                Test on a copy, or note the table version first. I put mine back with{' '}
                <code>RESTORE TABLE ... TO VERSION AS OF</code>.
              </>,
            ]}
          />
        </section>
      </div>
    </PostShell>
  )
}
