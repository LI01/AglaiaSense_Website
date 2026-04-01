export const siteConfig = {
  name: "AglaiaSense",
  tagline: "Seeing Beyond with AI Precision",
  description:
    "We develop advanced visual sensing solutions powered by Embedded Edge AI technology.",
  mission: "Enhancing AI Sensing for a Better World.",
  missionDescription:
    "We strive to enhance well-being, fostering thriving and flourishing individuals and communities.",
  address: "910 Auburn Ct, Fremont, CA 94538, USA",
  phone: "+1 (408) 263-0988",
  salesEmail: "sales@aglaiasense.com",
  supportEmail: "support@aglaiasense.com",
  hours: "Mon–Fri 09:00 am – 06:00 pm",
};

export const valueProps = [
  {
    title: "High-Performance",
    description:
      "Delivers high-quality imaging, accurate detection, and precise quantitative analytics.",
  },
  {
    title: "Versatile",
    description:
      "Built on common platforms with best-in-class AI sensors and reliable system architecture.",
  },
  {
    title: "Specialized Solution",
    description:
      "Equipped with proprietary Edge-AI algorithms tailored for specialized applications.",
  },
  {
    title: "Ease of Use",
    description:
      "Plug-and-play, scalable, and easy to maintain for seamless integration.",
  },
];

export const products = {
  gs500: {
    slug: "gs500",
    name: "GS500 AI Sensing System",
    tagline:
      "High-performance intelligent system, ideal for smart city applications and similar use cases.",
    heroImage: "/images/gs500-hero.png",
    features: [
      "4K High-Quality Imaging — Equipped with Sony AI Sensor IMX500",
      "Accurate Recognition — Powered by proprietary Edge-AI algorithms for high performance",
      "Complex Quantitative Analytics — Features a pre-trained Edge-AI algorithm",
      "Multi-Task Support — Easily switch between tasks",
      "Low Energy Consumption — Eco-friendly and budget-conscious",
      "Ease of Use — Plug-and-play functionality, cloud remote, and broad compatibility",
      "Deployment and Integration Friendly — Simple to deploy and integrate with third-party systems",
    ],
    specs: {
      "Use Environment": "Indoor / Outdoor",
      "Max Frame Rate": "30fps @ 4K",
      "Video Streaming": "Format: JPEG, Resolution: 3840 × 2160",
      "ISP + AI Processing": "Supported",
      Transmission: "WiFi / Ethernet Supported, LTE Optional",
      "Power Consumption": "~5W (average)",
      "Camera Options": "Dual / Single",
      "Field of View": "120H / 90H / 42H",
      "IP Rating": "IP66",
      Housing: "Aluminum alloy",
    },
    applications: [
      "Smart City — Traffic Management",
      "Dynamic Lighting Control",
      "Parking Management",
      "Crowd Management",
      "Industrial Automation",
    ],
  },
  ms500: {
    slug: "ms500",
    name: "MS500-HXXX-EP Series",
    tagline:
      "Cost-effective, ultra-low power Edge AI vision sensor with integrated cloud management.",
    heroImage: "/images/ms500-hero.png",
    features: [
      "High-performance MCU + Sony intelligent vision sensor",
      "~2W average power consumption (ultra-low)",
      "30fps @ 1080P, indoor/outdoor rated (IP66)",
      "WiFi, Ethernet, and LTE connectivity options",
      "Integrated cloud management + built-in web server",
      "POE (48V) or 12–24 VDC power supply",
      "Lightweight ~0.5 KG, ABS housing",
      "Operating temperature: -20°C to +65°C",
    ],
    specs: {
      "Use Environment": "Indoor / Outdoor",
      "Max Frame Rate": "30fps @ 1080P",
      "Video Streaming": "Format: JPEG, Resolution: 1920 × 1080",
      "ISP + AI Processing": "Supported",
      Transmission: "WiFi / Ethernet, LTE (2G/3G/4G) optional",
      "Power Consumption": "~2W (average)",
      "Power Supply": "12–24 VDC, or POE (48V)",
      Weight: "~0.5 KG",
      Housing: "ABS",
      "IP Rating": "IP66",
      "Operating Temp": "-20°C to +65°C",
      Certification: "FCC",
    },
    variants: [
      { model: "MS500-H120-EP", fov: "120°", ip: "IP66" },
      { model: "MS500-H090-EP", fov: "90°", ip: "IP66" },
      { model: "MS500-H042-EP", fov: "42°", ip: "IP66" },
    ],
    aiFunctions: [
      "Vehicle Counting & Detection",
      "Pedestrian Counting & Detection",
      "License Plate Recognition",
      "Custom AI Models Supported",
    ],
    applications: [
      "Smart Cities / Buildings",
      "Traffic Counting",
      "License Plate Recognition",
      "Parking Occupancy",
      "Dynamic Lighting Control",
      "Industrial Automation",
    ],
  },
};

export const aboutValues = [
  {
    title: "Professionalism",
    description: "Strong understanding of industry standards and best practices.",
  },
  {
    title: "Global Perspective",
    description: "Addressing topics with a holistic approach.",
  },
  {
    title: "Practicality",
    description:
      "Straightforward, results-driven, and tested in real-world scenarios.",
  },
];
