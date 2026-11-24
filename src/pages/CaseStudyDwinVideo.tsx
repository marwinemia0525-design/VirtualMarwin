import {
  AudioLines,
  Bot,
  Captions,
  Clapperboard,
  Cloud,
  FolderSync,
  Scissors,
  Sparkles,
  Timer,
  Wand2,
} from "lucide-react";
import { CaseCTA, CaseFooter, CaseHero, CasePage, CaseSection, CaseStats } from "@/site/components/case/Case";
import { WireMap, type WireLane } from "@/site/components/case/WireMap";

const stats = [
  { value: "1", unit: "command", label: "raw clip to finished short" },
  { value: "-14", unit: "LUFS", label: "audio master, verified -24.6 to -14.1" },
  { value: "18", unit: "modules", label: "Python helpers behind one orchestrator" },
  { value: "11", unit: "templates", label: "HTML/SVG motion graphics, all on-brand" },
  { value: "20", unit: "min", label: "Drive watch cycle: drop a file, get it back edited" },
];

const flow = [
  { label: "raw.mp4", sub: "Drive /to-edit/", io: true },
  { label: "Transcribe", sub: "faster-whisper, word timings" },
  { label: "Auto-cut", sub: "filler, stutters, silence" },
  { label: "Captions", sub: "karaoke, word-synced" },
  { label: "Graphics", sub: "title card, lower third, end card" },
  { label: "Master", sub: "-14 LUFS + de-hiss" },
  { label: "Package", sub: "chapters, SEO description" },
  { label: "final.mp4", sub: "Drive /edited/", io: true },
];

const wire: WireLane[] = [
  { steps: flow.map((s, i) => ({ title: s.label, sub: s.sub, kind: s.io ? (i === 0 ? "trigger" : "output") : "step" })) },
];

const capabilities = [
  { icon: Scissors, title: "Filler & silence removal", text: "Ums, uhs, restarts, and dead air cut against a tunable gap threshold — every cut lands in a reviewable EDL first." },
  { icon: Captions, title: "Karaoke captions", text: "Word-synced highlight captions generated straight from the same transcript that drives the cuts, so they can never drift." },
  { icon: Clapperboard, title: "Graphics as code", text: "Title cards, lower thirds, keyword pop-ups, and end cards are HTML/CSS templates rendered to frames and composited with FFmpeg." },
  { icon: AudioLines, title: "Broadcast-standard audio", text: "Two-pass loudnorm masters to YouTube's -14 LUFS playback target with a light de-hiss pass — measured, not eyeballed." },
  { icon: FolderSync, title: "Repurposing built in", text: "Clip extraction, 9:16 vertical reframe, b-roll suggestions with ready download commands, and deterministic YouTube chapters." },
  { icon: Bot, title: "Agent-operated", text: "A scheduled watcher checks the Drive folder every 20 minutes; Claude Code reads the transcript, tunes the cut list, and runs the render." },
];

