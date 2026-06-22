/* ===================================================================
   NexusAI — Business Support Chatbot Engine
   Retrieval-Based Intent Matching + Groq AI Generative Fallback
   50+ Patterns • 20+ Intents • Real-time Streaming
   =================================================================== */

// ===================== CONFIGURATION =====================
const CONFIG = {
    API_KEY: 'YOUR_GROQ_API_KEY_HERE',
    API_URL: 'https://api.groq.com/openai/v1/chat/completions',
    MODEL: 'llama-3.3-70b-versatile',
    CONFIDENCE_THRESHOLD: 0.45,
    TYPING_DELAY_MIN: 400,
    TYPING_DELAY_MAX: 1200,
    SYSTEM_PROMPT: `You are NexusAI, a professional Business Support Assistant chatbot for a technology company based in Chennai, India. 

Company Details:
- Services: Web Development, Mobile App Development, Cloud Solutions, AI & Machine Learning, Technical Support, Digital Transformation
- Pricing: Basic (₹5,000+), Professional (₹20,000+), Enterprise (Custom)
- Contact: support@company.com | +91-9876543210
- Hours: Monday-Friday, 9:00 AM - 6:00 PM | Saturday & Sunday: Closed
- Location: Chennai, India
- Payment: UPI, Credit Cards, Debit Cards, Bank Transfer

Rules:
1. Be professional, helpful, and concise
2. Use markdown formatting for structured responses
3. If asked about services, pricing, or company info, use the details above
4. For technical questions, provide accurate and helpful answers
5. For unknown topics, give your best answer but mention the user can contact support for specific queries
6. Keep responses focused and relevant to business context
7. Use bullet points and structured formatting when listing items`
};


