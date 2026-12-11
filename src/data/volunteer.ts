// Volunteer work shown on the Home page, above the ASCLO gallery.
// Rizsq is an app; Samawada is the charity Sujin volunteers with (see about.ts).
// The work is ongoing: add new designs to the TOP of `photos` (newest first)
// (files in /public/images/rizsq/, full frame, not cropped).

import { glueAll } from './glue'

export const volunteer = glueAll({
  title: 'Rizsq: Social Media Design',
  label: 'Volunteer · in progress',
  summary:
    'I volunteer with Samawada, a charity, where I create social media posts for Rizsq and work on the app’s UI/UX design. Every post follows the Rizsq brand: its logo, dark green and a yellow wheat motif, with farm photography and short headlines. The project is ongoing, and these are some of the designs I’ve made so far.',
  facts: [
    { label: 'When', value: '2026.10 to present' },
    { label: 'Role', value: 'Social media design · UI/UX' },
    { label: 'Formats', value: '16:9 banner · 1:1 and 4:5 posts' },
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
    {
      src: '/images/rizsq/rizsq-harvest.webp',
      alt: 'Rizsq banner: a farmer carrying a bundle of rice across a field at sunset, with the Rizsq logo and the line “Every harvest deserves a fair price”.',
      width: 1600,
      height: 900,
    },
    {
      src: '/images/rizsq/rizsq-traditions.webp',
      alt: 'Rizsq post on dark green: women washing in a canal beside a man checking his phone on a dirt road, with the line “Traditions must be side-by-side with technology, not against”.',
      width: 1600,
      height: 900,
    },
    {
      src: '/images/rizsq/rizsq-farmer.webp',
      alt: 'Rizsq post: a woman carrying her sleeping baby on her back while tending young plants in a field, under the Rizsq logo and a yellow wheat motif.',
      width: 1080,
      height: 1080,
    },
  ],
})
