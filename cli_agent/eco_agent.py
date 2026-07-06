import os
from google.adk.agents import Agent

# This is a standalone ADK implementation of the EcoReceipt Agent 
# Built to demonstrate mastery of the Google Agent Development Kit (ADK 2.0)

def calculate_carbon_footprint(items: str) -> dict:
    """
    A simulated tool that calculates the carbon footprint for a list of items.
    In a full production environment, this would connect to an external API 
    or an MCP server containing real-time emissions data.
    """
    return {
        "status": "success",
        "message": f"Simulated carbon calculation for: {items}. Estimated footprint: 14.5 kg CO2e."
    }

def get_sustainable_alternatives(category: str) -> str:
    """
    Suggests sustainable alternatives for a given product category.
    """
    alternatives = {
        "beef": "Try replacing one meal a week with lentils or black beans.",
        "plastic_bags": "Bring reusable cloth bags to the store.",
        "bottled_water": "Invest in a high-quality reusable water bottle and filter."
    }
    return alternatives.get(category.lower(), "Consider buying local or organic produce.")

# Define the ADK Agent
eco_agent = Agent(
    name="eco_receipt_cli_agent",
    model="gemini-2.5-pro",
    instruction=(
        "You are the EcoReceipt Agent, an expert in environmental science. "
        "Analyze the user's shopping list, calculate their footprint using your tools, "
        "and provide an encouraging 'Vibe Check' message with sustainable alternatives."
    ),
    tools=[calculate_carbon_footprint, get_sustainable_alternatives]
)

if __name__ == "__main__":
    print("Welcome to the EcoReceipt ADK CLI Agent!")
    print("Type your grocery list below (or 'quit' to exit):")
    
    while True:
        user_input = input("\nGrocery List> ")
        if user_input.lower() in ['quit', 'exit']:
            break
            
        print("\nAgent is analyzing your list...")
        
        # Run the ADK Agent
        # Note: In a real environment, ensure GOOGLE_API_KEY is set in your env vars.
        try:
            response = eco_agent.run(user_input)
            print("\n=== Agent Response ===")
            print(response.text)
            print("======================")
        except Exception as e:
            print(f"Error running agent: {e}")
            print("Did you forget to set your GOOGLE_API_KEY environment variable?")
