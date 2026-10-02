import Image from 'next/image';

export default function EconomicDignitySection() {
  return (
    <section className="dignity-section" aria-label="Mission and economic dignity credo">
      <style>{`
        .dignity-section {
          background-color: #FFFFFF;
          color: var(--ink, #1C1C1C);
          padding: clamp(90px, 11vw, 150px) 0;
          border-top: 1px solid rgba(28, 28, 28, 0.08);
          position: relative;
        }

        .dignity-shell {
          max-width: var(--shell, 1280px);
          margin: 0 auto;
          padding: 0 clamp(20px, 4vw, 48px);
          box-sizing: border-box;
        }

        .dignity-kicker {
          font: 600 11px/1.2 'Space Grotesk', sans-serif;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: var(--gold, #B8933F);
          margin: 0 0 clamp(24px, 3vw, 40px);
        }

        .dignity-triptych {
          display: flex;
          flex-direction: column;
          gap: clamp(16px, 2.5vw, 28px);
          margin-bottom: clamp(64px, 8vw, 96px);
          max-width: 1100px;
        }

        .dignity-line {
          font: 700 clamp(36px, 5.2vw, 74px)/1.02 'Hanken Grotesk', sans-serif;
          letter-spacing: -0.035em;
          color: var(--forest, #183A37);
          margin: 0;
          text-wrap: balance;
        }

        .dignity-line.highlight {
          color: var(--gold, #B8933F);
        }

        /* Two-Column Deep Contextual Narrative */
        .dignity-details-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.15fr) minmax(320px, 0.85fr);
          gap: clamp(48px, 7vw, 96px);
          align-items: center;
          padding-top: clamp(40px, 5vw, 64px);
          border-top: 1.5px solid rgba(28, 28, 28, 0.1);
        }

        @media (max-width: 900px) {
          .dignity-details-grid {
            grid-template-columns: 1fr;
            gap: 40px;
          }
        }

        .dignity-subheading {
          font: 700 clamp(24px, 2.8vw, 36px)/1.15 'Hanken Grotesk', sans-serif;
          letter-spacing: -0.02em;
          color: var(--forest, #183A37);
          margin: 0 0 20px;
        }

        .dignity-body-text {
          font-size: clamp(16px, 1.7vw, 19px);
          line-height: 1.7;
          color: var(--graphite, #3B3F46);
          margin: 0 0 16px;
        }

        .dignity-photo-box {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 11;
          border-radius: 3px;
          overflow: hidden;
          background-color: var(--forest, #183A37);
          box-shadow: 0 12px 36px rgba(0, 0, 0, 0.08);
        }

        .dignity-photo-img {
          object-fit: cover;
          object-position: center;
          width: 100%;
          height: 100%;
        }
      `}</style>

      <div className="dignity-shell">
        <p className="dignity-kicker">05 · Mission Anchor</p>

        <div className="dignity-triptych">
          <h2 className="dignity-line">We build companies because companies create opportunities.</h2>
          <h2 className="dignity-line">We create opportunities because opportunities create choices.</h2>
          <h2 className="dignity-line highlight">And people deserve the dignity of choice.</h2>
        </div>

        <div className="dignity-details-grid">
          <div>
            <h3 className="dignity-subheading">
              Economic dignity means meaningful economic choice.
            </h3>
            <p className="dignity-body-text">
              Strong, productive companies create places to work, learn, and lead. They generate supplier demand, careers, ownership pathways, future founders, and durable economic alternatives.
            </p>
            <p className="dignity-body-text">
              No single institution closes every economic gap alone, but stronger companies widen what is possible across Africa.
            </p>
          </div>

          <figure className="dignity-photo-box">
            <Image
              src="/images/nigeria-carousel-03.jpg"
              alt="Collaborative session of African business operators and founders working together in Lagos"
              fill
              className="dignity-photo-img"
              sizes="(max-width: 900px) 100vw, 550px"
            />
          </figure>
        </div>
      </div>
    </section>
  );
}
