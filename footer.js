customElements.define(
  "portfolio-footer",
  class extends HTMLElement {
    connectedCallback() {
      this.innerHTML = `
      <footer class="outro">
        <div class="silk"></div>
        <h2>Your partner in design :)</h2>
        <div class="end-art">
          <img
            class="halo"
            src="/assets/end-ellipse891.svg"
            alt="Circular portrait frame"
            aria-hidden="true"
            loading="lazy"
          />
          <img
            class="headshot"
            src="/assets/end-img25731.png"
            alt="Portrait of Mohsen Golmohammadi"
            loading="lazy"
          />
          <img
            class="initials"
            src="/assets/end-gmd.svg"
            alt="GMD monogram"
            aria-hidden="true"
            loading="lazy"
          />
          <img
            class="signature"
            src="/assets/end-mohsen.svg"
            alt="Mohsen’s signature"
            aria-hidden="true"
            loading="lazy"
          />
        </div>
        <a class="email" href="mailto:mohsengmd@gmail.com"
          ><img
            src="/assets/end-iconsatsign.svg"
            alt="Email"
          />mohsengmd@gmail.com</a
        >
        <p class="credit">
          A Product/UIUX Design Portfolio by Mohsen Golmohammadi<span
            >V4.7 - 2026 - All Rights Reserved</span
          >
        </p>
        <a class="arrow up" href="#top" aria-label="Back to top"
          ><img
            src="/assets/end-vector2.svg"
            alt="Back to top"
            aria-hidden="true"
        /></a>
      </footer>
      `;
    }
  },
);
