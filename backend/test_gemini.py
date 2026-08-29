import os
from dotenv import load_dotenv
from google import genai
from google.genai import types

load_dotenv()
try:
    client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))
    
    def my_tool(x: int) -> str:
        '''Multiplies x by 2'''
        return str(x * 2)
        
    chat = client.chats.create(
        model="gemini-2.0-flash",
        config=types.GenerateContentConfig(
            system_instruction="Use the tool.",
            tools=[my_tool]
        )
    )
    
    response = chat.send_message("What is 5 passed to my_tool?")
    print(response.text)
except Exception as e:
    print(f"Error: {e}")
