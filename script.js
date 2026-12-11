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

micButton.addEventListener("click", () => {
    recognition.start();
    status.textContent = "Status: Listening...";
});

recognition.onresult = (event) => {

    const spokenText = event.results[0][0].transcript;

    transcript.textContent = spokenText;

    response.textContent = "You said: " + spokenText;

    const item = document.createElement("p");
    item.textContent = "You: " + spokenText;

    history.appendChild(item);

    status.textContent = "Status: Speech detected";
};

recognition.onerror = (event) => {
    status.textContent = "Error: " + event.error;
};

recognition.onend = () => {
    status.textContent = "Status: Idle";
};

} else {
status.textContent = "Speech recognition is not supported in this browser.";
}