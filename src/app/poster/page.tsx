"use client";

import React from "react";
import { useRouter } from "next/navigation";
import AstroAssociationTemplate from "@/components/ui/astro-association-template";
import { addPassportMemory } from "@/lib/passport/passport";

export default function PosterExhibitionPage() {
  const router = useRouter();

  return (
    <AstroAssociationTemplate
      brand="MUSEUM."
      defaultTheme="dark"
      palette="nebula"
      seed={1996}
      nav={[
        { label: "Mission", target: "mission" },
        { label: "Preservation", target: "projects" },
        { label: "Exhibits", target: "nights" },
        { label: "Passport", target: "join" },
      ]}
      navCta="Archive"
      onNavCta={() => router.push("/archive")}
      hero={{
        wordmark: "LostWeb",
        issue: "#014",
        title: "LOST.\nINTERNET",
        blurb:
          "Nothing on the internet should be forgotten. Explore 14 flagship discontinued platforms, 8 historical eras, and verified Wayback Machine captures in an interactive Swiss-poster edition.",
        credit: "The Museum of Lost Internet · Digital Preservation Archive",
        primaryCta: "Print Visitor Passport",
        secondaryCta: "Browse Exhibit Dates",
        hint: "Click the bubbles. They pop.",
      }}
      mission={{
        bandTitle: "NOTHING.\nFORGOTTEN",
        kicker: "THE MUSEUM OF LOST INTERNET",
        meta: ["1990–2026 Archive", "#014 Flagship Sites", "WCAG 2.2 AA Verified"],
        title: "A digital institution for the web we left behind.",
        body: "Before algorithmic feeds, millions built GeoCities neighborhoods, customized Myspace CSS, traded 88×31 web badges, and gathered on Usenet. We preserve both the artifacts and their cultural context.",
        stats: [
          { value: "14+", label: "Lost Websites" },
          { value: "8", label: "Internet Eras" },
          { value: "47", label: "Museum Routes" },
          { value: "1994", label: "Earliest Capture" },
        ],
      }}
      projectsCopy={{
        title: "LOST\nARCHiVE",
        issue: "014",
        ribbonText: "museum of lost internet",
        heading: "Preservation wings, numbered like issues.",
        body: "Every exhibit is backed by Internet Archive Wayback Machine captures, explicit date precision, and clear separation between verified facts and AI-assisted reconstructions.",
      }}
      projects={[
        {
          code: "#099",
          title: "Wayback CDX Ingestion",
          summary: "Rate-limited archival snapshot discovery without overloading public endpoints.",
          detail: "Our server-side WaybackCdxClient throttles queries to <= 1 req/s with exponential backoff on 429/504 responses.",
          status: "ongoing",
          progress: 0.78,
          goal: "14 flagship sites indexed",
          cta: "Open Archive",
        },
        {
          code: "#100",
          title: "GeoCities & 90s Folk Art",
          summary: "Preserving 88×31 pixel badges, Area51 neighborhoods, and Yahoo! Directories.",
          detail: "Explore hand-coded HTML culture from the 1994–2009 era with verified Wayback timestamps.",
          status: "archived",
          progress: 1,
          goal: "Verified & Published",
          cta: "Inspect GeoCities",
        },
        {
          code: "#101",
          title: "Reconstruction Laboratory",
          summary: "Sandboxed AI-assisted recreations compared side-by-side with original captures.",
          detail: "Every reconstruction executes inside an isolated iframe without allow-same-origin and carries a speculative warning.",
          status: "ongoing",
          progress: 0.5,
          goal: "2 interactive reconstructions live",
          cta: "Enter Lab",
        },
        {
          code: "#102",
          title: "Community Preservation",
          summary: "Moderated submissions for forgotten forums, messengers, and personal homepages.",
          detail: "All submissions enter PENDING_REVIEW before editorial verification and publication.",
          status: "open",
          progress: 0.35,
          goal: "Open call for archivists",
          cta: "Contribute",
        },
      ]}
      onContribute={(project) => {
        if (project.code === "#100") router.push("/archive/geocities");
        else if (project.code === "#101") router.push("/laboratory");
        else if (project.code === "#102") router.push("/contribute");
        else router.push("/archive");
      }}
      nightsTag="Historical Milestones"
      nightsTitle="Key dates in lost web history."
      nights={[
        {
          date: "1994-11-01",
          time: "1994",
          title: "GeoCities Launches",
          place: "Beverly Hills Internet",
          kind: "Launch",
          target: "Virtual Neighborhoods",
          seats: 100,
          going: 84,
        },
        {
          date: "1999-07-22",
          time: "1999",
          title: "MSN Messenger Debuts",
          place: "Microsoft",
          kind: "Messenger",
          target: "Status Lyrics & Nudges",
          seats: 100,
          going: 76,
        },
        {
          date: "2009-10-26",
          time: "2009",
          title: "GeoCities US Shutdown",
          place: "Yahoo!",
          kind: "Shutdown",
          target: "38M+ Pages Archived",
          seats: 100,
          going: 92,
        },
        {
          date: "2013-07-01",
          time: "2013",
          title: "Google Reader Retired",
          place: "Google",
          kind: "Shutdown",
          target: "Open RSS Era",
          seats: 100,
          going: 68,
        },
      ]}
      tiers={[
        {
          name: "Visitor",
          price: "Free",
          blurb: "Browse all 47 museum routes.",
          perks: ["Full 2D Archive", "Time Machine", "Wayback Links"],
        },
        {
          name: "Archivist",
          price: "Local",
          blurb: "Browser-local Passport.",
          perks: ["Stamp Exhibits", "Sign Guestbook", "Zero Tracking"],
          featured: true,
        },
        {
          name: "Curator",
          price: "Open",
          blurb: "Submit & verify records.",
          perks: ["Contribute Portal", "Source Citations", "Lab Access"],
        },
      ]}
      join={{
        tag: "Museum Passport",
        title: "Print your local Museum Passport.",
        body: "Pick a pass, type your name, and save your visitor card locally in your browser.",
        namePlaceholder: "Visitor name",
        emailPlaceholder: "archivist@example.com",
        button: "Issue Passport",
        success: "Passport issued locally for {name}.",
      }}
      onJoin={(member) => {
        addPassportMemory(
          `Issued ${member.tier} Passport (${member.number}) in Poster Edition`,
          "1990–2026"
        );
      }}
      footer={{
        bandTitle: "MUSEUM.\nLOST WEB",
        tagline: "NOTHING ON THE INTERNET SHOULD BE FORGOTTEN.",
        credit: "THE MUSEUM OF LOST INTERNET · ARCHIVAL EDITION",
        links: [
          { label: "Archive", href: "/archive" },
          { label: "Time Machine", href: "/timeline" },
          { label: "Laboratory", href: "/laboratory" },
          { label: "Sources", href: "/sources" },
        ],
      }}
    />
  );
}
