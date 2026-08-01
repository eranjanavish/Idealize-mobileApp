import { ChatMessage } from '../types';

/**
 * Rule-based AI response engine for GovConnect.
 * Designed as a clean abstraction — swap `getAIResponse` with a real
 * API call (OpenAI, Gemini, etc.) without changing any UI code.
 */

interface AIRule {
  keywords: string[];
  response: string;
  quickReplies?: string[];
}

const RULES: AIRule[] = [
  {
    keywords: ['hello', 'hi', 'hey', 'good morning', 'good evening', 'good afternoon', 'start', 'help'],
    response: `Hello! 👋 I'm **GovAI**, your digital government services assistant.\n\nI can help you with:\n• 🔍 Finding the right government service\n• 📋 Document checklists for applications\n• 📊 Tracking your application status\n• 📅 Booking appointments\n• ❓ Answering FAQs about procedures\n\nWhat can I help you with today?`,
    quickReplies: ['Apply for Birth Certificate', 'Renew Passport', 'Track my application', 'What documents do I need?'],
  },
  {
    keywords: ['birth certificate', 'birth cert'],
    response: `📄 **Birth Certificate Application**\n\nYou can apply for a certified copy of a birth certificate from the Registrar General's Department.\n\n**Required Documents:**\n1. NIC (National Identity Card)\n2. Original birth certificate number (if known)\n3. Proof of relationship (if applying for someone else)\n\n**Processing Time:** 5–10 working days\n**Fee:** LKR 200 per copy\n\n**How to apply:**\nTap the Services tab → Certificates → Birth Certificate (Copy) → Apply Now.\n\nWould you like me to guide you through the application form? 😊`,
    quickReplies: ['Yes, guide me through the form', 'What if I don\'t know my certificate number?', 'How many copies can I get?'],
  },
  {
    keywords: ['passport', 'new passport', 'renew passport', 'passport renewal'],
    response: `🌐 **Passport Services**\n\nThere are two types of passport applications:\n\n**1. New Passport**\n• For citizens who don't have a passport\n• Fee: LKR 3,500 (Normal) | LKR 15,000 (Urgent)\n• Time: 10–14 days | 3 days (Urgent)\n\n**2. Passport Renewal**\n• For expired or expiring passports\n• Same fees and processing times\n\n**Required Documents:**\n1. Original Birth Certificate\n2. NIC (original + copy)\n3. Two passport photos (white background)\n4. GS Certificate (Grama Niladhari)\n\nTo apply, go to **Services → Passport Services**.\n\nDo you need a new passport or renewal?`,
    quickReplies: ['New Passport', 'Passport Renewal', 'What is a GS Certificate?', 'How to get urgent passport?'],
  },
  {
    keywords: ['vehicle', 'revenue licence', 'road tax', 'vehicle licence', 'motor'],
    response: `🚗 **Vehicle Revenue Licence Renewal**\n\nYour vehicle revenue licence must be renewed annually before the last day of your vehicle's registration month.\n\n**Required Documents:**\n1. Vehicle Registration Book (original)\n2. Valid Insurance Certificate\n3. Certificate of Fitness (COF) — for vehicles over 3 years\n\n**Fee:** LKR 1,000–15,000 (varies by vehicle type & engine CC)\n**Processing Time:** 1–3 working days\n\nApply online through **Services → Vehicle → Revenue Licence**.\n\nDo you know your vehicle registration number?`,
    quickReplies: ['Apply for Revenue Licence', 'What is Certificate of Fitness?', 'Vehicle transfer ownership', 'Check my vehicle status'],
  },
  {
    keywords: ['land', 'deed', 'property', 'land deed', 'land registration'],
    response: `🗺️ **Land Deed Registration**\n\nTo register a land deed, you'll need to visit the relevant Divisional Land Registry.\n\n**Required Documents:**\n1. Notarized Deed (prepared by a licensed notary)\n2. Approved Survey Plan (Survey Department)\n3. NICs of both buyer and seller\n4. Tax Clearance Certificate (Inland Revenue Dept)\n\n**Processing Time:** 7–21 working days\n**Fee:** Stamp duty applies (based on property value)\n\n⚠️ Land transactions are complex. I recommend consulting a licensed attorney before proceeding.\n\nDo you need more information?`,
    quickReplies: ['How much is stamp duty?', 'How to get survey plan?', 'What is a notarized deed?'],
  },
  {
    keywords: ['police clearance', 'police report', 'pcr', 'criminal record', 'clearance certificate'],
    response: `🛡️ **Police Clearance Report (PCR)**\n\nA Police Clearance Report confirms you have no criminal record in Sri Lanka. It's required for:\n• Employment abroad\n• Immigration / Permanent Residency\n• Visa applications\n\n**Required Documents:**\n1. NIC or Passport\n2. Proof of Address (Utility bill or GS Certificate)\n3. One Passport Photo\n\n**Fee:** LKR 500\n**Processing Time:** 7–14 working days\n\nApply through **Services → Police → Police Clearance Report**.\n\nWould you like to start your application now?`,
    quickReplies: ['Apply for PCR now', 'Can someone apply on my behalf?', 'How long is PCR valid?'],
  },
  {
    keywords: ['track', 'status', 'my application', 'application status', 'check application', 'where is my'],
    response: `📊 **Tracking Your Application**\n\nYou can track all your applications in real-time:\n\n1. Tap the **Applications** tab at the bottom of the screen\n2. Select any application to view its detailed timeline\n3. The timeline shows:\n   ✅ Submitted\n   🔄 Under Review\n   🔍 Verification\n   ✅/❌ Approved or Rejected\n\nYou'll also receive **push notifications** for every status update so you don't need to check manually.\n\nWould you like me to take you to your applications?`,
    quickReplies: ['Show my applications', 'Why is my application delayed?', 'How long does processing take?'],
  },
  {
    keywords: ['document', 'documents', 'what do i need', 'required documents', 'checklist'],
    response: `📋 **Document Checklist Helper**\n\nI can generate a document checklist for any service! Which service are you applying for?\n\n**Popular Services:**\n• 📄 Birth Certificate\n• 🌐 Passport (New/Renewal)\n• 🚗 Vehicle Revenue Licence\n• 🛡️ Police Clearance Report\n• 🗺️ Land Deed Registration\n• 💼 Business Permit\n\nJust tell me the service name and I'll give you the full checklist! 😊`,
    quickReplies: ['Birth Certificate documents', 'Passport documents', 'Vehicle Licence documents', 'Police Clearance documents'],
  },
  {
    keywords: ['appointment', 'book appointment', 'schedule', 'visit', 'office'],
    response: `📅 **Book an Appointment**\n\nYou can book appointments with government departments directly through GovConnect to avoid long queues.\n\n**Available for:**\n• Department of Immigration (Passport)\n• Registrar General's Department (Certificates)\n• Department of Motor Traffic (Vehicle)\n• Local Police Stations (PCR)\n\n**Benefits of booking:**\n✅ Skip the queue\n✅ Guaranteed service slot\n✅ Reminder notifications\n\n⚠️ Appointment booking feature is being rolled out to all departments. Currently available for Passport and Vehicle services.\n\nWould you like to book for a specific department?`,
    quickReplies: ['Book Passport appointment', 'Book DMT appointment', 'Cancel an appointment'],
  },
  {
    keywords: ['fee', 'cost', 'price', 'how much', 'charge', 'payment'],
    response: `💳 **Government Service Fees**\n\nHere's a quick fee guide:\n\n| Service | Fee |\n|---------|-----|\n| Birth Certificate | LKR 200 per copy |\n| Death Certificate | LKR 200 per copy |\n| Passport (Normal) | LKR 3,500 |\n| Passport (Urgent) | LKR 15,000 |\n| Police Clearance | LKR 500 |\n| Revenue Licence | LKR 1,000–15,000 |\n| Business Permit | LKR 500–5,000 |\n\n⚠️ Fees are subject to change. Always verify with the official department before payment.\n\nNeed fee details for a specific service?`,
    quickReplies: ['Passport fees', 'Vehicle licence fees', 'How do I pay online?'],
  },
  {
    keywords: ['nic', 'national identity card', 'identity card', 'id card'],
    response: `🪪 **National Identity Card (NIC)**\n\nYour NIC is required for almost all government service applications.\n\n**NIC Formats accepted:**\n• Old format: 9 digits + V or X (e.g., 951234567V)\n• New format: 12 digits (e.g., 199512345678)\n\n**NIC is needed for:**\n• All government service applications\n• Identity verification\n• As proof of citizenship\n\n**Lost your NIC?**\nVisit the nearest Divisional Secretariat to apply for a new NIC. You'll need a birth certificate and photos.\n\nIs there a specific service you'd like to apply for using your NIC?`,
    quickReplies: ['Apply with my NIC', 'My NIC is expired', 'Apply for new NIC'],
  },
  {
    keywords: ['nic expired', 'new nic', 'apply nic', 'replace nic'],
    response: `🪪 **Applying for a New / Replacement NIC**\n\nTo apply for a new or replacement NIC, visit your nearest **Divisional Secretariat** (DS Office).\n\n**Required Documents:**\n1. Birth Certificate (original)\n2. Two recent passport photos\n3. GS Certificate (if applying for first time)\n4. Police report (if NIC was lost/stolen)\n\n**Fee:** Free (first NIC) | LKR 200 (replacement)\n**Processing Time:** 2–4 weeks\n\nThis service is managed by the **Department for Registration of Persons** and is not yet available online through GovConnect, but we're working on it! 🚀`,
    quickReplies: ['Find nearest DS Office', 'What is GS Certificate?', 'Other services'],
  },
  {
    keywords: ['gs certificate', 'grama niladhari', 'gn certificate', 'grama sevaka'],
    response: `📝 **Grama Niladhari (GS) Certificate**\n\nA GS Certificate is an official letter from your local Grama Niladhari officer confirming your identity and residential address.\n\n**When is it required?**\n• New Passport applications\n• NIC applications\n• Police Clearance Reports\n• Various government service applications\n\n**How to get one:**\n1. Visit your local Grama Niladhari office\n2. Bring your NIC\n3. It is usually issued same-day or within 1–2 days\n4. It's **free of charge**\n\nYour Grama Niladhari's contact details are usually available at your Divisional Secretariat.`,
    quickReplies: ['Passport application', 'NIC application', 'Other help'],
  },
  {
    keywords: ['business', 'business permit', 'trade licence', 'pradeshiya sabha', 'PS'],
    response: `💼 **Business Permit / Trade Licence**\n\nIf you're starting a business, you'll need a Business Permit (Trade Licence) from your local **Pradeshiya Sabha**.\n\n**Required Documents:**\n1. NIC of business owner\n2. Proof of business address\n3. Health Certificate (food businesses)\n4. Fire Safety Certificate (if applicable)\n\n**Fee:** LKR 500–5,000 (varies by business type)\n**Processing Time:** 7–14 working days\n\nApply through **Services → Permits → Business Permit**.\n\n⚠️ The permit must be renewed **every year**. GovConnect will remind you before renewal!`,
    quickReplies: ['Apply for Business Permit', 'What types of businesses need permits?', 'Renew existing permit'],
  },
  {
    keywords: ['delay', 'delayed', 'slow', 'taking long', 'not approved', 'pending too long'],
    response: `⏳ **Application Taking Longer Than Expected?**\n\nHere's what you can do:\n\n1. **Check your application status** in the Applications tab — look for any "Additional Documents Required" notices\n\n2. **Common reasons for delays:**\n   • Missing or unclear documents\n   • High volume of applications\n   • Document verification pending\n   • Public holidays\n\n3. **If significantly overdue:**\n   • Contact the relevant department directly\n   • Visit the office in person with your reference number\n   • Use the Complaint feature in GovConnect\n\nWould you like to track your application now?`,
    quickReplies: ['Track my application', 'Submit a complaint', 'Contact department'],
  },
  {
    keywords: ['complaint', 'complain', 'report problem', 'issue', 'problem'],
    response: `📣 **Submit a Complaint**\n\nIf you're experiencing issues with a government service, you can formally submit a complaint through GovConnect.\n\n**Types of complaints:**\n• Service delays beyond stated processing times\n• Unprofessional conduct by officials\n• Infrastructure problems\n• Incorrect information provided\n\n**How to submit:**\nServices → Complaints → Submit a Complaint\n\n**What happens next:**\nYour complaint is forwarded to the relevant authority. You'll receive a reference number and updates via notifications.\n\n**Processing Time:** 14–30 working days\n**Fee:** Free of charge`,
    quickReplies: ['Submit a complaint now', 'Track existing complaint', 'Emergency complaint'],
  },
  {
    keywords: ['thank', 'thanks', 'thank you', 'great', 'helpful', 'awesome', 'perfect'],
    response: `You're welcome! 😊 Happy to help.\n\nIs there anything else I can assist you with? I'm here 24/7 to make government services easier for you! 🇱🇰`,
    quickReplies: ['Start a new application', 'Track my applications', 'Other help'],
  },
];

