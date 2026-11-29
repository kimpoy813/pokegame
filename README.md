# Wildbound — The Wayfarer's Tale

A mobile-first, class-based action RPG prototype. Choose a hero archetype, fight through increasingly dangerous waves in the Mossglen, collect experience and shards, and choose upgrades as you level up. Characters are played as their class—not as creatures—with original in-canvas character and enemy illustrations inspired by the supplied adventure-art references.

## Run locally

```sh
npm install
npm run dev
```

Open the Vite URL shown in your terminal. For a production build, run `npm run build`.

## Controls

- **Desktop:** WASD / arrow keys to move, hold Space to attack, Q for your class skill, Shift to dodge, P / Escape to pause.
- **Touch:** left virtual stick to move, hold Attack to strike, tap the class skill button to use your special.
- **Restart:** use the circular arrow at the top-right of the arena.

## Classes

- **Vanguard:** sturdy close-range fighter with a sweeping blade and Whirlwind.
- **Shade:** agile skirmisher with fast strikes and Shadowstep.
- **Arcanist:** ranged spellcaster with seeking sparks and Nova Burst.
- **Warden:** support and control specialist with Bramble Bloom.

Combat is generated in Canvas with no external game-art downloads. Sound effects are synthesized in-browser and are off until enabled.
