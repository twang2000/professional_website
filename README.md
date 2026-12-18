# Tuan Wang's portfolio

Jekyll portfolio published at https://twang2000.github.io/professional_website/.

## Publishing

The Pages workflow builds and deploys on pushes to `main`. All internal URLs use Jekyll's `relative_url` filter for the project base path.

## Local development

Install Ruby and Bundler, then run `bundle install` and `bundle exec jekyll serve --baseurl /professional_website`.

## Interactive harbor seal

`assets/js/seal.js` defines an original procedural Three.js model. Its soft play box has visible side walls and a floor, with pose-aware projected body/flipper contacts. It supports grabbing and dragging, bounded release momentum, gravity, rotational inertia, off-center grab torque, gentle wall bounces, spring-driven jelly jiggles, keyboard movement and rotation, a wave, reset, pause/play, reduced motion, and a WebGL fallback. Animation stops offscreen and in hidden tabs. Three.js 0.187.0 is vendored under `assets/vendor` with its MIT license. Sarala is self-hosted under `assets/fonts` with its OFL license. No runtime CDN requests are required.

## Resume

The digital and one-page print PDFs live in `assets/documents`. Update the PDFs and web resume together.

The plush seal follows a supplied soft-toy reference. Sideways drags turn it; off-center grabs tilt it, with spin and collision torque settling through damping. Shader ripple and squash/stretch use a 1.3 squish multiplier. Happy hop adds a decaying bounce and squash/stretch; paused visitors get static happy and greeting poses. Arrow keys move, Shift plus left/right rotates, Home or Escape resets, Enter waves, and H hops. In paused or reduced-motion mode, dragging places the seal directly without automatic bouncing. The How it works link opens the project explanation and source.

Website career content and both one-page PDFs are curated from the workspace MASTER_RESUME.md. Expected graduation is Spring2027 and the GateSpeed title is Consulting Engineer. Internal review notes, source registers, private repository links, and unresolved implementation claims are kept out of the public pages. The seal has natural width, a single rounded head mesh elongated into a continuous nose-to-tail body, with adaptive three-quarter framing.

Run the deterministic play-physics checks with `node --test tests/seal-physics.test.mjs`.
