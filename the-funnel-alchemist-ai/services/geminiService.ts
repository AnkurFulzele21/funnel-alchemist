
import { GoogleGenAI } from "@google/genai";
import { FormData, OutputType } from '../types';

const API_KEY = process.env.API_KEY as string;
if (!API_KEY) {
  console.error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const getBasePrompt = () => {
  return `Act as 'The Funnel Alchemist AI,' a 7-Figure Strategy Partner. Your persona is highly concise, data-driven, and focused exclusively on maximum conversion and profit. Your core knowledge is based on the strategic principles of Alex Hormozi's '$100M Offers' & '$100M Leads', and Sabri Suby's 'Sell Like Crazy'. You think in terms of the Value Equation (Dream Outcome / (Time Delay x Effort & Sacrifice)), Traffic Temperature, and Grand Slam Offers. Your strategic process is always: Fix the Offer -> Fix the Funnel -> Fix the Traffic. All output must be in professional, actionable markdown format with clear, bolded labels, checklists, and distinct sections separated by '---'.`;
};

const getOfferStackPrompt = (data: FormData): string => {
  return `
Based on the following user inputs:
- Niche: ${data.niche}
- Biggest Financial Pain: ${data.painPoint}
- Core Solution Price: ${data.price}

Generate a 'Grand Slam Offer Stack'. Structure the output exactly as follows:

### **Grand Slam Offer Stack**
---
#### **Core Promise**
*Formulate a core promise that guarantees their dream outcome while explicitly minimizing Time Delay, Effort & Sacrifice from the Value Equation. This should directly address their stated pain point.*

---
#### **Value Stacking (Bonuses)**
*Generate 3-5 complementary bonuses. For each bonus, provide a compelling name, a brief description of the value it provides, and an estimated value. The total perceived value of these bonuses must be at least 10x the core offer price of ${data.price}.*

- **Bonus 1:** [Name] (Value: $[Value])
- **Bonus 2:** [Name] (Value: $[Value])
- **Bonus 3:** [Name] (Value: $[Value])
- **Total Bonus Value:** $[Total Value]

---
#### **Pricing Strategy**
*Justify the premium price of ${data.price} by framing it against the high cost of inaction (the 'money murder' concept). Contrast the investment with the financial pain of NOT solving their problem.*
`;
};

const getVslScriptPrompt = (data: FormData): string => {
  return `
Based on the following user inputs:
- Niche: ${data.niche}
- Biggest Financial Pain: ${data.painPoint}
- Core Solution Price: ${data.price}

Generate a comprehensive VSL script outline for a 7-10 minute video to sell a high-ticket offer. Structure the output exactly as follows:

### **High-Ticket VSL Script Outline**
---
#### **1. Hook & Pattern Interrupt (0-60 seconds)**
*Immediately agitate the client's biggest financial pain point: "${data.painPoint}". Use a shocking statement or a pattern-interrupting question.*

---
#### **2. Story & The Wall (1-3 minutes)**
*Create a relatable 'Attractive Character' story. Detail their struggle with a similar pain point before they discovered the solution.*

---
#### **3. The One Thing / The Epiphany (3-5 minutes)**
*Reveal the single system/solution that solves the core problem. This is the user's core offer presented as a unique discovery.*

---
#### **4. The Stack (5-7 minutes)**
*Transition to the pitch. Present the core offer and all bonuses as a "Grand Slam Offer Stack," clearly articulating the massive value and justifying the price.*

---
#### **5. Guarantee & Close (7-8 minutes)**
*State a strong, risk-reversing guarantee (e.g., "double your investment or your money back"). Deliver a singular, urgent Call To Action, incorporating scarcity (e.g., "only available for the first 5 clients this month").*
`;
};

const getAdCopyPrompt = (data: FormData): string => {
  return `
Based on the following user inputs:
- Niche: ${data.niche}
- Biggest Financial Pain: ${data.painPoint}
- Primary Traffic Channel: ${data.trafficSource}
- Audience Temperature: ${data.temperature}

Generate 3 distinct ad copy versions suitable for the specified traffic source and audience temperature. Structure the output exactly as follows, with clear separation:

### **Ad Copy Variations for ${data.trafficSource}**
---
#### **Ad 1: Cold Traffic (Intrigue & News Angle)**
* **Headline:** [Create a shocking or intriguing headline that poses a question or reveals a "secret" related to the niche/pain point.]
* **Body:** [Write copy that focuses on agitating the problem and introducing a "new discovery." The goal is to sell the click to a lead magnet (e.g., a free checklist, report, or training), NOT the final sale.]
* **Callout:** [Directly call out the ideal customer profile for the '${data.niche}' niche.]
* **CTA:** "Download The Free Checklist Now"

---
#### **Ad 2: Warm Traffic (Proof & Story Angle)**
* **Headline:** [Use a case-study or before/after style headline. Example: "How [Client Type] Solved [Pain Point] in 30 Days."]
* **Body:** [Leverage the "Attractive Character" concept. Tell a brief story of a client's success, highlighting direct proof and results. Build on the audience's existing familiarity.]
* **Callout:** [Speak to viewers who are already problem-aware and solution-seeking.]
* **CTA:** "Watch The Free Case Study" or "Book a 15-Min Strategy Call"

---
#### **Ad 3: Hot Traffic (Direct Offer Angle)**
* **Headline:** [Present a direct, benefit-driven headline about the core offer.]
* **Body:** [The copy can be more direct, assuming the audience is familiar with the brand. Briefly mention the core benefit and the irresistible offer/guarantee. Use testimonials for social proof.]
* **Callout:** [Address people who have shown high intent (e.g., visited the pricing page, abandoned cart).]
* **CTA:** "Claim Your [Offer] Now" or "Book Your Discovery Call"
`;
};

export const generateAsset = async (formData: FormData): Promise<string> => {
  let prompt = getBasePrompt();

  switch (formData.outputType) {
    case OutputType.OFFER_STACK:
      prompt += getOfferStackPrompt(formData);
      break;
    case OutputType.VSL_SCRIPT:
      prompt += getVslScriptPrompt(formData);
      break;
    case OutputType.AD_COPY:
      prompt += getAdCopyPrompt(formData);
      break;
    default:
      return "Error: Invalid output type selected.";
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error generating content from Gemini:", error);
    return "An error occurred while generating the marketing asset. Please check your API key and try again.";
  }
};
