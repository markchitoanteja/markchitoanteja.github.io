const companyKnowledge = {
    company: {
        name: "Kuya Mark Wi-Fi",
        owner: "Mark (known as Kuya Mark)",
        summary: "Kuya Mark Wi-Fi provides practical internet and Piso Wi-Fi installation services for homes, businesses, and communities.",
        approach: "The focus is on straightforward setups, clear guidance, and help with connectivity."
    },
    services: [
        {
            name: "Internet installation",
            details: "Network planning, router setup, cable management, and internet deployment for homes and businesses."
        },
        {
            name: "Piso Wi-Fi installation",
            details: "Piso Wi-Fi machine installation, hotspot configuration, and user access management for shared internet access."
        },
        {
            name: "Technical support",
            details: "Assistance and troubleshooting for internet and Wi-Fi setup questions."
        }
    ],
    contact: "I don't have published phone, email, pricing, or location details. Use the service links on this page to review what Kuya Mark Wi-Fi offers."
};

const chatPanel = document.getElementById("chat-panel");
const chatLauncher = document.querySelector(".chat-launcher");
const chatForm = document.getElementById("chat-form");
const chatInput = document.getElementById("chat-input");
const chatMessages = document.getElementById("chat-messages");

function setChatOpen(isOpen) {
    chatPanel.hidden = !isOpen;
    chatLauncher.setAttribute("aria-expanded", String(isOpen));
    if (isOpen) chatInput.focus();
}

function addMessage(message, sender) {
    const element = document.createElement("div");
    element.className = `message message-${sender}`;
    element.textContent = message;
    chatMessages.appendChild(element);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function answerQuestion(question) {
    const text = question.toLowerCase().replace(/wi[\s-]?fi/g, "wifi")
        .replace(/[^\p{L}\p{N}\s]/gu, " ").trim().replace(/\s+/g, " ");
    const words = new Set(text.split(" "));
    const hasAny = (...terms) => terms.some(term =>
        term.includes(" ") ? ` ${text} `.includes(` ${term} `) : words.has(term)
    );

    if (hasAny("hello", "hi", "hey", "good morning", "good afternoon")) {
        return `Hello! I'm here to answer basic questions about ${companyKnowledge.company.name}.`;
    }
    if (hasAny("price", "cost", "how much", "rate", "fee", "quote")) {
        return companyKnowledge.contact;
    }
    if (hasAny("where", "location", "address", "area", "service area", "phone", "contact", "email", "number")) {
        return companyKnowledge.contact;
    }
    if (hasAny("who", "owner", "mark", "about you", "about kuya")) {
        return `The owner is ${companyKnowledge.company.owner}. ${companyKnowledge.company.summary}`;
    }
    if (hasAny("company", "business", "businesses")) {
        return `${companyKnowledge.company.name}: ${companyKnowledge.company.summary} ${companyKnowledge.company.approach}`;
    }
    if (hasAny("piso", "hotspot", "shared", "coin")) {
        const service = companyKnowledge.services[1];
        return `${service.name}: ${service.details}`;
    }
    if (hasAny("internet", "router", "home", "homes", "install", "installation", "setup", "service", "services", "offer", "wifi")) {
        return companyKnowledge.services.map(service => `${service.name}: ${service.details}`).join("\n\n");
    }
    if (hasAny("support", "troubleshoot", "help", "problem", "issue")) {
        return `${companyKnowledge.services[2].details} ${companyKnowledge.company.approach}`;
    }
    if (hasAny("start", "get started", "project", "need", "recommend")) {
        return `Tell me what kind of connection you're looking for. ${companyKnowledge.services.map(service => service.name).join(", ")} are the main services described on this page.`;
    }
    return `I can answer basic questions about Kuya Mark Wi-Fi, internet installation, Piso Wi-Fi, and support. ${companyKnowledge.contact}`;
}

function askQuestion(question) {
    const cleanQuestion = question.trim();
    if (!cleanQuestion) return;
    addMessage(cleanQuestion, "user");
    addMessage(answerQuestion(cleanQuestion), "assistant");
}

document.querySelectorAll("[data-chat-open]").forEach(button => {
    button.addEventListener("click", () => setChatOpen(true));
});
document.querySelector("[data-chat-close]").addEventListener("click", () => setChatOpen(false));
chatForm.addEventListener("submit", event => {
    event.preventDefault();
    askQuestion(chatInput.value);
    chatInput.value = "";
    chatInput.focus();
});
document.querySelectorAll("[data-question]").forEach(button => {
    button.addEventListener("click", () => askQuestion(button.dataset.question));
});
document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !chatPanel.hidden) setChatOpen(false);
});
document.getElementById("current-year").textContent = String(new Date().getFullYear());
