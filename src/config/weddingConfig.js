/**
 * ============================================================================
 * CENTRAL WEDDING INVITATION CONFIGURATION
 * ============================================================================
 * Edit any detail below to personalize names, dates (Asia/Kolkata timezone),
 * venue information, love story milestones, couple photographs, and music.
 *
 * To replace photos:
 *   Drop your photos into `public/images/couple/` and update `galleryPhotos`
 *   below (or overwrite `photo-1.jpg` ... `photo-9.jpg`).
 *
 * To replace background music:
 *   Drop your MP3 file into `public/audio/` and update `music.src` below.
 * ============================================================================
 */

export const weddingConfig = {
  couple: {
    groom: {
      firstName: 'Prashant',
      fullName: 'Prashant Malhotra',
      parents: 'Son of Mrs. Meera & Mr. Vikram Malhotra',
    },
    bride: {
      firstName: 'Harshita',
      fullName: 'Harshita Deshmukh',
      parents: 'Daughter of Mrs. Kavita & Mr. Rajesh Deshmukh',
    },
    monogram: 'P & H',
    hashtag: '#PrashantKiHarshita',
  },

  wedding: {
    /**
     * Exact wedding date and time in Indian Standard Time (Asia/Kolkata, +05:30).
     * Format: YYYY-MM-DDTHH:mm:ss+05:30
     */
    targetDateIST: '2027-12-09T19:30:00+05:30',
    timezone: 'Asia/Kolkata',
    dateDisplay: '09 · December · 2027',
    dateLong: 'Thursday, December 9, 2027',
    timeDisplay: '7:30 PM IST onwards',
    city: 'Rajkot, Gujarat',
  },

  venue: {
    name: 'Shree Vataliya Prajapati Samaj Vadi',
    subName: 'Mavdi Chowk, Rajkot',
    addressLines: [
      'Shree Vataliya Prajapati Samaj Vadi,',
      'Mavdi Chowk, Rajkot, Gujarat',
    ],
    googleMapsUrl: 'https://maps.app.goo.gl/JDafyZxXJy24MWsGA',
    dressCode: 'Royal Heritage · Crimson, Champagne Gold & Ivory',
    hospitalityNote:
      'Family & guests welcome · Join us with your blessings for our sacred wedding ceremony',
  },

  events: [
    /*
    {
      id: 'mehendi',
      title: 'Mehendi & Sunlit High Tea',
      date: 'Wednesday, Dec 8, 2027',
      time: '12:30 PM – 4:30 PM IST',
      location: 'Shree Vataliya Prajapati Samaj Vadi',
      description:
        'Artisanal henna, live acoustic music, and joyful moments with family.',
      attire: 'Pastels & Botanical Silks',
      icon: 'sparkles',
    },
    {
      id: 'sangeet',
      title: 'Sangeet Under The Stars',
      date: 'Wednesday, Dec 8, 2027',
      time: '7:30 PM – Midnight IST',
      location: 'Shree Vataliya Prajapati Samaj Vadi',
      description:
        'An evening of choreographed stories, dinner, and celebration.',
      attire: 'Midnight Glamour & Shimmer',
      icon: 'music',
    },
    */
    {
      id: 'ceremony',
      title: 'Sacred Wedding Ceremony',
      date: 'Thursday, Dec 9, 2027',
      time: '7:30 PM onwards IST',
      location: 'Shree Vataliya Prajapati Samaj Vadi, Mavdi Chowk, Rajkot',
      description:
        'Sacred vows, traditional rituals, and timeless blessings as we begin our forever together.',
      attire: 'Traditional Royal Heritage',
      icon: 'rings',
    },
    /*
    {
      id: 'reception',
      title: 'The Grand Reception Gala',
      date: 'Thursday, Dec 9, 2027',
      time: '9:30 PM onwards IST',
      location: 'Shree Vataliya Prajapati Samaj Vadi',
      description:
        'Dinner and a joyful celebration of our forever with family and friends.',
      attire: 'Royal Crimson & Champagne Gold',
      icon: 'champagne',
    },
    */
  ],

  music: {
    src: '/audio/wedding-theme.mp3',
    title: 'Forever Begins',
    subtitle: 'Romantic Piano & Strings Suite',
    defaultVolume: 0.55,
  },

  /**
   * 8–10 Couple Photographs
   * Set `orientation` to 'portrait' | 'landscape' | 'square' to match each image.
   * Set `objectPosition` (e.g. 'center 20%') so faces remain centered & uncropped.
   */
  galleryPhotos: [
    {
      id: 'photo-1',
      src: '/images/couple/photo-1.jpg',
      alt: 'Prashant and Harshita walking hand in hand through a candlelit heritage courtyard',
      caption: 'Candlelit Promenade',
      moment: 'Dusk at the Palace Courtyard',
      orientation: 'landscape',
      objectPosition: 'center 25%',
    },
    {
      id: 'photo-2',
      src: '/images/couple/photo-2.jpg',
      alt: 'Prashant and Harshita smiling warmly under golden garden string lights',
      caption: 'Golden Hour Whispers',
      moment: 'Evening Garden Portrait',
      orientation: 'landscape',
      objectPosition: 'center 22%',
    },
    {
      id: 'photo-3',
      src: '/images/couple/photo-3.jpg',
      alt: 'Prashant and Harshita dancing slowly on a dark marble terrace overlooking twilight city lights',
      caption: 'Twilight Waltz',
      moment: 'Above the City Lights',
      orientation: 'landscape',
      objectPosition: 'center 22%',
    },
    {
      id: 'photo-4',
      src: '/images/couple/photo-4.jpg',
      alt: 'Prashant and Harshita seated beside brass candelabras and white roses',
      caption: 'Velvet & Candlelight',
      moment: 'The Formal Engagement Soirée',
      orientation: 'square',
      objectPosition: 'center 20%',
    },
    {
      id: 'photo-5',
      src: '/images/couple/photo-5.jpeg',
      alt: 'Prashant and Harshita laughing together on a sunlit stone terrace',
      caption: 'Sunlit Laughter',
      moment: 'Our Weekend Terrace Escape',
      orientation: 'portrait',
      objectPosition: 'center 20%',
    },
    {
      id: 'photo-6',
      src: '/images/couple/photo-6.png',
      alt: 'Prashant holding Harshita hand under twinkling fairy lights and white jasmine',
      caption: 'The Yes Moment',
      moment: 'Beneath the Jasmine Canopy',
      orientation: 'portrait',
      objectPosition: 'center 20%',
    },
    {
      id: 'photo-7',
      src: '/images/couple/photo-7.jpeg',
      alt: 'Prashant and Harshita sharing a quiet moment surrounded by golden sparklers',
      caption: 'Written in Sparklers',
      moment: 'Midnight Promise',
      orientation: 'portrait',
      objectPosition: 'center 20%',
    },
    {
      id: 'photo-8',
      src: '/images/couple/photo-8.jpeg',
      alt: 'Prashant and Harshita standing on sandstone steps lined with glowing lanterns',
      caption: 'Pathway of Lanterns',
      moment: 'Royal Sandstone Steps',
      orientation: 'portrait',
      objectPosition: 'center 20%',
    },
    {
      id: 'photo-9',
      src: '/images/couple/photo-9.jpeg',
      alt: 'Prashant and Harshita in emerald velvet and ivory couture against dark stone',
      caption: 'Royal Crimson & Ivory',
      moment: 'Timeless Studio Portrait',
      orientation: 'portrait',
      objectPosition: 'center 18%',
    },
  ],

  loveStory: [
    {
      id: 'first-meeting',
      title: 'Our First Meeting',
      date: 'Autumn · October 2022',
      location: 'Mumbai Art District',
      photo: '/images/couple/photo-5.jpeg',
      objectPosition: 'center 20%',
      description:
        'What began as an unplanned conversation over rain-drenched espresso at an evening gallery opening turned into four hours where the rest of the room quietly faded away.',
      quote: '“Some souls recognize each other long before words catch up.”',
    },
    {
      id: 'the-beginning',
      title: 'The Beginning',
      date: 'Winter · January 2023',
      location: 'Marine Drive & Colaba',
      photo: '/images/couple/photo-2.jpg',
      objectPosition: 'center 22%',
      description:
        'Late-night coastal drives, shared playlists, and discovering that even ordinary Tuesdays felt like small celebrations whenever we were together.',
      quote: '“Every ordinary evening became a favorite chapter.”',
    },
    {
      id: 'special-memories',
      title: 'Special Memories',
      date: '2023 — 2025',
      location: 'Coorg, Kyoto & Udaipur',
      photo: '/images/couple/photo-1.jpg',
      objectPosition: 'center 25%',
      description:
        'From misty coffee hills and lantern-lit walks to welcoming families under one roof, every mile we traveled wove our two worlds closer into one home.',
      quote: '“Collected in Polaroids, inside jokes, and quiet sunrises.”',
    },
    {
      id: 'the-proposal',
      title: 'The Proposal',
      date: 'November 2025',
      location: 'Private Rooftop Terrace',
      photo: '/images/couple/photo-6.png',
      objectPosition: 'center 20%',
      description:
        'Beneath a canopy of hundreds of warm fairy lights and white jasmine, Prashant knelt with a timeless heirloom ring—and Harshita said yes before he finished asking.',
      quote: '“In a sky full of lights, you were the only answer.”',
    },
    {
      id: 'forever-begins',
      title: 'Our Forever Begins',
      date: 'December 9, 2027',
      location: 'Udaipur, Rajasthan',
      photo: '/images/couple/photo-8.jpeg',
      objectPosition: 'center 20%',
      description:
        'Surrounded by the people who shaped our lives and filled our journey with grace, we step into forever as husband and wife.',
      quote: '“Two souls, one sacred promise, an eternity ahead.”',
    },
  ],

  copy: {
    opening: {
      preTitle: 'Together with their families',
      tapPrompt: 'Tap bow to reveal our date',
      tapButton: 'OPEN ROYAL INVITATION',
      saveTheDate: 'SAVE THE DATE',
      enterButton: 'ENTER OUR WEDDING WORLD',
    },
    countdown: {
      eyebrow: 'The Wedding Celebration',
      heading: 'THE COUNTDOWN TO OUR FOREVER',
      subheading: 'Two Souls, One Beautiful Journey',
      completedMessage: 'THE DAY WE HAVE BEEN WAITING FOR IS HERE!',
    },
    gallery: {
      eyebrow: 'Captured Moments',
      heading: 'A Tapestry of Us',
      subheading:
        'Nine cherished frames from our journey—click any photograph to step inside the memory.',
    },
    loveStory: {
      eyebrow: 'Our Chapters',
      heading: 'EVERY LOVE STORY IS BEAUTIFUL, BUT OURS IS OUR FAVORITE',
    },
    details: {
      eyebrow: 'Wedding Venue & Ceremony',
      heading: 'When & Where We Gather',
      subheading:
        'Join us at Shree Vataliya Prajapati Samaj Vadi, Mavdi Chowk, Rajkot as we celebrate our sacred union.',
      viewLocationLabel: 'View Location',
    },
    final: {
      eyebrow: 'With Love & Gratitude',
      heading: "WE CAN'T WAIT TO CELEBRATE OUR BIG DAY WITH YOU!",
      rsvpNote: 'Your presence is the greatest blessing of our new beginning.',
    },
  },
};

export default weddingConfig;
