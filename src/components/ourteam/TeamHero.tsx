const TeamHero = () => (
  <section className="section hero">
    <div
      className="section-bg"
      style={{ "--bg": "url('/images/Banner.png')" } as React.CSSProperties}
    ></div>
    <div className="section-overlay"></div>
    <div className="container hero-inner">
      <h1 className="section-title left">OUR TEAM</h1>
      <p className="section-copy left">
        {" "}
        We’re a team built by VRC alumni with a shared passion for robotics,
        community, and growth. We started as an alliance between several
        Southern California high school teams and grew into a unified group who
        continue to build, compete, and give back to our community.
        Collectively, we’ve earned every type of award VEX has to offer and many
        duplicates but our proudest award is the community we’ve built along the
        way. Now as a nonprofit, our mission is to help others experience that
        same growth and collaboration that shaped us. Locally, we mentor teams,
        volunteer at tournaments, and visit local schools to make robotics more
        accessible to everyone. Whether online or in person, we’re eager to give
        that helping hand to the next generation of VEX competitors.{" "}
      </p>
    </div>
  </section>
);

export default TeamHero;
