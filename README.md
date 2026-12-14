# Real-Time Voice AI Assistant

## Project Overview

The Real-Time Voice AI Assistant is a voice-based application designed to allow users to interact with an AI assistant through speech.

The application aims to capture user speech, convert it into text, process the input using an AI language model, and generate a spoken response using Text-to-Speech technology.

This project focuses on developing a simple and user-friendly voice assistant interface with audio playback support.

## Project Objectives

- Capture user voice through a microphone.
- Convert speech into text.
- Process user input using an AI language model.
- Generate spoken responses using Text-to-Speech.
- Support natural back-and-forth conversations.
- Maintain conversation context.

## Technologies Used

- **HTML** – Creates the application structure.
- **CSS** – Designs and styles the user interface.
- **JavaScript** – Handles frontend interactions.
- **Python** – Supports audio processing and TTS implementation.
- **Piper TTS** – Generates speech from text.
- **HTML Audio** – Plays generated audio in the browser.

## Main Features

- Microphone button for voice interaction.
- Microphone status indicator.
- Live transcript display area.
- Assistant response display area.
- Listening and speaking indicators.
- Conversation history section.
- Audio player for generated speech.

## Project Structure

```text
Voice AI Assistant/
│
├── index.html
├── style.css
├── script.js
├── test.wav
└── README.md
```

## Text-to-Speech Implementation

Piper TTS is used to convert written text into spoken audio.

A WAV audio file named `test.wav` is generated using the Piper English voice model `en_US-lessac-medium`.

The generated audio is integrated into the frontend using the HTML Audio element.

The audio playback is tested successfully through the browser using VS Code Live Server.

## How to Run the Project

1. Download or clone the project repository.
2. Open the project folder in Visual Studio Code.
3. Make sure the required files are available in the project folder.
4. Open `index.html`.
5. Run the webpage using Live Server.
6. Navigate to the Assistant Audio Response section.
7. Click the Play button to listen to the generated Piper audio.

## Current Implementation Status

- Frontend UI design completed.
- HTML and CSS setup completed.
- JavaScript frontend setup completed.
- Python environment setup completed.
- Piper TTS installation completed.
- English voice model downloaded.
- WAV audio generation completed.
- Browser audio playback tested successfully.

## Future Improvements

- Integrate real-time Speech-to-Text.
- Connect the AI language model.
- Integrate generated speech with live assistant responses.
- Improve microphone interaction.
- Support Tamil and other languages.
- Maintain conversation context.

## Conclusion

This project is an initial implementation of a Real-Time Voice AI Assistant. The frontend interface and Piper Text-to-Speech audio playback have been developed and tested. Further integration will help build a complete voice-based conversational assistant.