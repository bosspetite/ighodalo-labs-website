import Image from 'next/image';

export default function PanoramicBridge() {
  return (
    <section className="panoramic-bridge" aria-label="Authentic studio documentary environment">
      <style>{`
        .panoramic-bridge {
          background-color: var(--forest, #183A37);
          padding: 0 0 clamp(48px, 6vw, 96px);
          position: relative;
        }

        .pano-shell {
          max-width: var(--shell, 1280px);
          margin: 0 auto;
          padding: 0 clamp(20px, 4vw, 48px);
          box-sizing: border-box;
        }

        .pano-frame {
          position: relative;
          width: 100%;
          aspect-ratio: 21 / 9;
          min-height: 280px;
          max-height: 560px;
          border-radius: 3px;
          overflow: hidden;
          background-color: #0E2220;
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.28);
          border: 1px solid rgba(245, 244, 241, 0.12);
        }

        @media (max-width: 900px) {
          .pano-frame {
            aspect-ratio: 16 / 9;
            min-height: 240px;
          }
        }

        @media (max-width: 600px) {
          .pano-frame {
            aspect-ratio: 4 / 3;
            min-height: 220px;
          }
        }

        .pano-image {
          object-fit: cover;
          object-position: center 26%;
          width: 100%;
          height: 100%;
          transition: transform 0.8s cubic-bezier(0.2, 0.8, 0.2, 1);
        }

        .pano-frame:hover .pano-image {
          transform: scale(1.02);
        }

        .pano-docket {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          padding-top: 16px;
          border-top: 1px solid rgba(245, 244, 241, 0.12);
          margin-top: 14px;
          flex-wrap: wrap;
        }

        .pano-docket-left {
          font: 600 11px/1.3 'Space Grotesk', sans-serif;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: rgba(245, 244, 241, 0.78);
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .pano-docket-badge {
          display: inline-block;
          width: 6px;
          height: 6px;
          background-color: var(--gold, #B8933F);
          border-radius: 1px;
        }

        .pano-docket-right {
          font: 400 12px/1.3 'Space Grotesk', sans-serif;
          color: rgba(245, 244, 241, 0.5);
          letter-spacing: 0.04em;
        }
      `}</style>

      <div className="pano-shell">
        <div className="pano-frame">
          <Image
            src="/images/studio-builders-workspace.jpg"
            alt="African software engineers and technical operators collaborating on product architecture in a studio workspace"
            fill
            priority
            className="pano-image"
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 100vw, 1280px"
          />
        </div>

        <div className="pano-docket" aria-hidden="true">
          <div className="pano-docket-left">
            <span className="pano-docket-badge" />
            <span>Operational Reality · Technical Founders &amp; Operators in Lagos</span>
          </div>
          <span className="pano-docket-right">Documentary Photography · Verified Workspace Evidence</span>
        </div>
      </div>
    </section>
  );
}
