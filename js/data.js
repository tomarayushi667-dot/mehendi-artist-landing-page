/**
 * Structured content data for Gallery, Services, Features, Packages,
 * Testimonials, Instagram previews, and FAQs.
 * Edit copy, add photos, or replace placeholder testimonials right here.
 */

window.SITE_DATA = {
  // Gallery category filters (exact categories requested)
  galleryCategories: [
    { id: "all", label: "All Designs" },
    { id: "bridal", label: "Bridal Mehendi" },
    { id: "arabic", label: "Arabic Mehendi" },
    { id: "rajasthani", label: "Rajasthani Mehendi" },
    { id: "indo-arabic", label: "Indo-Arabic Mehendi" },
    { id: "minimal", label: "Minimal Mehendi" },
    { id: "engagement", label: "Engagement Mehendi" },
    { id: "festival", label: "Festival Mehendi" }
  ],

  // Authentic mehendi gallery photographs (optimized WebP)
  galleryItems: [
    {
      id: "gal-1",
      title: "Royal Lotus Bridal Hands & Feet",
      category: "bridal",
      categoryLabel: "Bridal Mehendi",
      image: "assets/images/bridal-hands-feet.webp",
      alt: "Overhead view of intricate bridal mehendi designs with lotus motifs and jali work on hands and feet with gold anklets",
      caption: "Symmetrical lotus and lattice bridal composition extending seamlessly from fingertips to ankles with natural deep stain.",
      span: "wide"
    },
    {
      id: "gal-2",
      title: "Maharani Jharokha & Peacock Sleeves",
      category: "rajasthani",
      categoryLabel: "Rajasthani Mehendi",
      image: "assets/images/rajasthani-full.webp",
      alt: "Traditional Rajasthani bridal mehendi featuring royal peacock motifs and jharokha temple arches on both forearms",
      caption: "Heritage-inspired full-arm Rajasthani mehendi framing miniature temple arches, peacock duos, and fine checkered cuffs.",
      span: "tall"
    },
    {
      id: "gal-3",
      title: "Flowing Floral Vine Trail",
      category: "arabic",
      categoryLabel: "Arabic Mehendi",
      image: "assets/images/arabic-vine.webp",
      alt: "Elegant Arabic mehendi artist diagonal floral vine design with shaded leaves on the back of a hand",
      caption: "Sweeping Arabic trail balancing bold contoured petals, shaded foliage, and graceful negative space.",
      span: "tall"
    },
    {
      id: "gal-4",
      title: "Mandala Lace & Airy Vines",
      category: "indo-arabic",
      categoryLabel: "Indo-Arabic Mehendi",
      image: "assets/images/indo-arabic-full.webp",
      alt: "Indo-Arabic fusion mehendi with intricate mandala wrist cuffs and flowing leafy vines along the fingers",
      caption: "Classic fusion pairing rich Indian bridal wrist bands with contemporary open-spaced floral extensions.",
      span: "tall"
    },
    {
      id: "gal-5",
      title: "Heirloom Mahogany Bridal Mandala",
      category: "bridal",
      categoryLabel: "Bridal Mehendi",
      image: "assets/images/bridal-mandala-detail.webp",
      alt: "Close-up of rich mahogany bridal mehendi mandala and kundan bangles resting over maroon silk organza",
      caption: "Ultra-fine circular mandala centerpiece tailored to complement heirloom kundan bridal jewellery.",
      span: "normal"
    },
    {
      id: "gal-6",
      title: "Ring Ceremony Rose-Vine Grace",
      category: "engagement",
      categoryLabel: "Engagement Mehendi",
      image: "assets/images/engagement-full.webp",
      alt: "Engagement mehendi design highlighting a diamond solitaire ring surrounded by delicate rose and lotus lace",
      caption: "Refined wrist-length rose vines composed to frame the bride-to-be's engagement ring effortlessly.",
      span: "wide"
    },
    {
      id: "gal-7",
      title: "Minimal Finger Trail & Ring Focus",
      category: "minimal",
      categoryLabel: "Minimal Mehendi",
      image: "assets/images/minimal-vine-detail.webp",
      alt: "Minimal mehendi design with a delicate diagonal vine along the side of the hand and gold band ring",
      caption: "Understated single-stroke botanical trail ideal for modern brides, bridesmaids, and intimate celebrations.",
      span: "normal"
    },
    {
      id: "gal-8",
      title: "Symmetrical Peacock Palms",
      category: "rajasthani",
      categoryLabel: "Rajasthani Mehendi",
      image: "assets/images/rajasthani-peacock-detail.webp",
      alt: "Detailed symmetrical Rajasthani peacock mehendi art across both palms with fine checkered detailing",
      caption: "Mirror-matched peacocks and dark-tipped fingers crafted for timeless bridal portraits.",
      span: "normal"
    },
    {
      id: "gal-9",
      title: "Festive Cuff Mandala",
      category: "festival",
      categoryLabel: "Festival Mehendi",
      image: "assets/images/festival-cuff-detail.webp",
      alt: "Festive Karwa Chauth and Teej mehendi wrist cuff design with scalloped mandala arcs and delicate dots",
      caption: "Ornate scalloped wrist band design beloved for Karwa Chauth, Teej, and Diwali gatherings.",
      span: "normal"
    },
    {
      id: "gal-10",
      title: "Bridal Lotus Feet & Payal Detail",
      category: "bridal",
      categoryLabel: "Bridal Mehendi",
      image: "assets/images/bridal-feet-detail.webp",
      alt: "Intricate bridal feet mehendi featuring twin lotus medallions and cross-hatch borders with gold payal",
      caption: "Custom-proportioned lotus anklets designed to pair seamlessly with traditional bridal payals.",
      span: "normal"
    },
    {
      id: "gal-11",
      title: "Subtle Botanical Back-Hand",
      category: "minimal",
      categoryLabel: "Minimal Mehendi",
      image: "assets/images/minimal-floral-detail.webp",
      alt: "Minimal floral mehendi design with small leaves and delicate finger bands paired with a pearl ring",
      caption: "Soft, breathable floral accents with crisp finger bands for effortless festive elegance.",
      span: "normal"
    },
    {
      id: "gal-12",
      title: "Candlelit Solitaire Engagement Motif",
      category: "engagement",
      categoryLabel: "Engagement Mehendi",
      image: "assets/images/engagement-ring-detail.webp",
      alt: "Close-up of engagement mehendi lace framing a diamond ring during an evening celebration",
      caption: "Intimate engagement styling designed to photograph beautifully under evening reception lights.",
      span: "wide"
    }
  ],

  // Our Services (all 8 requested services)
  services: [
    {
      id: "srv-full-bridal",
      title: "Full Bridal Mehendi",
      eventType: "Wedding / Bridal",
      preferredStyle: "Bridal Mehendi",
      image: "assets/images/bridal-mandala-detail.webp",
      alt: "Full bridal mehendi covering arms and palms with rich dark stain and kundan bangles",
      description: "Bespoke elbow-to-fingertip storytelling art incorporating your motifs, initials, and wedding heritage in organic deep-staining henna."
    },
    {
      id: "srv-hands-feet",
      title: "Bridal Hands and Feet",
      eventType: "Wedding / Bridal",
      preferredStyle: "Rajasthani Mehendi",
      image: "assets/images/bridal-hands-feet.webp",
      alt: "Coordinated bridal hands and feet mehendi with lotus medallions and jasmine buds",
      description: "Harmoniously matched front-and-back hand patterns paired with intricate lotus and jali foot designs tailored to your payals."
    },
    {
      id: "srv-arabic",
      title: "Arabic Mehendi",
      eventType: "Party / Celebration",
      preferredStyle: "Arabic Mehendi",
      image: "assets/images/arabic-vine.webp",
      alt: "Flowing Arabic mehendi vine pattern with bold outlines and delicate shading",
      description: "Graceful diagonal trails, shaded florals, and balanced negative space created by an experienced Arabic mehendi artist."
    },
    {
      id: "srv-engagement",
      title: "Engagement Mehendi",
      eventType: "Engagement / Roka",
      preferredStyle: "Engagement Mehendi",
      image: "assets/images/engagement-full.webp",
      alt: "Delicate engagement mehendi framing a diamond solitaire ring",
      description: "Chic wrist-to-forearm lacework thoughtfully framed to highlight your ring ceremony moments and modern bridal attire."
    },
    {
      id: "srv-party",
      title: "Party Mehendi",
      eventType: "Party / Celebration",
      preferredStyle: "Indo-Arabic Mehendi",
      image: "assets/images/minimal-floral-detail.webp",
      alt: "Contemporary party mehendi featuring clean floral motifs and ring-accent fingers",
      description: "Quick, stylish designs crafted for sangeet nights, cocktail evenings, anniversaries, and intimate family celebrations."
    },
    {
      id: "srv-family-guest",
      title: "Family and Guest Mehendi",
      eventType: "Family / Guest Group",
      preferredStyle: "Indo-Arabic Mehendi",
      image: "assets/images/festival-cuff-detail.webp",
      alt: "Refined family and guest mehendi wrist cuff designs",
      description: "Warm, well-paced group bookings with skilled assistant artists ensuring every bridesmaid and guest leaves delighted."
    },
    {
      id: "srv-karwa-chauth",
      title: "Karwa Chauth Mehendi",
      eventType: "Karwa Chauth / Festival",
      preferredStyle: "Festival Mehendi",
      image: "assets/images/rajasthani-peacock-detail.webp",
      alt: "Traditional Karwa Chauth mehendi with intricate peacocks and festive borders",
      description: "Auspicious traditional cuffs, chandra-lotus motifs, and deep-stain organic henna prepared fresh for Karwa Chauth and Teej."
    },
    {
      id: "srv-destination",
      title: "Destination Wedding Mehendi",
      eventType: "Destination Wedding",
      preferredStyle: "Rajasthani Mehendi",
      image: "assets/images/rajasthani-arch-detail.webp",
      alt: "Destination wedding Rajasthani mehendi inspired by heritage palace arches",
      description: "Seamless travel-ready bridal and wedding-party mehendi services for luxury palace resorts and celebrations across India."
    }
  ],

  // Why Choose Us (all 6 requested features)
  features: [
    {
      icon: "sketch",
      title: "Customised Mehendi Designs",
      description: "Every pattern is thoughtfully tailored to your bridal lehenga, jewellery, and personal story rather than copied from templates."
    },
    {
      icon: "detail",
      title: "Intricate Detailing",
      description: "Fine-tipped handcrafted cones produce crisp jali grids, expressive peacocks, and delicate shading that photographs flawlessly."
    },
    {
      icon: "artist",
      title: "Professional Artist",
      description: "Years of dedicated bridal experience paired with calm, hygienic preparation and skin-safe organic henna blended fresh."
    },
    {
      icon: "consult",
      title: "Personalised Consultation",
      description: "One-on-one pre-event styling sessions to select density, motifs, stain timing, and aftercare tailored to your ceremony date."
    },
    {
      icon: "location",
      title: "On-location Services",
      description: "Relax comfortably at home, at your hotel suite, or at the wedding venue—traveling across the city and destination resorts."
    },
    {
      icon: "calendar",
      title: "Timely Appointment Scheduling",
      description: "Punctual arrivals, clear session timelines, and coordinated team artists so your wedding schedule stays completely stress-free."
    }
  ],

  // Pricing & Packages (prices pull from SITE_CONFIG.packagePrices; null => "Get a Custom Quote")
  packages: [
    {
      id: "bridal",
      name: "Bridal Package",
      subtitle: "Complete Signature Bridal Experience",
      featured: true,
      eventType: "Wedding / Bridal",
      preferredStyle: "Bridal Mehendi",
      highlights: [
        "Full front & back arms (elbow length) plus bridal feet",
        "Customised story motifs, initials & heritage detailing",
        "Pre-event design consultation & stain aftercare kit",
        "Freshly mixed 100% organic Sojat henna paste",
        "On-location bridal session at home or venue"
      ]
    },
    {
      id: "engagement",
      name: "Engagement Package",
      subtitle: "Refined Ring Ceremony Styling",
      featured: false,
      eventType: "Engagement / Roka",
      preferredStyle: "Engagement Mehendi",
      highlights: [
        "Intricate wrist-to-mid-forearm front & back designs",
        "Ring-highlighting minimal or floral lotus composition",
        "Matching Indo-Arabic or classic bridal aesthetic",
        "Complimentary stain-care guidance sheet",
        "On-location appointment scheduling"
      ]
    },
    {
      id: "arabic",
      name: "Arabic Mehendi Package",
      subtitle: "Flowing Contemporary Elegance",
      featured: false,
      eventType: "Party / Celebration",
      preferredStyle: "Arabic Mehendi",
      highlights: [
        "Graceful floral vines & shaded leaf trails",
        "Balanced open negative space for modern outfits",
        "Choice of single-hand, both-hand, or feet accents",
        "Ideal for bridesmaids, sisters & festive evenings",
        "Fast, clean application with rich chestnut stain"
      ]
    },
    {
      id: "party",
      name: "Party Mehendi Package",
      subtitle: "Family, Guests & Festive Groups",
      featured: false,
      eventType: "Family / Guest Group",
      preferredStyle: "Indo-Arabic Mehendi",
      highlights: [
        "Flexible per-hand or hourly group booking options",
        "Dedicated assistant artists for larger guest counts",
        "Curated lookbook of Arabic, Minimal & Festive styles",
        "Smooth pacing for Sangeet, Teej & Karwa Chauth",
        "Travel available across city & destination venues"
      ]
    }
  ],

  // Visual 3-step booking process (exact requested wording)
  bookingSteps: [
    {
      number: "01",
      title: "Select Your Favourite Design",
      description: "Browse our bridal, Arabic, Rajasthani, or minimal gallery to gather inspiration that reflects your celebration."
    },
    {
      number: "02",
      title: "Share Your Event Date and Location",
      description: "Send us your wedding or festive date, venue location, guest count, and preferred style via the enquiry form or WhatsApp."
    },
    {
      number: "03",
      title: "Confirm Your Appointment",
      description: "Receive a tailored quote, finalise your customised layout during consultation, and reserve your date securely."
    }
  ],

  // Testimonials — CLEARLY MARKED PLACEHOLDER REVIEWS until genuine reviews are added
  testimonials: [
    {
      id: "rev-1",
      quote: "Sample review placeholder — replace with a genuine bride's feedback about her bridal mehendi stain, detailing, and calm wedding-morning experience.",
      name: "Sample Bride Name",
      event: "Placeholder · Bridal Mehendi Review",
      location: "City Placeholder",
      isPlaceholder: true
    },
    {
      id: "rev-2",
      quote: "Sample review placeholder — replace with an authentic review from an engagement or sangeet client highlighting customised motifs and punctual arrival.",
      name: "Sample Client Name",
      event: "Placeholder · Engagement Mehendi Review",
      location: "City Placeholder",
      isPlaceholder: true
    },
    {
      id: "rev-3",
      quote: "Sample review placeholder — replace with genuine family feedback praising the guest mehendi team, neat artistry, and organic henna quality.",
      name: "Sample Family Name",
      event: "Placeholder · Destination Wedding Review",
      location: "City Placeholder",
      isPlaceholder: true
    }
  ],

  // Instagram-inspired visual mosaic (with Reel/video preview indicators)
  instagramPosts: [
    {
      id: "ig-1",
      type: "reel",
      duration: "0:28",
      title: "Fresh Bridal Stain Reveal — Natural Organic Henna",
      image: "assets/images/bridal-palms-detail.webp",
      alt: "Instagram reel preview showing bridal mehendi palms flat-lay on cream silk",
      caption: "From fresh saffron paste to deep mahogany heirloom stain after 48 hours of natural aftercare. (Editable Reel link)"
    },
    {
      id: "ig-2",
      type: "photo",
      title: "Hand-Rolled Cone Craft in the Courtyard",
      image: "assets/images/about-cone-detail.webp",
      alt: "Close-up of mehendi artist piping delicate organic henna from a rolled cone",
      caption: "Precision begins with fine-tipped cones and freshly sifted triple-grade henna powder."
    },
    {
      id: "ig-3",
      type: "reel",
      duration: "0:42",
      title: "Rajasthani Peacock Arch Detailing Process",
      image: "assets/images/rajasthani-arch-detail.webp",
      alt: "Instagram reel preview of Rajasthani jharokha arch and peacock mehendi work",
      caption: "Building symmetrical temple arches line by line with antique gold bangles to complete the frame."
    },
    {
      id: "ig-4",
      type: "photo",
      title: "Minimalist Engagement Rose Vines",
      image: "assets/images/engagement-ring-detail.webp",
      alt: "Engagement rose-vine mehendi surrounding a diamond ring under candlelight",
      caption: "Clean floral cuffs crafted to let the engagement ring stay centre stage."
    },
    {
      id: "ig-5",
      type: "reel",
      duration: "0:19",
      title: "Indo-Arabic Fusion Time-Lapse",
      image: "assets/images/indo-arabic-full.webp",
      alt: "Instagram reel preview of Indo-Arabic floral cuff mehendi",
      caption: "Balanced symmetry meets effortless movement—our most requested bridesmaid and sangeet style."
    },
    {
      id: "ig-6",
      type: "photo",
      title: "Festive Lotus Footwork & Payals",
      image: "assets/images/bridal-feet-detail.webp",
      alt: "Bridal feet adorned with lotus mehendi and traditional gold anklets",
      caption: "Finished with mogra jasmine petals before the evening pheras begin."
    }
  ],

  // FAQ Accordion (all 6 exact requested questions)
  faqs: [
    {
      question: "How can I book a bridal mehendi appointment?",
      answer: "Simply fill out the enquiry form below or message us directly on WhatsApp with your event date, venue location, and preferred mehendi style. We will respond with availability, a tailored package quote, and easy booking confirmation steps."
    },
    {
      question: "How early should I book?",
      answer: "For peak wedding seasons (October–March and auspicious dates), we recommend reserving your bridal slot 3 to 6 months in advance. Engagement, party, and festive appointments can usually be booked 2 to 6 weeks prior, subject to availability."
    },
    {
      question: "Do you provide customised designs?",
      answer: "Yes. Every bridal appointment includes a personalised design consultation. We gladly incorporate custom elements such as portraits, wedding dates, initials, lotus or peacock motifs, heritage arches, and patterns matched to your lehenga embroidery."
    },
    {
      question: "Do you travel to wedding venues?",
      answer: "Yes, we offer on-location services at your residence, hotel suite, or wedding venue. Travel within the city and destination wedding bookings across India can be arranged—share your venue address so we can include logistics clearly in your quote."
    },
    {
      question: "How much does bridal mehendi cost?",
      answer: "Pricing depends on design intricacy, length (wrist, mid-forearm, elbow, or shoulder), foot coverage, and location. Share your preferred style and event date to receive a transparent custom quote tailored to your celebration."
    },
    {
      question: "Which locations do you serve?",
      answer: "We are primarily based in Jaipur and serve surrounding areas including Ajmer, Jodhpur, and Udaipur, along with Delhi NCR and destination wedding venues nationwide. Please contact us to confirm availability for your city."
    }
  ]
};