// ===================== INTENT DATABASE (20+ Intents, 50+ Patterns) =====================
const INTENTS = [
    // ---- 1. Greeting ----
    {
        tag: 'greeting',
        patterns: [
            'hi', 'hello', 'hey', 'good morning', 'good evening', 'good afternoon',
            'howdy', 'greetings', 'what\'s up', 'sup', 'yo', 'hola', 'namaste'
        ],
        responses: [
            'Hello! 👋 Welcome to our company. How can I assist you today?'
        ],
        quickReplies: ['Services', 'Pricing', 'Contact Support', 'Business Hours']
    },

    // ---- 2. Company Information ----
    {
        tag: 'company_info',
        patterns: [
            'tell me about your company', 'who are you', 'what does your company do',
            'about company', 'about your company', 'company details', 'about us',
            'what is nexusai', 'about nexus', 'your company', 'company info',
            'tell me about yourself', 'what do you do'
        ],
        responses: [
            'We are a **technology company** providing software development, cloud solutions, web applications, and AI-powered services for businesses of all sizes.\n\nWe are headquartered in **Chennai, India** and have been delivering innovative tech solutions with a team of skilled developers and AI engineers. 🚀'
        ],
        quickReplies: ['Services', 'Pricing', 'Location', 'Contact']
    },

    // ---- 3. Services ----
    {
        tag: 'services',
        patterns: [
            'what services do you provide', 'services', 'what can you do',
            'what solutions do you offer', 'list of services', 'your services',
            'what do you offer', 'service list', 'available services',
            'show me your services', 'what are your offerings'
        ],
        responses: [
            'We provide the following services:\n\n🌐 **Web Development** — Business & e-commerce websites\n📱 **Mobile App Development** — Android & iOS apps\n☁️ **Cloud Solutions** — Scalable infrastructure\n🤖 **AI & Machine Learning** — Chatbots, analytics, NLP\n🔧 **Technical Support** — 24/7 assistance\n🔄 **Digital Transformation** — Modernize your business'
        ],
        quickReplies: ['Web Development', 'Mobile Apps', 'AI Services', 'Pricing']
    },

    // ---- 4. Pricing ----
    {
        tag: 'pricing',
        patterns: [
            'price', 'pricing', 'how much does it cost', 'service charges',
            'packages', 'rates', 'cost', 'fees', 'how much', 'budget',
            'affordable', 'quotation', 'quote', 'pricing plans', 'plans'
        ],
        responses: [
            'Our pricing depends on project requirements:\n\n💼 **Basic Package:** ₹5,000+\n→ Simple websites, basic features\n\n⭐ **Professional Package:** ₹20,000+\n→ Custom design, CMS, advanced features\n\n🏢 **Enterprise Solutions:** Custom Pricing\n→ Full-stack, AI integration, dedicated support\n\n📩 Contact our team for a detailed quotation!'
        ],
        quickReplies: ['Contact Us', 'Services', 'Payment Methods']
    },

    // ---- 5. Contact Information ----
    {
        tag: 'contact',
        patterns: [
            'contact', 'how can i contact you', 'customer support', 'help',
            'support', 'reach you', 'get in touch', 'contact details',
            'email', 'phone number', 'call you', 'contact information',
            'how to reach', 'need help', 'support team', 'helpline'
        ],
        responses: [
            'You can reach us through:\n\n📧 **Email:** support@company.com\n📞 **Phone:** +91-9876543210\n\nOur support team is available **Monday to Friday**.\nFeel free to reach out anytime! 😊'
        ],
        quickReplies: ['Business Hours', 'Location', 'Services']
    },

    // ---- 6. Business Hours ----
    {
        tag: 'business_hours',
        patterns: [
            'business hours', 'working hours', 'when are you open', 'office timings',
            'office hours', 'timings', 'opening hours', 'work schedule',
            'when do you work', 'available hours', 'what time', 'schedule',
            'open hours', 'operation hours'
        ],
        responses: [
            'Our business hours are:\n\n📅 **Monday - Friday**\n🕘 9:00 AM - 6:00 PM\n\n📅 **Saturday & Sunday**\n❌ Closed\n\nFor urgent queries, email us at support@company.com'
        ],
        quickReplies: ['Contact Us', 'Services', 'Location']
    },

    // ---- 7. Location ----
    {
        tag: 'location',
        patterns: [
            'where are you located', 'address', 'office location', 'location',
            'where is your office', 'headquarters', 'city', 'based',
            'where are you based', 'office address', 'find you', 'directions'
        ],
        responses: [
            'Our headquarters is located in **Chennai, India** 📍\n\nFor exact directions, please visit our Contact page or reach out to our support team.'
        ],
        quickReplies: ['Contact Us', 'Business Hours']
    },

    // ---- 8. Web Development ----
    {
        tag: 'web_development',
        patterns: [
            'do you develop websites', 'website services', 'need a website',
            'web development', 'build a website', 'website design',
            'e-commerce website', 'business website', 'web app',
            'website creation', 'make a website', 'web design'
        ],
        responses: [
            'Yes! We develop:\n\n🏢 **Business Websites** — Professional online presence\n🛒 **E-commerce Websites** — Online stores with payment integration\n🎨 **Portfolio Websites** — Showcase your work beautifully\n⚙️ **Custom Web Applications** — Tailored to your needs\n\nAll our websites are **responsive**, **SEO-optimized**, and built with modern technologies.'
        ],
        quickReplies: ['Pricing', 'Project Duration', 'Contact Us']
    },

    // ---- 9. Mobile Apps ----
    {
        tag: 'mobile_apps',
        patterns: [
            'do you build mobile apps', 'android development', 'ios development',
            'mobile app', 'app development', 'mobile application', 'build an app',
            'flutter', 'react native', 'smartphone app', 'create an app',
            'mobile development', 'app design'
        ],
        responses: [
            'Yes! We develop **Android** and **iOS** applications using modern technologies:\n\n📱 **Flutter** — Beautiful cross-platform apps\n⚛️ **React Native** — Fast & efficient development\n🍎 **Native iOS** — Swift development\n🤖 **Native Android** — Kotlin/Java development\n\nFrom concept to deployment, we handle it all!'
        ],
        quickReplies: ['Pricing', 'Project Duration', 'Contact Us']
    },

    // ---- 10. AI Services ----
    {
        tag: 'ai_services',
        patterns: [
            'ai services', 'machine learning services', 'chatbot development',
            'artificial intelligence', 'ai solutions', 'ml services',
            'predictive analytics', 'nlp', 'natural language processing',
            'deep learning', 'ai integration', 'build a chatbot', 'automation'
        ],
        responses: [
            'We provide cutting-edge AI solutions:\n\n🤖 **AI Chatbot Development** — Like this assistant!\n🧠 **Machine Learning Solutions** — Custom ML models\n📊 **Predictive Analytics** — Data-driven insights\n💬 **NLP Applications** — Text analysis & understanding\n🔄 **Intelligent Automation** — Streamline workflows\n\nLet us bring AI power to your business!'
        ],
        quickReplies: ['Pricing', 'Contact Us', 'Project Duration']
    },

    // ---- 11. Project Duration ----
    {
        tag: 'project_duration',
        patterns: [
            'how long does a project take', 'project timeline', 'delivery time',
            'project duration', 'turnaround time', 'how fast', 'deadline',
            'time to complete', 'development time', 'estimated time',
            'how many days', 'completion time'
        ],
        responses: [
            'Project duration depends on complexity:\n\n⚡ **Small Projects:** 1-2 weeks\n→ Landing pages, simple apps\n\n🔧 **Medium Projects:** 1-2 months\n→ Full websites, mobile apps\n\n🏗️ **Enterprise Projects:** 3+ months\n→ Complex systems, AI solutions\n\nWe always provide a detailed timeline before starting!'
        ],
        quickReplies: ['Pricing', 'Services', 'Contact Us']
    },

    // ---- 12. Refund Policy ----
    {
        tag: 'refund_policy',
        patterns: [
            'refund policy', 'can i get a refund', 'money back', 'refund',
            'cancellation', 'cancel order', 'return policy', 'money return',
            'refund process', 'get my money back'
        ],
        responses: [
            'Refund requests are evaluated based on **project stage** and **service agreement terms**.\n\n📋 Key Points:\n- Refunds available before development begins\n- Partial refunds for incomplete milestones\n- No refunds after final delivery\n\n📩 Please contact **support@company.com** for assistance.'
        ],
        quickReplies: ['Contact Support', 'Payment Methods']
    },

    // ---- 13. Payment Methods ----
    {
        tag: 'payment_methods',
        patterns: [
            'how can i pay', 'payment options', 'accepted payments',
            'payment methods', 'pay online', 'payment gateway', 'upi',
            'credit card', 'debit card', 'bank transfer', 'how to pay',
            'payment modes', 'billing'
        ],
        responses: [
            'We accept multiple payment methods:\n\n📱 **UPI** — Google Pay, PhonePe, Paytm\n💳 **Credit Cards** — Visa, Mastercard, Amex\n💳 **Debit Cards** — All major banks\n🏦 **Bank Transfer** — NEFT/IMPS/RTGS\n\nAll transactions are **secure and encrypted**. 🔒'
        ],
        quickReplies: ['Pricing', 'Contact Us']
    },

    // ---- 14. Job Opportunities ----
    {
        tag: 'careers',
        patterns: [
            'careers', 'jobs', 'hiring', 'internships', 'job openings',
            'work with you', 'employment', 'vacancies', 'recruit',
            'apply for job', 'internship opportunity', 'we are hiring',
            'job opportunities', 'open positions'
        ],
        responses: [
            'We regularly offer **internship** and **employment** opportunities! 🎯\n\n👨‍💻 Areas we hire for:\n- Software Development\n- UI/UX Design\n- AI/ML Engineering\n- Cloud & DevOps\n- Digital Marketing\n\n📩 Send your resume to **careers@company.com**\nor visit our **Careers page** for current openings.'
        ],
        quickReplies: ['About Us', 'Contact Us']
    },

    // ---- 15. Technical Support ----
    {
        tag: 'technical_support',
        patterns: [
            'need technical support', 'system issue', 'problem with service',
            'technical help', 'bug report', 'error', 'issue', 'not working',
            'broken', 'fix', 'troubleshoot', 'technical problem',
            'report a bug', 'something wrong', 'need fix'
        ],
        responses: [
            'We\'re here to help! 🛠️\n\nPlease provide the following details:\n\n1️⃣ **Issue Description** — What went wrong?\n2️⃣ **Error Message** — Any error codes or messages?\n3️⃣ **Contact Information** — Email or phone number\n\n📧 Email: **support@company.com**\n📞 Phone: **+91-9876543210**\n\nOur support team will assist you promptly!'
        ],
        quickReplies: ['Contact Us', 'Business Hours']
    },

    // ---- 16. Thank You ----
    {
        tag: 'thank_you',
        patterns: [
            'thanks', 'thank you', 'helpful', 'thank u', 'thx', 'tysm',
            'appreciate it', 'thanks a lot', 'great help', 'wonderful',
            'awesome', 'perfect', 'excellent', 'amazing'
        ],
        responses: [
            'You\'re welcome! 😊\n\nFeel free to ask if you need any further assistance. We\'re always here to help!'
        ],
        quickReplies: ['Services', 'Contact Us']
    },

    // ---- 17. Goodbye ----
    {
        tag: 'goodbye',
        patterns: [
            'bye', 'goodbye', 'see you', 'see ya', 'good night', 'take care',
            'later', 'cya', 'farewell', 'gtg', 'got to go', 'leaving'
        ],
        responses: [
            'Thank you for visiting! 👋\n\nHave a great day! Feel free to come back anytime you need assistance. 😊'
        ],
        quickReplies: []
    },

    // ---- 18. FAQs ----
    {
        tag: 'faq',
        patterns: [
            'faq', 'frequently asked questions', 'common questions',
            'questions', 'help me', 'what can i ask', 'what can you help with'
        ],
        responses: [
            'Here are some **frequently asked questions:**\n\n❓ What services do you offer?\n❓ How much does it cost?\n❓ How long does a project take?\n❓ What payment methods do you accept?\n❓ Where are you located?\n❓ Do you offer internships?\n\nClick any topic below or just ask your question!'
        ],
        quickReplies: ['Services', 'Pricing', 'Project Duration', 'Payment Methods', 'Location', 'Careers']
    },

    // ---- 19. Testimonials / Reviews ----
    {
        tag: 'testimonials',
        patterns: [
            'reviews', 'testimonials', 'feedback', 'client reviews',
            'customer feedback', 'what clients say', 'success stories',
            'case studies', 'portfolio'
        ],
        responses: [
            'Here\'s what our clients say:\n\n⭐⭐⭐⭐⭐\n*"Excellent work on our e-commerce platform! Delivered on time and exceeded expectations."*\n— Rahul S., CEO\n\n⭐⭐⭐⭐⭐\n*"The AI chatbot they built transformed our customer support. Highly recommended!"*\n— Priya M., CTO\n\n⭐⭐⭐⭐⭐\n*"Professional team with deep technical expertise. Great communication throughout."*\n— Arjun K., Founder'
        ],
        quickReplies: ['Services', 'Pricing', 'Contact Us']
    },

    // ---- 20. Privacy & Security ----
    {
        tag: 'privacy',
        patterns: [
            'privacy', 'privacy policy', 'data protection', 'data security',
            'is my data safe', 'security', 'gdpr', 'data privacy',
            'confidential', 'nda', 'secure'
        ],
        responses: [
            'We take data privacy and security very seriously! 🔒\n\n✅ **Data Encryption** — All data is encrypted in transit and at rest\n✅ **NDA Available** — We sign NDAs for all projects\n✅ **GDPR Compliant** — We follow data protection regulations\n✅ **Secure Infrastructure** — Enterprise-grade security measures\n\nYour data is always safe with us.'
        ],
        quickReplies: ['Contact Us', 'Services']
    },

    // ---- 21. Free Consultation ----
    {
        tag: 'consultation',
        patterns: [
            'free consultation', 'consultation', 'discuss project',
            'talk to someone', 'meeting', 'schedule a call', 'book a meeting',
            'speak to expert', 'call back', 'demo'
        ],
        responses: [
            'We offer a **free consultation** for all new projects! 📞\n\n🗓️ How to book:\n1. Email us at **support@company.com**\n2. Call us at **+91-9876543210**\n3. Describe your project requirements\n\nOur team will schedule a call at your convenience. No commitment required!'
        ],
        quickReplies: ['Contact Us', 'Services', 'Pricing']
    },

    // ---- 22. Technology Stack ----
    {
        tag: 'tech_stack',
        patterns: [
            'technology stack', 'what technologies', 'tech stack',
            'programming languages', 'frameworks', 'tools you use',
            'what language', 'what framework', 'technologies used'
        ],
        responses: [
            'Our technology stack includes:\n\n**Frontend:**\n⚛️ React, Next.js, Vue.js, Angular\n\n**Backend:**\n🟢 Node.js, Python, Java, .NET\n\n**Mobile:**\n📱 Flutter, React Native, Swift, Kotlin\n\n**Cloud:**\n☁️ AWS, Google Cloud, Azure\n\n**AI/ML:**\n🧠 TensorFlow, PyTorch, OpenAI, LangChain\n\n**Database:**\n🗄️ PostgreSQL, MongoDB, Redis, Firebase'
        ],
        quickReplies: ['Services', 'Web Development', 'AI Services']
    }
];


