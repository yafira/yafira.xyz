import Image from "next/image";
import Link from "next/link";
import { Github, Linkedin, Instagram, Figma } from "lucide-react";
import EmailContact from "@/app/components/EmailContact";
import { FaChessPawn } from "react-icons/fa";
import MobileBack from "@/app/components/MobileBack";
import Reveal from "@/app/components/Reveal";
import PatchMark from "@/app/components/PatchMark";

export const metadata = {
  title: "Yafira | about",
};

/* eslint-disable react/no-unescaped-entities */
export default function AboutPage() {
  return (
    <div className="about-page" id="about">
      <MobileBack />
      <div className="bio-content">
        <Reveal delay={0}>
          <div className="avatar-container">
            <Image
              src="/assets/avatar.webp"
              alt="avatar illustration"
              width={520}
              height={520}
              className="avatar"
              priority
            />
          </div>
        </Reveal>

        <Reveal delay={120}>
          <h1 className="typewriter">
            <span className="typing-text">Hello, World!</span>
            <Image
              src="/assets/flower-sm.png"
              alt="flower shape logo"
              width={20}
              height={20}
              className="flower-image"
              priority
            />
          </h1>
        </Reveal>

        {/* Who I Am - Lead with Impact */}
        <Reveal delay={240}>
          <p className="intro-highlight">
            I'm Yafira, a design engineer and creative technologist working
            across code, design, and human-computer interaction. I make digital
            and physical experiences that are thoughtful, functional, and a
            little bit magical.
          </p>
        </Reveal>

        {/* Current Work */}
        <Reveal>
          <p>
            I recently completed my master's degree at NYU's Interactive
            Telecommunications Program (ITP), where I explored physical
            computing, hardware design and development, creative coding,
            fabrication, and interaction design. While there, I contributed to{" "}
            <a
              href="https://ml5js.org"
              target="_blank"
              rel="noopener noreferrer"
            >
              ml5.js
            </a>
            , the open source machine learning library for the web, building
            documentation tooling and researching browser-based speech-to-text.
            I also hold a BS in Computer Science from CUNY.
          </p>
        </Reveal>

        {/* Philosophy */}
        <Reveal>
          <p>
            I think like an engineer and care like a designer, and I bring both
            to every project. I want the things I build to be intuitive, useful,
            and simple. Dieter Rams is a huge inspiration, especially his idea
            of <em>less, but better</em>. I see that same spirit in John
            Maeda's <em>The Laws of Simplicity</em> and in Susan Kare's icons,
            which can hold as much warmth as a paragraph.
          </p>
        </Reveal>

        {/* About Me — patchwork sampler */}
        <div className="patchwork">
          <Reveal>
            <section className="patch patch--wisteria">
              <h2>$ whoami</h2>
              <p>
                I'm a visual learner who cares about the details. Whether I'm
                designing an interface or soldering a circuit, I'm thinking
                about clarity, craft, and the person using it. I love making
                tools and objects that turn digital ideas into something you can
                touch.
              </p>
              <PatchMark />
            </section>
          </Reveal>

          <Reveal>
            <section className="patch patch--blush">
              <h2>whyicompute://</h2>
              <p>
                Programming is my paintbrush: a way to solve puzzles, express
                ideas, and build things that matter. I'm interested in the{" "}
                <a
                  href="https://luckysoap.com/statements/handmadeweb.html"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  handmade web
                </a>
                , and the idea that the internet still has room for the amateur
                and the strange. I'm drawn to Olia Lialina's net art, and to
                code that doesn't have to be polished to be alive.
              </p>
              <PatchMark />
            </section>
          </Reveal>

          <Reveal>
            <section className="patch patch--matcha">
              <h2>feelingthroughform://</h2>
              <p>
                Design is where I feel most at home. It's where logic and
                emotion meet. I've always been drawn to the quiet power of
                arrangement, detail, and color, and how they can change the way
                an ordinary thing feels.
              </p>
              <PatchMark />
            </section>
          </Reveal>

          <Reveal>
            <section className="patch patch--butter">
              <h2>myjourney://</h2>

              <p>
                My path to tech wasn't linear. As a kid I filled notebooks with
                poems, stories, and mood boards before I knew what a mood board
                was. A high school writing contest sent me to London, and I
                started dreaming of running an international print&nbsp;magazine.
              </p>

              <p>
                That dream led me to study business and journalism, but
                something was missing. I wanted to understand the technology
                underneath the stories, so I went back to school for electrical
                engineering. Then I took my first programming class, fell in
                love with it, and switched to computer&nbsp;science.
              </p>

              <p>
                Looking back, the signs were always there: hours spent
                customizing MySpace pages, taking electronics apart just to see
                how they worked. I just never realized I could build a life
                around them.
              </p>

              <p>
                I'm especially drawn to the hidden history of women in
                computing, like the ENIAC programmers, and to the Jacquard loom,
                whose punch cards are an ancestor of computer code. That lineage
                feels close to home in my own work with textiles and circuits.
                At{" "}
                <a
                  href="https://itp.nyu.edu/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  ITP
                </a>
                , it all finally clicked. I no longer had to choose between
                being creative and being technical.
              </p>

              <PatchMark />
            </section>
          </Reveal>

          <Reveal>
            <section className="patch patch--wisteria">
              <h2>tea&terminal://</h2>
              <p>
                These days you'll find me learning new tools and always making
                something. I'm usually taking photos, sketching, experimenting
                in the kitchen, reviewing snacks at{" "}
                <a
                  href="https://snax.blog"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  snax
                </a>
                , playing chess, building odd prototypes, or working on my
                creative practice,&nbsp;
                <a
                  href="https://instagram.com/electrocutelab"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  @electrocutelab
                </a>
                .
              </p>
              <PatchMark />
            </section>
          </Reveal>
        </div>

        {/* What I'm Looking For */}
        <Reveal>
          <div className="opportunities-section">
            <h2>let's build something together!</h2>
            <p>
              I'm looking for roles in design engineering, UX engineering,
              product design, interaction design, and creative technology,
              especially work that brings design and code together across
              software and hardware. I'm also drawn to e-textiles, physical
              computing, and anywhere technology meets texture, gesture, or
              form.
            </p>
          </div>
        </Reveal>

        {/* CV link */}
        <Reveal>
          <div className="about-cv-cta">
            <Link href="/cv" className="link-btn primary">
              <span>view my cv</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </Reveal>

        {/* Contact — folded in from the old standalone /contact page */}
        <Reveal>
          <section id="contact" className="contact-hero about-contact">
            <h2 className="contact-title">get in touch</h2>
            <div className="flower-wrapper">
              <Image
                src="/assets/flower-network-logo.png"
                alt="flower"
                width={60}
                height={60}
                className="flower-icon"
              />
            </div>
            <p className="contact-blurb">
              want to collaborate, chat about creative tech, say hi or play
              chess? ツ <br />
              reach me by email or any of the links below. thanks for stopping
              by! ♡ ꣑ৎ
            </p>

            <EmailContact email="yafira@proton.me" />
          </section>
        </Reveal>

        <Reveal>
          <section className="contact-links bg-potpourri">
            <ul className="social-links">
              <li>
                <a
                  id="profile-link1"
                  aria-label="link to github profile"
                  href="https://github.com/Yafira"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                >
                  <Github aria-hidden="true" />
                  <span>github</span>
                </a>
              </li>

              <li>
                <a
                  id="profile-link2"
                  aria-label="link to figma profile"
                  href="https://www.figma.com/@electrocute"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                >
                  <Figma aria-hidden="true" />
                  <span>figma</span>
                </a>
              </li>

              <li>
                <a
                  id="profile-link3"
                  aria-label="link to are.na profile"
                  href="https://www.are.na/yafira"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                >
                  <Image
                    src="/assets/arena-logo.png"
                    alt="are.na"
                    width={26}
                    height={14}
                  />
                  <span>are.na</span>
                </a>
              </li>

              <li>
                <a
                  id="profile-link4"
                  aria-label="link to instagram profile"
                  href="https://www.instagram.com/electrocutelab/"
                  className="social-link"
                >
                  <Instagram aria-hidden="true" />
                  <span>@electrocutelab</span>
                </a>
              </li>

              <li>
                <a
                  id="profile-link5"
                  aria-label="link to linkedin profile"
                  href="https://www.linkedin.com/in/yafira/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                >
                  <Linkedin aria-hidden="true" />
                  <span>linkedin</span>
                </a>
              </li>

              <li>
                <a
                  id="profile-link6"
                  aria-label="link to chess.com profile"
                  href="https://www.chess.com/member/mechapetal"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                >
                  <FaChessPawn size={18} />
                  <span>chess</span>
                </a>
              </li>
            </ul>
          </section>
        </Reveal>
      </div>
    </div>
  );
}
