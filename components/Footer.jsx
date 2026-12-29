
import Link from "next/link";
import c from "@/lib/content.json";
import { waLink } from "@/lib/util";
import { EMAIL, SOCIAL } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="ft">
      <div className="wrap">
        <div>
          <h4>Chintan.Chikitsa</h4>
          <p>Understand the Unseen. Heal the Root.</p>
          <p className="small">{c.disclaimer}</p>
        </div>

        <div>
          <h4>Explore</h4>
          <Link href="/">Home</Link>
          <Link href="/what-we-do">What We Do</Link>
          <Link href="/about">About</Link>
          <Link href="/events">Events</Link>
          <Link href="/blog">Blogs</Link>
          <Link href="/inquire">Inquire</Link>
        </div>

        <div>
          <h4>Connect</h4>

          <a
            href={waLink("Hello, I would like to share an inquiry.")}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp +91 96461 18555
          </a>

          <a href={"mailto:" + EMAIL}>
            {EMAIL}
          </a>

          <a
            href={SOCIAL.instagram}
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram
          </a>

          <a
            href={SOCIAL.facebook}
            target="_blank"
            rel="noopener noreferrer"
          >
            Facebook
          </a>

          <a
            href={SOCIAL.youtube}
            target="_blank"
            rel="noopener noreferrer"
          >
            YouTube
          </a>
        </div>

        <div className="fine">
          © {new Date().getFullYear()} Chintan.Chikitsa. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