const DEFAULT_RESPONSE = {
  response: `I'm sorry, I didn't quite understand that. 🤔\n\nI can help you with:\n• Government service applications (Birth Certificate, Passport, Vehicle, Land, Police Clearance)\n• Document checklists\n• Application tracking\n• Fee information\n• Appointment booking\n• Filing complaints\n\nCould you rephrase your question, or choose one of the options below?`,
  quickReplies: ['Find a service', 'Document checklist', 'Track my application', 'Fees & costs'],
};

function matchRule(query: string): AIRule | null {
  const lower = query.toLowerCase();
  for (const rule of RULES) {
    if (rule.keywords.some((kw) => lower.includes(kw))) {
      return rule;
    }
  }
  return null;
}

export const aiApi = {
  /**
   * Returns a response to the user's query.
   * Swap this with a real LLM call (Gemini, OpenAI) when backend is ready.
   * The signature stays the same regardless of implementation.
   */
  sendMessage: async (
    query: string,
    _history: ChatMessage[]
  ): Promise<{ response: string; quickReplies?: string[] }> => {
    // Simulate network latency
    await new Promise((r) => setTimeout(r, 800 + Math.random() * 700));

    const rule = matchRule(query);
    if (rule) {
      return { response: rule.response, quickReplies: rule.quickReplies };
    }
    return DEFAULT_RESPONSE;
  },
};
