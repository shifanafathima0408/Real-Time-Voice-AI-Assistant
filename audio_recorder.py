
import os
import numpy as np
import sounddevice as sd
import soundfile as sf

def main():
    print("=== Voice AI Microphone Recorder ===")

    # Find available microphone devices
    try:
        devices = sd.query_devices()
        input_devices = []

        for index, device in enumerate(devices):
            if device["max_input_channels"] > 0:
                input_devices.append(index)

        if not input_devices:
            print("Error: No microphone found!")
            return

        print("\nAvailable microphones:")
        for index in input_devices:
            print(f"{index}: {devices[index]['name']}")

        device_id = int(input("\nEnter microphone device number: "))

        if device_id not in input_devices:
            print("Error: Invalid microphone selection.")
            return

        duration = float(input("Enter recording duration (seconds): "))
        sample_rate = int(input("Enter sample rate (16000 or 44100): "))

        if duration <= 0:
            print("Error: Duration must be greater than zero.")
            return

        if sample_rate not in (16000, 44100):
            print("Error: Choose 16000 or 44100 Hz.")
            return

        channels = 1

        print("\nRecording configuration:")
        print("Duration:", duration, "seconds")
        print("Sample rate:", sample_rate, "Hz")
        print("Channels:", channels)
        print("Data type: float32")
        print("Microphone:", devices[device_id]["name"])

        print("\nRecording started... Speak now.")

        recording = sd.rec(
            int(duration * sample_rate),
            samplerate=sample_rate,
            channels=channels,
            dtype="float32",
            device=device_id
        )

        sd.wait()

        # Check whether audio data was captured
        if recording.size == 0:
            print("Error: Empty audio recording!")
            return

        if not np.any(recording):
            print("Warning: Recording contains only silence.")

        # Create audio folder if it does not exist
        os.makedirs("audio", exist_ok=True)

        output_path = "audio/day2_recording.wav"

        sf.write(output_path, recording, sample_rate)

        # Display saved audio properties
        info = sf.info(output_path)

        print("\nRecording completed successfully!")
        print("File saved:", output_path)
        print("Duration:", round(info.duration, 2), "seconds")
        print("Sample rate:", info.samplerate, "Hz")
        print("Channels:", info.channels)
        print("Audio format:", info.format)
        print("Data subtype:", info.subtype)

    except ValueError:
        print("Error: Please enter valid numeric values.")

    except sd.PortAudioError as error:
        print("Microphone or recording error:", error)

    except OSError as error:
        print("Audio file error:", error)

    except Exception as error:
        print("Unexpected error:", error)


if __name__ == "__main__":
    main()
