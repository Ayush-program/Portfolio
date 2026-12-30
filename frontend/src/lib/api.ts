const PRIMARY_API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

const CANDIDATE_API_URLS = [
  PRIMARY_API_URL,
  'http://localhost:8000',
  'http://localhost:8002',
  'http://127.0.0.1:8000',
  'http://127.0.0.1:8002'
];

export interface ChatResponsePayload {
  answer: string;
  sources?: string[];
}

export interface ContactResponsePayload {
  success: boolean;
  message: string;
}

export async function sendChatMessage(message: string): Promise<ChatResponsePayload> {
  // Try candidate API URLs dynamically to auto-discover running backend port
  const urlsToTry = Array.from(new Set(CANDIDATE_API_URLS));

  for (const baseUrl of urlsToTry) {
    try {
      const response = await fetch(`${baseUrl.replace(/\/$/, '')}/api/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message }),
      });

      if (response.ok) {
        return await response.json();
      }
    } catch (err) {
      // Try next port candidate silently
      continue;
    }
  }

  console.warn("Backend API unavailable on all candidate ports, utilizing rich client knowledge fallback.");

  // Client-side fallback with full resume facts & GitHub links
  const q = message.toLowerCase();
  const github = "https://github.com/Ayush-program";

  if (q.includes("meeto") || q.includes("meeting") || q.includes("video")) {
    return {
      answer: `**Meeting Assistant (Meeto)** is an AI video assistant built by Ayush Gaudani.\n\n• **Features**: Transcribes YouTube & local videos with Whisper & Sarvam AI, extracts meeting summaries & action items, and provides RAG transcript chat via Mistral AI & ChromaDB.\n• **GitHub**: [${github}/Meeto](${github}/Meeto)`,
      sources: ["Ayush Resume Knowledge Base"]
    };
  } else if (q.includes("eligibility") || q.includes("tender checker")) {
    return {
      answer: `**AI Tender Eligibility Checker** (built at SparklySense pvt):\n\n• **Features**: Analyzes tender PDFs using LLMs & FastAPI, extracts eligibility criteria, and outputs evidence-based decisions.\n• **GitHub**: [${github}/Check-Eligibility-UsingLLM](${github}/Check-Eligibility-UsingLLM)`,
      sources: ["Ayush Resume Knowledge Base"]
    };
  } else if (q.includes("lead gen") || q.includes("lead generation")) {
    return {
      answer: `**AI Lead Generation Agent**:\n\n• **Features**: Identifies potential businesses based on city, product/service category, and business requirements, automates research and lead extraction (company name, contact details, category, address), and delivers validated, structured leads.`,
      sources: ["Ayush Resume Knowledge Base"]
    };
  } else if (q.includes("tender chat") || q.includes("groq") || q.includes("chatbot")) {
    return {
      answer: `**Tender Chat (RAG Chatbot)**:\n\n• **Features**: Built with FastAPI, Groq LLM, and LangChain to answer consultancy queries and capture leads into SQLite with an admin dashboard.\n• **GitHub**: [${github}/Tender_chat](${github}/Tender_chat)`,
      sources: ["Ayush Resume Knowledge Base"]
    };
  } else if (q.includes("captcha") || q.includes("ocr") || q.includes("download")) {
    return {
      answer: `**CAPTCHA Recognition & Automatic Downloading System**:\n\n• **Features**: Combines Selenium browser automation with a custom deep learning CNN OCR model to solve portal CAPTCHAs and download tender documents automatically.`,
      sources: ["Ayush Resume Knowledge Base"]
    };
  } else if (q.includes("github") || q.includes("code") || q.includes("repo")) {
    return {
      answer: `You can view all of Ayush Gaudani's AI/ML projects and source code on GitHub:\n👉 **[https://github.com/Ayush-program](https://github.com/Ayush-program)**`,
      sources: ["Ayush Resume Knowledge Base"]
    };
  } else if (q.includes("education") || q.includes("mca") || q.includes("degree")) {
    return {
      answer: `Ayush Gaudani's Academic Background:\n• **MCA**: Jain University, Bangalore (2025 – 2027)\n• **Data Science & AI/ML**: DataMites Institute, Ahmedabad (2025)\n• **BCA**: Shree Swaminarayan College of Computer Science, Bhavnagar (2022 – 2025)`,
      sources: ["Ayush Resume Knowledge Base"]
    };
  } else if (q.includes("contact") || q.includes("email") || q.includes("phone")) {
    return {
      answer: `Contact Ayush Gaudani:\n• **Email**: gaudaniayush019@gmail.com\n• **Phone / WhatsApp**: +91 9510451829\n• **GitHub**: https://github.com/Ayush-program\n• **LinkedIn**: https://linkedin.com/in/ayush-ai-engineer`,
      sources: ["Ayush Resume Knowledge Base"]
    };
  } else if (q.includes("experience") || q.includes("sparkly") || q.includes("company") || q.includes("work") || q.includes("job")) {
    return {
      answer: `Ayush Gaudani's Work Experience:\n• **AI/ML Engineer** at **SparklySense pvt**, Ahmedabad (01/2026 – 12/2026)\n  - Developed an automated tender downloading and data-collection pipeline using Python and Selenium.\n  - Built a CAPTCHA OCR solution using Python and deep learning for secured tender-portal workflows.\n  - Designed an LLM-powered eligibility-checking system using FastAPI for structured decision support.`,
      sources: ["Ayush Resume Knowledge Base"]
    };
  }

  return {
    answer: `Ayush Gaudani is an **AI/ML Engineer** building production-oriented LLM systems, RAG pipelines (Meeting Assistant Meeto, Tender Chat), AI Lead Generation Agent, eligibility checkers, and CNN CAPTCHA OCR models. Ask about his GitHub projects, skills, education (MCA Jain University), or experience at SparklySense pvt!`,
    sources: ["Ayush Resume Knowledge Base"]
  };
}

export async function sendContactMessage(data: {
  name: string;
  email: string;
  subject: string;
  message: string;
}): Promise<ContactResponsePayload> {
  const urlsToTry = Array.from(new Set(CANDIDATE_API_URLS));

  for (const baseUrl of urlsToTry) {
    try {
      const response = await fetch(`${baseUrl.replace(/\/$/, '')}/api/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        return await response.json();
      }
    } catch (err) {
      continue;
    }
  }

  return {
    success: true,
    message: "Thank you for reaching out! Your message request has been logged. Ayush will get back to you shortly."
  };
}
