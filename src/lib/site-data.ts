export type NavItem = {
  label: string;
  href: string;
};

export type InfoCard = {
  title: string;
  description: string;
};

export type SpecialistService = {
  title: string;
  description: string;
  icon: "zap" | "alarm-clock" | "repeat" | "truck";
};

export type ServiceGalleryItem = {
  src: string;
  alt: string;
};

export type ContactStep = {
  title: string;
};

export const TRUST_SECTION = {
  headingLineOne: "Reliable & Fast",
  headingAccent: "Deliveries",
  headingLineTwoEnd: "You Can Trust",
  description:
    "Every parcel we handle gets the same commitment — safe handling, clear communication, and delivery on time, whether it's crossing Banbury or crossing the Channel. Same day, next day, or scheduled — we build our service around what your business actually needs.",
} as const;

export const WHY_CHOOSE_US_2 = [
  {
    title: "Professional Service",
    description:
      "Our skilled and experienced couriers handle every delivery with care, ensuring your goods arrive safely and on time.",
  },
  {
    title: "Reliability",
    description:
      "With a trusted delivery network across the UK, we provide dependable collection and delivery services that keep your business running smoothly and on schedule.",
  },
  {
    title: "Responsiveness",
    description:
      "Our dedicated customer support team is always ready to assist, respond quickly, and adapt our services to meet your changing requirements.",
  },
  {
    title: "Sustainability",
    description:
      "We are committed to responsible and sustainable delivery practices, offering eco-friendly solutions that help reduce your business's environmental impact.",
  },
] as const satisfies ReadonlyArray<InfoCard>;

export const ABOUT_FEATURES = [
  {
    title: "Same-Day or Next-Day Deliveries",
    description:
      "Time does not limit us when it comes to fast deliveries. We offer same- and next-day deliveries safely and conveniently",
  },
  {
    title: "ANY Size Packages",
    description:
      "We deliver all package sizes and dimensions. We have delivery vans that we are sure can fit any packaging for deliveries",
  },
  {
    title: "Computer Hardware Deliveries",
    description:
      "We know delivering delicate items like computer hardware can be challenging. However, we are in the industry to make it easier and safer. We will safely and conveniently deliver all your computer hardware items, computer parts, mainframes, and servers",
  },
  {
    title: "Medical Supplies Transportation",
    description:
      "Other delicate essentials that we deliver are medical supplies. We can transport and deliver them to clients all over the United Kingdom and Europe at large",
  },
  {
    title: "Pallet Deliveries",
    description:
      "Look no further for pallet deliveries too. ATL Enterprise Ltd will handle them",
  },
] as const satisfies ReadonlyArray<InfoCard>;

export const ABOUT_GOODNESS = [
  {
    title: "Trusted Franchise",
    description:
      "Quit searching for “24 hour shipping near me” on every search engine. Regardless of the location ...",
  },
  {
    title: "Customer Support",
    description:
      "We are a full-service and specialized delivery company with deep roots in the industry. ...",
  },
  {
    title: "Reliability & Punctuality",
    description:
      "If you need emergency delivery or short-notice 24 hour delivery service, we are on standby ...",
  },
] as const satisfies ReadonlyArray<InfoCard>;

