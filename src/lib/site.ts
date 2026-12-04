export const SITE = {
  name: "VibeOGram",
  tagline: "Record, mix, and share music with people who listen.",
  description:
    "VibeOGram is a studio and social listening app for artists and singers. Record multitrack sessions, publish finished mixes, and build an audience.",
} as const;

export const NAV_ANCHORS = [
  { href: "/#features", label: "Features" },
  { href: "/#contact", label: "Get the app" },
] as const;

export const LEGAL_LINKS = [
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
] as const;

export const FEATURES = [
  {
    title: "Studio",
    body: "Record and edit multitrack sessions locally with effects built for singers and producers. Drafts stay yours until you are ready to publish.",
  },
  {
    title: "Publish and listen",
    body: "Ship a finished mix with cover art, then stream it in a Spotify-like player. Plays, lyrics, and comments live on the published track.",
  },
  {
    title: "Social",
    body: "Follow artists, save Liked Songs, build playlists and albums, chat, and enter contests. The listening layer sits beside the studio, not instead of it.",
  },
] as const;

export const LEGAL_UPDATED = "December 4, 2026";
