const Mission = () => (
  <section className="mission-section">
    <img alt="" className="mission-gif" src="/images/mission.gif" />
    <div className="mission-copy">
      <h1>OUR MISSION</h1>
      <div
        className="mission-line"
        style={{
          height: "6px",
          backgroundImage:
            "linear-gradient(\n              90deg,\n              rgba(249, 203, 34, 0.9) 0%,\n              rgba(239, 118, 22, 0.9) 50%,\n              rgba(240, 17, 95, 0.9) 100%\n            )",
          borderRadius: "3px",
          margin: "20px 0",
        }}
      ></div>
      <p>
        {" "}
        Founded by student competitors and alumni of the VEX Robotics program,
        our nonprofit alliance supports schools and robotics teams by providing
        knowledge-sharing resources, educational videos, and essential funding
        for our community across VEX U, V5RC, and several other programs. We are
        dedicated to building a stronger, more inviting community for students
        one team at a time. Our college members mentor high school teams and
        promote VEX Robotics as a hands-on way to gain real engineering
        experience. It’s small enough for every member to make a real impact
        without the high costs of larger competitions. We also support VEX
        Robotics teams at the middle school, high school, and college levels by
        sharing resources, volunteers, and collaboration opportunities.{" "}
      </p>
      <a className="btn-outline" href="/support/">
        DONATE NOW →
      </a>
    </div>
  </section>
);

export default Mission;
