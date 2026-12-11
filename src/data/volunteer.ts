// Volunteer work shown on the Home page, above the ASCLO gallery.
// Rizsq is an app; Samawada is the charity Sujin volunteers with (see about.ts).
// The work is ongoing: add new designs to the TOP of `photos` (newest first)
// (files in /public/images/rizsq/, full frame, not cropped).

import { glueAll } from './glue'

export const volunteer = glueAll({
  title: 'Rizsq: Social Media Design',
  label: 'Volunteer · in progress',
  summary:
    'I volunteer with Samawada, a charity, where I create social media posts for Rizsq and work on the app’s UI/UX design. Every post follows the Rizsq brand: its logo, dark green and yellow accents, with farm photography and short headlines. The project is ongoing, and these are some of the designs I’ve made so far.',
  facts: [
    { label: 'When', value: '2026.10 to present' },
    { label: 'Role', value: 'Social media design · UI/UX' },
    { label: 'Formats', value: '16:9 banners · 4:5 posts' },
    { label: 'Tools', value: 'Canva · Adobe Illustrator' },
  ],
  photos: [
    {
      src: '/images/rizsq/rizsq-listen-first.webp',
      alt: 'Rizsq banner for World Pollution Prevention Day: two farmers standing in a dry grass field under a blue sky, with the line “Listen First. Act Early.” in yellow and the Rizsq logo.',
      width: 1600,
      height: 900,
    },
    {
      src: '/images/rizsq/rizsq-clean-soil.webp',
      alt: 'Rizsq post for World Pollution Prevention Day: “Clean Soil. Strong Farms. Shared Future.” in yellow over a farm field at sunset, with “Preventing pollution starts with how we handle waste, together.”',
      width: 1080,
      height: 1350,
    },
    {
      src: '/images/rizsq/rizsq-communities.webp',
      alt: 'Rizsq post: a dark green panel with “Growing Food, Growing Communities” and “Behind every harvest is hard work, passion, and purpose.” above a photo of women planting rice in a bright green field.',
      width: 1080,
      height: 1350,
    },
    {
      src: '/images/rizsq/rizsq-growing.webp',
      alt: 'Rizsq post on dark green: the Rizsq logo above a photo of farmers planting rice seedlings in a flooded field, with the lines “Growing Together, Feeding the Future.” and “Empowering farmers and building stronger, more resilient food systems.”',
      width: 1080,
      height: 1350,
    },
  ],
})
