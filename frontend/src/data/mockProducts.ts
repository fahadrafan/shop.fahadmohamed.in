import { Product } from '../types';

export const mockProducts: Product[] = [
  {
    id: "prod-1",
    name: "Keychron K8 Pro Mechanical Keyboard",
    category: "Keyboards",
    price: 8499,
    originalPrice: 9999,
    rating: 4.9,
    reviewsCount: 142,
    stock: 8,
    desc: "Wireless QMK/VIA custom mechanical keyboard engineered for peak typing ergonomics and programmer workflow. Features hot-swappable RGB Gateron G Pro switches and Mac/Windows layout switching.",
    features: [
      "QMK/VIA Open-source remapping support",
      "Hot-swappable socket for 3-pin & 5-pin switches",
      "Bluetooth 5.1 & Type-C wired connectivity",
      "Up to 300 hours battery life with backlighting off",
      "Sound-absorbing foam & thick pre-lubed stabilizers"
    ],
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80",
    isFeatured: true
  },
  {
    id: "prod-2",
    name: "Logitech MX Master 3S Performance Mouse",
    category: "Accessories",
    price: 9495,
    originalPrice: 10995,
    rating: 4.8,
    reviewsCount: 380,
    stock: 15,
    desc: "The iconic master mouse reimagined with Quiet Click switches and an 8,000 DPI track-on-glass optical sensor. Electromagnetic MagSpeed scrolling delivers pixel-grade precision.",
    features: [
      "8,000 DPI Darkfield sensor tracks on any surface including glass",
      "MagSpeed electromagnetic scrolling - 1,000 lines in 1 second",
      "90% quieter clicks compared to MX Master 3",
      "App-specific customizations via Logi Options+",
      "Connect up to 3 devices across macOS, Windows, and Linux"
    ],
    image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=800&q=80",
    isFeatured: true
  },
  {
    id: "prod-3",
    name: "Sony WH-1000XM5 Wireless ANC Headphones",
    category: "Audio",
    price: 26990,
    originalPrice: 34990,
    rating: 4.9,
    reviewsCount: 512,
    stock: 6,
    desc: "Industry-leading active noise canceling powered by two processors and 8 microphones. Specially designed 30mm carbon fiber driver unit delivers ultra-pure studio sound.",
    features: [
      "Integrated Processor V1 + HD Noise Cancelling Processor QN1",
      "Ultra-clear, noise-free calls with 4 beamforming microphones",
      "Up to 30-hour battery life with quick charging (3 min = 3 hrs)",
      "Speak-to-Chat automatically pauses playback when you converse",
      "Lightweight soft-fit leather headband for all-day comfort"
    ],
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
    isFeatured: true
  },
  {
    id: "prod-4",
    name: "Dell UltraSharp 27 4K USB-C Hub Monitor (U2723QE)",
    category: "Monitors",
    price: 54990,
    originalPrice: 62000,
    rating: 4.8,
    reviewsCount: 94,
    stock: 4,
    desc: "Brilliant 4K UHD monitor with groundbreaking IPS Black technology offering a 2000:1 contrast ratio. Single cable 90W USB-C power delivery, RJ45 Ethernet, and daisy chain capabilities.",
    features: [
      "IPS Black technology with 2000:1 contrast and 100% sRGB / 98% DCI-P3",
      "90W Power Delivery over USB-C for single-cable laptop docking",
      "Built-in RJ45 Ethernet port & USB 3.2 Gen2 10Gbps hub",
      "Auto KVM to switch control between two connected PCs seamlessly",
      "Height, tilt, swivel, and 90-degree pivot adjustable stand"
    ],
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80",
    isFeatured: true
  },
  {
    id: "prod-5",
    name: "Audio-Technica AT2020USB+ Cardioid Microphone",
    category: "Audio",
    price: 11490,
    originalPrice: 13990,
    rating: 4.7,
    reviewsCount: 185,
    stock: 10,
    desc: "Studio-quality USB condenser microphone equipped with a USB digital output. Perfect for podcasters, voice actors, home studio recording, and crystal-clear Zoom meetings.",
    features: [
      "High-output internal headphone amplifier with zero-latency monitoring",
      "A/D converter with 16-bit, 44.1/48 kHz sampling rate",
      "Cardioid polar pattern reduces pickup of unwanted side/rear sounds",
      "Mix control blends microphone signal and pre-recorded audio",
      "Pivoting stand mount and tripod desk stand included"
    ],
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "prod-6",
    name: "Twelve South Curve Matte Aluminum Riser",
    category: "Accessories",
    price: 4990,
    originalPrice: 5990,
    rating: 4.6,
    reviewsCount: 78,
    stock: 14,
    desc: "An elegant, one-piece flowing aluminum stand that elevates your MacBook or laptop 6.5 inches to ergonomic eye level, improving neck posture and cooling airflow.",
    features: [
      "Raises laptop screen 6.5 inches (16.5 cm) to eye level",
      "Unibody sculpted aluminum design with silicone grip pads",
      "Leaves 70% of laptop base exposed for maximum passive cooling",
      "Pairs seamlessly with full-size keyboard and mouse setups",
      "Compatible with all MacBooks and laptops from 11\" to 17\""
    ],
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "prod-7",
    name: "Custom Double-Sleeved Coiled Aviator USB-C Cable",
    category: "Keyboards",
    price: 1899,
    originalPrice: 2499,
    rating: 4.8,
    reviewsCount: 65,
    stock: 22,
    desc: "High-grade braided coiled cable with detachable 4-pin chrome aviator quick-release connector. Gold-plated USB-A to Type-C terminals with PET double-sleeving.",
    features: [
      "Detachable GX12 4-Pin Aviator connector in electroplated matte chrome",
      "Double-sleeved construction with Paracord and PET mesh",
      "Reverse coiled technology preventing reverse sagging over time",
      "Fast charging and synchronized high-speed keyboard data rate",
      "Total length: 1.5m straight run + 15cm tight coil"
    ],
    image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "prod-8",
    name: "BenQ ScreenBar Pro Auto-Dimming Monitor Light",
    category: "Lighting",
    price: 13990,
    originalPrice: 15990,
    rating: 4.9,
    reviewsCount: 110,
    stock: 7,
    desc: "Precision optical monitor light bar with patented asymmetrical optical design that illuminates only your desk surface without causing any screen reflection or glare.",
    features: [
      "Patented asymmetrical optical design prevents screen glare completely",
      "Built-in ambient light sensor auto-adjusts brightness to 500 Lux",
      "Ultrasonic motion sensor automatically turns light on upon approach",
      "Adjustable color temperature from warm 2700K to cool 6500K",
      "Patented counterweight clamp fits flat and curved monitors safely"
    ],
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "prod-9",
    name: "Herman Miller Embody Ergonomic Task Chair",
    category: "Ergonomics",
    price: 135000,
    originalPrice: 148000,
    rating: 4.9,
    reviewsCount: 47,
    stock: 3,
    desc: "Engineered in collaboration with physicians and biomechanics experts. The dynamic matrix of pixels automatically conforms to your spine's micromovements to reduce pressure points.",
    features: [
      "Pixelated Support distributes weight evenly for improved blood circulation",
      "Backfit adjustment mirrors spine's natural curve for neutral posture",
      "Multi-layered breathable textile keeps you cool during marathon coding",
      "Fully adjustable armrests (height, width, depth, and pivot)",
      "Backed by industry-standard 12-year manufacturer warranty"
    ],
    image: "https://images.unsplash.com/photo-1580481077195-c3a821a58875?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "prod-10",
    name: "Elgato Stream Deck MK.2 Production Console",
    category: "Accessories",
    price: 14499,
    originalPrice: 16999,
    rating: 4.8,
    reviewsCount: 220,
    stock: 11,
    desc: "15 customizable LCD keys to trigger instant actions, launch automation scripts, control audio sources, switch IDE profiles, and streamline your developer command center.",
    features: [
      "15 tactile LCD keys with customizable icons and instant visual feedback",
      "One-touch actions: trigger Git commands, Docker scripts, or app launches",
      "Detachable 45-degree angle desktop stand & interchangeable faceplate",
      "Nested folders to store unlimited configurations and hotkeys",
      "Native integrations with VS Code, OBS, Twitch, Spotify, and GitHub"
    ],
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "prod-11",
    name: "CalDigit TS4 Thunderbolt 4 18-Port Docking Station",
    category: "Accessories",
    price: 36990,
    originalPrice: 42000,
    rating: 4.9,
    reviewsCount: 88,
    stock: 5,
    desc: "The ultimate 18-port connectivity powerhouse for workstation setups. Delivers up to 98W laptop host charging, 2.5GbE LAN, UHS-II SD cards, and dual 6K 60Hz display support.",
    features: [
      "18 connectivity ports including 3x Thunderbolt 4 and 5x USB-A 3.2",
      "98W continuous power delivery to host laptops",
      "2.5 Gigabit Ethernet port for high-speed local network transfer",
      "Single 8K @ 60Hz or Dual 6K @ 60Hz monitor output",
      "Front-facing 20W USB-C PD port for fast smartphone/tablet charging"
    ],
    image: "https://images.unsplash.com/photo-1544652478-6653e09f18a2?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "prod-12",
    name: "Autonomous SmartDesk Pro Motorized Standing Desk",
    category: "Ergonomics",
    price: 48990,
    originalPrice: 55000,
    rating: 4.7,
    reviewsCount: 63,
    stock: 4,
    desc: "Dual-motor electric standing desk with heavy-duty solid steel frame. Programmable memory keypad with 4 height presets for seamless transitions between sitting and standing.",
    features: [
      "Dual electric motors lift up to 140 kg smoothly at 40 mm/sec",
      "Programmable keypad with 4 memory height settings (66 cm to 132 cm)",
      "Commercial-grade anti-scratch high-density warp-proof desktop",
      "Whisper-quiet operation (<45 dB sound level under load)",
      "Integrated under-desk cable management channel"
    ],
    image: "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=800&q=80"
  }
];

export const CATEGORIES = [
  'All',
  'Keyboards',
  'Audio',
  'Accessories',
  'Monitors',
  'Lighting',
  'Ergonomics'
] as const;
