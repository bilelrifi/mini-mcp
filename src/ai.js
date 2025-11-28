const axios = require("axios");

async function askLLM(prompt) {
    const response = await axios.post("http://localhost:11434/api/generate", {
        model: "llama3",
        prompt
    });

    // Response stream → return text field
    return response.data.response;
}

module.exports = askLLM;