// ===================== QUICK ACTION MAPPING =====================
const QUICK_ACTION_MAP = {
    'about': 'Tell me about your company',
    'services': 'What services do you provide?',
    'pricing': 'What are your pricing plans?',
    'contact': 'How can I contact you?',
    'hours': 'What are your business hours?',
    'faq': 'Show me FAQs'
};


// ===================== STATE =====================
let chatHistory = [];
let isProcessing = false;
let isDarkMode = false;


// ===================== DOM REFERENCES =====================
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

const DOM = {
    chatToggleBtn: $('#chatToggleBtn'),
    chatbotWindow: $('#chatbotWindow'),
    chatMessages: $('#chatMessages'),
    chatInput: $('#chatInput'),
    chatSendBtn: $('#chatSendBtn'),
    chatStatusText: $('#chatStatusText'),
    darkModeToggle: $('#darkModeToggle'),
    clearChatBtn: $('#clearChatBtn'),
    minimizeChatBtn: $('#minimizeChatBtn'),
    quickActions: $('#quickActions'),
    navToggle: $('#navToggle'),
    navLinks: $('#navLinks'),
    toastContainer: $('#toastContainer')
};


// ===================== MARKDOWN RENDERING =====================
function renderMarkdown(text) {
    const renderer = new marked.Renderer();

    renderer.code = function (code, language) {
        let codeText, lang;
        if (typeof code === 'object' && code !== null) {
            codeText = code.text || '';
            lang = code.lang || language || 'plaintext';
        } else {
            codeText = code || '';
            lang = language || 'plaintext';
        }

        const validLang = hljs.getLanguage(lang) ? lang : 'plaintext';
        let highlighted;
        try {
            highlighted = hljs.highlight(codeText, { language: validLang }).value;
        } catch {
            highlighted = hljs.highlightAuto(codeText).value;
        }

        return `<div class="code-block-wrapper">
            <div class="code-block-header">
                <span class="code-lang">${lang}</span>
                <button class="copy-code-btn" onclick="copyCode(this)">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg>
                    <span>Copy</span>
                </button>
            </div>
            <pre><code class="hljs language-${validLang}">${highlighted}</code></pre>
        </div>`;
    };

    renderer.codespan = function (code) {
        const text = (typeof code === 'object' && code !== null) ? (code.text || '') : (code || '');
        return `<code>${text}</code>`;
    };

    return marked.parse(text, { renderer });
}

