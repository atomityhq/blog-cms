import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { mergeMultiSelectOptions, MultiSelect, type MultiSelectOption } from "./MultiSelect";

describe("mergeMultiSelectOptions", () => {
  it("includes a newly created option when it is not yet present in parent options", () => {
    const parentOptions: MultiSelectOption[] = [{ id: "author-1", label: "Ada Lovelace" }];
    const createdOptions: MultiSelectOption[] = [{ id: "author-new", label: "Grace Hopper" }];

    const merged = mergeMultiSelectOptions(parentOptions, createdOptions);

    expect(merged).toEqual([
      { id: "author-new", label: "Grace Hopper" },
      { id: "author-1", label: "Ada Lovelace" },
    ]);

    const html = renderToStaticMarkup(
      <MultiSelect id="authors" options={merged} value={["author-new"]} onChange={() => {}} />,
    );
    expect(html).toContain('aria-label="Remove Grace Hopper"');
  });

  it("resolves duplicate IDs to the parent option once reloaded", () => {
    const parentOptions: MultiSelectOption[] = [
      { id: "author-1", label: "Ada Lovelace" },
      { id: "author-new", label: "Grace Hopper (Canonical)" },
    ];
    const createdOptions: MultiSelectOption[] = [{ id: "author-new", label: "Grace Hopper" }];

    const merged = mergeMultiSelectOptions(parentOptions, createdOptions);

    expect(merged).toEqual([
      { id: "author-new", label: "Grace Hopper (Canonical)" },
      { id: "author-1", label: "Ada Lovelace" },
    ]);
  });

  it("returns existing parent options unchanged when there are no locally created options", () => {
    const parentOptions: MultiSelectOption[] = [
      { id: "author-1", label: "Ada Lovelace" },
      { id: "author-2", label: "Alan Turing" },
    ];

    const merged = mergeMultiSelectOptions(parentOptions, []);

    expect(merged).toBe(parentOptions);
    expect(merged).toEqual(parentOptions);
  });
});
