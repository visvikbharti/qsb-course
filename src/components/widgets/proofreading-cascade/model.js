// Widget 4 model: idealised Hopfield kinetic proofreading cascade
// (Hopfield 1974, PNAS 71:4135).
//
// SETUP AND ASSUMPTIONS (all of the maths in this widget follows from these)
// --------------------------------------------------------------------------
// f — the per-step discrimination factor — is the equilibrium free-energy
// discrimination between right (R) and wrong (W) substrate: the wrong
// substrate leaves any checkpoint f times faster than the right one
// (k_off,W = f · k_off,R, i.e. f = exp(ΔΔG / kT)). This single off-rate
// ratio is the ONLY difference between R and W anywhere in the pathway.
//
// 1. Initial binding is an equilibrium filter: relative flux of W into the
//    pathway is 1/f. With no proofreading (m = 0) the error fraction is
//    therefore eta = 1/f — the equilibrium limit.
//
// 2. Each of the m proofreading stages is a fresh, strongly irreversible
//    test of the same off-rate difference, so each stage can multiply the
//    discrimination by AT MOST another factor f. Minimum error fraction:
//
//        eta(m) = f^-(m+1)        (m = 0 gives the equilibrium bound 1/f)
//
//    (eta is the wrong:right ratio in the product; for eta << 1 this equals
//    the wrong fraction of product to the same accuracy.)
//
// 3. Energy cost — the operating point needed to (essentially) reach the
//    bound. A stage retains a substrate with probability k/(k + k_off)
//    (forward step at rate k races dissociation at k_off), so the per-stage
//    discrimination actually realised is
//
//        D = [k/(k + k_off,R)] / [k/(k + f·k_off,R)]
//          = (k + f·k_off,R) / (k + k_off,R)  →  f  only as k → 0.
//
//    Reaching the bound exactly therefore costs unboundedly many discards —
//    that divergence is itself part of the lesson. We take the CHEAPEST
//    near-bound operating point, k = k_off,R / (f - 1), at which
//        · the CORRECT substrate is retained with probability exactly
//          p = 1/f per stage (discarded with probability 1 - 1/f),
//        · the wrong substrate is retained with probability 1/(f² - f + 1),
//        · realised per-stage discrimination D = f - 1 + 1/f, i.e. within a
//          fraction 1/f of the ideal factor f.
//    The plotted/tested error uses the exact bound f^-(m+1); cost and delay
//    use this operating point.
//
// 4. Topology: a discard at ANY stage releases the substrate back to the
//    free pool and all progress is lost (restart from stage 1, as in the
//    sequential McKeithan-style cascade). One binding attempt by a correct
//    substrate therefore completes with probability p^m = f^-m, so the
//    number of attempts per correct product is geometric with mean f^m.
//
// 5. Cost accounting: each discard cycle hydrolyses AT LEAST one high-energy
//    phosphate (the activation that the discard throws away). We count
//    exactly one per discard — a lower bound; real cascades also pay on
//    every forward activation. Each failed attempt ends in exactly one
//    discard, so
//
//        cost(m) = expected extra hydrolyses per correct product
//                = expected failed attempts = f^m - 1.
//
// 6. Delay: expected number of passes (binding attempts) through the
//    cascade per correct product = f^m. m = 0 means one pass, no waste:
//    equilibrium discrimination is free — and stuck at eta = 1/f.

export const M_MAX = 4;

/** Minimum error fraction (Hopfield bound): eta(m) = f^-(m+1). */
export function errorFraction(m, f) {
  return f ** (-(m + 1));
}

/** Per-stage retention probability of the CORRECT substrate at the
 *  near-bound operating point (assumption 3): p = 1/f. */
export function retentionCorrect(f) {
  return 1 / f;
}

/** Expected extra (wasted) high-energy phosphate hydrolyses per CORRECT
 *  product: one per discard cycle, f^m - 1 discards (assumptions 3-5). */
export function costPerCorrect(m, f) {
  return f ** m - 1;
}

/** Delay: expected number of passes (binding attempts) through the cascade
 *  per correct product, f^m (assumption 4). m = 0: a single pass. */
export function passesPerCorrect(m, f) {
  return f ** m;
}

/** The whole cascade at one f: [{ m, eta, cost, passes }] for m = 0..mMax. */
export function cascade(f, mMax = M_MAX) {
  const out = [];
  for (let m = 0; m <= mMax; m++) {
    out.push({
      m,
      eta: errorFraction(m, f),
      cost: costPerCorrect(m, f),
      passes: passesPerCorrect(m, f),
    });
  }
  return out;
}