function copyCode(button) {
    const wrapper = button.closest('.code-block-wrapper');
    const code = wrapper.querySelector('code').textContent;
    navigator.clipboard.writeText(code).then(() => {
        button.classList.add('copied');
        button.querySelector('span').textContent = 'Copied!';
        setTimeout(() => {
            button.classList.remove('copied');
            button.querySelector('span').textContent = 'Copy';
        }, 2000);
    });
}
window.copyCode = copyCode;


// ===================== INTENT MATCHING ENGINE =====================
function normalizeText(text) {
    return text
        .toLowerCase()
        .replace(/[^\w\s]/g, '')
        .replace(/\s+/g, ' ')
        .trim();
}

function getWords(text) {
    return normalizeText(text).split(' ').filter(w => w.length > 0);
}

function calculateSimilarity(input, pattern) {
    const normalizedInput = normalizeText(input);
    const normalizedPattern = normalizeText(pattern);

    // Exact match
    if (normalizedInput === normalizedPattern) return 1.0;

    // Contains check
    if (normalizedInput.includes(normalizedPattern) || normalizedPattern.includes(normalizedInput)) {
        return 0.85;
    }

    // Word overlap (Jaccard similarity)
    const inputWords = new Set(getWords(input));
    const patternWords = new Set(getWords(pattern));

    if (inputWords.size === 0 || patternWords.size === 0) return 0;

    const intersection = new Set([...inputWords].filter(w => patternWords.has(w)));
    const union = new Set([...inputWords, ...patternWords]);

    const jaccard = intersection.size / union.size;

    // Also check if key words from pattern appear in input
    const patternKeywords = [...patternWords].filter(w => w.length > 2);
    const keywordHits = patternKeywords.filter(w =>
        [...inputWords].some(iw => iw.includes(w) || w.includes(iw))
    ).length;
    const keywordScore = patternKeywords.length > 0 ? keywordHits / patternKeywords.length : 0;

    return Math.max(jaccard, keywordScore * 0.8);
}

