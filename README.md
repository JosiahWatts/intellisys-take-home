# NewsRoom (Intellisys Take Home)

Okay! This was a pretty fun application to build. I felt myself getting carried away here and there. It's definitely slightly overengineered, but I wanted to have some sort of showcase of how I typically go about building interfaces.

There is a mini-design system in this application, which was overkill for the scope, but I'd do it again on a real project. I came up with a good design and wanted the flexibility to achieve that design. For me, having semantic tokens to use takes a lot of guesswork out of developing (AI assisted or human) and promotes some consistency.

#### How I approached this:

Whenever I build an app or a feature of a domain that I don't know like the news, I like to poke around at different sites and get an idea of common UX flows and UI elements. I take a bunch of screenshots and then have a couple of notes of what I like/dislike. For example, I liked the Washington Post cards, but didn't really like their search UX. It allowed you to spam-click search (yikes).

Once I had a pretty good idea of what I liked and a visual in my head, I tried out Claude Design to save me some design time. Usually I'll sketch something out in Figma. Through some iteration, the designs actually came out pretty well. I'm happy with it.

From there, I scaffolded the app manually, so that I could get project structure how I liked it and pulled in the dependencies that I wanted. I created this mini-design system (tokens, and basically the styles folder). I've found it's nice DevEx to have raw colors mapped to semantic tokens to be used throughout the app. That makes theming easier since you just change in a couple places.

Once that was all good, I did a couple of components manually just so AI would have some good examples of how I write, and then built out the rest of the app using an iterative and spec driven, AI-assisted approach where I would plan out the features, and if that feature needed primitives, build those and then move on to feature components. 

Overall, worked out well and I'm mostly happy with it. I could sit here forever and tweak the UI or little features, but I'm calling it.

I didn't make it to the bonus features, but I could absolutely talk about how I would implement those.

---

### Tooling Used:

The application is built as a SPA using the following tools:
- React (TypeScript)
- TanStack Router 
    - pretty nice router that removes a lot of the things I don't like about React Router
- TanStack Query 
    - data fetching in react has been solved
- Vanilla Extract 
    - for styling as an alternative to css modules, tailwind, css-in-js
- Base UI 
    - unstyled and accessible component library, comes from MUI people
- BiomeJS 
    - formatter/linter (it's okay, it's fast, but okay)
- Others
    - Vite, vitest, and RTL

---
### Regrets & Limitations:

- News API API Key
    - this gets bundled into the app by vite, so it's definitely not deployable
        - api keys should never be in the UI (with exceptions, there are public ones)
    - also I learned that the api only takes browser requests from localhost on the free plan
    - next step would be a small server or proxy to hold the key. That's where BFFs are nice.

- News API Pagination
    - the NewsAPI sends short pages. pageSize (20) is a maximum, not a guarantee page count. Searching `apple` on 12/07 by relevancy, page 1 returned 3 articles and page 2 returned 1, while the endpoint reported there were 18587 total results. Kind of odd behavior.

- Vanilla Extract
    - I have thoughts. It's a cool library and fit my use case for what I wanted, but the styling was partially annoying with the separation of files, and the way you handle selectors. Overall, 7/10.

- Rem Spacing
    - This was a bad idea because it made it annoying to tweak values in devtools. This was an accidental oversight by me.

---
### Missing Things:

- Lack of tests
    - there is definitely the bare minimum of tests. However, I'd argue that the tests that are here are important.

- I didn't get a chance to implement features that I wanted to
    - The bonus features
    - A compact feature that hides the article image
    - A "don't ask again" for the external link disclaimer
    - dark mode theme would be fun

<br />

---

### Running the Application

```bash
# install dependencies
npm install
# add your NewsAPI key (https://newsapi.org/account)
cp .env.example .env.local
# run dev server (http://localhost:3000)
npm run dev
# run the tests once (drop `-- --run` for watch mode)
npm run test -- --run
```