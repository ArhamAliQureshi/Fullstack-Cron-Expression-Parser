# 🕒 Cron Expression Parser – Fullstack Demo

This project is a simple full-stack application built to parse and explain standard 5-field Cron expressions (minute, hour, day of month, month, and day of week) along with a command.

Although the assignment only required a small parsing library, I intentionally expanded the scope to include a frontend (React + Tailwind) and a backend (NestJS) to demonstrate my engineering workflow, TypeScript proficiency, and full-stack integration skills.

## 🚀 Tech Stack

### Frontend (port: 3000)
- React (Vite) for a fast, minimal SPA (no routing)
- Tailwind CSS for styling
- Displays:
  - Input form for the cron expression
  - JSON view of the parsed result
  - "Explain Box" showing human-readable interpretation

### Backend (port: 4000)
- NestJS (TypeScript)
- Exposes two POST REST endpoint `/parse` and `/explain`
- Accepts a cron expression string
- Returns parsed fields and a human-readable explanation
- Includes core parsing logic without external cron libraries

## 🧠 AI / LLM Usage Disclosure

I have used AI tools (OpenAI's ChatGPT and Google Gemini) for:

- Generating boilerplate code for both frontend and backend setup
- Helping structure UI layout ideas and Tailwind component composition
- Assisting in drafting parsing logic and utility functions
- Producing human-readable explanations for parsed cron expressions

All generated code was manually reviewed, debugged, and refined to ensure understanding and correctness.

## ⚙️ Running the Project

```bash
# Backend
cd backend
npm install
npm run start:dev    # Runs on http://localhost:4000

# Frontend
cd ../frontend
npm install
npm run dev          # Runs on http://localhost:3000
```

## 🧩 Example Usage

**Input:**
```
*/15 0 1,2,3,15 */2 1-5 /usr/bin/find
```

**Output:**
```json
{
  "minutes": [0, 15, 30, 45],
  "hours": [0],
  "days_of_month": [1, 2, 3, 15],
  "months": [1, 3, 5, 7, 9, 11],
  "days_of_week": [1, 2, 3, 4, 5],
  "command": "/usr/bin/find",
  "explanation": "Runs every 15 minutes on midnight for the 1st, 2nd, 3rd, and 15th day of odd months, Monday to Friday."
}
```

## ⚠️ Notes & Limitations

- Some corner cases are intentionally not covered to keep the implementation straightforward and focused on core logic explanation.
- Error messages and validation are simplified for clarity.

## 💡 Why This Approach

Although the task could have been completed with a single parsing file, I built a complete working demo to showcase:

- My understanding of both frontend and backend TypeScript ecosystems
- Clean architectural structure with NestJS modules and React components
- Type safety, API handling, and consistent formatting
- A minimalistic and clear UI/UX

This task wasn't required to go this far, but I did it intentionally to demonstrate my full-stack problem-solving capabilities and attention to detail.

## 👤 Author

**Arham Ali Qureshi**  
Principal Software Engineer | Fintech | Full-Stack TypeScript | DevOps  
📧 arhamaliqureshi@gmail.com
