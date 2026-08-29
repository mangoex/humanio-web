# Humanio scroll redesign

## Interview answers, verbatim

1. `Transformacion, potencial, humanidad, digital`
2. `Adultos, empresarios, emprendedores, empresas`
3. `Inicio llamativo, climax en el cierre con llamado a la acción, contactar por whatsapp 6672013019`
4. `Interes, cambio`
5. `texto que interactue`
6. `premium`
7. `visual fijo durante toda la experiencia`
8. `Tengo todos los derechos`

## Working assumptions

- The published Humanio site is the content source of truth because it is newer and more complete than `origin/master`.
- The single action is `Contactar`, linked to WhatsApp at `+52 667 201 3019`.
- The supplied animated WebP is the visual anchor. Its 240 source frames are
  decoded locally and encoded into a scrub-ready MP4 for bidirectional control.
- No invented statistics, prices, guarantees, certifications, or client logos will be introduced.

## Core proposition

Humanio helps adults, entrepreneurs, business owners, and companies turn artificial intelligence into practical change without removing the human from the decision.

## Journey

1. **Recognition.** Humanio names the relationship between people and artificial intelligence.
2. **Possibility.** The visitor sees where AI can improve a business: websites, automation, agents, and WhatsApp.
3. **Productivity.** Automation removes repetitive work and gives attention back to growth.
4. **Capability.** AI agents learn, reason, and act alongside the company.
5. **Change.** The visitor understands that Humanio takes the work from vision to implementation.
6. **Commitment.** The transformation reaches the robot and asks for one action: contact Humanio.

## Feeling curve

1. **Curiosity.** The character is already present and the opening statement lands immediately.
2. **Interest.** The character evolves while concrete business applications appear beside it.
3. **Relief.** Repetitive work gives way to time and focus.
4. **Possibility.** The character becomes more technological as the agent capability appears.
5. **Recognition.** The text connects the visitor's potential with a practical path to change.
6. **Resolve.** The transformation reaches the robot, the signal line locks onto it, and the WhatsApp action holds.

No authored empty viewport is used. Every point on the track advances the film, changes a copy window, or holds the resolved final action.

## Peak

Act 6: “El personaje terminó de transformarse en robot y el texto se conectó con él justo cuando apareció la invitación a iniciar mi propio cambio.”

## Tell-someone sentence

It is the site where the words connect to a person who changes through time, and the final connection asks you to begin your own transformation.

## Grammar

**Continuous world.** One fixed 16:9 cinematic stage, one scroll spacer, one complete transformation film, six copy windows, and no document sections or visual seams.

The other grammars lose because the requested experience is explicitly one fixed visual world. Filmic one-shot would introduce acts, chaptered editorial would introduce hard page boundaries, live surface would falsely imitate a product, typographic poster would discard the supplied character, gallery would imply options, split stage would force a comparison, and rhythmic cutlist would replace continuity with cuts.

## Signature move

**Human signal.** Each text block emits a fine signal line toward the character. The active concept expands, the line reaches the character, and a restrained pulse marks the connection. At the final stage the signal remains resolved around the WhatsApp action.

## Fingerprint gate

The workspace registry is empty. This first build clears the gate automatically.

Planned fingerprint:

| Dimension | Humanio |
|---|---|
| Grammar | Continuous world |
| Nav treatment | Clickable six-stop route rail and fixed wordmark |
| Hero device | Immediate full-bleed transformation frame with left-anchored statement |
| Sequence shape | One 8-viewport worldflight, six non-overlapping copy windows |
| Close pattern | Final film frame and signal hold around one WhatsApp action |
| Signature move | Human signal from active text to the changing character |

## Scroll score

The continuous-world grammar intentionally has no acts and does not use the multi-device rule for act-based pages.

| Beat | Worldflight treatment | Why this one |
|---|---|---|
| Recognition | Hero copy window plus scrubbed film | The relationship between human and AI is visible from the first frame. |
| Possibility | Plateau copy window plus active signal | Concrete applications replace abstract AI language. |
| Productivity | Automation copy window plus active signal | A specific operational benefit arrives while the transformation accelerates. |
| Capability | Agent copy window plus active signal | The copy and character become visibly more technological together. |
| Change | Plateau copy window plus direct address | The visitor becomes part of the transformation instead of watching a demo. |
| Commitment | Long finale window plus resolved signal and CTA | The requested climax receives the largest window and ends in one stable action. |

Total length: 8 viewport heights. The source contained 240 frames over 10.08
seconds; the previous MP4 contained only the first 100 frames over 4 seconds.
The corrected film keeps all 240 frames, encodes them at 30 fps into 8 seconds,
and uses dense keyframes plus a tighter playhead response for scroll scrubbing.

## Feel check

This was a direct implementation review, not an independent blinded review.

| Stage | Intended | Observed |
|---|---|---|
| Recognition | Curiosity | Curiosity. The character and proposition are legible immediately. |
| Possibility | Interest | Interest. The applications arrive while the character begins to change. |
| Productivity | Relief | Relief. The automation message lands before the character leaves its human state. |
| Capability | Possibility | Possibility. The agent message arrives as the suit and circuitry begin to form. |
| Change | Recognition | Recognition after revision. The first pass allowed two copy windows to overlap and diluted the message; the ramps were shortened so one thought now resolves at a time. |
| Commitment | Resolve | Resolve. The fully robotic character, connected signal, and WhatsApp action remain visible at rest. |

The peak reads as the largest resolved change and the ending holds instead of fading away.

## Verification record

- Production build, TypeScript, ESLint, and `git diff --check`: passed.
- Desktop worldflight walk: no dead scroll, moving playhead, painted clip, all copy windows peak, contrast at least 4.5:1.
- Mobile worldflight walk at 390 × 844: same mechanical results; portrait crop and all six messages reviewed. The finale scrim was strengthened after a 4.17:1 thin result, and the repeat cleared 4.5:1.
- Reduced motion: the local poster remains fixed, all copy remains reachable, and contrast clears 4.5:1.
- The replacement-media verification below supersedes the earlier truncated
  four-second timing pass.
- Complete-media inspection: source WebP `240 frames / 10.08 s`; final MP4
  `240 frames / 8.00 s / 30 fps / dense 5-frame GOP`.
- Final bidirectional probe: `0 → 3.998 → 7.992 → 0.005 s` at start,
  midpoint, end, and reverse-to-start. Exactly one of six copy blocks was fully
  visible at every sampled position, and the final screenshot visibly contains
  the complete robot.
- Generic worldflight assertion: 21 checks passed. Three seam assertions are not applicable because this design contains one continuous media leg and therefore has no inter-clip seam.
- Not covered: physical iOS video decoder, Low Power Mode, or touch behavior on a real phone.
