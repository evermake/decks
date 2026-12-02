---
title: Effect — не эксперимент
transition: slide-left
---

### Можно в прод

<div class="proof">
  <div class="proof-row">
    <figure class="release">
      <div class="frame"><img src="/effect-v4-release.png"></div>
      <figcaption>effect.website/blog</figcaption>
    </figure>
    <figure v-click class="downloads">
      <div class="frame"><img src="/effect-npm-downloads.png"></div>
      <figcaption>npmx.dev/package/effect</figcaption>
    </figure>
  </div>
  <figure v-click class="prod">
    <div class="frame"><img src="/effect-in-prod.png"></div>
    <figcaption>effect.website</figcaption>
  </figure>
</div>

<style>
/* The top two images sit in frames of a fixed height. Where an image doesn't fill
   its frame, the frame is padded with the image's own background color. */
.proof {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-top: 0.5rem;
}

.proof-row {
  display: flex;
  gap: 1rem;
}

.proof figure {
  margin: 0;
}

.proof figcaption {
  margin-top: 0.25rem;
  text-align: center;
  font-size: 0.65rem;
  line-height: 1.2;
  color: rgb(255 255 255 / 0.35);
}

.proof .frame {
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  border: 1px solid rgb(255 255 255 / 0.1);
  border-radius: 0.5rem;
}

.proof .frame img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.proof-row .frame {
  height: 14rem;
}

.proof .release {
  flex: 400 1 0;
}

/* Gradient background, so no padding: fill the frame and crop the sides a little. */
.proof .release img {
  object-fit: cover;
}

.proof .downloads {
  flex: 372 1 0;
}

.proof .downloads .frame {
  background: rgb(16 16 16);
}

/* The chart has a black strip along its bottom edge. */
.proof .downloads img {
  clip-path: inset(0 0 1.2% 0);
}

.proof .prod {
  align-self: center;
  width: 32rem;
}

.proof .prod img {
  height: auto;
}
</style>

---
layout: none
clicks: 1
---

<div class="evolution">
  <div class="evolution-image">
    <img src="/js-evolution.webp">
    <div class="haskell-cover" :class="{ revealed: $clicks >= 1 }" />
  </div>
</div>

<style>
/* Black like the image background, so the image has no visible edges. */
.evolution {
  position: absolute;
  inset: 0;
  overflow: hidden;
  background: #000;
}

/* 80% of the slide wide, shifted so the first four figures (left 78% of the image)
   sit in the middle: left = (100% - 0.78 × 80%) / 2. */
.evolution-image {
  position: absolute;
  top: 50%;
  left: 18.8%;
  width: 80%;
  transform: translateY(-50%);
}

.evolution-image img {
  display: block;
  width: 100%;
}

/* Hides the last figure (Haskell) until the click. */
.haskell-cover {
  position: absolute;
  inset: 0 0 0 78%;
  background: #000;
  transition: opacity 0.8s ease;
}

.haskell-cover.revealed {
  opacity: 0;
}
</style>

---
footer: false
---

<div class="the-end">

```ts
Effect.forEach(questions).pipe(
  Vlad.answer,
  Effect.orDie,
)
```

<p class="byline">24.10.2026<span class="sep">•</span>HolyJS<span class="sep">•</span>@evermake</p>

</div>

<style>
/* Centered, nudged a bit above the middle. */
.the-end {
  position: absolute;
  inset: 0 0 8% 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1.5rem;
}

.the-end .slidev-code {
  font-size: 1.05rem !important;
  line-height: 1.5 !important;
  padding: 1.2rem 1.6rem !important;
}

.the-end .byline {
  margin: 0;
  font-size: 1rem;
  color: rgb(255 255 255 / 0.35);
}

.the-end .sep {
  margin: 0 0.9rem;
}
</style>
