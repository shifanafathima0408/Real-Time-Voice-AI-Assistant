
from src.speech_to_text import transcribe_audio
from src.llm_handler import generate_response
from src.text_to_speech import speak_text
def main():
    print("=== Real-Time Voice AI Assistant ===")
    audio_file = "audio/day2_recording.wav"
    user_text = transcribe_audio(audio_file)
    if not user_text:
        print("No speech detected.")
        return
    response = generate_response(user_text)
    print("\nAI Assistant:", response)
    speak_text(response)
if __name__ == "__main__":
    main()
