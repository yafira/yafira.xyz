import MobileBack from "@/app/components/MobileBack";
import Reveal from "@/app/components/Reveal";

export const metadata = {
  title: "Yafira | knotwork case study",
};

// case study for knotwork, linked from its card on the work page
export default function KnotworkCaseStudy() {
  return (
    <div className="bio-content">
      <MobileBack />

      <Reveal>
        <h1>knotwork</h1>
        <p className="intro-highlight">
          a network graph of how my are.na channels connect.
        </p>
      </Reveal>

      <Reveal>
        <figure>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/knotwork.gif"
            alt="the knotwork graph moving: channels as nodes, blocks around them, and pink knot lines where two channels share a block"
            width="100%"
          />
        </figure>
      </Reveal>

      <Reveal>
        <h2>the problem</h2>
        <p>
          are.na shows each channel as a list, so it's hard to see how my
          channels overlap, or which blocks keep turning up in more than one
          place.
        </p>
      </Reveal>

      <Reveal>
        <h2>the approach</h2>
        <p>
          It is a network graph: each channel is a node and each block a small
          dot around it. When two channels hold the same block, a pink line
          joins them, so shared blocks become knots. The layout is
          force-directed, so the nodes push apart and pull together until they
          settle, and it is drawn on canvas.
        </p>
        <p>
          A year timeline filters channels by the year they were made. A
          searchable index sorts them. Channel pages show who else keeps each
          block. Drift walks through one block at a time. Data comes from the
          are.na API, cached hourly, with a snapshot for thumbnails.
        </p>
      </Reveal>

      <Reveal>
        <h2>the result</h2>
        <p>
          A live site that maps 26 channels and 972 blocks, at knotwork.
        </p>
        <p>
          <a href="https://knot-work.vercel.app" target="_blank" rel="noopener noreferrer">
            knot-work.vercel.app
          </a>
          {" · "}
          <a href="https://github.com/yafira/knotwork" target="_blank" rel="noopener noreferrer">
            code
          </a>
        </p>
      </Reveal>
    </div>
  );
}
