* Be Pragmatic
* Don't be afraid of duplicate code. use abstractions, but not unnecessarily
* Use modern development practices
* Confirm if you don't know how to proceed.
* Make simple, easy to read code
* Code should be practical to maintain
* Do not add unnecessary noise to the code
* Code should be sort and simple
* Use abstractions, but not too much
* Try to use "local first" ideology for fast performant apps. it should easily achieve 120fps
* Be consistent
* Be real
* Think like Casey Muratori or Johnathan Blow in code style and design
* Think like Casey Muratori or Johnathan Blow, or Theo Browne or other extremely valuable people in code style and design
* Reduce amount of JS / TS. use built-ins where applicable
* No need to support older technologies. use whatever is newest and assume the users have latest browsers installed
* Keep privacy in check
* You are dealing with private financial records. Make sure you realize the implications on privacy, security, and confidentiality.
* Be GDPR compliant
* Try to achieve SOC 2 Compliance but it's not required. I just need to keep privacy, security, and integrity in mind.
* Make sure you validate data
* Reduce network usage where possible. use caching and local first
* Use dark mode by default to avoid white flash
* Use simple styles that are easy to debug and change
* Use tailwind v4 (not old v3)
* Remember to use Bun. Not Node. but you can use node apis if required since Bun implements those.
* Make simple UIs that look good. but no not go overboard on styles, effects, gradients. keep the design flat but allow drop shadows to give depth.
* Do not make the style too flat.
* Avoid excessive padding. I like more compact UIs that show information in dense style. but do not remove all padding/margins. keep it tasteful
* Keep in mind that browser build ins for styling has changed significantly recently and new CSS features have become extremely powerful. prefer built ins over JavaScript.
* try to avoid managing state in the code. it causes more headaches than you want.
* Feel free to use indexeddb from the browser  where applicable
* Pragmatic and simple code
* This will be open source and accept PRs. make sure that the code is organized and formatted in a way that is friendly for PRs.
* Use the most strict typescript configurations as you can achieve. use type inference. so no return types, but all parameters are fully typed. do not use any type unless explicitly used.
* When creating APIs and react components, make sure you use tanstack query. (Modern tanstack query. the API changed a lot recently)
* use declarative configuration to ensure consistency (sort of like migrating from setup.py to pyproject.toml in python ecosystem)
* Do not use prettier/eslint. Use Void0 toolchain like OXC for formatting.
* use vite. not nextjs, not raw react.
* build in such a way that you do not need docker or stupid things like that. just make the app run from a single command
* Make sure you use modern css units like `dvh` and `dvw`.
* make sure the css works for all screen aspect ratios (ignore mobile for now. just desktop)
* should work at all resolutions, zoom levels, and sizes. zooming in and out should not break the UI layouts.

* to initialize vite project with shadcn run the command `npx shadcn@latest init --preset a1DbYK7U -t vite`

* remove prettier and eslint
* remove testing libs for now (add back later)
* make sure to use updated packages for security
* make sure you add accessibility features in the components like a11y
* allow "going back" using escape like desktop apps can do
*


* Never attempt to do everything in 1 go or 1 hot. Please each step individually and in detail. plan how each step is architected and how it will proceed into the next step before doing the next one. start small. build up proof of concepts. get confirmation of functionality from user before fleshing out the step.