export const siteData = {
  company: {
    name: "ATL Enterprise Ltd",
    establishedYear: 2011,
    address: "Unit 62, Cherwell Business Village, Southam Rd, Banbury OX16 2SP",
    phones: {
      primaryDisplay: "07737451754",
      primaryHref: "tel:+447737451754",
      secondaryDisplay: "+441295368807",
      secondaryHref: "tel:+441295368807",
      officeDisplay: "01295 368807",
      officeHref: "tel:+441295368807",
    },
    emails: ["office@atlenterpriseltd.com", "atlenterpriseltd11@gmail.com"],
    hours: "Mon - Fri (9.00 AM - 6.00 PM)",
  },
  socials: [
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/company/atlenterpriseltd/",
    },
    {
      name: "Facebook",
      href: "https://www.facebook.com/ATLEnterpriseLtd/",
    },
    {
      name: "Instagram",
      href: "https://www.instagram.com/atl.enterpriseltd/",
    },
  ],
  assets: {
    logoDark: "/images/atl-logo-dark.png",
    logoLight: "/images/atl-logo-light.png",
    hero: "https://atlenterpriseltd.com/wp-content/uploads/2025/10/slider3.png",
    heroBanner: "/images/hero-banner-v2.jpg",
    shapeTwo: "https://atlenterpriseltd.com/wp-content/uploads/2025/10/sh2.png",
    shapeThree: "https://atlenterpriseltd.com/wp-content/uploads/2025/10/sh3.png",
    trustBackground: "/images/atl-courier2.png",
    trustCourier: "/images/atl-courier-men.png",
    aboutMain: "/images/atl-about-banner.png",
    mapGraphic: "https://atlenterpriseltd.com/wp-content/uploads/2021/10/map-1.png",
    testimonial: {
      tstTwo: "https://atlenterpriseltd.com/wp-content/uploads/2021/10/tst2.jpg",
      tstOne: "https://atlenterpriseltd.com/wp-content/uploads/2021/10/tst1.jpg",
    },
  },
  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Blog", href: "/blog" },
    { label: "Load Calculator", href: "/load-calculator" },
    { label: "Contact", href: "/contact" },
  ] as NavItem[],
  home: {
    hero: {
      titleStatic: "Courier Services Across the",
      rotatingPhrases: [
        "UK & EU",
        "Banbury & Beyond",
        "Same-Day Routes",
        "Next-Day Routes",
      ],
      description:
        "Same day and next day courier services across Banbury, Bicester, Brackley — with full UK and EU coverage.",
      ctaLabel: "Contact now",
      ctaHref: "/contact",
      clientRatingValue: "4.8/5",
      clientRatingLabel: "Client Google Reviews",
      trustLine: "Trusted courier partner across the UK",
      trustTestimonials: [
        {
          name: "Lawrence Kumbani",
          initials: "LK",
          text: "We consistently receive reliable and efficient daily courier service from ATL Enterprise. Their team is highly professional and dependable, always collecting and delivering on schedule. I would highly recommend their services.",
        },
        {
          name: "DanB",
          initials: "DB",
          text: "Andrzej and his colleagues have been a trusted supplier of ours for a number of years now. He is a great communicator, extremely reliable, knowledgeable, and very helpful at every turn. I couldn't recommend Andrzej enough!",
        },
        {
          name: "Carra Clarke",
          initials: "CC",
          text: "I live in Norfolk and used ATL to move a package across Banbury today. I'm really impressed with the attention I received from the person I spoke with. The customer service is absolutely excellent. I was even able to specify the time of collection and delivery. I would most definitely use this company again.",
        },
        {
          name: "Edward Haddon",
          initials: "EH",
          text: "ATL are a hugely professional, proactive, and friendly organization. The team there are a real pleasure to do business with, and I can only recommend their services.",
        },
        {
          name: "David Mclindon",
          initials: "DM",
          text: "Perfect on-time delivery from ATL. The collection from Banbury to my client's location was completed without any problems. The stock arrived in perfect condition, and I am sure we will be using them again for future deliveries. I would highly recommend them, and the pricing was just right.",
        },
      ],
    },
    whyChooseUsTitle: "Why Choose Us!",
    whyChooseUsHeading: "Dedicated Next Day Delivery",
    whyChooseUsCards: [
      {
        title: "Same day courier",
        description:
          "Fast and reliable same day courier service for all types of consignments.",
      },
      {
        title: "Specialist service",
        description:
          "Wherever your customers are based, we can help you reach them with global shipping.",
      },
      {
        title: "European courier",
        description:
          "Reliable European courier service dedicated to all types of consignments.",
      },
    ] as InfoCard[],
    fastrans: {
      title: "We are Fastrans",
      heading: "Our goal is to make you satisfied with our service.",
      description:
        "We understand that emergencies happen and, as such, we are also committed to delivering and handling packages every day, 24/7. No matter the time, we will pick up your package and deliver it at your earliest convenience.",
      contactLabel: "Contact:",
    },
    trustSection: TRUST_SECTION,
    specialistTitle: "What We Do",
    specialistHeading: "Specialist Courier Services",
    specialistServices: [
      {
        title: "Dedicated Same-Day Delivery",
        description:
          "From urgent legal files to high-value components, our dedicated same-day vehicles collect and deliver directly with no depot transfers, giving you speed, control, and live progress updates throughout the journey.",
        icon: "zap",
      },
      {
        title: "Short-Notice Deliveries",
        description:
          "When plans change suddenly, ATL Enterprise Ltd can mobilise quickly from Banbury to collect at short notice and complete time-critical drop-offs across the UK with dependable communication from start to finish.",
        icon: "alarm-clock",
      },
      {
        title: "Regular Deliveries (Special Rates)",
        description:
          "For businesses with frequent shipping needs, we offer scheduled daily or weekly collections, consistent drivers where possible, and competitive special rates that help you maintain service quality while controlling costs.",
        icon: "repeat",
      },
      {
        title: "Next Day Courier Delivery (UK)",
        description:
          "Our next day service is ideal for planned consignments that still need care and reliability, with secure handling, proof of delivery, and nationwide UK coverage for parcels, pallets, and specialist goods.",
        icon: "truck",
      },
    ] as SpecialistService[],
    whyChooseUsSecondary: {
      heading: "Why Choose Us",
      items: WHY_CHOOSE_US_2,
    },
    motorsport: {
      id: "motorsport",
      heading: "Proud to support UK motorsport",
      description:
        "Based right here in Banbury, in the heart of the UK's motorsport valley, we're proud to work closely with Haas Formula 1 and Mahindra Racing Formula E, providing dependable, time-critical logistics for parts, equipment, and race-critical deliveries.",
      backgrounds: [
        "/images/haasf1team-partner.jpg",
        "/images/mahendra-race-partner.webp",
      ],
    },
    closingCta: {
      heading: "Looking for the Best Transport Services?",
      button: "Get a quote",
      href: "/contact",
    },
  },
  about: {
    yearsLabel: "15+ Years",
    yearsHeading: "We have more than 15 years of experience",
    title: "About us",
    paragraphs: [
      "From the very first day of our presence on the market, our goal has stayed exactly the same: make our customers satisfied with our service. This attitude has led to great success for our company, and we continue to grow every single day.",
      "Today, we are delighted to make use of all the experience we've gained through these years to serve our customers in the best possible way. Call us today and ask for a quote - you won't be disappointed.",
      "Have you been thinking of the best ways of delivering your parcels, computer hardware, or medical supplies across the UK? Are you looking for the safest and fastest delivery for delicate items and essentials? Well, by visiting ATL Enterprise Ltd, you have already come to the right delivery experts.",
    ],
    features: ABOUT_FEATURES,
    stats: [
      { label: "Parcels Delivered", value: "4,500+" },
      { label: "Total Branches", value: "54+" },
      { label: "Satisfied Clients", value: "14+" },
      { label: "Delivered Packages", value: "100%" },
    ],
    whatWeDoHeading: "What We Do",
    whatWeDoDescription:
      "ATL Enterprise Ltd is a company that has been offering fast and safe delivery services for over 15 years now. From the first day that we set foot on the ground and wheels on the road, we have dedicated our best efforts to giving our clients smooth and seamless delivery services in different UK locations. Whether you are an individual who wants to send parcels to Banbury or a B2B company that needs to send supplies to a B2C entity in Bicester, we are the courier company to engage.",
    motorsportMention:
      "As part of our growing specialist work, we also support time-critical motorsport logistics from our Banbury base.",
    goodness: ABOUT_GOODNESS,
  },
  services: {
    heroHeading: "Dedicated Next Day Delivery Services",
    heroBullets: [
      "ANY Size Packages from Banbury, Brackley, Bicester by ATL Enterprise LTD",
      "Next Day Delivery from Banbury, Brackley, Bicester by ATL Enterprise LTD",
      "Computer Hardware Deliveries from Banbury, Brackley, Bicester by ATL Enterprise LTD",
      "Medical Supplies & NHS Deliveries from Banbury, Brackley, Bicester by ATL Enterprise LTD",
      "Pallet Deliveries from Banbury, Brackley, Bicester by ATL Enterprise LTD",
    ],
    ctaLabel: "Contact now",
    ctaHref: "/contact",
    specialistCards: [
      {
        title: "Dedicated Same-Day Delivery",
        description:
          "A direct, dedicated vehicle service for urgent consignments that cannot be delayed.",
        icon: "zap",
      },
      {
        title: "Short-Notice Deliveries",
        description:
          "Rapid response courier support when you need immediate collection and transport.",
        icon: "alarm-clock",
      },
      {
        title: "Regular Deliveries (Special Rates)",
        description:
          "Cost-effective recurring delivery schedules tailored to your operations.",
        icon: "repeat",
      },
      {
        title: "Next Day Courier Delivery (UK)",
        description:
          "Nationwide next-day coverage with dependable handling and proof of delivery.",
        icon: "truck",
      },
    ] as SpecialistService[],
    gallery: [
      { src: "/images/atl_gallery_1.jpg", alt: "ATL gallery image 1" },
      { src: "/images/atl_gallery_2.jpg", alt: "ATL gallery image 2" },
      { src: "/images/atl_gallery_3.jpg", alt: "ATL gallery image 3" },
      { src: "/images/atl_gallery_4.jpg", alt: "ATL gallery image 4" },
      { src: "/images/atl_gallery_5.jpg", alt: "ATL gallery image 5" },
      { src: "/images/atl_gallery_6.jpg", alt: "ATL gallery image 6" },
    ] as ServiceGalleryItem[],
  },
  contact: {
    howItWork: {
      eyebrow: "HOW IT WORKS",
      heading: "Easy 1, 2, 3 Steps to Task",
      description:
        "Booking your ATL delivery is straightforward from start to finish. Share your shipment details, review your quote, and we handle collection and delivery with clear updates throughout.",
      placeholderNote: "Placeholder copy for client review.",
      steps: [
        { title: "Tell Us What You're Sending" },
        { title: "Get Your Quote" },
        { title: "We Collect & Deliver" },
      ] as ContactStep[],
    },
    quoteHeading: "Request A Quote",
    quoteDescription:
      "Complete the details below and our team will prepare a tailored quotation for your shipment.",
    personalDataLabel: "Personal Data",
    shipmentDataLabel: "Shipment Data",
    globalInfoHeading: "Global Information",
  },
} as const;
