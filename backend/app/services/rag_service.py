import json
import os
from pathlib import Path
from typing import Dict, Any, List

DATA_PATH = Path(__file__).parent.parent / "data" / "portfolio.json"

class PortfolioRAG:
    def __init__(self):
        self.data = self._load_data()

    def _load_data(self) -> Dict[str, Any]:
        if not DATA_PATH.exists():
            return {}
        with open(DATA_PATH, "r", encoding="utf-8") as f:
            return json.load(f)

    def get_profile(self) -> Dict[str, Any]:
        return self.data.get("profile", {})

    def get_education(self) -> List[Dict[str, Any]]:
        return self.data.get("education", [])

    def get_projects(self) -> List[Dict[str, Any]]:
        return self.data.get("projects", [])

    def get_project_by_slug(self, slug: str) -> Dict[str, Any]:
        projects = self.get_projects()
        for p in projects:
            if p.get("slug") == slug or p.get("id") == slug:
                return p
        return {}

    def get_skills(self) -> Dict[str, Any]:
        return self.data.get("skills", {})

    def get_experience(self) -> List[Dict[str, Any]]:
        return self.data.get("experience", [])

    def get_services(self) -> List[Dict[str, Any]]:
        return self.data.get("services", [])

    def search_context(self, query: str) -> str:
        q = query.lower()
        context_parts = []
        
        prof = self.get_profile()
        context_parts.append(
            f"Candidate Name: {prof.get('fullName', prof.get('name'))}\n"
            f"Title: {prof.get('title')} ({prof.get('secondaryTitle')})\n"
            f"Bio: {prof.get('bio')}\n"
            f"About: {prof.get('about')}\n"
            f"Location: {prof.get('location')} | Phone: {prof.get('phone')}\n"
            f"Contact Email: {prof.get('email')} | GitHub Profile: {prof.get('github')} | LinkedIn: {prof.get('linkedin')}"
        )

        # Education
        edu = self.get_education()
        if edu:
            e_str = "Education & Qualifications:\n"
            for e in edu:
                e_str += f"- {e['degree']} at {e['institution']}, {e['location']} ({e['period']})\n"
            context_parts.append(e_str)

        # Projects match
        projects = self.get_projects()
        matched_projects = []
        for p in projects:
            p_text = f"{p.get('title')} {p.get('description')} {p.get('problem')} {p.get('solution')} {' '.join(p.get('technologies', []))}".lower()
            if any(term in p_text for term in q.split()):
                matched_projects.append(p)
        
        if matched_projects:
            p_str = "Relevant GitHub Projects:\n"
            for mp in matched_projects:
                p_str += f"- {mp['title']}: {mp['description']}\n  GitHub URL: {mp.get('githubUrl')}\n  Technologies: {', '.join(mp.get('technologies', []))}\n  Architecture: {mp.get('architecture')}\n"
            context_parts.append(p_str)
        else:
            p_str = "All Projects Overview:\n"
            for mp in projects:
                p_str += f"- {mp['title']} ({mp['category']}): {mp['description']} | GitHub: {mp.get('githubUrl')}\n"
            context_parts.append(p_str)

        # Skills
        skills = self.get_skills()
        sk_str = "Technical Skills & Frameworks:\n"
        for cat, items in skills.items():
            sk_str += f"- {cat.replace('_', ' ').title()}: {', '.join(items)}\n"
        context_parts.append(sk_str)

        # Experience
        exp = self.get_experience()
        exp_str = "Work Experience:\n"
        for e in exp:
            exp_str += f"- {e['role']} at {e['company']} ({e['location']}, {e['period']}): {e['description']}\n  Responsibilities:\n"
            for r in e.get("responsibilities", []):
                exp_str += f"    * {r}\n"
        context_parts.append(exp_str)

        return "\n\n".join(context_parts)

    def generate_smart_fallback(self, query: str) -> str:
        q = query.lower().strip()
        prof = self.get_profile()
        github = prof.get('github', 'https://github.com/Ayush-program')

        if any(w in q for w in ["contact", "email", "phone", "hire", "reach", "talk", "connect", "call"]):
            return (
                f"You can contact **Ayush Gaudani** directly:\n"
                f"• **Email**: {prof.get('email')}\n"
                f"• **Phone / WhatsApp**: {prof.get('phone')}\n"
                f"• **LinkedIn**: {prof.get('linkedin')}\n"
                f"• **GitHub**: {github}\n"
                f"• **Location**: {prof.get('location')}"
            )
        elif any(w in q for w in ["github", "code", "repo", "repository", "link"]):
            return (
                f"You can explore all of Ayush Gaudani's open-source projects on GitHub at:\n"
                f"👉 **[{github}]({github})**\n\n"
                f"Featured Repositories:\n"
                f"• **Eligibility Checker**: [Ayush-program/Check-Eligibility-UsingLLM]({github}/Check-Eligibility-UsingLLM)\n"
                f"• **Tender Chat RAG**: [Ayush-program/Tender_chat]({github}/Tender_chat)\n"
                f"• **Meeting Assistant (Meeto)**: [Ayush-program/Meeto]({github}/Meeto)"
            )
        elif any(w in q for w in ["meeto", "meeting", "video", "transcribe", "whisper", "sarvam"]):
            p = self.get_project_by_slug("meeting-assistant-meeto")
            return (
                f"**{p.get('title')}** is an AI video assistant built by Ayush Gaudani.\n\n"
                f"• **Description**: {p.get('description')}\n"
                f"• **Technologies**: {', '.join(p.get('technologies', []))}\n"
                f"• **GitHub Repo**: [{p.get('githubUrl')}]({p.get('githubUrl')})\n"
                f"• **Key Features**: Transcribes YouTube & local videos with Whisper & Sarvam AI, generates action items & summaries, and provides RAG transcript chat via Mistral AI & ChromaDB."
            )
        elif any(w in q for w in ["tender eligibility", "eligibility checker", "tender checker"]):
            p = self.get_project_by_slug("tender-eligibility-checker")
            return (
                f"**{p.get('title')}** is built by Ayush Gaudani at SparklySense pvt!\n\n"
                f"• **Description**: {p.get('description')}\n"
                f"• **Technologies**: {', '.join(p.get('technologies', []))}\n"
                f"• **GitHub Repo**: [{p.get('githubUrl')}]({p.get('githubUrl')})\n"
                f"• **Architecture**: {p.get('architecture')}"
            )
        elif any(w in q for w in ["lead gen", "lead generation"]):
            p = self.get_project_by_slug("ai-lead-generation-agent")
            return (
                f"**{p.get('title')}** is an AI automation project built by Ayush Gaudani.\n\n"
                f"• **Description**: {p.get('description')}\n"
                f"• **Technologies**: {', '.join(p.get('technologies', []))}\n"
                f"• **Architecture**: {p.get('architecture')}"
            )
        elif any(w in q for w in ["tender chat", "groq", "sqlite", "lead"]):
            p = self.get_project_by_slug("tender-chat-chatbot")
            return (
                f"**{p.get('title')}** is a high-performance tender consultancy chatbot.\n\n"
                f"• **Description**: {p.get('description')}\n"
                f"• **Technologies**: {', '.join(p.get('technologies', []))}\n"
                f"• **GitHub Repo**: [{p.get('githubUrl')}]({p.get('githubUrl')})\n"
                f"• **Key Features**: Answers tender consultancy queries via Groq LLM & LangChain RAG, stores leads in SQLite, and provides an admin usage dashboard."
            )
        elif any(w in q for w in ["captcha", "ocr", "download"]):
            p = self.get_project_by_slug("captcha-ocr-tender-downloader")
            return (
                f"**{p.get('title')}** combines Selenium headless browser automation with a custom deep learning CNN OCR model to solve portal CAPTCHAs, download tenders automatically, and log metadata in MySQL."
            )
        elif any(w in q for w in ["education", "degree", "mca", "university", "bca", "college"]):
            edu = self.get_education()
            lines = [f"• **{e['degree']}** — {e['institution']}, {e['location']} ({e['period']})" for e in edu]
            return "Ayush Gaudani's academic qualifications:\n" + "\n".join(lines)
        elif any(w in q for w in ["project", "build", "portfolio", "work"]):
            projects = self.get_projects()
            lines = [f"• **{p['title']}** ({p['category']}): {p['description']} - [GitHub]({p['githubUrl']})" for p in projects[:5]]
            return "Ayush Gaudani has built several production AI/ML projects:\n" + "\n".join(lines)
        elif any(w in q for w in ["skill", "stack", "tech", "python", "fastapi", "langchain", "agent"]):
            skills = self.get_skills()
            return (
                f"Ayush Gaudani's technical stack:\n"
                f"• **Programming & Backend**: {', '.join(skills.get('programming_backend', []))}\n"
                f"• **LLM / GenAI**: {', '.join(skills.get('llm_genai', []))}\n"
                f"• **ML / Deep Learning**: {', '.join(skills.get('ml_deeplearning', []))}\n"
                f"• **Data / Database**: {', '.join(skills.get('data_database', []))}\n"
                f"• **Automation & Tools**: {', '.join(skills.get('automation_tools', []))}"
            )
        elif any(w in q for w in ["experience", "intern", "company", "work", "job", "sparkly", "sparklysense"]):
            exp = self.get_experience()
            lines = [f"• **{e['role']}** at **{e['company']}** ({e['period']} | {e['location']}): {e['description']}" for e in exp]
            return "Ayush Gaudani's work experience:\n" + "\n".join(lines)

        return (
            f"Ayush Gaudani is an **{prof.get('title')}** specializing in building production-ready AI Agents, RAG pipelines, "
            f"Document Intelligence, Computer Vision, and FastAPI backends. Ask about his GitHub projects (e.g. Eligibility Checker, Tender Chat, Meeting Assistant Meeto, AI Lead Generation Agent), skills, education (MCA Jain University), or work at SparklySense pvt!"
        )

rag_engine = PortfolioRAG()
