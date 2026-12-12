const VexVideos = () => (
  <>
    <div className="embed-container">
      <div className="embed-box worlds">
        <iframe
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          frameBorder={0}
          height={315}
          referrerPolicy="strict-origin-when-cross-origin"
          src="https://www.youtube.com/embed/cJj6MhTCP9M?si=U9zb4oq8LEAGdJs8"
          title="YouTube video player"
          width={560}
        ></iframe>
      </div>
      <div className="embed-box season">
        <iframe
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          frameBorder={0}
          referrerPolicy="strict-origin-when-cross-origin"
          src="https://www.youtube.com/embed/68NxYIAzbkY?si=UMRa5DVKVa5eLA1I3"
          title="YouTube video player"
        ></iframe>
      </div>
    </div>
    <div className="past-seasons-container">
      <a
        href="https://www.youtube.com/playlist?list=PLXdulAseEztM8V1McWUl0aVkL1_CMnCgf"
        rel="noopener"
        target="_blank"
      >
        <img
          alt="Past Seasons Playlist"
          className="past-seasons-btn"
          src="/images/pastseasons.png"
        />
      </a>
    </div>
  </>
);

export default VexVideos;
