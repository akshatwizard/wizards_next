export type Testimonial = {
    name: string
    designation: string
    text: string
    profile: string
    rating: number
}

// Video testimonials are self-hosted copies of reels from our own Instagram
// (@wizards.digital), so they play natively without loading Instagram's embed.
// thumbnail: 540x960 webp cover, videoUrl: <=540px-wide faststart mp4, both in
// public/video/testimonials/. Names/labels come only from the reel caption or
// on-screen text; never add quotes or results that the video doesn't contain.
export type VideoTestimonial = {
    name: string
    designation: string
    thumbnail: string
    videoUrl: string
    instagramUrl: string
    duration: string
}

// Checked wizards.co.in thoroughly (homepage, all 11 industry/portfolio pages,
// About, Career, Blogs, Contact) — there are no real client testimonial
// quotes anywhere on the old site to carry over. The previous content here
// was invented (fake names, fake specific revenue/lead numbers) and has been
// removed rather than replaced with more invented content.
//
// To add real testimonials once collected: add entries here in the same
// shape. The component below renders nothing when these arrays are empty,
// so the section simply reappears on its own once real data exists —
// no other file needs to change.
export const TEXT_TESTIMONIALS: Testimonial[] = []

// Reels chosen by Ravi (1 Dec 2026). Labels from each reel's caption / on-screen text.
export const VIDEO_TESTIMONIALS: VideoTestimonial[] = [
    {
        name: 'Shreya Dhanuka',
        designation: 'Dhanuka Silks',
        thumbnail: '/video/testimonials/DKU2dI6y9wR.webp',
        videoUrl: '/video/testimonials/DKU2dI6y9wR.mp4',
        instagramUrl: 'https://www.instagram.com/reel/DKU2dI6y9wR/',
        duration: '1:03',
    },
    {
        name: 'Dr Jai Madaan',
        designation: 'Wizards Podcast',
        thumbnail: '/video/testimonials/DFhA4lzSf8X.webp',
        videoUrl: '/video/testimonials/DFhA4lzSf8X.mp4',
        instagramUrl: 'https://www.instagram.com/reel/DFhA4lzSf8X/',
        duration: '0:34',
    },
    {
        name: 'Gaurav Pathak',
        designation: 'Founder, CBSN Association',
        thumbnail: '/video/testimonials/CnTlf9UJg4d.webp',
        videoUrl: '/video/testimonials/CnTlf9UJg4d.mp4',
        instagramUrl: 'https://www.instagram.com/reel/CnTlf9UJg4d/',
        duration: '0:27',
    },
    {
        name: 'Dhanuka Silks',
        designation: 'Grand launch campaign, behind the scenes',
        thumbnail: '/video/testimonials/Daxnoagx3YL.webp',
        videoUrl: '/video/testimonials/Daxnoagx3YL.mp4',
        instagramUrl: 'https://www.instagram.com/reel/Daxnoagx3YL/',
        duration: '1:01',
    },
]
