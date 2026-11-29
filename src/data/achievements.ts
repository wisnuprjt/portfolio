
type OrganizationExperience = {
  organization: string;
  position: string;
  period: string;
  type: string;
  logo: string;
  logoAlt: string;
  highlights: string[];
};

export const organizations: OrganizationExperience[] = [
  {
    organization: "Kronik Film Media",
    position: "Creative Team Member · Editor · Videographer · Speaker · Director",
    period: "2022 – 2024",
    type: "Campus organization",
    logo: "/images/experience/kronikfilmmedia.jpg",
    logoAlt: "Kronik Film Media logo",
    highlights: [],
  },
  {
    organization: "Google Developer Student Club Undip",
    position: "Member",
    period: "2023 – 2025",
    type: "Campus organization",
    logo: "/images/experience/googledeveloper.jpg",
    logoAlt: "Google Developer Student Club Undip logo",
    highlights: [],
  },
  {
    organization: "KMHD Undip",
    position: "Creative Team & Documenter",
    period: "2022 – 2024",
    type: "Campus organization",
    logo: "/images/experience/kmhd undip.jpg",
    logoAlt: "KMHD Undip logo",
    highlights: [],
  },
];


export const certifications = [
  {
    title: "English Proficiency Test (EPT) — SEU UNDIP | Skor: 534",
    provider: "undip",
    year: "2026",
    url: "https://drive.google.com/file/d/1Jin1v5Nk-DNhUsIJ-_y1z99pHlsECms-/view?usp=drive_link",
  },
  {
    title: "Lab: Troubleshoot Your Code Using IBM Bob",
    provider: "ibm",
    year: "2026",
    url: "https://drive.google.com/file/d/1roL971hwRNQvlVVArAG6q5XqK_Sr54NF/view?usp=drive_link",
  },
  {
    title: "Intelligent by Design: Build an AI Agent",
    provider: "ibm",
    year: "2026",
    url: "https://drive.google.com/file/d/1COMRD0NmmRPApRec2yc2OLMa5xcGLTdl/view?usp=drive_link",
  },
  {
    title: "Introduction to Large Language Models",
    provider: "ibm",
    year: "2026",
    url: "https://drive.google.com/file/d/1RBuTfsfqmJ1FvTuSkDVU1Wv9TZLmj3As/view?usp=drive_link",
  },
  {
    title: "Digital Safety and Security Awareness",
    provider: "cisco",
    year: "2025",
    url: "https://drive.google.com/file/d/1i1JmSkZVz_xnc_vj6qlfbDax-B8b0BAE/view?usp=drive_link",
  },
  {
    title: "CCNAv7 Introduction to Networks",
    provider: "cisco",
    year: "2024",
    url: "https://drive.google.com/file/d/1yL7G4i4N633LHwuedVEsr7AqlttQrOdT/view?usp=drive_link",
  },
  {
    title: "CCNAv7 Switching/Routing/Wireless Essentials",
    provider: "cisco",
    year: "2024",
    url: "https://drive.google.com/file/d/1FRkU87lUDKHQ4vpH_QrzoJTRxFbhTls-/view?usp=drive_link",
  },
  {
    title: "Introduction to IoT",
    provider: "cisco",
    year: "2024",
    url: "https://drive.google.com/file/d/1CwqYs1zL_3rVOJuQSYkH6I23wqWbbuBV/view?usp=drive_link",
  },
  {
    title: "IT Essentials",
    provider: "cisco",
    year: "2024",
    url: "https://drive.google.com/file/d/1yLS2bzyiTbyj3m9Vl2do8dlzafabYCcr/view?usp=drive_link",
  },
  {
    title: "Database Foundations",
    provider: "oracle",
    year: "2024",
    url: "https://drive.google.com/file/d/1N99qMBSC4nDVxZUB862YhBJ7G06Jgy4s/view?usp=drive_link",
  },
  {
    title: "Database Design",
    provider: "oracle",
    year: "2024",
    url: "https://drive.google.com/file/d/1m1FDiDccgfq9oRaVAJaEddQEJIWwHVlh/view?usp=drive_link",
  },
  {
    title: "HCIA-AI v3.5 Training",
    provider: "huawei",
    year: "2024",
    url: "https://drive.google.com/file/d/1QyQeEowdM9cpH15kZh9hurtogNasJ1eF/view?usp=drive_link",
  },
] as const;
