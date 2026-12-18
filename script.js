
// Get HTML elements
const micButton = document.getElementById("micButton");
const transcript = document.getElementById("transcript");
const response = document.getElementById("response");
const status = document.getElementById("status");
const history = document.getElementById("history");

const chatBox = document.getElementById("chatBox");
const messageInput = document.getElementById("messageInput");
const sendButton = document.getElementById("sendButton");
const speakingIndicator = document.getElementById("speakingIndicator");

// Day 6 elements
const sessionIdDisplay = document.getElementById("sessionId");
const newConversationButton =
    document.getElementById("newConversationButton");

const API_URL = "http://127.0.0.1:8000/chat";

// Conversation session management
let sessionId = "";
let conversationVersion = 0;

function generateSessionId() {
    if (window.crypto && window.crypto.randomUUID) {
        return window.crypto.randomUUID();
    }

    return "session-" + Date.now() + "-" +
        Math.random().toString(36).substring(2, 9);
}

function startNewSession() {
    sessionId = generateSessionId();
    sessionIdDisplay.textContent = "Session ID: " + sessionId;
}

// Display messages in conversation
function addChatMessage(sender, message) {
    const messageElement = document.createElement("div");

    messageElement.className =
        sender === "You" ? "user-message" : "assistant-message";

    messageElement.textContent = sender + ": " + message;
    chatBox.appendChild(messageElement);
}

// Add messages to history
function addHistoryMessage(sender, message) {
    const item = document.createElement("p");

    item.textContent = sender + ": " + message;
    history.appendChild(item);
}

// Speak assistant response
function speakResponse(reply) {
    window.speechSynthesis.cancel();

    window.currentSpeech = new SpeechSynthesisUtterance(reply);
    window.currentSpeech.lang = "en-IN";

    window.currentSpeech.onstart = () => {
        speakingIndicator.textContent = "Assistant is speaking...";
        status.textContent = "Status: Speaking";
    };

    window.currentSpeech.onend = () => {
        speakingIndicator.textContent = "Assistant is idle";
        status.textContent = "Status: Idle";
    };

    window.currentSpeech.onerror = () => {
        speakingIndicator.textContent = "Speech playback error";
        status.textContent = "Status: Idle";
    };

    window.speechSynthesis.speak(window.currentSpeech);
}

// Send a message to the AI backend
async function sendToAI(userMessage) {
    const currentVersion = conversationVersion;

    status.textContent = "Status: Processing...";
    speakingIndicator.textContent = "Waiting for AI response...";

    try {
        const result = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message: userMessage
            })
        });

        if (!result.ok) {
            throw new Error("Backend error: " + result.status);
        }

        const data = await result.json();

        // Ignore responses from an old conversation
        if (currentVersion !== conversationVersion) {
            return;
        }

        const assistantReply = data.ai_response;

        response.textContent = assistantReply;

        addChatMessage("Assistant", assistantReply);
        addHistoryMessage("Assistant", assistantReply);

        speakResponse(assistantReply);

    } catch (error) {
        if (currentVersion !== conversationVersion) {
            return;
        }

        console.error("AI connection error:", error);

        response.textContent =
            "Unable to connect to the AI backend. Please try again.";

        status.textContent = "Status: Connection error";
        speakingIndicator.textContent = "Assistant is idle";
    }
}

// Handle text messages
async function sendMessage() {
    const userMessage = messageInput.value.trim();

    if (!userMessage) {
        status.textContent = "Status: Empty input";
        return;
    }

    addChatMessage("You", userMessage);
    addHistoryMessage("You", userMessage);

    messageInput.value = "";
    sendButton.disabled = true;

    try {
        await sendToAI(userMessage);
    } finally {
        sendButton.disabled = false;
    }
}

// Send button and Enter key
sendButton.addEventListener("click", sendMessage);

messageInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        sendMessage();
    }
});

// Browser speech recognition
const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

let recognition = null;
let isListening = false;

if (SpeechRecognition) {
    recognition = new SpeechRecognition();

    recognition.continuous = false;
    recognition.lang = "en-IN";
    recognition.interimResults = false;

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

    recognition.onstart = () => {
        isListening = true;
        micButton.textContent = "Stop Listening";
        status.textContent = "Status: Listening";
        speakingIndicator.textContent = "Listening to your speech...";
    };

    recognition.onresult = async (event) => {
        const spokenText = event.results[0][0].transcript;

        if (!spokenText.trim()) {
            transcript.textContent = "No speech detected.";
            status.textContent = "Status: Empty input";
            return;
        }

        transcript.textContent = spokenText;

        addChatMessage("You", spokenText);
        addHistoryMessage("You", spokenText);

        await sendToAI(spokenText);
    };

    recognition.onerror = (event) => {
        status.textContent = "Error: " + event.error;
        speakingIndicator.textContent = "Assistant is idle";
    };

    recognition.onend = () => {
        isListening = false;
        micButton.textContent = "Start Listening";

        if (status.textContent === "Status: Listening") {
            status.textContent = "Status: Idle";
            speakingIndicator.textContent = "Assistant is idle";
        }
    };

} else {
    status.textContent =
        "Speech recognition is not supported in this browser.";

    micButton.disabled = true;
}

// TTS Play, Pause and Stop controls
const playButton = document.getElementById("playButton");
const pauseButton = document.getElementById("pauseButton");
const stopButton = document.getElementById("stopButton");

playButton.addEventListener("click", () => {
    if (window.currentSpeech) {
        speakResponse(window.currentSpeech.text);
    } else {
        alert("Please get an assistant response first.");
    }
});

pauseButton.addEventListener("click", () => {
    window.speechSynthesis.pause();
});

stopButton.addEventListener("click", () => {
    window.speechSynthesis.cancel();
    speakingIndicator.textContent = "Assistant is idle";
    status.textContent = "Status: Idle";
});

// DAY 6: New Conversation / Reset
newConversationButton.addEventListener("click", () => {

    // Invalidate pending AI responses
    conversationVersion++;

    // Stop microphone recognition
    if (recognition && isListening) {
        recognition.stop();
    }

    // Stop assistant speech
    window.speechSynthesis.cancel();
    window.currentSpeech = null;

    // Clear conversation history
    chatBox.innerHTML = "";
    history.innerHTML = "";

    // Reset transcript and response
    transcript.textContent = "Your speech will appear here...";
    response.textContent = "Your AI response will appear here...";

    // Clear text input
    messageInput.value = "";

    // Reset status indicators
    status.textContent = "Status: Idle";
    speakingIndicator.textContent = "Assistant is idle";

    // Create a new session ID
    startNewSession();

    console.log("New conversation started:", sessionId);
});

// Start the first session when the application loads
startNewSession();
