import Announcements from "./Announcements";
const HomeHero = () => (
  <section className="hero-1 hero-split">
    <div className="hero-main">
      <div className="hero-text">FOUNDED BY COMPETITORS FOR COMPETITORS</div>
      <div className="subhead">
        <p>
          See how we’re empowering the next generation of engineers through
          collaboration, resource-sharing, and mutual growth.
        </p>
        <a className="btn-img" href="/about/">
          <img alt="Learn More" src="/images/Learnmore.png" />
        </a>
      </div>
    </div>
    <Announcements />
  </section>
);

export default HomeHero;
