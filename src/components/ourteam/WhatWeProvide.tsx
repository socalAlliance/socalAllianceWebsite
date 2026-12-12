const WhatWeProvide = () => (
  <section className="section provide">
    <div
      className="section-bg"
      style={{ "--bg": "url('/images/Scateam.png')" } as React.CSSProperties}
    ></div>
    <div className="section-overlay"></div>
    <div className="container provide-inner">
      <h2 className="section-title center">WHAT WE PROVIDE</h2>
      <p className="section-copy center">
        {" "}
        Our goal is to support teams, not outshine them. We mentor locally and
        online, helping students and teams grow their skills. Some of our
        members are dedicated coaches at schools, but we never limit our help to
        just those we work with directly. Anyone who reaches out deserves
        support, and we’re always ready to lend a hand. <br />
        <br /> We create tutorials, build guides, and general VEX education
        content to make robotics knowledge more accessible. Our aim is to help
        others learn how to problem solve on their own without feeling
        overwhelmed or lost.
        <br />
        <br /> Across the internet and in person, our members stay active in the
        community sharing, mentoring, and connecting with teams everywhere. VEX
        should be open, supportive, and built on the idea that no one should
        have to learn alone.{" "}
      </p>
    </div>
  </section>
);

export default WhatWeProvide;
