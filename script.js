
const translateButton = document.getElementById("translateButton");

translateButton.addEventListener("click", async function () {

    const inputText = document.getElementById("inputText").value.trim();
    const source = document.getElementById("sourceLanguage").value;
    const target = document.getElementById("targetLanguage").value;
    const output = document.getElementById("outputText");

    if (!inputText) {
        output.innerText = "Please enter some text!";
        return;
    }

    if (source === target) {
        output.innerText = "Please select different languages!";
        return;
    }

    translateButton.disabled = true;
    translateButton.innerText = "Translating...";
    output.innerText = "Please wait...";

    try {
        const response = await fetch("/translate", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                text: inputText,
                source: source,
                target: target
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Translation failed");
        }

        output.innerText = data.translated_text;

    } catch (error) {
        output.innerText = "Translation error: " + error.message;

    } finally {
        translateButton.disabled = false;
        translateButton.innerText = "Translate";
    }
});

document.getElementById("copyButton").addEventListener("click", async function () {
    const text = document.getElementById("outputText").innerText;

    if (!text || text.includes("Translation error:") || text === "Please wait...") {
        alert("Please translate text first!");
        return;
    }

    try {
        await navigator.clipboard.writeText(text);
        alert("Copied successfully!");
    } catch {
        alert("Copy failed. Please copy manually.");
    }
});
