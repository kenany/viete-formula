/**
 * Computes the nested radical `sqrt(2 + sqrt(2 + ... sqrt(2)))` with `a`
 * square roots.
 */
function nestedRadical(a: number): number {
  if (a === 1) {
    return Math.sqrt(2);
  }
  return Math.sqrt(2 + nestedRadical(a - 1));
}

/**
 * Estimates pi with Viète's formula.
 *
 * @param n The number of terms of the infinite product to evaluate. Larger
 *   values yield a more accurate estimate.
 * @returns An estimate of pi.
 *
 * @example
 * ```ts
 * vieteFormula(28);
 * // => 3.141592653589794
 * ```
 */
export function vieteFormula(n: number): number {
  let ret = 1;
  for (let i = 1; i <= n; i++) {
    ret *= nestedRadical(i) / 2;
  }
  return 2 / ret;
}
