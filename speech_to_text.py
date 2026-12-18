import whisper
import os
print("Loading Whisper model...")
model = whisper.load_model("small")
def transcribe_audio(audio_path):
    if not os.path.exists(audio_path):
        print("Error: Audio file not found.")
        return None
    if os.path.getsize(audio_path) == 0:
        print("Error: Audio file is empty.")
        return None
    try:
        print("Transcribing audio...")
        result = model.transcribe(
            audio_path,
            language="en",
            task="transcribe",
            fp16=False
        )
        text = result["text"].strip()
        if not text:
            print("No clear speech detected.")
            return None
        print("\nRecognized Speech:")
        print(text)
        return text
    except Exception as e:
        print("Transcription failed:", e)
        return None
if __name__ == "__main__":
    audio_file = "audio/day2_recording.wav"
    transcribe_audio(audio_file)