function matchIntent(userInput) {
    let bestMatch = null;
    let bestScore = 0;

    for (const intent of INTENTS) {
        for (const pattern of intent.patterns) {
            const score = calculateSimilarity(userInput, pattern);
            if (score > bestScore) {
                bestScore = score;
                bestMatch = intent;
            }
        }
    }

    if (bestScore >= CONFIG.CONFIDENCE_THRESHOLD) {
        return {
            intent: bestMatch,
            confidence: bestScore,
            source: 'retrieval'
        };
    }

    return null;
}


// ===================== MESSAGE RENDERING =====================
function getTimeString() {
    return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function addMessage(role, content, quickReplies = [], showFeedback = false) {
    const msgDiv = document.createElement('div');
    msgDiv.className = `msg ${role}`;

    const time = getTimeString();
    const avatarContent = role === 'bot'
        ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>`
        : 'U';

    let quickRepliesHtml = '';
    if (quickReplies.length > 0) {
        quickRepliesHtml = `<div class="msg-quick-replies">${
            quickReplies.map(qr => `<button class="quick-reply-btn" onclick="handleQuickReply('${qr}')">${qr}</button>`).join('')
        }</div>`;
    }

    let feedbackHtml = '';
    if (showFeedback && role === 'bot') {
        const feedbackId = 'fb_' + Date.now();
        feedbackHtml = `
            <div class="msg-feedback">
                <button class="feedback-btn" onclick="handleFeedback(this, 'up')" title="Helpful">👍</button>
                <button class="feedback-btn" onclick="handleFeedback(this, 'down')" title="Not helpful">👎</button>
            </div>`;
    }

    const renderedContent = role === 'bot' ? renderMarkdown(content) : escapeHtml(content);

    msgDiv.innerHTML = `
        <div class="msg-avatar">${avatarContent}</div>
        <div>
            <div class="msg-bubble">${renderedContent}${quickRepliesHtml}</div>
            ${feedbackHtml}
            <span class="msg-time">${time}</span>
        </div>
    `;

    DOM.chatMessages.appendChild(msgDiv);
    scrollChatToBottom();

    // Save to history
    chatHistory.push({ role, content, time });

    return msgDiv;
}

function addStreamingMessage() {
    const msgDiv = document.createElement('div');
    msgDiv.className = 'msg bot';
    msgDiv.id = 'streamingMsg';

    msgDiv.innerHTML = `
        <div class="msg-avatar">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>
        </div>
        <div>
            <div class="msg-bubble"><span class="stream-content"></span><span class="streaming-cursor"></span></div>
            <span class="msg-time">${getTimeString()}</span>
        </div>
    `;

    DOM.chatMessages.appendChild(msgDiv);
    scrollChatToBottom();
    return msgDiv;
}

function addTypingIndicator() {
    const div = document.createElement('div');
    div.className = 'msg bot';
    div.id = 'typingIndicator';

    div.innerHTML = `
        <div class="msg-avatar">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>
        </div>
        <div>
            <div class="msg-bubble">
                <div class="typing-dots"><span></span><span></span><span></span></div>
            </div>
        </div>
    `;

    DOM.chatMessages.appendChild(div);
    scrollChatToBottom();
}

function removeTypingIndicator() {
    const el = document.getElementById('typingIndicator');
    if (el) el.remove();
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function scrollChatToBottom() {
    requestAnimationFrame(() => {
        DOM.chatMessages.scrollTop = DOM.chatMessages.scrollHeight;
    });
}


// ===================== FEEDBACK HANDLING =====================
function handleFeedback(button, type) {
    const feedbackContainer = button.parentElement;
    const buttons = feedbackContainer.querySelectorAll('.feedback-btn');

    // Reset all buttons
    buttons.forEach(btn => {
        btn.classList.remove('active-up', 'active-down');
    });

    // Set active state
    if (type === 'up') {
        button.classList.add('active-up');
        showToast('Thanks for your feedback! 😊', 'success');
    } else {
        button.classList.add('active-down');
        showToast('Sorry to hear that. We\'ll improve! 🙏', 'info');
    }
}
window.handleFeedback = handleFeedback;


// ===================== QUICK REPLY HANDLING =====================
function handleQuickReply(text) {
    if (isProcessing) return;
    DOM.chatInput.value = text;
    processUserInput(text);
}
window.handleQuickReply = handleQuickReply;


// ===================== CORE PROCESSING =====================
async function processUserInput(input) {
    if (isProcessing || !input.trim()) return;

    const userText = input.trim();
    isProcessing = true;
    updateInputState();

    // Add user message
    addMessage('user', userText);

    // Clear input
    DOM.chatInput.value = '';
    DOM.chatSendBtn.disabled = true;

    // Show typing indicator
    addTypingIndicator();
    setStatus('Typing...');

    // Try intent matching first
    const match = matchIntent(userText);

    if (match) {
        // Retrieval-based response
        const delay = CONFIG.TYPING_DELAY_MIN + Math.random() * (CONFIG.TYPING_DELAY_MAX - CONFIG.TYPING_DELAY_MIN);
        await sleep(delay);
        removeTypingIndicator();

        const response = match.intent.responses[Math.floor(Math.random() * match.intent.responses.length)];
        addMessage('bot', response, match.intent.quickReplies || [], true);

        setStatus('Online');
        isProcessing = false;
        updateInputState();
    } else {
        // Generative AI fallback via Groq
        removeTypingIndicator();
        setStatus('Thinking with AI...');

        try {
            await streamGroqResponse(userText);
        } catch (error) {
            console.error('Groq API error:', error);

            // Fallback response
            const fallbackMsg = `I'm sorry, I couldn't understand your request.\n\nYou can ask about:\n\n📋 **Services** — What we offer\n💰 **Pricing** — Our packages\n📞 **Contact** — How to reach us\n🔧 **Support** — Technical help\n🕐 **Business Hours** — When we're open\n\nOr try rephrasing your question!`;

            addMessage('bot', fallbackMsg, ['Services', 'Pricing', 'Contact', 'Support', 'Business Hours'], true);
        }

        setStatus('Online');
        isProcessing = false;
        updateInputState();
    }

    DOM.chatInput.focus();
}


