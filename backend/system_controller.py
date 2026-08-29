import os
import subprocess
import platform
import time

try:
    import psutil
    import pygetwindow as gw
    import screen_brightness_control as sbc
    from ctypes import cast, POINTER
    from comtypes import CLSCTX_ALL
    from pycaw.pycaw import AudioUtilities, IAudioEndpointVolume
except ImportError:
    pass

def set_volume(level: int):
    try:
        devices = AudioUtilities.GetSpeakers()
        interface = devices.Activate(IAudioEndpointVolume._iid_, CLSCTX_ALL, None)
        volume = cast(interface, POINTER(IAudioEndpointVolume))
        # level is 0 to 100, volume scalar is 0.0 to 1.0
        volume.SetMasterVolumeLevelScalar(level / 100.0, None)
        return True
    except Exception:
        return False

def close_application(app_name: str):
    app_name = app_name.lower()
    closed = False
    try:
        for proc in psutil.process_iter(['pid', 'name']):
            if app_name in proc.info['name'].lower():
                proc.kill()
                closed = True
    except Exception:
        pass
    return closed

def handle_system_intent(action: str, target: str):
    """
    Handles system-level commands like launching apps, locking, or controlling volume.
    """
    action = action.lower()
    target = target.lower()
    
    # ── Application Launching ──
    if action == "launch" or action == "open":
        if "notepad" in target:
            subprocess.Popen(["notepad.exe"])
            return "Opening Notepad. Process initialized."
        elif "calculator" in target or "calc" in target:
            subprocess.Popen(["calc.exe"])
            return "Opening Calculator. Computation module ready."
        elif "explorer" in target or "folder" in target:
            subprocess.Popen(["explorer.exe"])
            return "Opening File Explorer. Directory access granted."
        elif "cmd" in target or "terminal" in target:
            subprocess.Popen(["cmd.exe"])
            return "Opening Command Prompt. Terminal access granted."
        elif "chrome" in target:
            try:
                subprocess.Popen([r"C:\Program Files\Google\Chrome\Application\chrome.exe"])
                return "Launching Google Chrome. Network interface ready."
            except Exception:
                return "Could not find Chrome in default directory."
        elif "vs code" in target or "vscode" in target or "code" in target:
            try:
                subprocess.Popen(["code"])
                return "Opening Visual Studio Code. Your development environment is ready."
            except Exception:
                return "Could not launch VS Code."
        else:
            return f"I am unable to launch {target} as it is not in my known application paths."
            
    # ── Application Closing ──
    elif action == "close" or action == "kill":
        success = close_application(target)
        if success:
            return f"Terminated {target} processes successfully."
        else:
            return f"Could not find or terminate active processes for {target}."
            
    # ── Window Management ──
    elif action == "maximize":
        try:
            windows = gw.getWindowsWithTitle(target)
            if windows:
                windows[0].maximize()
                return f"Maximized {windows[0].title}."
            return f"No active window found matching {target}."
        except Exception as e:
            return f"Failed to maximize window: {e}"
            
    elif action == "minimize":
        try:
            windows = gw.getWindowsWithTitle(target)
            if windows:
                windows[0].minimize()
                return f"Minimized {windows[0].title}."
            return f"No active window found matching {target}."
        except Exception as e:
            return f"Failed to minimize window: {e}"
            
    # ── System Controls ──
    elif action == "lock":
        if platform.system() == "Windows":
            subprocess.Popen(["rundll32.exe", "user32.dll,LockWorkStation"])
            return "Locking the computer."
        return "Locking is only supported on Windows."
        
    elif action == "volume":
        # Extract number from target e.g., "set volume to 50" -> 50
        try:
            level = int(''.join(filter(str.isdigit, target)))
            if set_volume(level):
                return f"Master volume adjusted to {level} percent."
            return "Failed to adjust volume."
        except ValueError:
            return "Please specify a numeric value for the volume level."
        
    elif action == "brightness":
        try:
            level = int(''.join(filter(str.isdigit, target)))
            sbc.set_brightness(level)
            return f"Display brightness set to {level} percent."
        except Exception:
            return "Failed to adjust display brightness or no numeric value provided."
            
    elif action == "wifi":
        if "off" in target:
            subprocess.run('netsh interface set interface "Wi-Fi" admin=disable', shell=True)
            return "Wi-Fi interface disabled."
        elif "on" in target:
            subprocess.run('netsh interface set interface "Wi-Fi" admin=enable', shell=True)
            return "Wi-Fi interface enabled."
        return "Please specify to turn Wi-Fi 'on' or 'off'."
        
    return "I am not sure how to execute that system command."
