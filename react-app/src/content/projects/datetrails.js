export default {
  slug: 'datetrails',
  title: 'DateTrails',
  tagline: 'Date night, mapped out.',
  summary:
    'An app for planning dates as multi-stop itineraries, mapped from start to finish. Each date is a trail of chapters (dinner somewhere warm, a walk, dessert) that you can browse near you, build yourself, and then follow one stop at a time. The December 2026 social update adds following, a Following feed and map, plans with invites, and notifications. Designed and built solo with Flutter and Supabase. Out now on the App Store for iPhone, with Android coming soon.',

  status: 'live',
  hero: true,
  year: '2025 – 2026',
  role: 'Founder, designer and sole engineer',
  category: 'Mobile',

  tech: ['Flutter', 'Dart', 'Riverpod', 'Supabase', 'PostgreSQL', 'Edge Functions', 'Google Maps', 'RevenueCat', 'AdMob', 'OneSignal', 'Sentry', 'Cloudflare Pages', 'GitHub Actions'],
  logo: 'projects/datetrails-mark.svg',
  /** The banner: datetrails.com's night header (its share card), drawn at twice the size, at its own wide shape. */
  cover: 'projects/datetrails/cover.webp',
  coverFit: 'natural',
  coverSize: [2048, 1000],
  coverSrcSet: [['projects/datetrails/cover-1024.webp', 1024], ['projects/datetrails/cover.webp', 2048]],
  /** The home-page feature card: the same banner across the top, and the app icon beside the title. */
  featurePhoto: {
    srcSet: [['projects/datetrails/cover-1024.webp', 1024], ['projects/datetrails/cover.webp', 2048]],
    width: 2048,
    height: 1000,
    alt: 'DateTrails: Date night, mapped out. Real date plans, near you. Three phones on a dark background showing the Explore feed, a date page and the map.',
  },
  appIcon: 'projects/datetrails/app-icon.webp',
  // The screenshots, app icon and banner come from datetrails.com (docs/assets in the DateTrails repo).
  /**
   * The ten App Store screenshots (the night set), in order. They were drawn as one long picture:
   * the trail and the leaning phones run on from each image into the next, so keep all ten, in order.
   */
  screensStyle: 'store',
  screens: [
    { src: 'projects/datetrails/store-01.webp', kicker: 'Discover', caption: 'The Explore feed: real date plans, near you.', alt: 'Date night, mapped out. Real date plans, near you. The Explore feed.' },
    { src: 'projects/datetrails/store-02.webp', kicker: 'Discover', caption: 'The Explore map, with a date selected.', alt: 'Every pin is a night out. The Explore map with a date selected.' },
    { src: 'projects/datetrails/store-03.webp', kicker: 'Discover', caption: 'A date’s page: its chapters, time and price.', alt: 'See it all before you go. A date’s page: its chapters, time and price.' },
    { src: 'projects/datetrails/store-04.webp', kicker: 'Go', caption: 'The journey, stop by stop.', alt: 'Dinner. Walk. Dessert. The journey, stop by stop.' },
    { src: 'projects/datetrails/store-05.webp', kicker: 'Go', caption: 'On the date, with Open in Maps for each stop.', alt: 'Just follow the trail. On the date, with Open in Maps for each stop.' },
    { src: 'projects/datetrails/store-06.webp', kicker: 'Follow', caption: 'The Following map: the dates your people made.', alt: 'Go where your people go. The Following map.' },
    { src: 'projects/datetrails/store-07.webp', kicker: 'Plan ahead', caption: 'Pick a day and a time, then invite followers.', alt: 'Pick a day. Bring someone. The Plan ahead sheet.' },
    { src: 'projects/datetrails/store-08.webp', kicker: 'Remember', caption: 'A memory photo and five hearts.', alt: 'Keep the memory. A memory photo and five hearts.' },
    { src: 'projects/datetrails/store-09.webp', kicker: 'Create', caption: 'The date editor, chapter by chapter.', alt: 'Share your own. The date editor.' },
    { src: 'projects/datetrails/store-10.webp', kicker: 'Profile', caption: 'A profile full of dates.', alt: 'Never run out of ideas. A profile full of dates.' },
  ],
  repo: null, // private repository

  links: [
    { label: 'datetrails.com', url: 'https://datetrails.com/', primary: true },
  ],
  embed: true,
  embedPosition: 'end', // a marketing site, not a demo, so it follows the write-up
  embedEyebrow: 'The site',
  embedTitle: 'datetrails.com',
  /** Listing URLs; a store without one shows a "coming soon" badge. ct names the campaign in App Store Connect's analytics. */
  storeBadges: {
    appStore: 'https://apps.apple.com/us/app/datetrails/id6813252945?ct=portfolio&mt=8',
    googlePlay: null, // coming soon
  },

  metrics: [
    { value: '140k+', label: 'lines of Dart' },
    { value: '9,100+', label: 'automated tests' },
    { value: '40', label: 'screens' },
    { value: '9', label: 'edge functions' },
  ],

  highlights: [
    'A social layer with no messaging: follows, follow requests, private accounts, a Following feed and map, and plans with invites, all enforced in Postgres.',
    'Invites and notifications live in tables with row-level security on and no policy at all; a handful of SQL functions are the only way in, so the client can never read who ignored an invite or who went on a date.',
    'Map clustering computed in Web Mercator pixel space so a tap on a cluster is guaranteed to split it, plus collision-aware pin labels and face pins for the people you follow.',
    'Row-level security on every table, verified by a dedicated security test harness that runs in CI.',
    'Freemium tier driven by RevenueCat webhooks into Postgres; ad slots and premium gating resolved from a single entitlement provider.',
    'Moderation pipeline: reporting, blocking, automated checks of dates, profiles and memory photos in edge functions, and account export and deletion.',
  ],

  sections: [
    {
      heading: 'A date is a trail',
      body: [
        'Great dates aren’t one place. They’re a sequence: dinner somewhere warm, a walk to shake it off, dessert to stretch the night out. DateTrails pins the whole evening to the map before you leave the house. Each chapter is a real place, a note on what to do there, and how long to stay. A night in Old Pasadena, for example:',
      ],
      bullets: [
        'Dinner in the Alleys (1 h 30 m): something quick and good between the brick buildings.',
        'The Play (2 h 20 m): a courtyard theatre and two hours in someone else’s story.',
        'Walk the Bridge (30 m): the arches lit up over the arroyo, ten minutes away.',
      ],
    },
    {
      heading: 'Not a dating app',
      body: [
        'There is no swiping, no matching and no messaging. DateTrails is for the date itself: people browse the plans creators publish, then go on them with whoever they like. You can follow people to see the dates they make, and invite your followers to a plan. It is for adults 18 and over.',
      ],
    },
    {
      heading: 'How it works',
      bullets: [
        'Discover: Explore puts the feed and the map in one tab. Each pin is a whole plan someone has already worked out, showing how long it takes, its price range and how far away it starts. Search by keyword, place or creator, and sort seven ways, all free.',
        'Go: tap Start date and the plan becomes a guide, one chapter at a time, with the map for that stop, Open in Maps or the address a tap away, notes, tips and a checklist, and photos along the way.',
        'Follow: follow the creators whose taste you trust. The Following tab shows the dates they make and the ones they go on, as a feed or on a map whose pins carry their profile photos.',
        'Plan ahead: pick a day and a time for a date, then invite people who follow you. Invites and answers arrive as notifications, reminders come the evening before, two hours before and at the start, and the plan can go in your calendar.',
        'Remember: when a date ends, keep one photo from it and rate it out of five hearts, so the good ones rise for everyone. Your profile shows the dates you lived, loved and crafted, and a streak keeps a date every week or two.',
        'Create: build a date the way you’d tell a friend about it. Search for real venues, put each chapter where it belongs, add up to ten photos, and publish it for everyone or keep it to yourself.',
      ],
    },
    {
      heading: 'The social update',
      body: [
        'Version 1.1, in December 2026, is the largest release since launch. It turned a catalogue of date plans into a place to see where your people go: follows and follow requests, a Following tab with a feed and a map, one Notifications page for new followers, requests and plans, and Plan ahead with invites.',
        'I designed it around what people would not want shared. A visit shows to followers a few hours after the date ends, never while you are there, and as a day, not a time. A private account approves each follower first. An invite carries no typed text, the person who made a plan sees the answers but nobody sees who ignored it, and a block ends follows, requests and invites in both directions.',
        'The same release put the feed and the map in one Explore tab, made every sort free, added a welcome tour, and made the map show its dates sooner while you move it.',
      ],
    },
    {
      heading: 'Free, with an optional Premium',
      body: [
        'Saving, creating, following and going on dates are the same for everyone. The free tier shows ads, and includes every way to sort, the full 100-mile search radius, plans and invites, and dates of up to 10 chapters and 10 photos; your first three dates are fully unlocked with no ad to watch. Premium, at $2.99 a month or $29.99 a year with a 14-day free trial, removes the ads, opens every chapter, and adds advanced filters (categories, price, chapters, duration, activity level, rating and time of day).',
      ],
    },
    {
      heading: 'Privacy',
      body: [
        'Location is only used to show dates near you and how far away they are. It is sent to the server to find nearby dates but never stored there, the phone remembers a rough spot (to about a block) for a week, and you can browse without granting access. People who follow you see the dates you make and the dates you go on; a private account lets you approve each follower first. Data is never sold and is shared only with the services that run the app. An account can be deleted in the app (Settings, Account, Delete account) or from the website.',
      ],
    },
    {
      heading: 'Why I built it',
      body: [
        'Two years ago I wrote a mission statement for my life. One line in it says I want to create products that bring people closer together. DateTrails is the most direct thing I have built toward that line: it exists so two people spend a better evening together.',
      ],
    },
    {
      heading: 'My role',
      body: [
        'Everything. Product definition, UX and visual design, the Flutter client, the Postgres schema and security model, the Supabase edge functions, payments and ads, the marketing site, the CI pipeline, and the App Store and Google Play release process.',
        'Working alone on something this size forced discipline: written architecture docs, a feature map that ties every feature to its files, and a pre-launch security audit I ran against my own code.',
      ],
    },
    {
      heading: 'Architecture',
      bullets: [
        'Client: Flutter with Riverpod for state, a WCAG-checked light and dark design system, and a local draft store so a half-written date survives an app restart.',
        'Backend: Supabase Postgres with row-level security, SQL RPC functions for the feed, the social graph, invites and notifications, and edge functions for account deletion and export, the RevenueCat webhook, content checks, moderation, memory-photo scanning, and push and support notifications.',
        'Social: follows are readable only by their two parties; every other view goes through server rules that drop suspended members and anyone across a block. Memory photos sit in a private bucket and reach followers only after an automated image check passes.',
        'Maps: Google Maps with custom-rendered markers, zoom-based clustering, and rank-ordered pin stacking so the top pin in a pile is the best-rated date.',
        'Notifications: an in-app Notifications page, OneSignal push with a switch for each kind, and plan reminders scheduled on the phone itself.',
        'Monetization and telemetry: RevenueCat subscriptions, AdMob ads for free users, Sentry crash reporting.',
        'Web: a static landing and legal site plus a Cloudflare Pages Function that server-renders share-link previews from Supabase.',
      ],
    },
    {
      heading: 'Quality and delivery',
      body: [
        'Every push runs static analysis, the full test suite with a coverage floor, and the database security harness. The suite is roughly 9,100 test cases across about 650 files, including integration tests. Releases go out through the same pipeline that builds the signed Android bundle.',
      ],
    },
    {
      heading: 'Status',
      body: [
        'DateTrails launched on the App Store for iPhone in October 2026. Version 1.1, the social update, followed in December 2026, and the Android version is coming soon to Google Play. It is free to use, with an optional Premium subscription, for adults 18 and over. datetrails.com has the product tour, FAQ, privacy policy, terms, and the contact and account-deletion pages. The repository is private; I am happy to walk through the code and architecture in an interview.',
      ],
    },
  ],
}
