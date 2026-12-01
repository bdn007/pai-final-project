import {useMemo, useState} from 'react';

const board = [
  'GO',
  'Mediterranean Avenue',
  'Community Chest',
  'Baltic Avenue',
  'Income Tax',
  'Reading Railroad',
  'Oriental Avenue',
  'Chance',
  'Vermont Avenue',
  'Connecticut Avenue',
  'Jail',
  'St. Charles Place',
  'Electric Company',
  'States Avenue',
  'Virginia Avenue',
  'Pennsylvania Railroad',
  'St. James Place',
  'Community Chest',
  'Tennessee Avenue',
  'New York Avenue',
  'Free Parking',
  'Kentucky Avenue',
  'Chance',
  'Indiana Avenue',
  'Illinois Avenue',
  'B&O Railroad',
  'Atlantic Avenue',
  'Ventnor Avenue',
  'Water Works',
  'Marvin Gardens',
  'Go to Jail',
  'Pacific Avenue',
  'North Carolina Avenue',
  'Community Chest',
  'Pennsylvania Avenue',
  'Short Line',
  'Chance',
  'Park Place',
  'Luxury Tax',
  'Boardwalk',
];

const propertyNames = new Set([
  'Mediterranean Avenue',
  'Baltic Avenue',
  'Oriental Avenue',
  'Vermont Avenue',
  'Connecticut Avenue',
  'St. Charles Place',
  'States Avenue',
  'Virginia Avenue',
  'St. James Place',
  'Tennessee Avenue',
  'New York Avenue',
  'Kentucky Avenue',
  'Indiana Avenue',
  'Illinois Avenue',
  'Atlantic Avenue',
  'Ventnor Avenue',
  'Marvin Gardens',
  'Pacific Avenue',
  'North Carolina Avenue',
  'Pennsylvania Avenue',
  'Park Place',
  'Boardwalk',
  'Reading Railroad',
  'Pennsylvania Railroad',
  'B&O Railroad',
  'Short Line',
  'Electric Company',
  'Water Works',
]);

const propertyColors: Record<number, string> = {
  1: '#8b5a2b',
  3: '#8b5a2b',
  6: '#87ceeb',
  8: '#87ceeb',
  9: '#87ceeb',
  11: '#ba55d3',
  13: '#ba55d3',
  14: '#ba55d3',
  16: '#f28c28',
  18: '#f28c28',
  19: '#f28c28',
  21: '#e53935',
  23: '#e53935',
  24: '#e53935',
  26: '#f1c40f',
  27: '#f1c40f',
  29: '#f1c40f',
  31: '#2e8b57',
  32: '#2e8b57',
  34: '#2e8b57',
  37: '#4169e1',
  39: '#4169e1',
};

const boardDisplayNames: Record<number, string> = {
  1: 'Medi\u00ADter\u00ADra\u00ADnean Avenue',
  2: 'Com\u00ADmun\u00ADity Chest',
  5: 'Read\u00ADing Railroad',
  6: 'Ori\u00ADent\u00ADal Avenue',
  9: 'Con\u00ADnect\u00ADi\u00ADcut Avenue',
  15: 'Penn\u00ADsyl\u00ADva\u00ADnia Railroad',
  17: 'Com\u00ADmun\u00ADity Chest',
  21: 'Ken\u00ADtucky Avenue',
  23: 'In\u00ADdi\u00ADana Avenue',
  24: 'Illi\u00ADnois Avenue',
  26: 'At\u00ADlan\u00ADtic Avenue',
  27: 'Vent\u00ADnor Avenue',
  29: 'Mar\u00ADvin Gardens',
  33: 'Com\u00ADmun\u00ADity Chest',
  34: 'Penn\u00ADsyl\u00ADva\u00ADnia Avenue',
};

type Landing = {square: number; name: string};

function boardPosition(square: number) {
  if (square === 0) return {gridRow: '12 / span 2', gridColumn: '12 / span 2'};
  if (square <= 9) return {gridRow: '12 / span 2', gridColumn: `${12 - square} / span 1`};
  if (square === 10) return {gridRow: '12 / span 2', gridColumn: '1 / span 2'};
  if (square <= 19) return {gridRow: `${22 - square} / span 1`, gridColumn: '1 / span 2'};
  if (square === 20) return {gridRow: '1 / span 2', gridColumn: '1 / span 2'};
  if (square <= 29) return {gridRow: '1 / span 2', gridColumn: `${square - 18} / span 1`};
  if (square === 30) return {gridRow: '1 / span 2', gridColumn: '12 / span 2'};
  return {gridRow: `${square - 28} / span 1`, gridColumn: '12 / span 2'};
}

