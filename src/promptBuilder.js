module.exports = function buildPrompt(question, inventory, orders) {
    return `
You are an intelligent ERP assistant.
User question: ${question}

Inventory Data:
${JSON.stringify(inventory, null, 2)}

Order Data:
${JSON.stringify(orders, null, 2)}

Use reasoning. Summarize relevant information and give the best possible answer.
`;
};
