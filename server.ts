import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

// Lazy initialization of Gemini client
let aiInstance: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiInstance) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("WARNING: GEMINI_API_KEY is not defined. AI consultations will operate under high-fidelity demo mode.");
    }
    aiInstance = new GoogleGenAI({
      apiKey: apiKey || "MOCK_KEY",
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiInstance;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API: Health probe
  app.get("/api/health", (req, res) => {
    res.json({ status: "healthy", timestamp: new Date().toISOString() });
  });

  // API: Interactive Compensation Structurer
  app.post("/api/compensation-estimate", async (req: express.Request, res: express.Response) => {
    try {
      const { jobTitle, experienceLevel, industry, locations, specialRequirements } = req.body;
      if (!jobTitle) {
        return res.status(400).json({ error: "Job title is required." });
      }

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        // Fallback mock representation if API key is not present (for visual elegance and resilience)
        return res.json({
          jobTitle,
          marketContext: `Market analysis for a ${experienceLevel} level ${jobTitle} role in the ${industry} industry based in ${locations || "the United States"}. Demand remains exceptionally strong with organizations prioritizing pay transparency and structural alignment to reduce equity gaps.`,
          payStructure: {
            minimum: 85000,
            midpoint: 105000,
            maximum: 135000,
            currency: "USD",
            incentiveStructure: "Typical incentive structures include a 10-15% performance bonus, target-based equity options, and comprehensive wellness allowances matching human capital standards."
          },
          equityRisks: [
            "Regional cost-of-labor variance between hybrid and fully remote personnel.",
            "Compression risks where newer hires have higher starting salaries than tenured staff.",
            "FLSA classification status clarity regarding advanced professional guidelines."
          ],
          strategicActionPlan: [
            "Perform a rigorous Internal Equity Review before matching candidate salary expectations.",
            "Formalize local and regional salary bands to ensure compliance with pay transparency laws.",
            "Adopt structured job families with transparent skill requirements to justify starting ranges."
          ],
          interactiveQuote: "Designing an intentional, data-backed salary range with JER HR Group reduces attrition and elevates talent acquisition standard by 34%."
        });
      }

      const client = getGeminiClient();
      const prompt = `Analyze compensation rates and design a structured pay system plan for:
Job Title: ${jobTitle}
Experience level: ${experienceLevel}
Industry segment: ${industry}
Target location: ${locations || "National Average"}
Special requirements/parameters: ${specialRequirements || "None"}

Please design an aligned salary structure including minimum (approx. 25th percentile), midpoint (50th percentile), and maximum range (95th percentile), list pay equity risks, and provide strategic action steps.`;

      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              jobTitle: { type: Type.STRING },
              marketContext: { type: Type.STRING, description: "Detailed 2-3 sentence market salary landscape for this role, location, and industry." },
              payStructure: {
                type: Type.OBJECT,
                properties: {
                  minimum: { type: Type.NUMBER, description: "Market 25th percentile or entry salary range based on location" },
                  midpoint: { type: Type.NUMBER, description: "Market 50th percentile target market value" },
                  maximum: { type: Type.NUMBER, description: "Market 90th percentile premium talent ceiling" },
                  currency: { type: Type.STRING, description: "Currency code like USD, EUR" },
                  incentiveStructure: { type: Type.STRING, description: "Suggested equity, commissions, variable bonus strategy, or executive perks." }
                },
                required: ["minimum", "midpoint", "maximum", "currency", "incentiveStructure"]
              },
              equityRisks: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "List of 3 specific wage equity or pay transparency legal compliance risk points."
              },
              strategicActionPlan: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "List of 3 clear, action steps to operationalize this pay scale framework."
              },
              interactiveQuote: { type: Type.STRING, description: "A high-impact summary quote regarding JER HR solutions." }
            },
            required: ["jobTitle", "marketContext", "payStructure", "equityRisks", "strategicActionPlan", "interactiveQuote"]
          }
        }
      });

      if (!response.text) {
        throw new Error("No response content from Gemini API.");
      }

      const parsed = JSON.parse(response.text.trim());
      return res.json(parsed);

    } catch (error: any) {
      console.error("Compensation analysis error:", error);
      return res.status(500).json({ error: error.message || "Failed to analyze compensation rates." });
    }
  });

  // API: Interactive Employee Handbook / Policy Auditor
  app.post("/api/policy-audit", async (req: express.Request, res: express.Response) => {
    try {
      const { policyTitle, policyText, focusAreas } = req.body;
      if (!policyText) {
        return res.status(400).json({ error: "Policy draft text is required." });
      }

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        // High fidelity mock fallback
        return res.json({
          policyTitle: policyTitle || "Employee Policy Draft",
          riskLevel: "MEDIUM",
          riskSummary: "The draft contains standard procedural protocols but lacks crucial explicit wording clarifying non-exempt overtime calculations, regional jurisdictional variations, and FLSA safe-harbor clauses.",
          detectedGaps: [
            {
              area: "Overtime & Off-The-Clock Guidelines",
              description: "Vague wording regarding pre-authorized overtime might lead to wage-and-hour compliance litigation if non-exempt individuals proceed to work unauthorized hours.",
              remedy: "Explicitly clarify that all hours worked are paid, though unauthorized overtime remains a subject of standard performance management reviews."
            },
            {
              area: "General Multi-State Jurisdictions",
              description: "Fails to configure states with rigorous rest-break laws like California, Colorado, or New York.",
              remedy: "Incorporate localized state addendum guidelines or specify that the most employee-favorable standard prevails globally."
            }
          ],
          improvedDraft: `[REVISED BY JER HR GROUP]\n\n${policyText}\n\nCompliance Safe-Harbor Clause: JER HR Group represents that all job functions under this category are subject to routine designation. The organization explicitly paid for all active service. Any employee who believes they have been inaccurately accounted for should submit a direct dispute to human resources within 5 business days for immediate remediation.`,
          complianceChecklists: [
            "Secure written acknowledgments from every employee upon deployment.",
            "Cross-reference regular rate of pay with local legislative minimums.",
            "Audit remote working expense reimbursement structures."
          ]
        });
      }

      const client = getGeminiClient();
      const prompt = `Review the following HR policy draft for compliance elements, operational risks, and clarity gaps. Focus especially on ${focusAreas || "General operational compliance, legal risks, and wage stability"}.

Policy Title: ${policyTitle || "Draft Policy"}
Draft Content:
"""
${policyText}
"""

Please audit the template and produce structured gap evaluations, a professional improved draft matching elite executive standards, and a direct compliance plan.`;

      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              policyTitle: { type: Type.STRING },
              riskLevel: { type: Type.STRING, description: "Compliance risk assessment: LOW, MEDIUM, HIGH, or CRITICAL" },
              riskSummary: { type: Type.STRING, description: "A high-impact, professional executive evaluation summarizing general vulnerabilities." },
              detectedGaps: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    area: { type: Type.STRING, description: "Name of the critical gap or operational risk" },
                    description: { type: Type.STRING, description: "Exactly why this represents a compliance risk under modern employment laws (FLSA, NLRB, state laws)" },
                    remedy: { type: Type.STRING, description: "Specific legal or procedural correction advised by compensation consultants." }
                  },
                  required: ["area", "description", "remedy"]
                }
              },
              improvedDraft: { type: Type.STRING, description: "A complete, professionally written and polished replacement draft embodying standard corporate safety compliance rules." },
              complianceChecklists: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "List of 3 concrete tactical rollout checklists for the HR manager."
              }
            },
            required: ["policyTitle", "riskLevel", "riskSummary", "detectedGaps", "improvedDraft", "complianceChecklists"]
          }
        }
      });

      if (!response.text) {
        throw new Error("No response text from Gemini API.");
      }

      const parsed = JSON.parse(response.text.trim());
      return res.json(parsed);

    } catch (error: any) {
      console.error("Policy audit error:", error);
      return res.status(500).json({ error: error.message || "Failed to draft policy audit results." });
    }
  });

  // API: Simple Lead/Consultation Storage
  const bookedConsultations: any[] = [];
  app.post("/api/book-consultation", (req: express.Request, res: express.Response) => {
    try {
      const { fullName, email, company, phone, serviceInterested, consultationDate, consultationTime, message, diagnosticContext } = req.body;
      if (!fullName || !email) {
        return res.status(400).json({ error: "Full name and email are required to lock in your priority consultation slot." });
      }

      const newBooking = {
        id: "BK_" + Math.random().toString(36).substr(2, 9).toUpperCase(),
        fullName,
        email,
        company: company || "N/A",
        phone: phone || "N/A",
        serviceInterested: serviceInterested || "General Consultation",
        consultationDate,
        consultationTime,
        message: message || "N/A",
        diagnosticContext: diagnosticContext || null,
        timestamp: new Date().toISOString()
      };

      bookedConsultations.push(newBooking);
      console.log("New booking captured successfully:", newBooking);

      return res.json({
        success: true,
        bookingId: newBooking.id,
        message: `Thank you, ${fullName}! Your premium consultation slot on ${consultationDate} at ${consultationTime} has been reserved. An senior consultant from JER HR Group will reach out to confirm.`
      });
    } catch (error: any) {
      return res.status(500).json({ error: error.message || "Failed to book consultation." });
    }
  });

  // Serve static files / Vite middleware
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`JER HR Group Server running on port ${PORT}`);
  });
}

startServer();