// ===================== GROQ API STREAMING =====================
async function streamGroqResponse(userInput) {
    const contextMessages = chatHistory.slice(-10).map(msg => ({
        role: msg.role === 'bot' ? 'assistant' : 'user',
        content: msg.content
    }));

    const response = await fetch(CONFIG.API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${CONFIG.API_KEY}`
        },
        body: JSON.stringify({
            model: CONFIG.MODEL,
            messages: [
                { role: 'system', content: CONFIG.SYSTEM_PROMPT },
                ...contextMessages,
                { role: 'user', content: userInput }
            ],
            stream: true,
            temperature: 0.7,
            max_tokens: 2048
        })
    });

    if (!response.ok) {
        throw new Error(`API Error: ${response.status}`);
    }

    const msgDiv = addStreamingMessage();
    const contentEl = msgDiv.querySelector('.stream-content');
    const cursor = msgDiv.querySelector('.streaming-cursor');

    let fullResponse = '';
    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';

    while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() || '';

        for (const line of lines) {
            const trimmed = line.trim();
            if (!trimmed || !trimmed.startsWith('data: ')) continue;
            const data = trimmed.slice(6);
            if (data === '[DONE]') continue;

            try {
                const parsed = JSON.parse(data);
                const delta = parsed.choices?.[0]?.delta?.content;
                if (delta) {
                    fullResponse += delta;
                    contentEl.innerHTML = renderMarkdown(fullResponse);
                    contentEl.parentElement.appendChild(cursor);
                    scrollChatToBottom();
                }
            } catch { /* skip malformed */ }
        }
    }

    // Finalize
    cursor.remove();
    contentEl.innerHTML = renderMarkdown(fullResponse);
    msgDiv.removeAttribute('id');

    // Add feedback buttons
    const bubble = msgDiv.querySelector('.msg-bubble');
    const feedbackDiv = document.createElement('div');
    feedbackDiv.className = 'msg-feedback';
    feedbackDiv.innerHTML = `
        <button class="feedback-btn" onclick="handleFeedback(this, 'up')" title="Helpful">👍</button>
        <button class="feedback-btn" onclick="handleFeedback(this, 'down')" title="Not helpful">👎</button>
    `;
    bubble.parentElement.insertBefore(feedbackDiv, bubble.nextSibling);

    // Add source indicator
    const aiTag = document.createElement('span');
    aiTag.style.cssText = 'font-size:0.6rem;color:var(--text-muted);margin-top:2px;display:block;';
    aiTag.textContent = '✨ Answered by Groq AI';
    bubble.parentElement.querySelector('.msg-time').insertAdjacentElement('afterend', aiTag);

    chatHistory.push({ role: 'bot', content: fullResponse, time: getTimeString() });
    scrollChatToBottom();
}


// ===================== UI HELPERS =====================
function setStatus(text) {
    DOM.chatStatusText.textContent = text;
}

function updateInputState() {
    DOM.chatInput.disabled = isProcessing;
    DOM.chatSendBtn.disabled = isProcessing || !DOM.chatInput.value.trim();
}

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    DOM.toastContainer.appendChild(toast);
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(-100%)';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}


// ===================== CHATBOT TOGGLE =====================
function openChatbot() {
    DOM.chatbotWindow.classList.add('open');
    DOM.chatToggleBtn.classList.add('active');
    DOM.chatInput.focus();
}

function closeChatbot() {
    DOM.chatbotWindow.classList.remove('open');
    DOM.chatToggleBtn.classList.remove('active');
}

function toggleChatbot() {
    if (DOM.chatbotWindow.classList.contains('open')) {
        closeChatbot();
    } else {
        openChatbot();
    }
}
window.openChatbot = openChatbot;


// ===================== DARK MODE =====================
function toggleDarkMode() {
    isDarkMode = !isDarkMode;
    document.documentElement.setAttribute('data-theme', isDarkMode ? 'dark' : 'light');
    localStorage.setItem('nexusai_theme', isDarkMode ? 'dark' : 'light');
}

function loadTheme() {
    const saved = localStorage.getItem('nexusai_theme');
    if (saved === 'dark') {
        isDarkMode = true;
        document.documentElement.setAttribute('data-theme', 'dark');
    }
}


// ===================== CLEAR CHAT =====================
function clearChat() {
    chatHistory = [];
    DOM.chatMessages.innerHTML = '';
    addWelcomeMessage();
    showToast('Chat cleared', 'info');
}


// ===================== WELCOME MESSAGE =====================
function addWelcomeMessage() {
    const welcome = `Hello! 👋 Welcome to **NexusAI**!\n\nI'm your AI-powered Business Support Assistant. I can help you with:\n\n🛠️ **Services** — What we offer\n💰 **Pricing** — Our packages\n📞 **Contact** — How to reach us\n🕐 **Hours** — When we're open\n❓ **FAQs** — Common questions\n\nHow can I help you today?`;

    addMessage('bot', welcome, ['Services', 'Pricing', 'Contact', 'Business Hours', 'FAQs'], false);
}


// ===================== EVENT LISTENERS =====================
function initEventListeners() {
    // Chat toggle
    DOM.chatToggleBtn.addEventListener('click', toggleChatbot);
    DOM.minimizeChatBtn.addEventListener('click', closeChatbot);

    // Send message
    DOM.chatSendBtn.addEventListener('click', () => {
        processUserInput(DOM.chatInput.value);
    });

    DOM.chatInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            processUserInput(DOM.chatInput.value);
        }
    });

    DOM.chatInput.addEventListener('input', () => {
        DOM.chatSendBtn.disabled = !DOM.chatInput.value.trim() || isProcessing;
    });

    // Dark mode
    DOM.darkModeToggle.addEventListener('click', toggleDarkMode);

    // Clear chat
    DOM.clearChatBtn.addEventListener('click', clearChat);

    // Quick action buttons
    DOM.quickActions.addEventListener('click', (e) => {
        const btn = e.target.closest('.quick-btn');
        if (btn && !isProcessing) {
            const action = btn.dataset.action;
            const query = QUICK_ACTION_MAP[action];
            if (query) {
                processUserInput(query);
            }
        }
    });

    // Navbar toggle
    DOM.navToggle.addEventListener('click', () => {
        DOM.navLinks.classList.toggle('open');
    });

    // Close nav on link click
    DOM.navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            DOM.navLinks.classList.remove('open');
        });
    });

    // Navbar scroll effect
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const navbar = document.getElementById('navbar');
        const scrollY = window.scrollY;
        if (scrollY > 50) {
            navbar.style.boxShadow = 'var(--shadow-md)';
        } else {
            navbar.style.boxShadow = 'none';
        }
        lastScroll = scrollY;
    });

    // Escape to close chat
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && DOM.chatbotWindow.classList.contains('open')) {
            closeChatbot();
        }
    });
}


// ===================== INITIALIZATION =====================
function initialize() {
    loadTheme();
    initEventListeners();
    addWelcomeMessage();

    // Load saved chat history
    const savedHistory = localStorage.getItem('nexusai_chat_history');
    if (savedHistory) {
        try {
            const history = JSON.parse(savedHistory);
            if (history.length > 0) {
                DOM.chatMessages.innerHTML = '';
                chatHistory = [];
                history.forEach(msg => {
                    addMessage(msg.role, msg.content, [], msg.role === 'bot');
                });
            }
        } catch { /* ignore */ }
    }

    // Save chat history periodically
    setInterval(() => {
        if (chatHistory.length > 0) {
            localStorage.setItem('nexusai_chat_history', JSON.stringify(chatHistory.slice(-50)));
        }
    }, 5000);

    // Intersection Observer for scroll animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.service-card, .pricing-card, .contact-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    console.log(
        '%c🤖 NexusAI Business Chatbot Initialized\n%c20+ Intents • 50+ Patterns • Groq AI Fallback',
        'color: #6c5ce7; font-size: 16px; font-weight: bold;',
        'color: #a855f7; font-size: 12px;'
    );
}

// Start
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initialize);
} else {
    initialize();
}
