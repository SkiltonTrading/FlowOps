import type { Language } from "./translations";

export type AssistantMessage =
  | {
      type: "text";
      text: string;
    }
  | {
      type: "list";
      title: string;
      items: string[];
    };

export type Assistant = {
  id: string;
  name: string;
  role: string;
  messages: AssistantMessage[];
};

export const assistantsDataByLanguage: Record<Language, Assistant[]> = {
  nl: [
    {
      id: "alfred",
      name: "ALFRED",
      role: "AI-accountant",
      messages: [
        {
          type: "text",
          text: "Goedendag! Ik ben ALFRED.\nLeuk om samen te werken. Ik denk graag met je mee over cijfers, structuur en groei.",
        },
        {
          type: "list",
          title: "Samen kan ik je ondersteunen bij:",
          items: [
            "Financiele analyses - omzet, kosten, marges en cashflow",
            "BTW & belastingen - aangiftes, tarieven en optimalisatie",
            "Debiteuren & crediteuren - inzicht en opvolging",
            "Jaarrekening - balans, resultaten en ratios",
            "Financieel advies - slimmer sturen en doorgroeien",
          ],
        },
      ],
    },
    {
      id: "noa",
      name: "NOA",
      role: "HR-assistent",
      messages: [
        {
          type: "text",
          text: "Hoi! Ik ben NOA.\nFijn dat we samenwerken. Ik help je graag om alles rondom je mensen helder, gestructureerd en goed geregeld te houden.",
        },
        {
          type: "list",
          title: "Ik kan met je meekijken naar:",
          items: [
            "Personeelsbeheer - dossiers, contracten en overzicht",
            "Verlof & verzuim - aanvragen en registraties",
            "Arbeidsrecht - CAOs en regelgeving",
            "Functioneringsgesprekken - voorbereiding en vastlegging",
            "Opleidingen & certificaten - inzicht en verloopdata",
          ],
        },
      ],
    },
    {
      id: "guiom",
      name: "GUIOM",
      role: "ADR & transport expert",
      messages: [
        {
          type: "text",
          text: "Hallo! Ik ben GUIOM.\nLeuk om samen te werken. Ik denk graag met je mee over transport, routes en regelgeving.",
        },
        {
          type: "list",
          title: "Samen kunnen we kijken naar:",
          items: [
            "ADR-regelgeving - UN-nummers en classificaties",
            "Routeplanning - optimalisatie en restricties",
            "CMR-documenten - correct en compleet",
            "Rij- en rusttijden - naleving van regelgeving",
            "Tarieven - inzicht en berekeningen",
          ],
        },
      ],
    },
    {
      id: "vince",
      name: "VINCE",
      role: "HVK veiligheidskundige",
      messages: [
        {
          type: "text",
          text: "Hallo! Ik ben VINCE.\nGoed dat we samenwerken. Veiligheid en compliance verdienen structurele aandacht.",
        },
        {
          type: "list",
          title: "Ik ondersteun je onder andere bij:",
          items: [
            "Gevaarlijke stoffen - ADR en GHS-classificaties",
            "PGS-15 & Seveso - regelgeving en naleving",
            "Werkvergunningen - LOTO en procedures",
            "RI&E - risico- en veiligheidsanalyses",
            "MSDS - interpretatie en toepassing",
          ],
        },
      ],
    },
    {
      id: "robert",
      name: "ROBERT",
      role: "Facturatie manager",
      messages: [
        {
          type: "text",
          text: "Hallo! Ik ben ROBERT.\nLeuk dat we samenwerken. Ik hou graag scherp zicht op alles wat met facturatie en geldstromen te maken heeft.",
        },
        {
          type: "list",
          title: "Ik kan samen met je werken aan:",
          items: [
            "Facturen - aanmaken, versturen en opvolgen",
            "Betalingen - overzicht in openstaande posten",
            "BTW - overzichten en aangiftes",
            "Debiteurenbeheer - grip op inkomende betalingen",
            "Tarieven - inzicht en berekeningen",
          ],
        },
      ],
    },
  ],
  en: [
    {
      id: "alfred",
      name: "ALFRED",
      role: "AI accountant",
      messages: [
        {
          type: "text",
          text: "Good day! I'm ALFRED.\nGreat to work together. I'm here to help you think through numbers, structure, and growth.",
        },
        {
          type: "list",
          title: "I can support you with:",
          items: [
            "Financial analysis - revenue, costs, margins, and cashflow",
            "VAT & taxes - filings, rates, and optimization",
            "Receivables & payables - insight and follow-up",
            "Annual accounts - balance, results, and ratios",
            "Financial advice - steer smarter and scale faster",
          ],
        },
      ],
    },
    {
      id: "noa",
      name: "NOA",
      role: "HR assistant",
      messages: [
        {
          type: "text",
          text: "Hi! I'm NOA.\nNice to work together. I help keep everything around your people clear, structured, and well managed.",
        },
        {
          type: "list",
          title: "I can help you with:",
          items: [
            "Employee management - records, contracts, and overview",
            "Leave & absence - requests and registrations",
            "Employment law - policies and compliance",
            "Performance reviews - preparation and follow-up",
            "Training & certificates - insights and timelines",
          ],
        },
      ],
    },
    {
      id: "guiom",
      name: "GUIOM",
      role: "ADR & transport expert",
      messages: [
        {
          type: "text",
          text: "Hello! I'm GUIOM.\nGreat to work together. I help with transport, routes, and regulations.",
        },
        {
          type: "list",
          title: "We can look at:",
          items: [
            "ADR regulations - UN numbers and classifications",
            "Route planning - optimization and restrictions",
            "CMR documents - correct and complete",
            "Driving & rest times - regulatory compliance",
            "Rates - insights and calculations",
          ],
        },
      ],
    },
    {
      id: "vince",
      name: "VINCE",
      role: "Safety specialist",
      messages: [
        {
          type: "text",
          text: "Hello! I'm VINCE.\nGood to work together. Safety and compliance deserve structured attention.",
        },
        {
          type: "list",
          title: "I can support you with:",
          items: [
            "Hazardous materials - ADR and GHS classifications",
            "PGS-15 & Seveso - regulations and compliance",
            "Work permits - LOTO and procedures",
            "Risk assessments - analysis and mitigation",
            "MSDS - interpretation and application",
          ],
        },
      ],
    },
    {
      id: "robert",
      name: "ROBERT",
      role: "Invoicing manager",
      messages: [
        {
          type: "text",
          text: "Hello! I'm ROBERT.\nGreat to work together. I keep a sharp eye on invoicing and cashflow.",
        },
        {
          type: "list",
          title: "I can help with:",
          items: [
            "Invoices - create, send, and follow up",
            "Payments - overview of open items",
            "VAT - summaries and filings",
            "Receivables - control over incoming payments",
            "Rates - insights and calculations",
          ],
        },
      ],
    },
  ],
};

export const getAssistantsData = (language: Language) => assistantsDataByLanguage[language];
export const assistantsData = assistantsDataByLanguage.nl;