function randomGenerator(seed: number) {
  let state = seed >>> 0;
  return () => {
    state += 0x6d2b79f5;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

function dice(random: () => number) {
  return [1 + Math.floor(random() * 6), 1 + Math.floor(random() * 6)] as const;
}

function resolveCard(square: number, random: () => number) {
  if (square === 30) return 10;
  if (square === 7 || square === 22 || square === 36) {
    const card = Math.floor(random() * 16);
    if (card === 0) return 0;
    if (card === 1) return 24;
    if (card === 2) return 11;
    if (card === 3) {
      if (square < 15) return 5;
      if (square < 25) return 15;
      if (square < 35) return 25;
      return 35;
    }
    if (card === 4) return square < 28 ? 12 : 28;
    if (card === 5) return (square - 3 + 40) % 40;
    if (card === 6) return 10;
  }
  if (square === 2 || square === 17 || square === 33) {
    const card = Math.floor(random() * 16);
    if (card === 0) return 0;
    if (card === 1) return 10;
  }
  return square;
}

function simulateLandings(): Landing[] {
  const random = randomGenerator(2026);
  const landings: Landing[] = [];
  let square = 0;
  let consecutiveDoubles = 0;

  while (landings.length < 500000) {
    const [dieA, dieB] = dice(random);
    const isDouble = dieA === dieB;
    consecutiveDoubles = isDouble ? consecutiveDoubles + 1 : 0;

    if (consecutiveDoubles === 3) {
      square = 10;
      consecutiveDoubles = 0;
      landings.push({square, name: board[square]});
      continue;
    }

    square = (square + dieA + dieB) % 40;
    square = resolveCard(square, random);
    landings.push({square, name: board[square]});
  }

  return landings;
}

function countProperties(landings: Landing[]) {
  const counts = new Map<string, number>();
  landings.forEach(landing => {
    if (propertyNames.has(landing.name)) {
      counts.set(landing.name, (counts.get(landing.name) ?? 0) + 1);
    }
  });
  return [...counts.entries()].sort((a, b) => b[1] - a[1]);
}

export default function App() {
  const allLandings = useMemo(simulateLandings, []);
  const training = useMemo(() => allLandings.slice(0, 400000), [allLandings]);
  const trainingCounts = useMemo(() => countProperties(training), [training]);
  const trainingPropertyLandings = useMemo(
    () => training.filter(landing => propertyNames.has(landing.name)).length,
    [training],
  );
  const positionCounts = useMemo(() => {
    const counts = Array.from({length: board.length}, () => 0);
    training.forEach(landing => {
      counts[landing.square] += 1;
    });
    return counts;
  }, [training]);
  const [testOpen, setTestOpen] = useState(false);
  const test = useMemo(() => (testOpen ? allLandings.slice(400000) : []), [allLandings, testOpen]);
  const testCounts = useMemo(() => countProperties(test), [test]);

  const testPropertyLandings = test.filter(landing => propertyNames.has(landing.name)).length;
  const trainingProportion = new Map(
    trainingCounts.map(([name, count]) => [name, count / trainingPropertyLandings]),
  );
  const testScore = testOpen
    ? test
        .filter(landing => propertyNames.has(landing.name))
        .reduce((sum, landing) => {
          const probability = trainingProportion.get(landing.name) ?? 0;
          return probability > 0 ? sum + Math.log10(probability) : sum - 20;
        }, 0)
    : null;

  return (
    <main style={{fontFamily: 'system-ui, sans-serif', fontSize: 18, maxWidth: 1040, margin: '24px auto', padding: 16}}>
      <h1 style={{fontSize: 30, marginBottom: 0}}>Which Monopoly properties are landed on most often?</h1>
      <p style={{fontSize: 16, fontStyle: 'italic', marginTop: 0}}>
        Old Camel&apos;s Final Project for the{' '}
        <a href="https://pai.stanford.edu/pai1/studenthome">Probability for AI course</a>
      </p>
      <p style={{fontSize: 16, marginTop: 0}}>November 2026</p>

      <section>
        <h2>Before the data</h2>
        <p>
          <strong>Student prediction:</strong> The{' '}
          <span style={{color: '#c2410c', fontWeight: 700}}>orange</span> and{' '}
          <span style={{color: '#b91c1c', fontWeight: 700}}>red</span> properties are landed on most often.
        </p>
      </section>

      <section aria-labelledby="board-heading">
        <h2 id="board-heading">The 40-space board</h2>
        <p>Each square shows its share of the 400,000 training landings. Colored bands identify property groups.</p>
        <div style={{maxWidth: 1008, overflowX: 'auto'}}>
          <div
            role="group"
            aria-label="Monopoly board showing the average simulated landing share for all 40 spaces in the training data."
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(13, minmax(0, 1fr))',
              gridTemplateRows: 'repeat(13, minmax(0, 1fr))',
              width: '100%',
              minWidth: 780,
              maxWidth: 1008,
              aspectRatio: '1 / 1',
              background: '#263449',
              border: '3px solid #263449',
              borderRadius: 12,
              gap: 2,
              padding: 2,
              boxSizing: 'border-box',
            }}
          >
            <div
              style={{
                gridRow: '3 / span 9',
                gridColumn: '3 / span 9',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                gap: 14,
                padding: 20,
                background: '#f5f2e7',
                color: '#253249',
                textAlign: 'center',
              }}
            >
              <span style={{fontSize: 16, fontWeight: 700, letterSpacing: 1}}>400,000 TRAINING LANDINGS</span>
              <strong style={{fontSize: 30, letterSpacing: 2}}>MONOPOLY</strong>
              <span style={{fontSize: 16}}>Share of training landings by space</span>
              <div style={{background: '#fff', border: '1px solid #c6c8c0', borderRadius: 8, padding: 12}}>
                <span style={{display: 'block', fontSize: 16, fontWeight: 700}}>TOP PROPERTY</span>
                <strong style={{fontSize: 18}}>
                  {trainingCounts[0]?.[0]} — {((trainingCounts[0]?.[1] / training.length) * 100).toFixed(2)}%
                </strong>
              </div>
              <span style={{fontSize: 16}}>Pale spaces are special squares; colored bands mark property groups.</span>
            </div>
            {board.map((name, square) => (
              <div
                key={square}
                role="group"
                aria-label={`${name}: ${((positionCounts[square] / training.length) * 100).toFixed(2)}% of training landings`}
                style={{
                  ...boardPosition(square),
                  position: 'relative',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  alignItems: 'center',
                  gap: 4,
                  textAlign: 'center',
                  background: [0, 10, 20, 30].includes(square) ? '#e9edf6' : '#fff',
                  color: '#263449',
                  border: '1px solid #263449',
                  fontSize: 16,
                  lineHeight: 1.15,
                  minWidth: 0,
                  padding: 5,
                }}
              >
                {propertyColors[square] && (
                  <span
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      background: propertyColors[square],
                      ...(square < 10
                        ? {top: 0, left: 0, right: 0, height: 10}
                        : square < 20
                          ? {top: 0, right: 0, bottom: 0, width: 10}
                          : square < 30
                            ? {bottom: 0, left: 0, right: 0, height: 10}
                            : {top: 0, left: 0, bottom: 0, width: 10}),
                    }}
                  />
                )}
                <strong style={{minWidth: 0, hyphens: 'manual', overflowWrap: 'break-word', wordBreak: 'normal'}}>
                  {boardDisplayNames[square] ?? name}
                </strong>
                <span>{((positionCounts[square] / training.length) * 100).toFixed(2)}%</span>
              </div>
            ))}
          </div>
        </div>
        <p style={{fontSize: 16}}>
          Board layout adapted as a schematic from the{' '}
          <a href="https://en.wikipedia.org/wiki/Template:Monopoly_board_detail">
            Wikipedia Monopoly board template
          </a>
          . It is not a scan of a physical game board.
        </p>
      </section>

      <section>
        <h2>Model story</h2>
        <p>
          A Markov chain describes the game. The next position depends on the current
          position, the two dice, and the number of consecutive doubles. A third double sends the player to Jail.
          Community Chest, Chance, and the &quot;Go to Jail&quot; rules can also change the position.
        </p>
        <p>
          <strong>Parameters:</strong> The training frequencies estimated for each property. A Markov chain keeps track
          of the current square, so consecutive positions are not assumed to be independent.
        </p>
      </section>

      <section>
        <h2>Why use a Markov model instead of a binomial model?</h2>
        <p>
          A <strong>Markov model</strong> describes a sequence of positions. At each turn, it uses the current square and
          the dice result to choose the next square. The probability of moving to a property therefore changes with
          the current position. This model also keeps track of consecutive doubles, so a third double moves the player
          to Jail.
        </p>
        <p>
          A <strong>binomial model</strong> would ask a much simpler question for a chosen property: did a landing occur
          (yes or no), as in repeated independent trials with one fixed probability. That is not well suited to a full
          Monopoly sequence because consecutive landings are not independent. A player cannot land on a property without
          first being at a previous square, and Jail, Chance, Community Chest, and extra turns change the next position.
          Binomial could describe the count of landings on one property after the data are collected, but it cannot
          recreate the movement story by itself.
        </p>
      </section>

      <section>
        <h2>Simulated data and locked test set</h2>
        <p>
          We ran 500,000 simulated landings using two fair six-sided dice and fixed Monopoly-style movement rules.
          We use 400,000 landings for training and lock away 100,000 landings for testing.
        </p>
      </section>

      <section aria-labelledby="training-heading">
        <h2 id="training-heading">Training results: top 10 properties</h2>
        <div style={{overflowX: 'auto'}}>
          <table
            style={{width: '100%', maxWidth: 760, margin: '0 auto', borderCollapse: 'collapse', textAlign: 'left'}}
          >
            <caption style={{textAlign: 'left', padding: '8px 0'}}>
              Top properties in 400,000 training landings; percentages are of all training landings.
            </caption>
            <thead>
              <tr>
                <th scope="col" style={{border: '1px solid #263449', padding: 10}}>Rank</th>
                <th scope="col" style={{border: '1px solid #263449', padding: 10}}>Property name</th>
                <th
                  scope="col"
                  style={{border: '1px solid #263449', padding: 10, width: 200, whiteSpace: 'nowrap'}}
                >
                  Number of landings
                </th>
                <th scope="col" style={{border: '1px solid #263449', padding: 10, textAlign: 'right'}}>%</th>
              </tr>
            </thead>
            <tbody>
              {trainingCounts.slice(0, 10).map(([name, count], index) => (
                <tr key={name}>
                  <td style={{border: '1px solid #263449', padding: 10, textAlign: 'right'}}>{index + 1}</td>
                  <td style={{border: '1px solid #263449', padding: 10}}>{name}</td>
                  <td style={{border: '1px solid #263449', padding: 10, textAlign: 'right'}}>{count}</td>
                  <td style={{border: '1px solid #263449', padding: 10, textAlign: 'right'}}>
                    {((count / training.length) * 100).toFixed(2)}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="test-heading">
        <h2 id="test-heading">Locked test set</h2>
        {!testOpen ? (
          <>
            <p>The 100,000-test landing set is hidden until you open it once.</p>
            <button
              type="button"
              onClick={() => setTestOpen(true)}
              style={{fontSize: 18, padding: '10px 16px', cursor: 'pointer'}}
            >
              Open the locked test set
            </button>
          </>
        ) : (
          <>
            <p>
              <strong>Test set opened.</strong> Here are the 10 most frequent properties in the 100,000 simulated test
              landings.
            </p>
            <div style={{overflowX: 'auto'}}>
              <table
                style={{width: '100%', maxWidth: 760, margin: '0 auto', borderCollapse: 'collapse', textAlign: 'left'}}
              >
                <caption style={{textAlign: 'left', padding: '8px 0'}}>
                  Top properties in 100,000 test landings; percentages are of all test landings.
                </caption>
                <thead>
                  <tr>
                    <th scope="col" style={{border: '1px solid #263449', padding: 10}}>Rank</th>
                    <th scope="col" style={{border: '1px solid #263449', padding: 10}}>Property name</th>
                    <th
                      scope="col"
                      style={{border: '1px solid #263449', padding: 10, width: 200, whiteSpace: 'nowrap'}}
                    >
                      Number of landings
                    </th>
                    <th scope="col" style={{border: '1px solid #263449', padding: 10, textAlign: 'right'}}>%</th>
                  </tr>
                </thead>
                <tbody>
                  {testCounts.slice(0, 10).map(([name, count], index) => (
                    <tr key={name}>
                      <td style={{border: '1px solid #263449', padding: 10, textAlign: 'right'}}>{index + 1}</td>
                      <td style={{border: '1px solid #263449', padding: 10}}>{name}</td>
                      <td style={{border: '1px solid #263449', padding: 10, textAlign: 'right'}}>{count}</td>
                      <td style={{border: '1px solid #263449', padding: 10, textAlign: 'right'}}>
                        {((count / test.length) * 100).toFixed(2)}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              <strong>Score:</strong> {testScore?.toFixed(2)} log10 likelihood. Score means log10 likelihood, and higher
              is better.
            </p>
          </>
        )}
      </section>

      <p style={{fontSize: 16}}>
        Data: 500,000 simulated landings generated from the same seeded Markov simulation. This is simulated data, not
        data from real Monopoly games.
      </p>
      <p style={{fontSize: 16}}>
        Rules reference:{' '}
        <a href="https://www.hasbro.com/common/instruct/monins.pdf">Hasbro Monopoly rules PDF</a>.
      </p>
    </main>
  );
}
