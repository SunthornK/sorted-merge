import { merge } from "./merge";

// Helper to verify a result is strictly ascending
function isAscending(arr: number[]): boolean {
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < arr[i - 1]) return false;
  }
  return true;
}

describe("merge(collection_1, collection_2, collection_3)", () => {
  // ── Basic correctness ──────────────────────────────────────────────────────

  test("merges three typical non-overlapping collections", () => {
    const result = merge([1, 4, 7], [2, 5, 8], [9, 6, 3]);
    expect(result).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
  });

  test("merges three overlapping collections", () => {
    const result = merge([1, 3, 5], [2, 4, 6], [6, 4, 2]);
    expect(result).toEqual([1, 2, 2, 3, 4, 4, 5, 6, 6]);
  });

  test("result is sorted in ascending order", () => {
    const result = merge([10, 20, 30], [15, 25, 35], [40, 22, 5]);
    expect(isAscending(result)).toBe(true);
  });

  // ── Edge cases: empty inputs ───────────────────────────────────────────────

  test("all three collections are empty", () => {
    expect(merge([], [], [])).toEqual([]);
  });

  test("collection_1 is empty", () => {
    const result = merge([], [1, 3, 5], [6, 4, 2]);
    expect(result).toEqual([1, 2, 3, 4, 5, 6]);
  });

  test("collection_2 is empty", () => {
    const result = merge([1, 3, 5], [], [6, 4, 2]);
    expect(result).toEqual([1, 2, 3, 4, 5, 6]);
  });

  test("collection_3 is empty", () => {
    const result = merge([1, 3], [2, 4], []);
    expect(result).toEqual([1, 2, 3, 4]);
  });

  test("only collection_1 has values", () => {
    expect(merge([5, 10], [], [])).toEqual([5, 10]);
  });

  test("only collection_2 has values", () => {
    expect(merge([], [5, 10], [])).toEqual([5, 10]);
  });

  test("only collection_3 has values", () => {
    expect(merge([], [], [10, 5])).toEqual([5, 10]);
  });

  // ── Edge cases: single-element collections ─────────────────────────────────

  test("all single-element collections", () => {
    expect(merge([2], [3], [1])).toEqual([1, 2, 3]);
  });

  test("single elements with same value", () => {
    expect(merge([5], [5], [5])).toEqual([5, 5, 5]);
  });

  // ── Duplicate values ───────────────────────────────────────────────────────

  test("handles duplicates within a collection", () => {
    const result = merge([1, 1, 3], [1, 2, 3], [3, 2, 1]);
    expect(result).toEqual([1, 1, 1, 1, 2, 2, 3, 3, 3]);
    expect(isAscending(result)).toBe(true);
  });

  test("all elements are the same across collections", () => {
    expect(merge([2, 2], [2, 2], [2, 2])).toEqual([2, 2, 2, 2, 2, 2]);
  });

  // ── Negative numbers ───────────────────────────────────────────────────────

  test("handles negative numbers", () => {
    const result = merge([-5, -3, -1], [-4, -2, 0], [3, 1, -6]);
    expect(result).toEqual([-6, -5, -4, -3, -2, -1, 0, 1, 3]);
    expect(isAscending(result)).toBe(true);
  });

  test("mixed negative and positive numbers", () => {
    const result = merge([-3, 0, 3], [-2, 1, 4], [5, 2, -1]);
    expect(result).toEqual([-3, -2, -1, 0, 1, 2, 3, 4, 5]);
  });

  // ── Large collections ──────────────────────────────────────────────────────

  test("large collections produce a correctly sorted result", () => {
    const size = 1000;
    const c1 = Array.from({ length: size }, (_, i) => i * 2);       // 0, 2, 4, ...
    const c2 = Array.from({ length: size }, (_, i) => i * 2 + 1);   // 1, 3, 5, ...
    const c3 = Array.from({ length: size }, (_, i) => (size - 1 - i) * 3); // descending multiples of 3

    const result = merge(c1, c2, c3);
    expect(isAscending(result)).toBe(true);
    expect(result.length).toBe(size * 3);
  });

  // ── collection_3 is strictly descending ───────────────────────────────────

  test("collection_3 single-element is treated correctly", () => {
    expect(merge([1, 5], [3, 7], [4])).toEqual([1, 3, 4, 5, 7]);
  });

  test("non-overlapping ranges: c3 values fall between c1 and c2", () => {
    const result = merge([1, 2, 3], [7, 8, 9], [6, 5, 4]);
    expect(result).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
  });
});
