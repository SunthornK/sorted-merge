function reverseToAscending(arr: number[]): number[] {
  const result = new Array<number>(arr.length);
  for (let i = 0; i < arr.length; i++) {
    result[i] = arr[arr.length - 1 - i];
  }
  return result;
}

function mergeTwoAscending(a: number[], b: number[]): number[] {
  const result: number[] = [];
  let i = 0;
  let j = 0;

  while (i < a.length && j < b.length) {
    if (a[i] <= b[j]) {
      result.push(a[i++]);
    } else {
      result.push(b[j++]);
    }
  }

  while (i < a.length) result.push(a[i++]);
  while (j < b.length) result.push(b[j++]);

  return result;
}

// collection_1 and collection_2: ascending, collection_3: descending
export function merge(
  collection_1: number[],
  collection_2: number[],
  collection_3: number[]
): number[] {
  const c3Ascending = reverseToAscending(collection_3);
  const merged12 = mergeTwoAscending(collection_1, collection_2);
  return mergeTwoAscending(merged12, c3Ascending);
}
