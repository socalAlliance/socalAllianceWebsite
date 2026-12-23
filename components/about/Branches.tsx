import { BranchExplorer, type Branch } from "./BranchExplorer";

const branches: Branch[] = [
  {
    name: "Nonprofit",
    gives: {
      "VEX U Team":
        "Provides funding and resources to the VEX U team, enabling them to compete and innovate.",
      "SoCal Alliance":
        "Acts as the fiscal sponsor for the SoCal Alliance, handling donations and financial oversight.",
    },
  },
  {
    name: "VEX U Team",
    gives: {
      Nonprofit:
        "Team members volunteer and provide expertise to support the nonprofit’s outreach programs.",
      "SoCal Alliance":
        "Serves as a model team and contributes to the Alliance’s knowledge base and community events.",
    },
  },
  {
    name: "SoCal Alliance",
    gives: {
      Nonprofit:
        "Organizes fundraising events and connects the nonprofit with potential sponsors and partners.",
      "VEX U Team":
        "Offers mentorship, shared resources, and a collaborative community for the VEX U team.",
    },
  },
];

export function Branches() {
  return (
    <section className="wrap" aria-labelledby="branches">
      <BranchExplorer branches={branches}>
        <h2 id="branches" data-reveal="rise">
          Our branches
        </h2>
      </BranchExplorer>
    </section>
  );
}
