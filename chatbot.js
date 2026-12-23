const companyKnowledge = {
    company: {
        name: "Kuya Mark Wi-Fi",
        owner: "Mark Chito Anteja",
        location: "Brgy. Dao, Oras, Eastern Samar",
        summary: "Kuya Mark Wi-Fi provides internet installation, Piso Wi-Fi systems, computer and printer repair, networking, and technical services.",
        registration: "Kuya Mark Wi-Fi is presented as a registered local business, with Barangay and DTI certificates shown on the website."
    },
    services: [
        {
            name: "Internet installation",
            details: "Router configuration, Wi-Fi deployment, network expansion, cable management, and internet setup for homes and businesses."
        },
        {
            name: "Piso Wi-Fi installation",
            details: "Piso Wi-Fi system installation, hotspot configuration, user management, and bandwidth optimization."
        },
        {
            name: "Computer repair and maintenance",
            details: "PC troubleshooting, software installation, hardware upgrades, system optimization, and preventive maintenance."
        },
        {
            name: "Printer setup and repair",
            details: "Printer installation, driver configuration, network printing setup, troubleshooting, and maintenance."
        },
        {
            name: "Capstone projects and tech solutions",
            details: "Technical implementation, system integration, and custom technology solutions."
        },
        {
            name: "Other technical services",
            details: "Device setup, software configuration, data recovery, backups, and technical consulting."
        }
    ],
    plans: [
        {
            speed: "25 Mbps",
            price: "₱799/month"
        },
        {
            speed: "50 Mbps",
            price: "₱1,199/month"
        }
    ],
    planFeatures: [
        "UPS with up to 3 hours of backup",
        "dual-band 2.4 GHz and 5 GHz router",
        "professional installation",
        "technical support"
    ],
    installation: {
        fee: "₱1,500",
        promotion: "One month of free internet is provided separately from the one-time installation fee.",
        billing: "Monthly billing begins one month after the official installation date."
    },
    contact: {
        mobile: "+63 951 181 6599",
        landline: "055 857 3959",
        email: "00anteja23@gmail.com",
        website: "https://kuyamarkwifi.com",
        facebook: "https://www.facebook.com/markchito"
    }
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
    if (hasAny("who", "owner", "about you", "about yourself", "about kuya", "about mark")) {
        return `The owner is ${companyKnowledge.company.owner}.`;
    }
    if (hasAny("where", "location", "address", "area", "service area")) {
        return `Kuya Mark Wi-Fi serves ${companyKnowledge.company.location}.`;
    }
    if (hasAny("phone", "contact", "email", "number", "call", "facebook")) {
        const { mobile, landline, email, website, facebook } = companyKnowledge.contact;
        return `Mobile: ${mobile}\nLandline: ${landline}\nEmail: ${email}\nWebsite: ${website}\nFacebook: ${facebook}`;
    }
    if (hasAny("installation fee", "install fee", "setup fee")) {
        const { fee, promotion, billing } = companyKnowledge.installation;
        return `The one-time installation fee is ${fee}. ${promotion} ${billing}`;
    }
    if (hasAny("billing", "bill", "pay", "payment date", "first payment")) {
        return `${companyKnowledge.installation.billing} ${companyKnowledge.installation.promotion}`;
    }
    if (hasAny("price", "cost", "how much", "rate", "fee", "quote")
        && hasAny("piso", "hotspot", "computer", "pc", "repair", "printer", "capstone")) {
        return `A separate price for that service isn't listed. Call ${companyKnowledge.contact.mobile} or email ${companyKnowledge.contact.email} to ask for a quote.`;
    }
    if (hasAny("price", "cost", "how much", "rate", "fee", "quote", "plan", "plans", "mbps")) {
        const requestedPlan = companyKnowledge.plans.find(plan => words.has(plan.speed.split(" ")[0]));
        const plans = requestedPlan ? [requestedPlan] : companyKnowledge.plans;
        const planDetails = plans.map(plan => `${plan.speed}: ${plan.price}`).join("\n");
        const features = companyKnowledge.planFeatures.join(", ");
        return `${planDetails}\nIncludes: ${features}.\nOne-time installation fee: ${companyKnowledge.installation.fee}. ${companyKnowledge.installation.promotion}`;
    }
    if (hasAny("piso", "hotspot", "shared", "coin")) {
        const service = companyKnowledge.services[1];
        return `${service.name}: ${service.details}`;
    }
    if (hasAny("computer", "pc", "repair", "printer", "capstone", "project")) {
        return companyKnowledge.services.map(service => `${service.name}: ${service.details}`).join("\n\n");
    }
    if (hasAny("registered", "registration", "license", "licensed", "certificate")) {
        return companyKnowledge.company.registration;
    }
    if (hasAny("company", "business", "businesses", "what do you do", "service", "services", "offer", "internet", "router", "home", "homes", "install", "installation", "setup", "wifi")) {
        return `${companyKnowledge.company.summary}\n\n${companyKnowledge.services.map(service => `${service.name}: ${service.details}`).join("\n\n")}`;
    }
    if (hasAny("support", "troubleshoot", "help", "problem", "issue")) {
        return "Technical support is available for internet, computers, printers, and other listed technical services.";
    }
    if (hasAny("start", "get started", "project", "need", "recommend")) {
        return `Kuya Mark Wi-Fi offers ${companyKnowledge.services.map(service => service.name).join(", ")}. Call ${companyKnowledge.contact.mobile} or email ${companyKnowledge.contact.email} to discuss your needs.`;
    }
    return `I can answer basic questions about ${companyKnowledge.company.name}, its services, plans, and contact details.`;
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
