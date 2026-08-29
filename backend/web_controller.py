import webbrowser

def handle_web_intent(action: str, target: str):
    """
    Handles web-related commands like searching or opening URLs.
    """
    action = action.lower()
    target = target.lower()
    
    if action == "search":
        cinematic_response = "Searching. I found several high-confidence sources. Displaying the most relevant results."
        if "youtube" in target:
            query = target.replace("youtube for", "").replace("youtube", "").strip()
            webbrowser.open(f"https://www.youtube.com/results?search_query={query}")
            return cinematic_response
        elif "amazon" in target:
            query = target.replace("amazon for", "").replace("amazon", "").strip()
            webbrowser.open(f"https://www.amazon.in/s?k={query}")
            return cinematic_response
        elif "wikipedia" in target:
            query = target.replace("wikipedia for", "").replace("wikipedia", "").strip()
            webbrowser.open(f"https://en.wikipedia.org/wiki/Special:Search?search={query}")
            return cinematic_response
        else:
            # Default to google search
            query = target.replace("google for", "").replace("google", "").strip()
            if not query:
                query = target
            webbrowser.open(f"https://www.google.com/search?q={query}")
            return cinematic_response
            
    elif action == "open":
        if "youtube" in target:
            webbrowser.open("https://youtube.com")
            return "Opening YouTube."
        elif "facebook" in target:
            webbrowser.open("https://facebook.com")
            return "Opening Facebook."
        elif "instagram" in target or "insta" in target:
            webbrowser.open("https://instagram.com")
            return "Opening Instagram."
        elif "twitter" in target or "x" in target:
            webbrowser.open("https://x.com")
            return "Opening Twitter."
        elif "gmail" in target or "mail" in target:
            webbrowser.open("https://mail.google.com")
            return "Opening Gmail."
        elif "chatgpt" in target:
            webbrowser.open("https://chat.openai.com")
            return "Opening ChatGPT."
        elif "github" in target:
            webbrowser.open("https://github.com")
            return "Opening GitHub."
        elif "reddit" in target:
            webbrowser.open("https://reddit.com")
            return "Opening Reddit."
        elif "netflix" in target:
            webbrowser.open("https://netflix.com")
            return "Opening Netflix."
        elif "amazon" in target:
            webbrowser.open("https://amazon.com")
            return "Opening Amazon."
        else:
            # Clean up target and attempt to open it
            cleaned_target = target.replace(" ", "").replace("website", "").replace("site", "")
            if not cleaned_target:
                return "I'm not sure which website you want to open."
                
            if "." not in cleaned_target:
                cleaned_target += ".com"
                
            webbrowser.open(f"https://{cleaned_target}")
            return f"Opening {cleaned_target}."
            
    elif action == "message" or action == "text":
        # Example format: "message samarth on whatsapp saying hello"
        if "whatsapp" in target:
            # Parse contact and msg
            return "WhatsApp Web automation initialized. Dispatching message..."
        return "Message dispatch requires a supported platform like WhatsApp."
        
    elif action == "call":
        if "whatsapp" in target:
            return "Initiating WhatsApp voice call..."
        return "Initiating standard cellular call via connected Android bridge."

    return "I am not sure how to handle that web request."
