# Birthday Scrapbook

A responsive pink birthday website with a personal photo hero, memory cards, a childhood-inspired note, a party scene, an interactive love letter, and a loyalty-and-proposal gift reveal.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Personalize

Edit `src/data.ts` to update the birthday name, messages, memories, and love notes. Replace `public/images/birthday-girl.jpg` with the photo you want in the home-page frame.

The eight scrapbook photos live in `public/images/memories/`. Update each memory's `image`, `alt`, and optional `objectPosition` values in `src/data.ts` when replacing or reordering them.

The two childhood photos are in `public/images/childhood/`; their crops and nostalgic note are in the childhood section of `src/App.tsx`.

The party scene uses `public/images/lily-birthday-cake.webp` and the gold candle cutout in `public/images/gold-candles.png`. Click **Make a wish & blow** to extinguish the flames; the button relights them afterward.

Add the licensed “Blue” MP3 as `public/audio/blue-yung-kai.mp3` for the compact player at the bottom-left. The party section plays a short original birthday tune when the candles are blown out.

The complete love letter uses the provided floral letterhead as one responsive sheet at `public/images/love-letter-template.webp`. Edit its personal note and message in `src/data.ts`.
