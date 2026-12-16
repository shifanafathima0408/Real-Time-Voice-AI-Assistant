// Temporary Mock Backend for STT

async function mockSTTBackend(spokenText) {
    console.log("Sending text to mock backend...");
    await new Promise(resolve => setTimeout(resolve, 1000));
    return {
        text: spokenText,
        status: "success"
    };
}
// Get HTML elements
const micButton = document.getElementById("micButton");
const transcript = document.getElementById("transcript");
const response = document.getElementById("response");
const status = document.getElementById("status");
const history = document.getElementById("history");

// Check browser support
const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

if (SpeechRecognition) {

    const recognition = new SpeechRecognition();

    recognition.continuous = false;
    recognition.lang = "en-IN";
    recognition.interimResults = false;

    let isListening = false;

    // Start and stop microphone interaction
    micButton.addEventListener("click", () => {

        if (!isListening) {
            try {
                recognition.start();
            } catch (error) {
                status.textContent = "Error: " + error.message;
            }
        } else {
            recognition.stop();
        }

    });
    // When listening starts
    recognition.onstart = () => {
        isListening = true;
        micButton.textContent = "Stop Listening";
        status.textContent = "Status: Listening...";
    };

    // When speech is detected
    recognition.onresult = async(event) => {

        const spokenText = event.results[0][0].transcript;

// Handle empty input
if (!spokenText.trim()) {
    transcript.textContent = "No speech detected. Please try again.";
    status.textContent = "Status: Empty input";
    return;
}
status.textContent = "Status: Processing...";

let backendResult;

try {
    backendResult = await mockSTTBackend(spokenText);
} catch (error) {
    status.textContent = "Error: Unable to connect to server.";
    return;
} 

transcript.textContent = backendResult.text;

console.log("Backend Response:", backendResult);

        
        let assistantReply = "";

if (spokenText.toLowerCase().includes("hello")) {
    assistantReply = "Hello! How can I help you?";
}
else if (spokenText.toLowerCase().includes("how are you")) {
    assistantReply = "I am doing great! Thank you for asking.";
}
else if (spokenText.toLowerCase().includes("your name")) {
    assistantReply = "I am your Voice AI Assistant.";
}
else if (spokenText.toLowerCase().includes("thank you")) {
    assistantReply = "You are welcome!";
}
else {
    assistantReply = "Sorry, I am still learning. Can you try again?";
}

response.textContent = assistantReply;
status.textContent = "Status: Processing...";

window.currentSpeech = new SpeechSynthesisUtterance(assistantReply);
window.currentSpeech.lang = "en-IN";
window.speechSynthesis.cancel();
window.speechSynthesis.speak(window.currentSpeech);

        const userItem = document.createElement("p");
userItem.textContent = "You: " + spokenText;
history.appendChild(userItem);

const assistantItem = document.createElement("p");
assistantItem.textContent = "Assistant: " + assistantReply;
history.appendChild(assistantItem);

        status.textContent = "Status: Speech detected";
    };

    // Handle microphone errors
    recognition.onerror = (event) => {

        if (event.error === "not-allowed" ||
            event.error === "service-not-allowed") {

            status.textContent =
                "Error: Microphone permission denied.";

        } else if (event.error === "no-speech") {

            status.textContent =
                "Error: No speech detected. Try again.";

        } else if (event.error === "audio-capture") {

            status.textContent =
                "Error: Microphone not available.";

        } else {

            status.textContent = "Error: " + event.error;
        }
    };

    // When listening ends
    recognition.onend = () => {

        isListening = false;
        micButton.textContent = "Start Listening";
        
        if (!status.textContent.startsWith("Error:")) {
            status.textContent = "Status: Idle";
        }
    };

} else {

    status.textContent =
        "Speech recognition is not supported in this browser.";

    micButton.disabled = true;
}
// TTS Play, Pause and Stop Controls
const playButton = document.getElementById("playButton");
const pauseButton = document.getElementById("pauseButton");
const stopButton = document.getElementById("stopButton");
// Play assistant response
playButton.addEventListener("click", function () {
    if (window.currentSpeech) {
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(window.currentSpeech);
    } else {
        alert("Please get an assistant response first.");
    }
});
// Pause speech
pauseButton.addEventListener("click", function () {
    window.speechSynthesis.pause();
});
// Stop speech
stopButton.addEventListener("click", function () {
    window.speechSynthesis.cancel();
});
