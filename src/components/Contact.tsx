"use client";

import { useState } from "react";
import { resumeUrl } from "@/lib/resume";
import { CloseButton, Drawer } from "./Drawer";
import { usePortfolio } from "./PortfolioProvider";

export function ContactDrawer() {
  const { data, drawer, closeDrawer } = usePortfolio();
  const { profile } = data;

  return (
    <Drawer open={drawer === "contact"} onClose={closeDrawer} label="Contact and résumé" width="28rem">
      <div className="p-5 sm:p-8">
        <div className="flex items-start justify-between gap-6">
          <h2 className="text-3xl">Get in touch</h2>
          <CloseButton onClick={closeDrawer} />
        </div>
        <p className="mt-2 text-muted">{profile.location}</p>

        <p className="mt-8 text-lg font-semibold break-words">{profile.email}</p>
        <div className="mt-3 flex flex-wrap gap-2.5">
          <CopyEmail />
          <a href={`mailto:${profile.email}`} className="btn btn-quiet">
            Write an email
          </a>
        </div>

        <a href={resumeUrl(profile)} download className="btn btn-quiet mt-8 w-full">
          Download résumé (PDF)
        </a>
        <ul className="mt-8 grid justify-items-start gap-3 text-lg">
          {profile.links.map(({ label, url }) => (
            <li key={url}>
              <a href={url} className="text-link">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Drawer>
  );
}

function CopyEmail() {
  const { email } = usePortfolio().data.profile;
  const [message, setMessage] = useState("");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setMessage("Copied");
    } catch {
      setMessage("Couldn't copy. Select the address above.");
    }
    setTimeout(() => setMessage(""), 2500);
  };

  return (
    <button type="button" onClick={copy} className="btn">
      <span aria-live="polite">{message || "Copy email"}</span>
    </button>
  );
}

export function Footer() {
  const { data, openContact } = usePortfolio();
  const { profile } = data;

  return (
    <footer className="bg-band text-on-band">
      <div className="wrap flex flex-wrap items-end justify-between gap-x-12 gap-y-8 py-16 md:py-20">
        <div>
          <h2 className="text-4xl md:text-5xl">Let's talk.</h2>
          <a href={`mailto:${profile.email}`} className="mt-4 inline-block text-lg break-all underline decoration-on-band-muted underline-offset-4 hover:decoration-on-band">
            {profile.email}
          </a>
        </div>
        <ul className="flex flex-wrap items-center gap-x-6 gap-y-3 font-semibold">
          {profile.links.map(({ label, url }) => (
            <li key={url}>
              <a href={url} className="underline-offset-4 hover:underline">
                {label}
              </a>
            </li>
          ))}
          <li>
            <button type="button" onClick={openContact} className="min-h-11 rounded-[3px] bg-on-band px-4.5 text-band hover:underline">
              Contact and résumé
            </button>
          </li>
        </ul>
      </div>
    </footer>
  );
}
