# EcoReceipt Agent 🍃

Built for the **Kaggle 5-Day AI Agents: Intensive Vibe Coding Course with Google** Capstone Project.

## 🌍 The Problem
Consumers are increasingly conscious of their environmental impact but often lack the immediate, accessible data needed to make sustainable choices. While calculating the carbon footprint of an entire lifestyle is complex, everyday grocery shopping is an area where small, informed decisions can yield massive cumulative benefits. However, manually tracking the footprint of individual grocery items is tedious and impractical.

## 💡 The Solution
The **EcoReceipt Agent** is an AI-powered sustainability concierge that bridges this gap. By allowing users to simply snap a photo of their grocery receipt, the agent automates the extraction, categorization, and carbon footprint estimation of their purchases, providing immediate, personalized feedback and sustainable alternatives.

## 🏗️ Agent Architecture

```mermaid
graph TD
    A[User Uploads Receipt Image] --> B[Next.js Client UI]
    B -->|Multipart FormData| C[Next.js API Route /api/analyze]
    
    subgraph Agentic Backend
    C -->|Security Validation| D{Is Valid Image & Size?}
    D -- No --> E[Reject Request]
    D -- Yes --> F[Google Gemini 2.5 Vision]
    F -->|Multimodal Processing| G[Extract Items from Image]
    G -->|Internal Knowledge Base| H[Estimate CO2e per item]
    H -->|Strict responseSchema| I[Format to Structured JSON]
    end
    
    I -->|JSON Response| B
    B --> J[Display Interactive Dashboard & Vibe Check]
```

## ✨ Features
- **Multimodal Vision Parsing**: Uses Google Gemini 2.5 to parse unstructured receipt images accurately.
- **Structured Agent Outputs**: Strictly formats AI responses into structured JSON for a seamless dashboard experience.
- **Premium Interface**: Built with a "glassmorphism" aesthetic using Next.js and Vanilla CSS.
- **Actionable Insights**: Calculates total CO2e footprint and generates a personalized "Vibe Check."
- **ADK Implementation**: Includes a pure Python CLI version of the agent built with the Google Agent Development Kit (ADK) in `/cli_agent`.

## 🚀 Setup & Deployment Instructions

### Local Development Setup
1. Clone this repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up your environment variables:
   ```bash
   cp .env.local.example .env.local
   ```
4. Open `.env.local` and add your Gemini API Key (starts with `AQ.` or `AIza...`) from [Google AI Studio](https://aistudio.google.com/app/apikey).
5. Start the development server:
   ```bash
   npm run dev
   ```

### Deploying to Vercel
This project is highly deployable. To push it live:
1. Push your repository to GitHub.
2. Go to [Vercel](https://vercel.com/) and click **Add New Project**.
3. Import your GitHub repository.
4. In the **Environment Variables** section, add `GEMINI_API_KEY` with your key.
5. Click **Deploy**.

## 📁 Kaggle Submission Assets
The `kaggle_submission` directory contains:
- `kaggle_writeup.md`: The complete draft for the final Kaggle submission.
- `cover_image.jpg`: An AI-generated cover image to upload to the Kaggle Media Gallery.
