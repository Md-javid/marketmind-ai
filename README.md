# MarketMind AI - Enterprise Market Intelligence Dashboard

MarketMind AI is a premium, real-time market intelligence platform designed for business strategists, product managers, and enterprise decision-makers. The application combines **Microsoft Foundry IQ** search grounding with advanced LLM reasoning to generate localized, structured market insights, SWOT matrixes, and actionable 30-day Go-To-Market strategy plans.

---

## 🌟 Core Features

- **🛡️ Microsoft Foundry IQ Grounding**: Queries custom corporate knowledge bases via REST services to ground responses in verified market data, preventing AI hallucinations.
- **💎 Liquid-Glass Glassmorphism UI**: High-fidelity, mobile-first design with backdrop blurs, subtle borders, and smooth spring-stagger card animations.
- **🔄 Multi-Step Pipeline Tracker**: Animated loading checklists indicating progress across each logic checkpoint.
- **🌍 Native Multilingual Support**: Supports English, Hindi (हिन्दी), and Tamil (தமிழ்) with typography optimization using Google Fonts (`Noto Sans Devanagari` and `Noto Sans Tamil`).
- **📅 30-Day Actionable GTM Timeline**: Dynamically formulates a week-by-week GTM strategy aligned to target query opportunities.
- **📄 Vector PDF Exporter**: Direct client-side engine using `jsPDF` that formats SWOT, summary cards, and timelines into a printable report with metadata headers and footers.

---

## 🏗️ System Architecture

MarketMind AI relies on a decoupled, secure backend-to-frontend pipeline:

```mermaid
graph TD
    User([User Search Input]) -->|Query, Location, Language| Frontend[Next.js Client Page]
    Frontend -->|POST Request| API_Research[api/research/route.ts]
    
    API_Research -->|Grounded Context Search| Foundry[Microsoft Foundry IQ API]
    Foundry -->|Retrieved Knowledge Context| API_Research
    
    API_Research -->|Prompt + Context| LLM[OpenAI / Azure OpenAI REST]
    LLM -->|Strict JSON Schema| API_Research
    API_Research -->|Response Payload| Frontend
    
    Frontend -->|Render Dashboard| CardsGrid[CSS Grid Layout]
    CardsGrid -->|Generate GTM Roadmap| API_Strategy[api/strategy/route.ts]
    
    API_Strategy -->|SWOT Context| LLM2[OpenAI / Azure OpenAI REST]
    LLM2 -->|Weekly Actions JSON| API_Strategy
    API_Strategy -->|Weekly Schedule| Frontend
    
    CardsGrid -->|Export Report| jsPDF[jsPDF Client Engine]
    jsPDF -->|Download| Report[Executive Intelligence PDF]
```

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18.x or later)
- [npm](https://www.npmjs.com/) (v10.x or later)

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/Md-javid/marketmind-ai.git
   cd marketmind-ai
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the local development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

---

## 🔒 Configuration & Environment Variables

Create a `.env.local` file in your project root to configure active APIs:

```env
# Microsoft Foundry IQ Settings
FOUNDRY_TOKEN=your_foundry_bearer_token
FOUNDRY_KB_ID=marketmind-kb-01

# Option A: OpenAI configuration
OPENAI_API_KEY=sk-proj-your_openai_api_key
# OPENAI_MODEL=gpt-4o

# Option B: Azure OpenAI configuration (Alternative)
# AZURE_OPENAI_API_KEY=your_azure_key
# AZURE_OPENAI_ENDPOINT=https://your-resource.openai.azure.com/
# AZURE_OPENAI_DEPLOYMENT=your-gpt-4o-deployment
```

*Note: If no API keys are provided in the environment, MarketMind AI runs in a high-fidelity **Simulation Mode** using localized query-injected templates so the dashboard is testable offline.*

---

## 📡 API Reference

### 1. Market Analysis Endpoint
- **URL**: `/api/research`
- **Method**: `POST`
- **Payload**:
  ```json
  {
    "query": "Electric Vehicles",
    "type": "industry",
    "region": "Europe",
    "language": "english"
  }
  ```
- **Response Format**:
  ```json
  {
    "success": true,
    "data": {
      "executive_summary": "...",
      "trends": ["..."],
      "competitors": [{"name": "...", "strengths": "...", "weaknesses": "..."}],
      "opportunities": ["..."]
    }
  }
  ```

### 2. GTM Strategy Endpoint
- **URL**: `/api/strategy`
- **Method**: `POST`
- **Payload**: Contains the `query`, `trends`, `competitors`, `opportunities`, `language`, and `region` to return a 4-week structured marketing blueprint.

---

## 🛡️ License
Distributed under the MIT License. See `LICENSE` for more information.
