export interface ReconstructionEntry {
  slug: string;
  websiteSlug: string;
  websiteName: string;
  version: number;
  title: string;
  eraLabel: string;
  aiModelUsed: string;
  sourceCaptureDate: string;
  sourceCaptureUrl: string;
  methodologyNotes: string;
  speculativeElements: string;
  reconstructedHtml: string;
}

export const RECONSTRUCTIONS: ReconstructionEntry[] = [
  {
    slug: "geocities-area51-1998",
    websiteSlug: "geocities",
    websiteName: "GeoCities",
    version: 1,
    title: "GeoCities · Area51 Neighborhood Page (c. 1998)",
    eraLabel: "1996–2000",
    aiModelUsed: "HTML/CSS Structural Reconstruction (Human Reviewed)",
    sourceCaptureDate: "1996-12-21",
    sourceCaptureUrl:
      "https://web.archive.org/web/19961221000000/http://www.geocities.com/",
    methodologyNotes:
      "Rebuilt table-based layout, tiled dark starry background, marquee-style header, and 88×31 badge strip based on archived GeoCities Area51 HTML conventions.",
    speculativeElements:
      "Original external GIFs and MIDI files were unavailable; replaced with pure CSS/SVG approximations and placeholder visitor counter.",
    reconstructedHtml: `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>Area51 / Roswell — GeoCities Reconstruction</title>
<style>
  body { background: #05051a radial-gradient(#ffffff 1px, transparent 1px) 0 0 / 28px 28px; color: #00ff66; font-family: "Courier New", monospace; text-align: center; padding: 24px; }
  .frame { max-width: 620px; margin: 0 auto; border: 3px ridge #00ff66; background: #0a0a28; padding: 20px; }
  h1 { color: #ffff00; text-shadow: 2px 2px #ff00ff; font-size: 24px; }
  .badge-row { display: flex; justify-content: center; gap: 8px; flex-wrap: wrap; margin-top: 16px; }
  .badge { border: 2px outset #ccc; background: #222; color: #fff; font-size: 11px; padding: 4px 8px; font-family: Arial, sans-serif; }
  .counter { display: inline-block; background: #000; border: 2px inset #666; color: #ff3333; padding: 4px 12px; font-weight: bold; margin-top: 14px; }
</style>
</head>
<body>
  <div class="frame">
    <h1>~*~ WELCOME TO AREA51 / SECTOR 7 ~*~</h1>
    <p>You are entering a speculative 1998 GeoCities fan homepage reconstruction.</p>
    <hr color="#00ff66" />
    <p style="color:#cccccc; font-size:13px;">[ Under Construction ] · Last Updated: Oct 1998 · Best viewed at 800×600</p>
    <div class="counter">VISITOR #004,812</div>
    <div class="badge-row">
      <span class="badge">Made with Notepad</span>
      <span class="badge">Netscape Now!</span>
      <span class="badge">Area51 WebRing</span>
    </div>
  </div>
</body>
</html>`,
  },
  {
    slug: "myspace-classic-profile-2005",
    websiteSlug: "myspace",
    websiteName: "Myspace (Classic Era)",
    version: 1,
    title: "Myspace Classic Profile & Top 8 Layout (c. 2005)",
    eraLabel: "2001–2005",
    aiModelUsed: "HTML/CSS Structural Reconstruction (Human Reviewed)",
    sourceCaptureDate: "2005-11-01",
    sourceCaptureUrl:
      "https://web.archive.org/web/20051101000000/http://www.myspace.com/",
    methodologyNotes:
      "Recreated the two-column Myspace blue-and-orange profile table structure, mood indicator, and 4×2 Top 8 friends grid.",
    speculativeElements:
      "Profile copy, friend avatars, and music player widget are synthetic placeholders demonstrating the 2005 layout.",
    reconstructedHtml: `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>Myspace Profile — Reconstruction</title>
<style>
  body { background: #e5e5e5; font-family: Verdana, Arial, sans-serif; font-size: 12px; margin: 0; padding: 16px; color: #222; }
  .header { background: #003399; color: #fff; padding: 8px 14px; font-weight: bold; max-width: 680px; margin: 0 auto; }
  .grid { max-width: 680px; margin: 12px auto 0; display: grid; grid-template-columns: 220px 1fr; gap: 14px; background: #fff; padding: 14px; border: 1px solid #ccc; }
  .box { border: 1px solid #6699cc; margin-bottom: 12px; }
  .box-title { background: #6699cc; color: #fff; font-weight: bold; padding: 4px 8px; font-size: 11px; }
  .box-body { padding: 8px; }
  .top8 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; text-align: center; font-size: 10px; }
  .avatar { background: #d6e4f0; height: 42px; display: grid; place-items: center; border: 1px solid #99b; font-weight: bold; color: #003399; }
</style>
</head>
<body>
  <div class="header">myspace.com · [ Reconstruction ]</div>
  <div class="grid">
    <div>
      <div class="box">
        <div class="box-title">Tom (Sample Profile)</div>
        <div class="box-body">
          <p><strong>Mood:</strong> nostalgic :)</p>
          <p><strong>Last Login:</strong> 11/01/2005</p>
        </div>
      </div>
      <div class="box">
        <div class="box-title">Profile Song (Placeholder)</div>
        <div class="box-body">▶ Track 01 — Indie Demo.mp3</div>
      </div>
    </div>
    <div>
      <div class="box">
        <div class="box-title">About Me</div>
        <div class="box-body">Speculative reconstruction of a classic 2005 Myspace profile layout.</div>
      </div>
      <div class="box">
        <div class="box-title">Top 8 Friends</div>
        <div class="box-body top8">
          <div><div class="avatar">01</div>Friend 1</div>
          <div><div class="avatar">02</div>Friend 2</div>
          <div><div class="avatar">03</div>Friend 3</div>
          <div><div class="avatar">04</div>Friend 4</div>
          <div><div class="avatar">05</div>Friend 5</div>
          <div><div class="avatar">06</div>Friend 6</div>
          <div><div class="avatar">07</div>Friend 7</div>
          <div><div class="avatar">08</div>Friend 8</div>
        </div>
      </div>
    </div>
  </div>
</body>
</html>`,
  },
];

export function getReconstructionBySlug(slug: string): ReconstructionEntry | undefined {
  return RECONSTRUCTIONS.find((r) => r.slug === slug);
}
