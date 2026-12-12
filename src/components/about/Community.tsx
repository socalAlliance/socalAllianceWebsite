import CommunityGallery from "./CommunityGallery";
const Community = () => (
  <section className="location-section">
    <div className="location-image">
      <img alt="Our regional hubs" src="/images/location.png" />
    </div>
    <div className="location-copy">
      <h1 className="location-headline" id="loc-headline">
        {" "}
        A CLOSE-KNIT COMMUNITY{" "}
      </h1>
      <p className="copy">
        {" "}
        What sets our community apart is our regional proximity to one another.
        Centered around the two major hubs of Los Angeles and San Diego, we host
        gatherings, scrimmages, and competitions that foster meaningful
        connections and accelerate learning. Through this, we’re able to build a
        cohesive community that not only uplifts students’ robotics knowledge
        and experience, but also through networking with like-minded
        individuals.{" "}
      </p>
      <CommunityGallery />
    </div>
  </section>
);

export default Community;
