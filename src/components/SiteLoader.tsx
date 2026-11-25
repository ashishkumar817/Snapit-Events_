import logo from "@/assets/snapit-loader-logo.webp";

const SiteLoader = () => (
  <div className="site-loader" role="status" aria-live="polite" aria-label="Loading SnapIt Events">
    <div className="site-loader__visual">
      <div className="site-loader__spinner" aria-hidden="true" />
      <div className="site-loader__logo-wrap">
        <img src={logo} alt="SnapIt Events" className="site-loader__logo" width={128} height={128} />
      </div>
    </div>
    <p className="site-loader__text">Snap <span>|</span> Celebrate <span>|</span> Repeat</p>
  </div>
);

export default SiteLoader;
