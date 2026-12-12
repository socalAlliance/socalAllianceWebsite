import { supportTiers } from "@/data/supportTiers";

const SupportTiers = () => (
  <section className="support-tiers-section">
    <h2 className="support-tiers-title">SUPPORT TIERS</h2>
    <div className="support-tiers">
      {supportTiers.map((tier) => (
        <div key={tier.title} className={tier.className}>
          <h3>{tier.title}</h3>
          <p className="tier-amount">
            <span className="amount">{tier.amount}</span>{" "}
            <span className="tier-note">in money, products, and services</span>
          </p>
          <ul>
            {tier.benefits.map((benefit) => (
              <li key={benefit}>{benefit}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </section>
);

export default SupportTiers;
