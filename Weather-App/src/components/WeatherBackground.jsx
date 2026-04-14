import React from "react";

// Assets (make sure these exist inside src/assets)
import Thunderstorm from "../assets/Thunderstorm.gif"
import Rain from "../assets/Rain.gif";
import SnowDay from "../assets/Snow.gif";
import ClearDay from "../assets/ClearDay.gif";
import ClearNight from "../assets/ClearNight.gif";
import CloudsDay from "../assets/CloudsDay.gif";
import CloudsNight from "../assets/CloudsNight.gif";
import Haze from "../assets/Haze.gif";
import video from "../assets/video1.mp4";

const WeatherBackground = ({ condition }) => {
  const gifs = {
    Thunderstorm,
    Drizzle: Rain,
    Rain,
    Snow: SnowDay,
    Clear: { day: ClearDay, night: ClearNight },
    Clouds: { day: CloudsDay, night: CloudsNight },
    Mist: Haze,
    Smoke: Haze,
    Haze,
    Fog: Haze,
    default: video,
  };

  const getBackground = () => {
    if (!condition) return gifs.default;

    const weatherType = condition.main;
    const asset = gifs[weatherType];

    if (!asset) return gifs.default;

    // Handle day/night objects
    if (typeof asset === "object") {
      return condition.isDay ? asset.day : asset.night;
    }

    return asset;
  };

  const background = getBackground();

  const isVideo = typeof background === "string" && background.endsWith(".mp4");

  return (
    <div className="fixed inset-0 z-0 overflow-hidden">
      {isVideo ? (
        <video
          autoPlay
          loop
          muted
          className="w-full h-full object-cover opacity-100 pointer-events-none animate-fade-in"
        >
          <source src={background} type="video/mp4" />
        </video>
      ) : (
        <img
          src={background}
          alt="Weather background"
          className="w-full h-full object-cover opacity-100 pointer-events-none animate-fade-in"
        />
      )}

      {/* dark overlay */}
      <div className="absolute inset-0 bg-black/30"></div>
    </div>
  );
};

export default WeatherBackground;