import './Place.css'

export default function Place() {
  return (
    <section className="Place is--beige">
      <div className="Place__container">

        {/* Icône cheval de foire */}
        <i className="Place__icon" aria-hidden="true">
          <svg width="25" height="54" viewBox="0 0 24.92 53.71" fill="currentColor">
            <path d="M2.32,37.29l.18-.07a31,31,0,0,1,4.65-.76c2.31-.25,9.84-.11,9.84-.11a10.75,10.75,0,0,1-2,.58c-.52.06-12.66.36-12.66.36m1.51-3a9,9,0,0,1,4.1-1.41c3.27-.62,12.15-.31,12.15-.31a7.75,7.75,0,0,1-.52.66,4.48,4.48,0,0,1-1.74.81A40.1,40.1,0,0,1,10,35.49a35.65,35.65,0,0,1-6.06,0c-.13,0-.53-.06-.62-.35s.1-.53.53-.89m14-3.07c-.91.13-13.17.55-13.17.55l.22-.3s1.15-.27,1.7-.35c2.12-.47,11.23-.21,11.23-.21ZM4,28.68a7.94,7.94,0,0,1,.31-2.22l.38-1.33-.07,1.38c.07.48,0,.86.56,1.32s3.64-5.28,5-7.07,2.83-4,4.1-4.62c1.45-.73,3.21-1.79,3.88-3.54.1-.25.23-.81-.17-.94s-.5.24-.72.58a5.54,5.54,0,0,1-2.29,2,5.38,5.38,0,0,0-1.55-.32,25.45,25.45,0,0,1-3.11.49c-.31,0-3.63-1.16-4.63-.6-.38.24-1.58,1.55-1.94,1.8a2,2,0,0,1-2.47-.21c-.93-1-.16-2.62.1-3.08l.16-.3.12.32a2.41,2.41,0,0,1-.29,1.53l1.07.61.5-1.34A3.74,3.74,0,0,0,1.66,12l-.21-.09.15-.17a11.24,11.24,0,0,1,2.05-1,13,13,0,0,0,4.69-3.1l0,0c.12-.16.92-.78,1.31-1.13l-.81-.63L15.28,5l.85.09a2.55,2.55,0,0,0,.26-.3l1.28-2.16,0,1.9L17.1,5.73l.42,1.19-.3.77a6.13,6.13,0,0,0,.69.57c.62.38,2.76,2.22,2.85,2.3l0,0v.05a17.59,17.59,0,0,1,.58,4.74,21.53,21.53,0,0,1-3,7.93,13,13,0,0,1-4.31,5,11,11,0,0,1-4.89,1.36c-.91.06-1.83.07-2.73.08s-1.55,0-2.32.06H4l0-.14a8.55,8.55,0,0,1-.06-1Z"/>
          </svg>
        </i>

        {/* Grande phrase typographique – style réel */}
        <div className="Place__content">
          <span>un lieu pour</span>
          <span className="Place__link-wrap">
            <a className="Place__reveal-link" href="/manger">
              <span className="Place__reveal-title">manger</span>
              <span className="Place__reveal-visual" aria-hidden="true" />
            </a>
            <span className="Place__comma">,</span>
          </span>
          <span className="Place__link-wrap">
            <a className="Place__reveal-link" href="/jouer">
              <span className="Place__reveal-title">jouer</span>
              <span className="Place__reveal-visual" aria-hidden="true" />
            </a>
          </span>
          <span>et</span>
          <span>boire un verre</span>
          <span>au même endroit.</span>
        </div>

      </div>
    </section>
  )
}
