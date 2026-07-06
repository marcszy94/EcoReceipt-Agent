# EcoReceipt ADK Agent (CLI Version)

This folder contains a standalone, command-line version of the EcoReceipt Agent, built explicitly using **Google's Agent Development Kit (ADK 2.0)**. 

## Purpose
While the main application is a Next.js web app for a beautiful user experience, this CLI version demonstrates mastery of the **ADK** and **Agents CLI** concepts taught in the 5-Day Kaggle Vibe Coding course.

It showcases:
- `google.adk.agents.Agent` instantiation.
- Custom Python tool calling (`calculate_carbon_footprint`, `get_sustainable_alternatives`).
- System instructions tailored for a specific persona.

## Running the Agent

### Prerequisites
Make sure you have the ADK installed in your Python environment:
```bash
pip install google-adk
```

Set your API key (note: the ADK typically looks for `GOOGLE_API_KEY`):
```bash
export GOOGLE_API_KEY="your_api_key_here"
```

### Execution
Run the agent interactively:
```bash
python eco_agent.py
```
