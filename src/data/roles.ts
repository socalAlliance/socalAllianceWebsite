type RoleLabel = "NONPROFIT" | "VEX U TEAM" | "SOCAL ALLIANCE";

interface Role {
  label: RoleLabel;
  descriptions: Partial<Record<RoleLabel, string>>;
}

export const roles: Role[] = [
  {
    label: "NONPROFIT",
    descriptions: {
      "VEX U TEAM":
        "Provides funding and resources to the VEX U team, enabling them to compete and innovate.",
      "SOCAL ALLIANCE":
        "Acts as the fiscal sponsor for the SoCal Alliance, handling donations and financial oversight.",
    },
  },
  {
    label: "VEX U TEAM",
    descriptions: {
      NONPROFIT:
        "Team members volunteer and provide expertise to support the nonprofit's outreach programs.",
      "SOCAL ALLIANCE":
        "Serves as a model team and contributes to the Alliance's knowledge base and community events.",
    },
  },
  {
    label: "SOCAL ALLIANCE",
    descriptions: {
      NONPROFIT:
        "Organizes fundraising events and connects the nonprofit with potential sponsors and partners.",
      "VEX U TEAM":
        "Offers mentorship, shared resources, and a collaborative community for the VEX U team.",
    },
  },
];