const CaseStudyDwinVideo = () => {
  return (
    <CasePage>
      <CaseHero
        eyebrow="Case Study · AI Video Automation"
        title="Raw talking-head in."
        accent="Branded short out."
        after={
          <code className="cx-prompt">
            <span className="cx-dim">$</span> python studio.py raw.mp4 --all
          </code>
        }
      >
        DwinVideo is an end-to-end video production pipeline I built and operate: it
        transcribes a raw clip, cuts the filler and dead air, burns karaoke captions,
        composites branded motion graphics, masters the audio to platform loudness, and
        writes the YouTube chapters — from a single command, or automatically when a file
        lands in a watched Google Drive folder.
      </CaseHero>

      <CaseStats items={stats} />

      <CaseSection
        eyebrow="The Pipeline"
        title="Every stage a hand editor does, wired in sequence"
        lede={
          <>
            A short that takes an editor two to three hours by hand runs unattended in minutes.
            Each stage is its own module, so any step can run alone or be swapped out per project.
          </>
        }
      >
        <WireMap
          lanes={wire}
          label="DwinVideo pipeline stages"
          caption={
            <p className="cx-note">
              Cuts land in a reviewable <code className="cx-code-inline">edl.json</code> before
              rendering, an AI-assisted edit the operator can veto line-by-line, never a black box.
            </p>
          }
        />
      </CaseSection>

      <CaseSection
        eyebrow="Editing Tiers"
        title="Templated when speed matters, bespoke when it counts"
        lede={
          <>
            The pipeline ships two edit tiers behind the same Drive-folder workflow — the tier is
            chosen per clip, by a filename flag or a one-line request.
          </>
        }
      >
        <div className="cx-grid cx-grid--2">
          <div className="cx-card">
            <div className="cx-card__head">
              <span className="cx-icon">
                <Timer aria-hidden="true" />
              </span>
              <h3 className="cx-h3">Standard — the studio pass</h3>
            </div>
            <p className="cx-card__meta">Minutes per video · the default</p>
            <p className="cx-p">
              The full automated run: auto-cut, karaoke captions, title card, lower third, end
              card, mastered audio. Consistent, on-brand, fast — built for a steady posting
              cadence.
            </p>
          </div>
          <div className="cx-card cx-card--featured">
            <div className="cx-card__head">
              <span className="cx-icon">
                <Sparkles aria-hidden="true" />
              </span>
              <h3 className="cx-h3">Premium — the produced edit</h3>
            </div>
            <p className="cx-card__meta">20–40+ minutes per video · flagged per clip</p>
            <p className="cx-p">
              A packaged premium skill turns the AI agent into a motion designer: it storyboards
              the video into content-aware sections, then builds bespoke GSAP compositions
              anchored to the words being spoken — whip transitions, stat cards that slam in on
              the numbers, keyword graphics choreographed to the voice.
            </p>
            <p className="cx-p">
              No two premium edits look alike, but every one stays inside the brand system.
            </p>
          </div>
        </div>
      </CaseSection>

      <CaseSection
        eyebrow="Architecture"
        title="Cloud brain, local render farm"
        lede={
          <>
            Heavy video work stays on local hardware where it's free and fast; coordination,
            content generation, and publishing live in the cloud. A shared Drive folder pair is
            the handshake between the two — no tunnels, no always-on servers.
          </>
        }
      >
        <div className="cx-grid cx-grid--2">
          <div className="cx-card">
            <div className="cx-card__head">
              <span className="cx-icon">
                <Cloud aria-hidden="true" />
              </span>
              <h3 className="cx-h3">n8n orchestration</h3>
            </div>
            <ul className="cx-bullets">
              <li><strong className="cx-strong">Webhook intake</strong> — a content brief arrives as JSON and kicks off the run</li>
              <li><strong className="cx-strong">Claude-generated metadata</strong> — titles, descriptions, and platform copy in the channel's brand voice</li>
              <li><strong className="cx-strong">Slack notifications</strong> — every run reports in; approval steps planned next</li>
              <li><strong className="cx-strong">Multi-platform publish backbone</strong> — LinkedIn, Instagram Reels, YouTube Shorts, with the AI-disclosure flag YouTube requires</li>
            </ul>
          </div>
          <div className="cx-card">
            <div className="cx-card__head">
              <span className="cx-icon">
                <Wand2 aria-hidden="true" />
              </span>
              <h3 className="cx-h3">Local pipeline + AI operator</h3>
            </div>
            <ul className="cx-bullets">
              <li><strong className="cx-strong">Drive watcher</strong> — a scheduled task checks the intake folder every 20 minutes</li>
              <li><strong className="cx-strong">Agent-operated editing</strong> — Claude Code reads the transcript, tunes the cut list, and runs the render</li>
              <li><strong className="cx-strong">Two quality tiers</strong> — fast templated pass or bespoke premium motion-graphics edit</li>
              <li><strong className="cx-strong">Round-trip delivery</strong> — the finished video lands back in the output folder for the cloud side to pick up</li>
            </ul>
          </div>
        </div>
      </CaseSection>

      <CaseSection eyebrow="Capabilities" title="What ships in the box">
        <div className="cx-grid cx-grid--3">
          {capabilities.map((c) => (
            <div key={c.title} className="cx-card">
              <span className="cx-icon">
                <c.icon aria-hidden="true" />
              </span>
              <h3 className="cx-h3 cx-h3--sm">{c.title}</h3>
              <p className="cx-p">{c.text}</p>
            </div>
          ))}
        </div>
        <ul className="cx-chips cx-follow">
          {["Python", "FFmpeg", "faster-whisper", "n8n", "rclone", "Google Drive API", "GSAP", "Claude Code as operator"].map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </CaseSection>

      <CaseCTA title="Want this for your content?" to="/#contact" label="Let's talk">
        The same architecture generalizes to any creator or business: swap the brand spec,
        point the watcher at your folder, and the pipeline produces your shorts in your
        visual identity — with a human approval gate wherever you want one.
      </CaseCTA>
      <CaseFooter />
    </CasePage>
  );
};

export default CaseStudyDwinVideo;
