"use client";

import { useState } from "react";

const CommunityGallery = () => {
  const [index, setIndex] = useState(0);
  const move = (direction: number) => setIndex((i) => (i + direction + 3) % 3);
  return (
    <div className="community-gallery">
      <button
        type="button"
        aria-label="Previous community photo"
        onClick={() => move(-1)}
        className="arrow prev"
      >
        <svg
          width={20}
          height={20}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M15 18L9 12L15 6"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          ></path>
        </svg>
      </button>
      <div className="slides">
        {[1, 2, 3].map((number, i) => (
          <img
            key={number}
            src={`/images/slide${number}.png`}
            alt={`Community event ${number}`}
            className={index === i ? "active" : undefined}
          />
        ))}
      </div>
      <button
        type="button"
        aria-label="Next community photo"
        onClick={() => move(1)}
        className="arrow next"
      >
        <svg
          width={20}
          height={20}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M9 6L15 12L9 18"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          ></path>
        </svg>
      </button>
    </div>
  );
};

export default CommunityGallery;
