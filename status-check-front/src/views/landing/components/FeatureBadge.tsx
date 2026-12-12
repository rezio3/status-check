import { Fragment } from "react";
import Text from "../../../components/Text";
import "./FeatureBadge.scss";

const FEATURES = ["Szybko", "Wygodnie", "Bezpiecznie"];

const FeatureBadge = () => {
  return (
    <div className="landing-badge">
      {FEATURES.map((feature, index) => (
        <Fragment key={feature}>
          {index > 0 && <span className="landing-badge__dot" />}
          <Text as="span">{feature}</Text>
        </Fragment>
      ))}
    </div>
  );
};

export default FeatureBadge;
