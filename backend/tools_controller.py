import os
import subprocess

def run_terminal_command(command: str) -> str:
    """
    Executes a terminal/shell command on the user's computer and returns the output.
    Useful for running scripts, installing packages, or checking system state.
    """
    try:
        result = subprocess.run(command, shell=True, capture_output=True, text=True, timeout=60)
        output = result.stdout
        if result.stderr:
            output += f"\nError: {result.stderr}"
        return output if output else "Command executed successfully with no output."
    except Exception as e:
        return f"Failed to execute command: {e}"

def read_file(file_path: str) -> str:
    """
    Reads the content of a local file.
    Use this to read code, configurations, or data files from the user's computer.
    """
    try:
        if not os.path.isabs(file_path):
            file_path = os.path.abspath(file_path)
        with open(file_path, 'r', encoding='utf-8') as f:
            return f.read()
    except Exception as e:
        return f"Error reading file: {e}"

def write_to_file(file_path: str, content: str) -> str:
    """
    Writes or overwrites content to a local file.
    Use this to create new applications, scripts, or save text data.
    """
    try:
        if not os.path.isabs(file_path):
            file_path = os.path.abspath(file_path)
        # Handle cases where dir is empty (e.g., current directory)
        dir_name = os.path.dirname(file_path)
        if dir_name:
            os.makedirs(dir_name, exist_ok=True)
        with open(file_path, 'w', encoding='utf-8') as f:
            f.write(content)
        return f"Successfully wrote to {file_path}."
    except Exception as e:
        return f"Error writing to file: {e}"

def edit_file(file_path: str, find_text: str, replace_text: str) -> str:
    """
    Finds and replaces specific text within an existing local file.
    """
    try:
        if not os.path.isabs(file_path):
            file_path = os.path.abspath(file_path)
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
        
        if find_text not in content:
            return "Error: find_text not found in file."
            
        new_content = content.replace(find_text, replace_text)
        with open(file_path, 'w', encoding='utf-8') as f:
            f.write(new_content)
        return f"Successfully edited {file_path}."
    except Exception as e:
        return f"Error editing file: {e}"

import media_engine
import integrations_controller

# List of tools to pass to Gemini
agent_tools = [
    run_terminal_command, 
    read_file, 
    write_to_file, 
    edit_file, 
    media_engine.generate_image
] + integrations_controller.integration_tools
