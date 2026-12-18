
import sounddevice as sd
import soundfile as sf
import os
def play_audio(audio_path):
    if not os.path.exists(audio_path):
        print("Error: Audio file not found.")
        return
    print("Playing audio...")
    audio, sample_rate = sf.read(audio_path)
    sd.play(audio, sample_rate)
    sd.wait()
    print("Audio playback completed.")
if __name__ == "__main__":
    play_audio("audio/day2_recording.wav")
