const VexComparison = () => (
  <section className="vex-compare">
    <h2 className="compare-headline">
      <span>VEX V5</span>
      <span className="vs">vs.</span>
      <span>VEX U</span>
    </h2>
    <div className="compare-body">
      <div className="column left">
        <p>2v2 format. 1 robot per team. 10,000+ teams.</p>
        <p>Designed for 6th through 12th grade.</p>
        <p>
          {" "}
          Full utilization of VEX ecosystem promotes innovation under
          constraints.{" "}
        </p>
        <p>
          {" "}
          Same engineering notebook, interview, and skills evaluation process as
          VEX U.{" "}
        </p>
      </div>
      <div className="vex-bar-vertical"></div>
      <div className="column right">
        <p>1v1 format. 2 robots per team. 300+ teams.</p>
        <p>Designed for collegiate-level students.</p>
        <p>
          {" "}
          Free reign over 3D‑printing, plastic use, and electronics promotes
          unique optimizations.{" "}
        </p>
        <p>
          {" "}
          Same engineering notebook, interview, and skills evaluation process as
          VEX V5.{" "}
        </p>
      </div>
    </div>
  </section>
);

export default VexComparison;
