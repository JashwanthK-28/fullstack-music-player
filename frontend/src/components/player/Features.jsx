import React from "react";
import { IoVolumeHighOutline, IoVolumeMuteOutline } from "react-icons/io5";
import { TbArrowsShuffle } from "react-icons/tb";
import { RiLoopRightLine } from "react-icons/ri";

import "../../css/footer/Feature.css";

const Features = ({ playerState, playerFeatures }) => {
  const { isMuted, loopEnabled, shuffleEnabled, playbackSpeed, volume } =
    playerState;
  const {
    onToggleMute,
    onToggelLoop,
    onToggleShuffle,
    onChangeSpeed,
    onChangeVolume,
  } = playerFeatures;

  const handleSpeedChange = (e) => {
    const value = Number(e.target.value);
    onChangeSpeed(value);
  };

  const handleVolumeChange = (e) => {
    const value = Number(e.target.value);
    const normalized = value / 100;
    onChangeVolume(normalized);
  };

  return (
    <>
      <div className="features-root">
        <div className="features-row">
          {/* Mute */}
          <button
            className="features-btn"
            aria-label={isMuted ? "unmute" : "mute"}
            onClick={onToggleMute}
          >
            {isMuted ? (
              <IoVolumeMuteOutline color="#a855f7" size={26} />
            ) : (
              <IoVolumeHighOutline color="#a855f7" size={26} />
            )}
          </button>

          {/* Shuffle */}
          <button
            className={
              shuffleEnabled
                ? "features-btn features-btn-acitve"
                : "features-btn"
            }
            aria-label={shuffleEnabled ? "disable shuffle" : "enable shuffle"}
            onClick={onToggleShuffle}
          >
            <TbArrowsShuffle
              color={shuffleEnabled ? "#a855f7" : "#9ca3af"}
              size={26}
            />
          </button>

          {/* Loop */}
          <button
            className={
              loopEnabled ? "features-btn features-btn-active" : "features-btn"
            }
            aria-label="loop"
            onClick={onToggelLoop}
          >
            <RiLoopRightLine
              color={loopEnabled ? "#a855f7" : "#9ca3af"}
              size={26}
            />
          </button>

          {/* Playback Speed */}
          <label className="features-speed-label">
            <select
              name="playbackSpeed"
              id="playbackSpeed"
              className="features-speed-select"
              aria-label="playbackSpeed"
              value={playbackSpeed}
              onChange={handleSpeedChange}
            >
              <option value={0.75} className="features-speed-select">
                0.75x
              </option>
              <option value={1} className="features-speed-select">
                1x
              </option>
              <option value={1.25} className="features-speed-select">
                1.25x
              </option>
              <option value={1.5} className="features-speed-select">
                1.5x
              </option>
              <option value={2} className="features-speed-select">
                2x
              </option>
            </select>
          </label>
        </div>

        {/* Volume */}
        <div className="features-volume-wrapper">
          <input
            type="range"
            min={0}
            max={100}
            value={Math.round((volume || 0) * 100)}
            className="features-volume-range"
            onChange={handleVolumeChange}
            style={{
              background: `linear-gradient(to right, #a855f7 ${volume * 100}%,#333 ${volume * 100}%)`,
            }}
          />
        </div>
      </div>
    </>
  );
};

export default Features;
