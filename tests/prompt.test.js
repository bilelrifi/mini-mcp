const buildPrompt = require("../src/promptBuilder");

test("Prompt builder contains question text", () => {
    const prompt = buildPrompt("How is stock?", [], []);
    expect(prompt.includes("How is stock?")).toBe(true);
});
