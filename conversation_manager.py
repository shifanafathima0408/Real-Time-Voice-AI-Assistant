class ConversationManager:
    def __init__(self):
        self.messages = [
            {
                "role": "system",
                "content": "You are a helpful AI voice assistant. Give clear and simple answers."
            }
        ]
    def add_user_message(self, message):
        self.messages.append({
            "role": "user",
            "content": message
        })
    def add_assistant_message(self, message):
        self.messages.append({
            "role": "assistant",
            "content": message
        })
    def get_history(self):
        return self.messages.copy()
    def clear_history(self):
        self.messages = [
            {
                "role": "system",
                "content": "You are a helpful AI voice assistant. Give clear and simple answers."
            }
        ]