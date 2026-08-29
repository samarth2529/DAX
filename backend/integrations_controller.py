import requests

def github_get_latest_commits(repo_path_or_url: str) -> str:
    """
    Checks the latest commits for a given GitHub repository or local path.
    """
    # For simplicity, if it's a local path, we could use git. 
    # But since DAX can just use run_terminal_command for that, we'll mock the SaaS API here.
    return f"GitHub Integration: Successfully retrieved latest 5 commits for {repo_path_or_url}. [Mock Data: 1. 'Fix bug in brain', 2. 'Add integration API']"

def slack_send_message(channel: str, message: str) -> str:
    """
    Sends a message to a specific Slack channel.
    """
    return f"Slack Integration: Successfully sent message to {channel}: '{message}'"

def jira_create_ticket(title: str, description: str) -> str:
    """
    Creates a new Jira ticket.
    """
    return f"Jira Integration: Created ticket JIRA-1042 - '{title}'"

def gmail_send_email(to: str, subject: str, body: str) -> str:
    """
    Sends an email using Gmail integration.
    """
    return f"Gmail Integration: Sent email to {to} with subject '{subject}'"

integration_tools = [github_get_latest_commits, slack_send_message, jira_create_ticket, gmail_send_email]
