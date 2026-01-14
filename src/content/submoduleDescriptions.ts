import type { Language } from "./translations";

export type SubmoduleDescriptions = Record<string, Record<string, string>>;

const descriptionsByLanguage: Record<Language, SubmoduleDescriptions> = {
  nl: {
    finance: {
      "DGA Cockpit":
        "De DGA Cockpit is bedoeld voor directie en aandeelhouders die in één oogopslag grip willen op de financiële en operationele gezondheid van de organisatie. Hier komen kerncijfers samen zoals resultaat, cashflow, verplichtingen en trends, zodat je niet afhankelijk bent van losse rapportages of tussenlagen.",
      "CRM Pro":
        "CRM Pro verbindt klantrelaties, commerciële activiteiten en financiële data in één overzicht. Je beheert hier klanten, contactmomenten en afspraken, met directe koppeling naar offertes, omzet en facturatie.",
      Verkoop:
        "De Verkoop-sectie ondersteunt het volledige verkoopproces, van offerte tot afgeronde omzet. Je volgt hier verkooporders, statussen en marges, met realtime inzicht in wat er loopt, wat is afgerond en wat nog gefactureerd moet worden.",
      Inkoop:
        "Inkoop centraliseert alle leveranciers, inkooporders en kostenverplichtingen. Hier registreer je aankopen, bewaak je budgetten en zie je realtime welke kosten nog openstaan of al zijn verwerkt.",
      Projecten:
        "Projecten is bedoeld voor het financieel en operationeel beheren van werkzaamheden met een duidelijke scope. Je koppelt kosten, opbrengsten en voortgang aan projecten, zodat resultaat en afwijkingen direct zichtbaar zijn.",
      Financieel:
        "De Financieel-sectie vormt de administratieve kern van de module. Hier beheer je boekingen, grootboekstructuren, betalingen en financiële verplichtingen op een gestructureerde en controleerbare manier.",
      Analyse:
        "Analyse biedt verdiepend inzicht in financiële prestaties en ontwikkelingen. Met dashboards en filters analyseer je resultaten per periode, klant, project of afdeling, zonder handmatige exports.",
      Kantoor:
        "De Kantoor-submodule is speciaal ontworpen voor accountants- en administratiekantoren die meerdere administraties tegelijk beheren. Van overzicht over alle cliënten tot het bewaken van deadlines en kwaliteitsstandaarden.",
    },
    hrm: {
      Medewerkers:
        "De Medewerkers-sectie is het centrale personeelsdossier binnen HRM. Hier leg je contracten, persoonlijke gegevens, rollen en status vast, altijd actueel en op één plek.",
      Teams:
        "Teams maakt inzichtelijk hoe medewerkers zijn georganiseerd binnen de organisatie. Je koppelt medewerkers aan afdelingen of teams en krijgt overzicht in bezetting en verantwoordelijkheden.",
      Organigram:
        "Het Organigram visualiseert de organisatiestructuur. Hier zie je hiërarchie, rapportagelijnen en rollen, wat duidelijkheid geeft voor zowel management als medewerkers.",
      Functieprofielen:
        "Functieprofielen beschrijven rollen, verantwoordelijkheden en verwachtingen. Ze vormen de basis voor beoordeling, ontwikkeling en groei binnen de organisatie.",
      Planning:
        "Planning ondersteunt het inroosteren en plannen van medewerkers. Je krijgt inzicht in beschikbaarheid, inzet en bezetting, afgestemd op de operationele behoefte.",
      Verlof:
        "Verlof centraliseert alle verlofaanvragen en -registraties. Medewerkers vragen verlof aan, leidinggevenden keuren goed en HR behoudt overzicht.",
      Gesprekscyclus:
        "De Gesprekscyclus ondersteunt beoordelings-, voortgangs- en ontwikkelgesprekken. Alle gesprekken en afspraken worden vastgelegd, zodat ontwikkeling structureel wordt gevolgd.",
      Templates:
        "Templates bieden vaste formats voor HR-documenten en processen. Zo werk je consistent en voorkom je handmatige variatie.",
      Opleidingen:
        "Opleidingen geeft inzicht in trainingen en ontwikkeltrajecten. Je registreert deelname, voortgang en behaalde certificaten per medewerker.",
      Documenten:
        "Documenten is de centrale opslag voor HR-gerelateerde bestanden. Alles is gekoppeld aan de juiste medewerker of proces en eenvoudig terug te vinden.",
      Insights:
        "Insights biedt overzichtelijke HR-analyses en kengetallen. Je ziet trends in bezetting, verloop, verzuim en ontwikkeling.",
      Reminders:
        "Reminders zorgen dat belangrijke HR-acties niet worden vergeten. Denk aan contractverlengingen, gesprekken of verplichte documenten.",
    },
    tms: {
      Orders:
        "Orders vormt het startpunt van het transportproces. Hier leg je transportopdrachten vast, inclusief klant, route en vereisten.",
      Ritplanning:
        "Ritplanning vertaalt orders naar efficiënte ritten. Je plant routes, bundelt opdrachten en optimaliseert inzet.",
      Planning:
        "Planning geeft overzicht in capaciteit en inzet. Je ziet welke ritten, voertuigen en chauffeurs gepland staan.",
      Dispatch:
        "Dispatch ondersteunt de operationele aansturing. Hier worden ritten vrijgegeven en wijzigingen realtime doorgevoerd.",
      Ritten:
        "Ritten biedt een overzicht van uitgevoerde en lopende transporten. Je volgt status, voortgang en afronding per rit.",
      Vloot:
        "Vloot bevat alle voertuigen en materieel. Je houdt overzicht over beschikbaarheid, inzet en status.",
      Chauffeurs:
        "Chauffeurs centraliseert gegevens van bestuurders. Van beschikbaarheid tot documenten en toegewezen ritten.",
      Verhuur:
        "Verhuur ondersteunt het inzetten of verhuren van materieel. Je beheert afspraken, looptijden en beschikbaarheid.",
      Tracking:
        "Tracking geeft realtime inzicht in de locatie van ritten. Zo weet je altijd waar een zending zich bevindt.",
      Taken:
        "Taken ondersteunt operationele acties binnen transportprocessen. Elke taak is gekoppeld aan een rit of order.",
      "Taak Types":
        "Taak Types geven structuur aan terugkerende acties. Je definieert types, zodat werkzaamheden consistent worden uitgevoerd.",
      "CMR Archief":
        "Het CMR Archief bewaart alle vrachtbrieven en transportdocumenten. Je vindt alles terug op klant, rit of datum.",
      Weegbonnen:
        "Weegbonnen legt alle wegingen vast voor goederen en vracht. Dit ondersteunt nauwkeurige afrekening en compliance.",
      Rapportages:
        "Rapportages bieden inzicht in prestaties, kosten en volumes. Je analyseert trends en optimaliseert transportprocessen.",
    },
    wms: {
      Binnenkort:
        "Deze module wordt momenteel verder ontwikkeld. Binnenkort biedt WMS volledige controle over voorraad, locaties en warehouse-processen.",
    },
    fms: {
      Triggers: "Triggers bepalen wanneer facturatie en opvolging worden gestart.",
      Activiteiten: "Activiteiten registreren de uitgevoerde werkzaamheden.",
      "Activiteiten Beheer": "Overzicht en beheer van alle activiteiten.",
      Klanten: "Klantenbeheer voor facturatie en opvolging.",
      Concepten: "Conceptfacturen klaarzetten en controleren.",
      Facturen: "Definitieve facturen genereren en versturen.",
    },
    vms: {
      Documenten: "Centrale opslag voor veiligheids- en compliance-documenten.",
      "KVGM Handboek": "Overzichtelijke opslag van het KVGM-handboek en relevante beleidsdocumenten.",
      "VBS Documenten": "Beheer van bedrijfsveiligheids- en standaarddocumenten.",
      Registraties: "Registraties van inspecties, incidenten en opvolging.",
      Stoffenregister: "Registratie van gevaarlijke stoffen en producten.",
      Werkplekken: "Beheer van werkplekken, risicos en veiligheidsmaatregelen.",
      Zones: "Veiligheidszones en afbakening van werkgebieden.",
      "Assets & Keuringen": "Keuringen en certificering van assets en apparatuur.",
      Medewerkers: "Overzicht van medewerkers en gekoppelde veiligheidstrainingen.",
      Blootstellingen: "Registratie van blootstelling aan stoffen en risicos.",
      "CMR Register": "Registratie voor CMR-stoffen met bewaarplicht.",
      Dossiers: "Dossiers met documentatie en opvolging per onderwerp.",
      Operationeel: "Operationele acties en procedures voor veiligheid.",
      Observaties: "Vastleggen van observaties en veiligheidsmeldingen.",
      Acties: "Actiepunten voor opvolging en verbetering.",
      Taken: "Takenlijst gekoppeld aan veiligheid en compliance.",
      Meldingen: "Incident- en veiligheidsmeldingen.",
      Controlerondes: "Planning en registratie van controlerondes.",
      Incidenten: "Registratie en opvolging van incidenten.",
      Onderhoud: "Onderhoudsplanning en registratie.",
      MOC: "Management of Change-procedures en besluiten.",
      Werkvergunningen: "Beheer van werkvergunningen en autorisaties.",
      LMRA: "Laatste Minute Risico Analyse registraties.",
      "MSDS Bibliotheek": "Bibliotheek met MSDS-documenten.",
      Compliance: "Compliance monitoring en dashboards.",
      Jaarplanning: "Jaarplanning van audits en controles.",
      Goedkeuringen: "Goedkeuringen en autorisaties.",
      "RI&E": "Risico Inventarisatie & Evaluatie.",
      Opleidingen: "Beheer van veiligheidstrainingen.",
      "Opleidingen Matrix": "Overzicht van vereiste en behaalde opleidingen.",
      Templates: "Templates voor formulieren en rapporten.",
      Labels: "Labels voor classificaties en status.",
    },
  },
  en: {
    finance: {
      "DGA Cockpit":
        "The DGA Cockpit is for directors and shareholders who need a quick view of the financial and operational health of the organization. Key figures like result, cashflow, obligations, and trends come together so you are not dependent on scattered reports.",
      "CRM Pro":
        "CRM Pro connects customer relationships, commercial activity, and financial data in one overview. Manage customers, touchpoints, and appointments with direct links to quotes, revenue, and invoicing.",
      Sales:
        "Sales supports the full sales process from quotation to revenue. Track sales orders, statuses, and margins with real-time insight into what is open, completed, and still to be invoiced.",
      Purchasing:
        "Purchasing centralizes suppliers, purchase orders, and cost commitments. Register purchases, monitor budgets, and see real-time which costs are still open or already processed.",
      Projects:
        "Projects is built for managing work with a clear scope, financially and operationally. Link costs, revenue, and progress to projects so results and deviations are visible immediately.",
      Finance:
        "The Finance section is the administrative core of the module. Manage entries, ledger structures, payments, and financial obligations in a structured, controllable way.",
      Analytics:
        "Analytics provides deeper insight into financial performance and trends. Use dashboards and filters to analyze results by period, client, project, or department without manual exports.",
      Office:
        "The Office submodule is designed for accounting and administration firms managing multiple administrations. From overview of all clients to monitoring deadlines and quality standards.",
    },
    hrm: {
      Employees:
        "The Employees section is the central HR file. Store contracts, personal data, roles, and status in one place and always keep it up to date.",
      Teams:
        "Teams shows how employees are organized. Link employees to departments or teams and get insight into occupancy and responsibilities.",
      "Org chart":
        "The org chart visualizes the organization structure. It shows hierarchy, reporting lines, and roles for clarity for both management and staff.",
      "Role profiles":
        "Role profiles describe responsibilities and expectations. They form the basis for reviews, development, and growth within the organization.",
      Planning:
        "Planning supports scheduling and staffing. See availability, deployment, and coverage aligned to operational needs.",
      Leave:
        "Leave centralizes all leave requests and registrations. Employees request time off, managers approve, and HR keeps the overview.",
      "Review cycle":
        "The review cycle supports performance, progress, and development conversations. All agreements are recorded so development is tracked consistently.",
      Templates:
        "Templates provide standard formats for HR documents and processes, keeping work consistent and reducing manual variation.",
      Training:
        "Training provides insight into courses and development paths. Track participation, progress, and certificates per employee.",
      Documents:
        "Documents is the central storage for HR-related files. Everything is linked to the right employee or process and easy to find.",
      Insights:
        "Insights delivers HR analytics and KPIs. Spot trends in staffing, turnover, absence, and development.",
      Reminders:
        "Reminders ensure key HR actions are not missed, such as contract renewals, reviews, or required documents.",
    },
    tms: {
      Orders:
        "Orders are the starting point of the transport process. Register transport jobs including customer, route, and requirements.",
      "Route planning":
        "Route planning turns orders into efficient trips. Plan routes, bundle assignments, and optimize usage.",
      Planning:
        "Planning shows capacity and deployment. See which trips, vehicles, and drivers are scheduled.",
      Dispatch:
        "Dispatch supports operational control. Trips are released and changes are handled in real time.",
      Trips:
        "Trips provides an overview of completed and ongoing transports. Track status, progress, and completion per trip.",
      Fleet:
        "Fleet covers all vehicles and equipment. Keep oversight of availability, deployment, and status.",
      Drivers:
        "Drivers centralizes driver data from availability to documents and assigned trips.",
      Rental:
        "Rental supports deploying or renting equipment. Manage agreements, terms, and availability.",
      Tracking:
        "Tracking provides real-time insight into trip location so you always know where a shipment is.",
      Tasks:
        "Tasks support operational actions in transport processes. Each task is linked to a trip or order.",
      "Task types":
        "Task types structure recurring actions so work is executed consistently.",
      "CMR archive":
        "The CMR archive stores all waybills and transport documents. Find everything by customer, trip, or date.",
      "Weighbridge tickets":
        "Weighbridge tickets register all weight measurements for goods and freight to support accurate billing and compliance.",
      Reports:
        "Reports provide insight into performance, costs, and volumes so you can analyze trends and optimize transport.",
    },
    wms: {
      "Coming soon":
        "This module is still being developed. Soon WMS will offer full control over inventory, locations, and warehouse processes.",
    },
    fms: {
      Triggers: "Triggers determine when invoicing and follow-up start.",
      Activities: "Activities record the work that has been performed.",
      "Activity Management": "Overview and management of all activities.",
      Clients: "Client management for invoicing and follow-up.",
      Drafts: "Prepare and review draft invoices.",
      Invoices: "Generate and send final invoices.",
    },
    vms: {
      Documents: "Central storage for safety and compliance documents.",
      "HSE handbook": "Organized storage of the HSE handbook and policy documents.",
      "VBS documents": "Manage safety and standard documents.",
      Registrations: "Registrations of inspections, incidents, and follow-up.",
      "Substance register": "Register hazardous substances and products.",
      "Work sites": "Manage workplaces, risks, and safety measures.",
      Zones: "Safety zones and boundaries for work areas.",
      "Assets & inspections": "Inspections and certification of assets and equipment.",
      Employees: "Overview of employees and linked safety training.",
      Exposures: "Register exposure to substances and risks.",
      "CMR register": "CMR substance register with retention requirements.",
      Files: "Files with documentation and follow-up per topic.",
      Operations: "Operational actions and procedures for safety.",
      Observations: "Record observations and safety notifications.",
      Actions: "Action items for follow-up and improvement.",
      Tasks: "Task list linked to safety and compliance.",
      Notifications: "Incident and safety notifications.",
      "Control rounds": "Planning and registration of control rounds.",
      Incidents: "Incident registration and follow-up.",
      Maintenance: "Maintenance planning and logging.",
      MOC: "Management of Change procedures and decisions.",
      "Work permits": "Manage work permits and authorizations.",
      LMRA: "Last Minute Risk Analysis registrations.",
      "MSDS library": "Library of MSDS documents.",
      Compliance: "Compliance monitoring and dashboards.",
      "Annual planning": "Annual planning for audits and checks.",
      Approvals: "Approvals and authorizations.",
      "RI&E": "Risk Inventory & Evaluation.",
      Training: "Safety training management.",
      "Training matrix": "Overview of required and completed training.",
      Templates: "Templates for forms and reports.",
      Labels: "Labels for classification and status.",
    },
  },
};

export const getSubmoduleDescriptions = (language: Language) => descriptionsByLanguage[language];
