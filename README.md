# Tuan Wang's portfolio

Jekyll portfolio published at https://twang2000.github.io/professional_website/.

## Publishing

The Pages workflow builds and deploys on pushes to `main`. All internal URLs use Jekyll's `relative_url` filter for the project base path.

## Local development

Install Ruby and Bundler, then run `bundle install` and `bundle exec jekyll serve --baseurl /professional_website`.

## Interactive harbor seal

`assets/js/seal.js` defines an original procedural Three.js model. It supports pointer rotation, keyboard rotation, a wave, pause/play, reduced motion, and a WebGL fallback. Animation stops offscreen and in hidden tabs. Three.js 0.187.0 is vendored under `assets/vendor` with its MIT license. Sarala is self-hosted under `assets/fonts` with its OFL license. No runtime CDN requests are required.

## Resume

The digital and one-page print PDFs live in `assets/documents`. Update the PDFs and web resume together.

The plush seal follows a supplied soft-toy reference. Happy hop adds a decaying bounce and squash/stretch; paused visitors get static happy and greeting poses. Home resets rotation, Enter waves, and H hops. The How it works link opens the project explanation and source.
