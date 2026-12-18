import requests
def generate_response(user_text):
    if not user_text or not user_text.strip():
        return "I didn't hear anything. Please try again."
    url = "http://localhost:11434/api/chat"
    payload = {
        "model": "llama3.2:1b",
        "messages": [
            {
                "role": "system",
                "content": "You are a helpful AI voice assistant. Give clear and simple answers."
            },
            {
                "role": "user",
                "content": user_text
            }
        ],
        "stream": False,
        "options": {
            "temperature": 0.3,
            "num_predict": 500
        }
    }
    try:
        response = requests.post(
            url,
            json=payload,
            timeout=60
        )
        response.raise_for_status()
        result = response.json()
        answer = result.get("message", {}).get("content", "")
        if not answer:
            return "The AI model returned an empty response."
        return answer.strip()
    except requests.exceptions.Timeout:
        return "The AI model took too long to respond."
    except requests.exceptions.ConnectionError:
        return "Could not connect to Ollama. Please check whether Ollama is running."
    except requests.exceptions.RequestException as error:
        return f"LLM request failed: {error}"
    except ValueError:
        return "Could not read the AI model response."
if __name__ == "__main__":
    text = "Hello, how are you?"
    answer = generate_response(text)
    print("AI Response:", answer)
