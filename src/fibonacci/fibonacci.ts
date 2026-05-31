// 1. Recursive Backtracking - O(2^n) time, O(n) space (call stack)
// Recomputes the same subproblems repeatedly — fib(5) recalculates fib(3) multiple times
export function fib(n: number): number {
  if (n <= 1) return n;
  return fib(n - 1) + fib(n - 2);
}

// 2. Memoization (Top-Down DP) - O(n) time, O(n) space
// Still recursive but caches results so each subproblem is solved exactly once
export function fibMemo(n: number): number {
    const memo = new Map<number, number>();

  function solve(n: number): number {
    if (n <= 1) return n;
    if (memo.has(n)) return memo.get(n)!;
    const result = solve(n - 1) + solve(n - 2);
    memo.set(n, result);
    return result;
  }

  return solve(n);
}

// 3. Tabulation (Bottom-Up DP) - O(n) time, O(n) space
// Iterative — builds up the solution from the base cases, no recursion
export function fibTab(n: number): number {
  if (n <= 1) return n;
  const table = new Array(n + 1);
  table[0] = 0;
  table[1] = 1;
  for (let i = 2; i <= n; i++) {
    table[i] = table[i - 1] + table[i - 2];
  }
  return table[n];
}

// 4. Space Optimised - O(n) time, O(1) space
// We only ever need the last two values, so no need to store the whole table
export function fibOptimised(n: number): number {
  if (n <= 1) return n;
  let prev = 0;
  let curr = 1;
  for (let i = 2; i <= n; i++) {
    [prev, curr] = [curr, prev + curr];
  }
  return curr;
}