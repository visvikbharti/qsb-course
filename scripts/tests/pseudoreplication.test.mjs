// Widget 1 pinned against known statistical results:
//  (1) the two-sided Student-t p-value (incomplete-beta implementation)
//      against scipy reference values,
//  (2) the Welch–Satterthwaite df and full Welch test against scipy on a
//      hand-computable case,
//  (3) the pedagogical core: with true delta = 0 and sigma_animal > 0,
//      treating cells as n inflates the type I error far above alpha = 0.05
//      (the intraclass correlation makes cell values non-independent), while
//      treating animals as n stays near nominal.
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  generateDataset,
  analyzeDataset,
  welchTTest,
  tTwoSidedP,
} from '../../src/components/widgets/pseudoreplication/model.js';

function relClose(actual, expected, rtol, msg) {
  assert.ok(
    Math.abs(actual - expected) <= rtol * Math.max(Math.abs(expected), 1e-300),
    `${msg}: got ${actual}, expected ${expected}`,
  );
}

test('two-sided t p-values match scipy across small/large df and small/large |t|', () => {
  // Each reference value computed with scipy 1.7.3:
  const cases = [
    // python3 -c "from scipy import stats; print(2*stats.t.sf(2.0, 10))"
    [2.0, 10, 0.07338803477074039],
    // python3 -c "from scipy import stats; print(2*stats.t.sf(0.5, 3))"      (small t, small df)
    [0.5, 3, 0.651447964848151],
    // python3 -c "from scipy import stats; print(2*stats.t.sf(4.5, 158))"    (large t, large df)
    [4.5, 158, 1.3113388011648591e-5],
    // python3 -c "from scipy import stats; print(2*stats.t.sf(3.2, 6.87))"   (fractional Welch-style df)
    [3.2, 6.87, 0.015452444374186034],
    // python3 -c "from scipy import stats; print(2*stats.t.sf(0.1, 100))"    (tiny t, large df)
    [0.1, 100, 0.9205445310958512],
    // python3 -c "from scipy import stats; print(2*stats.t.sf(8.0, 4))"      (large t, small df)
    [8.0, 4, 0.0013238969092171677],
  ];
  for (const [t, df, expected] of cases) {
    relClose(tTwoSidedP(t, df), expected, 1e-9, `p(t=${t}, df=${df})`);
    // two-sided p is symmetric in the sign of t
    relClose(tTwoSidedP(-t, df), expected, 1e-9, `p(t=${-t}, df=${df})`);
  }
  assert.equal(tTwoSidedP(0, 7), 1); // t = 0 → p = 1 exactly
});

test('Welch t, Welch–Satterthwaite df and p match scipy on a hand-computed case', () => {
  const a = [1, 2, 3, 4]; // mean 2.5, s² = 5/3, n = 4
  const b = [2, 4, 6, 8, 10]; // mean 6,  s² = 10,  n = 5
  const r = welchTTest(a, b);
  // Hand computation: v1 = (5/3)/4 = 5/12, v2 = 10/5 = 2,
  //   t  = (2.5 − 6)/sqrt(5/12 + 2) = −2.25143632…
  //   df = (5/12 + 2)² / ((5/12)²/3 + 2²/4) = 5.52078774…
  const v1 = 5 / 12;
  const v2 = 2;
  const dfHand = ((v1 + v2) ** 2) / ((v1 ** 2) / 3 + (v2 ** 2) / 4);
  relClose(r.df, dfHand, 1e-12, 'Welch df vs hand formula');
  // python3 -c "from scipy import stats; r=stats.ttest_ind([1,2,3,4],[2,4,6,8,10],equal_var=False); print(r.statistic, r.pvalue)"
  //   -> -2.2514363231593695 0.06913359319239236
  relClose(r.t, -2.2514363231593695, 1e-12, 'Welch t vs scipy');
  relClose(r.df, 5.520787746170677, 1e-12, 'Welch df vs scipy');
  relClose(r.p, 0.06913359319239236, 1e-9, 'Welch p vs scipy');
  assert.equal(r.n1, 4);
  assert.equal(r.n2, 5);
});

test('same seed reproduces the same dataset; different seed does not', () => {
  const params = { nAnimals: 4, nCells: 20, sigmaAnimal: 1.5, sigmaCell: 1, seed: 7 };
  const d1 = generateDataset(params);
  const d2 = generateDataset(params);
  assert.deepEqual(d1, d2);
  const d3 = generateDataset({ ...params, seed: 8 });
  assert.notDeepEqual(d1, d3);
  assert.equal(d1.groups[0].animals.length, 4);
  assert.equal(d1.groups[1].animals[3].cells.length, 20);
});

test('under a true null, cells-as-n rejects far above nominal; animals-as-n stays near it', () => {
  // True delta = 0, real between-animal variation. Intraclass correlation
  // rho = 1.5² / (1.5² + 1²) ≈ 0.69; with C = 20 cells per animal the
  // cells-as-n variance of the group mean is understated ~(1 + (C−1)rho)-fold,
  // so its type I error is grossly inflated. Animals-as-n is a valid test.
  const N = 400;
  let cellsReject = 0;
  let animalsReject = 0;
  for (let seed = 1; seed <= N; seed++) {
    const ds = generateDataset({
      nAnimals: 4,
      nCells: 20,
      sigmaAnimal: 1.5,
      sigmaCell: 1,
      delta: 0,
      seed,
    });
    const { cells, animals } = analyzeDataset(ds);
    if (cells.p < 0.05) cellsReject++;
    if (animals.p < 0.05) animalsReject++;
  }
  const cellsRate = cellsReject / N;
  const animalsRate = animalsReject / N;
  assert.ok(cellsRate > 0.15, `cells-as-n rejection rate ${cellsRate} should be far above 0.05`);
  assert.ok(animalsRate < 0.10, `animals-as-n rejection rate ${animalsRate} should be near 0.05`);
});
