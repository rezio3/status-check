import "./CosmicBackground.scss";

/**
 * Purely decorative, fixed space backdrop: nebulae, three parallax star
 * layers and occasional shooting stars. No interaction, no layout impact.
 */
const CosmicBackground = () => {
  return (
    <div className="cosmos" aria-hidden="true">
      <div className="cosmos__nebula cosmos__nebula--violet" />
      <div className="cosmos__nebula cosmos__nebula--flare" />
      <div className="cosmos__nebula cosmos__nebula--ion" />
      <div className="cosmos__stars cosmos__stars--far" />
      <div className="cosmos__stars cosmos__stars--mid" />
      <div className="cosmos__stars cosmos__stars--near" />
      <span className="cosmos__comet cosmos__comet--1" />
      <span className="cosmos__comet cosmos__comet--2" />
      <span className="cosmos__comet cosmos__comet--3" />
      <div className="cosmos__vignette" />
    </div>
  );
};

export default CosmicBackground;
