// Widget metadata: one entry per interactive tool. Captions state what to
// notice; `breaks` is the mandatory "what breaks this" note; `testedAgainst`
// names the analytical result the widget's model is pinned to in
// scripts/tests/. Components are imported explicitly where used (session MDX
// and src/pages/widgets.astro) — this file is metadata only.

export type WidgetStatus = 'planned' | 'built';

export interface WidgetEntry {
  slug: string;
  title: string;
  caption: string; // one sentence: what to notice
  breaks: string; // what breaks this
  sessions: number[]; // sessions that embed it
  rank: number; // build priority from the plan (1 = highest teaching value)
  status: WidgetStatus;
  testedAgainst: string;
}

export const WIDGETS: WidgetEntry[] = [
  {
    slug: 'pseudoreplication',
    title: 'Pseudoreplication demo',
    caption:
      'The same dataset analysed twice: treat every cell as n and the effect is significant; treat animals as n and it is not.',
    breaks:
      'If the between-animal variance were truly zero, the two analyses would agree — the demo depends on animals differing, which they always do.',
    sessions: [2],
    rank: 1,
    status: 'planned',
    testedAgainst:
      'Welch t-test p-values validated against known distributions; hierarchical simulation checked against the analytical intraclass-correlation inflation of type I error.',
  },
  {
    slug: 'stochastic-expression',
    title: 'Stochastic gene expression',
    caption:
      'Burst size and burst frequency shape the whole population histogram; the mean (single line) can sit where almost no cell is.',
    breaks:
      'The two-state model assumes bursts are instantaneous relative to mRNA lifetime; slow promoter switching breaks the negative-binomial limit.',
    sessions: [6],
    rank: 2,
    status: 'planned',
    testedAgainst:
      'Gillespie simulation of the bursty birth–death process against the analytical negative-binomial steady state (mean b·f/γ, Fano factor 1+b).',
  },
  {
    slug: 'bistability-phase-plane',
    title: 'Bistability phase plane',
    caption:
      'Two basins of attraction: where a trajectory ends depends only on which side of the separatrix it starts.',
    breaks:
      'Add strong noise and states hop between basins — the deterministic phase plane says nothing about switching rates.',
    sessions: [4],
    rank: 3,
    status: 'planned',
    testedAgainst:
      'Toggle-switch fixed points located by the widget match the roots of u(1+u^n)=α; RK4 trajectories conserve the analytical solution of the linearised system near fixed points.',
  },
  {
    slug: 'proofreading-cascade',
    title: 'Kinetic proofreading cascade',
    caption:
      'Each added proofreading step multiplies discrimination — and the energy bill and delay climb with it.',
    breaks:
      'The error rate formula assumes strong irreversibility of each step; let the discard steps equilibrate and the advantage collapses to the Hopfield single-step bound.',
    sessions: [7],
    rank: 4,
    status: 'planned',
    testedAgainst:
      'Error fraction for n steps against the analytical (k_off,wrong/k_off,right)^(n+1)-style bound from Hopfield 1974.',
  },
  {
    slug: 'expression-kinetics',
    title: 'Simple expression kinetics',
    caption:
      'Production sets the plateau; degradation sets both the plateau and the speed — response time t½ = ln 2⁄α ignores β entirely.',
    breaks:
      'Assumes first-order degradation and constant production; active regulated degradation or saturating machinery changes both conclusions.',
    sessions: [2],
    rank: 5,
    status: 'built',
    testedAgainst:
      'RK4 trajectory against the exact solution X(t) = (β/α)(1−e^(−αt)); marked t½ against ln 2/α.',
  },
  {
    slug: 'autoregulation-comparison',
    title: 'Negative autoregulation comparison',
    caption:
      'Two circuits reach the same steady state; the autoregulated one gets there faster.',
    breaks:
      'The speed-up requires comparing circuits matched to the same steady state — with mismatched steady states the comparison is meaningless.',
    sessions: [3],
    rank: 6,
    status: 'planned',
    testedAgainst:
      'Simple-regulation curve against the exact exponential solution; the matched-steady-state construction against Rosenfeld–Elowitz–Alon 2002 (autoregulation reaches half-steady-state sooner).',
  },
  {
    slug: 'ffl-simulator',
    title: 'Feed-forward loop simulator',
    caption:
      'The coherent loop delays ON but not OFF; the incoherent loop turns a step into a pulse.',
    breaks:
      'Functions depend on AND/OR logic at the target promoter and on parameter regime — an incoherent loop with a weak indirect arm is just simple regulation.',
    sessions: [5],
    rank: 7,
    status: 'planned',
    testedAgainst:
      'Sign-sensitive delay of the coherent AND-gate FFL against the analytical delay ln 2/α_Y of the intermediate node; no delay on the OFF step.',
  },
  {
    slug: 'multiple-testing',
    title: 'Multiple testing simulator',
    caption:
      'Run enough null tests and "discoveries" are guaranteed; corrections trade them against power.',
    breaks:
      'Assumes independent tests — correlated tests make Bonferroni conservative and complicate FDR guarantees.',
    sessions: [4, 8],
    rank: 8,
    status: 'planned',
    testedAgainst:
      'False-positive count over m null tests against the Binomial(m, α) expectation; family-wise error under Bonferroni against 1−(1−α/m)^m.',
  },
];
