import { useState } from "react";
import PropTypes from "prop-types";
export default function ProjectImage({ src, name, tone = "light" }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className={`project-image ${tone}`}>
      {failed ? (
        <p className="image-unavailable">
          Preview unavailable.
          <br />
          Project details are still available below.
        </p>
      ) : (
        <img
          src={src}
          alt={`${name} application screenshot`}
          loading="lazy"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}
ProjectImage.propTypes = {
  src: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  tone: PropTypes.string,
};
