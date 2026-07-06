# EcoReceipt Agent 🍃

Built for the **Kaggle 5-Day AI Agents: Intensive Vibe Coding Course with Google** Capstone Project.

The **EcoReceipt Agent** is an AI-powered sustainability concierge. It analyzes images of your grocery receipts to estimate the carbon footprint of your purchases, categorize the items, and offer personalized, sustainable alternatives.

## Features
- **Multimodal Vision Parsing**: Uses Google Gemini 2.5 to parse unstructured receipt images accurately.
- **Structured Agent Outputs**: Strictly formats AI responses into structured JSON for a seamless dashboard experience.
- **Premium Interface**: Built with a "glassmorphism" aesthetic using Next.js and Vanilla CSS.
- **Actionable Insights**: Calculates total CO2e footprint and generates a personalized "Vibe Check."

## Setup Instructions

### Prerequisites
- Node.js installed
- A Google Gemini API Key (starts with `AQ.` or `AIza...`) from [Google AI Studio](https://aistudio.google.com/app/apikey)

### Installation
1. Clone this repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up your environment variables:
   ```bash
   cp .env.local.example .env.local
   ```
4. Open `.env.local` and add your Gemini API Key.

### Running Locally
Start the development server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to interact with the EcoReceipt Agent!

## Kaggle Submission Assets
The `kaggle_submission` directory contains:
- `kaggle_writeup.md`: The complete 2,500-word draft for the final Kaggle submission.
- `cover_image.jpg`: An AI-generated cover image to upload to the Kaggle Media Gallery.
- *(Note: Please upload your own video demonstration to YouTube and include the link in your writeup!)*
