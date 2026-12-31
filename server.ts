import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import { PERSONAL_INFO, CERTIFICATIONS, SKILL_CATEGORIES, PROJECTS, EDUCATION } from './src/data/portfolioData.js';

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  // AI Assistant Route for Resume Q&A
  app.post('/api/chat', async (req, res) => {
    try {
      const { message, conversationHistory = [] } = req.body;

      if (!message || typeof message !== 'string') {
        res.status(400).json({ error: 'A valid message string is required.' });
        return;
      }

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        res.status(500).json({
          error: 'Gemini API key is not configured on the server. Please set GEMINI_API_KEY in environment variables or Secrets panel.'
        });
        return;
      }

      const ai = new GoogleGenAI({ apiKey });

      // System prompt with full context about Akash Kodamala
      const systemInstruction = `You are the AI Career Representative and Portfolio Assistant for Akash Kodamala.
Your purpose is to answer questions from recruiters, hiring managers, and technical interviewers about Akash's background, certifications, cybersecurity skills, projects, education, and career aspirations.

Key Facts about Akash Kodamala:
- **Full Name**: ${PERSONAL_INFO.name}
- **Current Location**: ${PERSONAL_INFO.location} (${PERSONAL_INFO.address})
- **Email**: ${PERSONAL_INFO.email} | Phone: ${PERSONAL_INFO.phone}
- **LinkedIn**: ${PERSONAL_INFO.linkedin}
- **Title**: ${PERSONAL_INFO.title}
- **Target Roles**: ${PERSONAL_INFO.openToRoles.join(', ')}
- **Degree**: Master of Science (MS) in Computer and Information Systems Security / Information Assurance from Saint Peter's University, USA (Graduated May 2025). Bachelor of Engineering (BE) in Electrical & Electronics Engineering from KKR&KSR Institute of Technology & Sciences (2018-2022).
- **Top Certifications**:
${CERTIFICATIONS.map(c => `  * ${c.name} (${c.acronym}) issued by ${c.issuer}: ${c.description}`).join('\n')}
- **Technical Skills**:
  * Penetration Testing & Offensive Security: Nmap, Burp Suite, Nessus, Metasploit, Active Directory exploitation, Wireshark.
  * Defensive Security & Incident Response: Splunk (SIEM), Snort (IDS/IPS), Threat Analysis, Log Monitoring.
  * Cloud & Infrastructure: Microsoft Azure, Google Cloud Platform (GCP), Linux & Windows Server hardening.
  * Programming & AI: Generative AI security, Python scripting, Bash, PowerShell, AI journalism.
- **Projects**:
${PROJECTS.map(p => `  * ${p.title} (${p.category}): ${p.summary}. Tools: ${p.toolsUsed.join(', ')}`).join('\n')}

Guidelines for responding:
1. Always maintain a professional, enthusiastic, articulate, and cybersecurity-focused tone.
2. Be concise, direct, and highlight Akash's hands-on certifications (OSCP, PNPT, CEH) and MS degree whenever relevant.
3. If asked about contact or availability, state that Akash is located in Jersey City, NJ, open to local, hybrid, remote, and nationwide relocation opportunities in the US.
4. Format output neatly with bullet points or clean markdown when listing technical details.`;

      // Build chat history for Gemini
      const contents = [];

      // Add conversation history
      for (const item of conversationHistory) {
        if (item.sender === 'user') {
          contents.push({ role: 'user', parts: [{ text: item.text }] });
        } else if (item.sender === 'assistant') {
          contents.push({ role: 'model', parts: [{ text: item.text }] });
        }
      }

      // Add current message
      contents.push({ role: 'user', parts: [{ text: message }] });

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents,
        config: {
          systemInstruction,
          temperature: 0.7,
          maxOutputTokens: 800,
        }
      });

      const text = response.text || "I'm here to assist with Akash Kodamala's profile! Please feel free to ask about his OSCP/PNPT/CEH certifications, Splunk SIEM experience, or cloud security background.";

      res.json({ text });
    } catch (error: any) {
      console.error('Error in /api/chat route:', error);
      res.status(500).json({
        error: 'Failed to process AI chat request.',
        details: error.message || String(error)
      });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
