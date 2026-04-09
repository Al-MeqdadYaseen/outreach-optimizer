# Outreach Optimizer 🚀

An AI-powered B2B sales tool that generates highly customized cold outreach emails by extracting pain points from a prospect's website and merging them with your value proposition.

## Features

- **Context-Aware AI:** Uses the Gemini API to analyze target company websites and identify implicit/explicit pain points.
- **Hyper-Personalization:** Automatically rewrites your generic pitch to speak directly to the prospect's specific needs.
- **Modern Tech UI:** A sleek, dark-mode interface featuring glassmorphism, cyan neon accents, and smooth animations.
- **Real-Time Feedback:** Animated loading states that explain the AI's thought process step-by-step.
- **Frictionless Workflow:** One-click copy to clipboard for rapid outreach scaling.

## Tech Stack

- **Frontend:** React 19, Vite, Tailwind CSS v4
- **AI Integration:** `@google/genai` (Gemini API)
- **Animations:** Framer Motion (`motion/react`)
- **Icons:** Lucide React

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- A Google Gemini API Key

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/outreach-optimizer.git
   cd outreach-optimizer
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up your environment variables:
   Create a `.env` file in the root directory and add your Gemini API key:
   ```env
   GEMINI_API_KEY=your_api_key_here
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

## Usage

1. Paste text from your prospect's website (About Us, product pages, blog posts) into the **Client Website Text** field.
2. Paste your standard sales pitch or value proposition into the **Your Generic Pitch** field.
3. Click **Initialize Generation** and watch the AI craft a tailored email.
4. Copy the generated output and send!

## License

MIT
