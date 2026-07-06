# EcoReceipt Agent: Your Sustainable Shopping Concierge
**Subtitle:** Automating Carbon Footprint Tracking & Sustainable Recommendations from Grocery Receipts

**Track:** Agents for Good

## 1. Problem Definition
Consumers are increasingly conscious of their environmental impact but often lack the immediate, accessible data needed to make sustainable choices. While calculating the carbon footprint of an entire lifestyle is complex, everyday grocery shopping is an area where small, informed decisions can yield massive cumulative benefits. However, manually tracking the footprint of individual grocery items is tedious and impractical. 

The goal of the **EcoReceipt Agent** is to bridge this gap. By allowing users to simply snap a photo of their grocery receipt, the agent automates the extraction, categorization, and carbon footprint estimation of their purchases, providing immediate, personalized feedback.

## 2. Solution Design
We designed the EcoReceipt Agent to be frictionless. The core agent architecture relies on a multimodal approach:
- **Vision Parsing:** The agent utilizes Google's Gemini Vision capabilities to read and parse unstructured receipt images, extracting item names accurately regardless of the store's receipt formatting.
- **Agentic Reasoning:** Once items are extracted, the agent uses its training data in environmental science to estimate the CO2e (carbon dioxide equivalent) for each item based on average emissions data (e.g., recognizing that beef has a higher footprint than locally sourced vegetables).
- **Structured Output Generation:** Using the new `@google/genai` SDK, the agent is constrained to output structured JSON data conforming to a strict schema. This ensures the frontend can reliably render the item breakdown, carbon estimates, and sustainable alternatives without hallucination-induced formatting errors.
- **Personalized "Vibe Check":** Beyond raw numbers, the agent provides a synthesized, encouraging "Vibe Check"—a personalized summary of the user's shopping habits that highlights exactly where they can improve their sustainability.

## 3. Implementation Details & Architecture
The project was implemented as a modern web application:
- **Frontend:** Built with Next.js (App Router) and React. The UI features a premium, glassmorphism design with dynamic gradient backgrounds to provide an engaging, modern "vibe."
- **Backend & Agent Logic:** The Next.js API route handles the image upload and interfaces directly with the Gemini 2.5 API using `@google/genai`. We use `responseSchema` to enforce a deterministic JSON return structure containing the total footprint, item array, and the personalized vibe check message.

```mermaid
graph TD
    A[User Uploads Receipt] --> B[Next.js Client]
    B -->|FormData| C[Next.js API Route /api/analyze]
    C -->|Security Validation| D{Valid Image & Size?}
    D -- Yes --> F[Google Gemini 2.5 Vision]
    F -->|Multimodal Processing| G[Extract Items]
    G -->|Internal Knowledge Base| H[Estimate CO2e per item]
    H -->|responseSchema| I[Format to Structured JSON]
    I -->|JSON Response| B
```

### The Project Journey & The Build
The journey of building this project started with the realization that users need zero-friction tools for sustainability. Initially, we faced challenges with the LLM hallucinating JSON structures when parsing dense receipts. To overcome this, we heavily leveraged the `responseSchema` feature taught in the course, forcing the agent to act as a deterministic data engine rather than a chatbot. Furthermore, the entire architecture and implementation were heavily accelerated using **Antigravity**, Google's agentic IDE, demonstrating the true "vibe coding" workflow taught in the course.

## 4. Demonstrating Course Concepts
This project was explicitly designed to apply the core concepts from the **5-Day AI Agents: Intensive Vibe Coding Course**:

1. **Security Features (Code):** The main Next.js backend (`src/app/api/analyze/route.js`) implements robust security features, including explicit MIME type validation to prevent malicious uploads, strict 5MB file size limiting to prevent denial-of-service, and backend-level API key structure validation before requests are sent to Google.
2. **Agent / Multi-agent system (ADK) (Code):** Alongside the web app, I have included a pure Python implementation of the agent in the `/cli_agent/eco_agent.py` directory. This script uses `google.adk.agents.Agent` and custom Python tool calling (`calculate_carbon_footprint`) to demonstrate mastery of the Google ADK 2.0 framework and the Agents CLI.
3. **Deployability & Antigravity (Video):** The project is structured as a modern Next.js application, making it highly deployable via Vercel or Cloud Run. Furthermore, the entire architecture and implementation were heavily accelerated using **Antigravity**, Google's agentic IDE, demonstrating the true "vibe coding" workflow taught in the course. (See attached video demonstration for the deployment and workflow in action).

## 5. Conclusion & Future Value
The EcoReceipt Agent demonstrates how AI can reduce the friction of sustainable living. By transforming an everyday artifact—a receipt—into an actionable environmental dashboard, it empowers users to make better choices without requiring them to become data entry clerks. In the future, this agent could be expanded to integrate directly with digital wallet receipts or provide gamified leaderboards for reducing carbon footprints over time.

---

### Submission Assets Checklist
- [x] **Kaggle Writeup:** (This document)
- [ ] **Media Gallery:** (Attach the cover image generated in this conversation)
- [ ] **Video:** (Record a <5 min Loom or YouTube video demonstrating the UI and agent response)
- [ ] **Project Link:** (Deploy the Next.js app to Vercel and paste the link here)
