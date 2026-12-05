describe("CI failure enforcement verification", () => {
  it("must reject an intentionally failing assertion", () => {
    expect(true).toBe(false);
  });
});
