import { find } from "../../utils";
import { describe, it, expect } from "vitest";

describe('find option util', () => {
  const OPTIONS = [
    { value: 'A', label: 'Option A' },
    { value: 'B', label: 'Option B' },
  ];

  it('returns matched option when value exists', () => {
    expect(find('A', OPTIONS)).toEqual({ value: 'A', label: 'Option A' });
  });

  it('returns undefined when value does not exist', () => {
    expect(find('Z', OPTIONS)).toBeUndefined();
  });

  it('returns undefined when options list is empty', () => {
    expect(find('A', [])).toBeUndefined();
  });

  it('is case-sensitive', () => {
    expect(find('a', OPTIONS)).toBeUndefined();
  });
});
