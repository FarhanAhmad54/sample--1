"use client";

import { useState, useEffect, useRef, type FormEvent } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  Phone,
  MapPin,
  Clock,
  Facebook,
  Instagram,
  Twitter,
  Mail,
  ChevronDown,
  Star,
  UtensilsCrossed,
  Wine,
  Users,
  CalendarDays,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";

/* ─── Menu Data ─── */
const menuData = {
  starters: [
    {
      name: "Bruschetta Classica",
      description:
        "Toasted ciabatta topped with vine-ripened tomatoes, fresh basil, garlic, and extra virgin olive oil",
      price: "$12",
    },
    {
      name: "Carpaccio di Manzo",
      description:
        "Thinly sliced raw beef tenderloin with arugula, capers, shaved Parmigiano-Reggiano, and lemon dressing",
      price: "$16",
    },
    {
      name: "Burrata con Prosciutto",
      description:
        "Creamy burrata cheese served with aged prosciutto di Parma, roasted peppers, and balsamic glaze",
      price: "$18",
    },
    {
      name: "Calamari Fritti",
      description:
        "Lightly battered and fried squid rings served with zesty marinara sauce and lemon wedges",
      price: "$14",
    },
  ],
  pasta: [
    {
      name: "Tagliatelle al Rag\u00f9",
      description:
        "Handmade egg tagliatelle with slow-cooked Bolognese sauce, finished with Parmigiano-Reggiano",
      price: "$22",
    },
    {
      name: "Spaghetti alle Vongole",
      description:
        "Al dente spaghetti with fresh clams, white wine, garlic, chili flakes, and Italian parsley",
      price: "$24",
    },
    {
      name: "Pappardelle al Tartufo",
      description:
        "Wide ribbon pasta in a creamy truffle sauce with wild mushrooms and shaved black truffle",
      price: "$28",
    },
    {
      name: "Ravioli di Ricotta",
      description:
        "Handmade ravioli filled with ricotta and spinach in a sage-brown butter sauce with toasted pine nuts",
      price: "$21",
    },
  ],
  pizza: [
    {
      name: "Margherita DOP",
      description:
        "San Marzano tomatoes, buffalo mozzarella, fresh basil, and extra virgin olive oil on our signature dough",
      price: "$18",
    },
    {
      name: "Quattro Formaggi",
      description:
        "Mozzarella, Gorgonzola, Fontina, and Parmigiano-Reggiano with a drizzle of honey and walnuts",
      price: "$20",
    },
    {
      name: "Diavola",
      description:
        "Spicy salami, roasted red peppers, mozzarella, chili oil, and fresh oregano on a crispy crust",
      price: "$19",
    },
    {
      name: "Prosciutto e Rucola",
      description:
        "Prosciutto di Parma, wild arugula, shaved Parmigiano, and a balsamic reduction on white base",
      price: "$21",
    },
  ],
  desserts: [
    {
      name: "Tiramis\u00f9 della Casa",
      description:
        "Our legendary recipe with espresso-soaked ladyfingers, mascarpone cream, and cocoa powder",
      price: "$14",
    },
    {
      name: "Panna Cotta alla Vaniglia",
      description:
        "Silky vanilla bean panna cotta served with a vibrant mixed berry compote and fresh mint",
      price: "$12",
    },
    {
      name: "Cannoli Siciliani",
      description:
        "Crispy pastry shells filled with sweet ricotta, chocolate chips, candied orange peel, and pistachios",
      price: "$13",
    },
    {
      name: "Affogato al Caff\u00e8",
      description:
        "Creamy vanilla gelato drowned in a shot of hot espresso, served with an amaretti cookie",
      price: "$10",
    },
  ],
};

/* ─── Gallery Images ─── */
const galleryImages = [
  { src: "https://picsum.photos/seed/pasta-dish/600/400", alt: "Handmade pasta dishes" },
  { src: "https://picsum.photos/seed/wood-pizza/600/400", alt: "Wood-fired pizza" },
  { src: "https://picsum.photos/seed/italian-wine/600/400", alt: "Italian wine selection" },
  { src: "https://picsum.photos/seed/dessert-tiramisu/600/400", alt: "Classic tiramisu" },
  { src: "https://picsum.photos/seed/restaurant-interior/600/400", alt: "Cozy restaurant interior" },
  { src: "https://picsum.photos/seed/fresh-salad/600/400", alt: "Fresh Italian salad" },
];

/* ─── Animated Section Wrapper ─── */
function AnimatedSection({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.7, ease: "easeOut", delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ─── Section Heading ─── */
function SectionHeading({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="text-center mb-16">
      <p className="text-gold font-medium tracking-[0.3em] uppercase text-sm mb-3">
        {subtitle}
      </p>
      <h2 className="text-4xl md:text-5xl font-serif font-bold text-dark-green mb-6">
        {title}
      </h2>
      <div className="divider-ornament max-w-xs mx-auto">
        <Star className="text-gold fill-gold w-5 h-5 shrink-0" />
      </div>
    </div>
  );
}

/* ─── Menu Card ─── */
function MenuItem({ item, index }: { item: { name: string; description: string; price: string }; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group flex flex-col md:flex-row md:items-start gap-2 md:gap-6 p-6 rounded-xl hover:bg-white/60 transition-colors duration-300"
    >
      <div className="flex-1">
        <div className="flex items-baseline gap-3 mb-2">
          <h3 className="text-xl font-serif font-semibold text-dark-green group-hover:text-gold-dark transition-colors">
            {item.name}
          </h3>
        </div>
        <p className="text-muted-foreground leading-relaxed text-sm">{item.description}</p>
      </div>
      <div className="shrink-0 self-start md:self-center">
        <span className="text-2xl font-serif font-bold text-gold">{item.price}</span>
      </div>
      <div className="hidden md:block flex-0 w-full border-b border-dashed border-gold/30 mt-2" />
    </motion.div>
  );
}

/* ─── Main Page ─── */
export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    date: "",
    time: "",
    guests: "",
  });
  const { toast } = useToast();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Menu", href: "#menu" },
    { label: "Gallery", href: "#gallery" },
    { label: "Reservations", href: "#reservation" },
    { label: "Contact", href: "#contact" },
  ];

  const handleReservationSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.date || !formData.time || !formData.guests) {
      toast({
        title: "Please fill in all fields",
        description: "All reservation details are required.",
        variant: "destructive",
      });
      return;
    }
    toast({
      title: "Reservation Confirmed!",
      description: `Thank you, ${formData.name}! We've reserved a table for ${formData.guests} on ${formData.date} at ${formData.time}.`,
    });
    setFormData({ name: "", phone: "", date: "", time: "", guests: "" });
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* ─── Sticky Header ─── */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-dark-green/95 backdrop-blur-md shadow-lg py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-3 group">
            <UtensilsCrossed
              className={`w-7 h-7 transition-colors duration-300 ${
                scrolled ? "text-gold" : "text-gold"
              }`}
            />
            <div>
              <h1
                className={`font-serif font-bold text-xl leading-tight transition-colors duration-300 ${
                  scrolled ? "text-cream" : "text-cream"
                }`}
              >
                La Tavola
              </h1>
              <p
                className={`text-[10px] tracking-[0.25em] uppercase transition-colors duration-300 ${
                  scrolled ? "text-gold-light" : "text-gold-light/80"
                }`}
              >
                Italian Kitchen
              </p>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-cream/80 hover:text-gold text-sm font-medium tracking-wide transition-colors duration-300 relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-gold after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden text-cream p-2"
            aria-label="Toggle menu"
          >
            <div className="flex flex-col gap-1.5 w-6">
              <span
                className={`h-0.5 bg-cream rounded transition-all duration-300 ${
                  mobileMenuOpen ? "rotate-45 translate-y-2" : ""
                }`}
              />
              <span
                className={`h-0.5 bg-cream rounded transition-all duration-300 ${
                  mobileMenuOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`h-0.5 bg-cream rounded transition-all duration-300 ${
                  mobileMenuOpen ? "-rotate-45 -translate-y-2" : ""
                }`}
              />
            </div>
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden bg-dark-green/98 backdrop-blur-md border-t border-gold/20 overflow-hidden"
            >
              <nav className="max-w-7xl mx-auto px-4 py-6 flex flex-col gap-4">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-cream/80 hover:text-gold text-base font-medium tracking-wide transition-colors py-2 border-b border-gold/10"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="flex-1">
        {/* ─── Hero Section ─── */}
        <section
          id="home"
          className="relative min-h-screen flex items-center justify-center overflow-hidden"
        >
          {/* Background Image */}
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: "url('https://picsum.photos/seed/italian-rest/1920/1080')",
            }}
          />
          <div className="hero-overlay absolute inset-0" />

          {/* Decorative Elements */}
          <div className="absolute top-20 left-10 w-32 h-32 border border-gold/20 rounded-full hidden lg:block" />
          <div className="absolute bottom-20 right-10 w-48 h-48 border border-gold/10 rounded-full hidden lg:block" />

          {/* Content */}
          <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <p className="text-gold tracking-[0.4em] uppercase text-xs sm:text-sm mb-6 font-medium">
                Welcome to
              </p>
              <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-serif font-bold text-cream mb-6 leading-tight">
                La Tavola
              </h1>
              <div className="divider-ornament max-w-[200px] mx-auto mb-6">
                <Star className="text-gold fill-gold w-4 h-4 shrink-0" />
              </div>
              <p className="text-cream/80 text-lg sm:text-xl md:text-2xl font-light leading-relaxed mb-10 max-w-2xl mx-auto">
                Where every meal is a celebration of authentic Italian flavors,
                time-honored traditions, and the joy of gathering around the table.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  asChild
                  size="lg"
                  className="bg-gold hover:bg-gold-dark text-dark-green font-semibold px-10 py-6 text-base rounded-none transition-all duration-300 hover:shadow-lg hover:shadow-gold/20"
                >
                  <a href="#menu">View Our Menu</a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="border-gold/60 text-gold hover:bg-gold/10 px-10 py-6 text-base rounded-none transition-all duration-300"
                >
                  <a href="#reservation">Reserve a Table</a>
                </Button>
              </div>
            </motion.div>

            {/* Scroll Indicator */}
            <motion.div
              className="absolute bottom-10 left-1/2 -translate-x-1/2"
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              <ChevronDown className="w-8 h-8 text-gold/60" />
            </motion.div>
          </div>
        </section>

        {/* ─── About Section ─── */}
        <section id="about" className="py-24 md:py-32 bg-warm-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
              {/* Image */}
              <AnimatedSection>
                <div className="relative">
                  <div className="rounded-lg overflow-hidden shadow-2xl">
                    <img
                      src="https://picsum.photos/seed/italian-chef/700/500"
                      alt="Our chef preparing authentic Italian cuisine"
                      className="w-full h-[400px] md:h-[500px] object-cover"
                    />
                  </div>
                  {/* Decorative Frame */}
                  <div className="absolute -top-4 -left-4 w-24 h-24 border-t-4 border-l-4 border-gold/50 rounded-tl-lg hidden md:block" />
                  <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-4 border-r-4 border-gold/50 rounded-br-lg hidden md:block" />
                  {/* Experience Badge */}
                  <div className="absolute -bottom-6 -right-6 md:bottom-8 md:-right-8 bg-dark-green text-cream p-6 rounded-lg shadow-xl hidden md:block">
                    <p className="text-4xl font-serif font-bold text-gold">25+</p>
                    <p className="text-xs tracking-widest uppercase mt-1">Years of Excellence</p>
                  </div>
                </div>
              </AnimatedSection>

              {/* Story */}
              <AnimatedSection delay={0.2}>
                <div>
                  <p className="text-gold font-medium tracking-[0.3em] uppercase text-sm mb-3">
                    Our Story
                  </p>
                  <h2 className="text-4xl md:text-5xl font-serif font-bold text-dark-green mb-8 leading-tight">
                    A Tradition of Authentic Italian Cooking
                  </h2>
                  <div className="space-y-5 text-muted-foreground leading-relaxed">
                    <p>
                      Founded in 1999 by Chef Marco Rossi, La Tavola was born from a simple
                      dream: to bring the soul-warming flavors of rural Italy to our
                      neighborhood. Growing up in a small village in Tuscany, Chef Marco learned
                      the art of Italian cooking at his grandmother&apos;s side, where every meal
                      was prepared with love, patience, and the freshest ingredients from the
                      family garden.
                    </p>
                    <p>
                      Today, we carry forward that same philosophy. Our kitchen team handcrafts
                      each dish from scratch daily, using imported Italian staples and locally
                      sourced seasonal produce. From our slow-simmered ragù that takes eight
                      hours to prepare, to our signature pizza dough that ferments for 72 hours,
                      every detail reflects our unwavering commitment to authenticity and quality.
                    </p>
                    <p>
                      At La Tavola, a meal is more than food on a plate &mdash; it is a
                      celebration of family, friendship, and the timeless Italian tradition of
                      bringing people together around a beautifully set table. Whether you are
                      joining us for a romantic dinner, a family celebration, or a casual evening
                      with friends, we promise you an experience that will linger in your memory
                      long after the last bite.
                    </p>
                  </div>
                  <div className="flex items-center gap-8 mt-10 pt-10 border-t border-gold/20">
                    <div className="text-center">
                      <Wine className="w-6 h-6 text-gold mx-auto mb-2" />
                      <p className="text-2xl font-serif font-bold text-dark-green">150+</p>
                      <p className="text-xs text-muted-foreground tracking-wide uppercase">Wine Labels</p>
                    </div>
                    <div className="text-center">
                      <UtensilsCrossed className="w-6 h-6 text-gold mx-auto mb-2" />
                      <p className="text-2xl font-serif font-bold text-dark-green">40+</p>
                      <p className="text-xs text-muted-foreground tracking-wide uppercase">Signature Dishes</p>
                    </div>
                    <div className="text-center">
                      <Users className="w-6 h-6 text-gold mx-auto mb-2" />
                      <p className="text-2xl font-serif font-bold text-dark-green">50K+</p>
                      <p className="text-xs text-muted-foreground tracking-wide uppercase">Happy Guests</p>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </section>

        {/* ─── Menu Section ─── */}
        <section id="menu" className="py-24 md:py-32 bg-cream">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <SectionHeading title="Our Menu" subtitle="Curated with Passion" />
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <Tabs defaultValue="starters" className="max-w-4xl mx-auto">
                <TabsList className="w-full grid grid-cols-2 md:grid-cols-4 bg-dark-green/5 h-auto p-1 rounded-none mb-10">
                  {[
                    { value: "starters", label: "Starters" },
                    { value: "pasta", label: "Pasta" },
                    { value: "pizza", label: "Pizza" },
                    { value: "desserts", label: "Desserts" },
                  ].map((tab) => (
                    <TabsTrigger
                      key={tab.value}
                      value={tab.value}
                      className="data-[state=active]:bg-dark-green data-[state=active]:text-cream rounded-none py-3 text-sm font-medium tracking-wide uppercase text-dark-green/70 hover:text-dark-green transition-colors"
                    >
                      {tab.label}
                    </TabsTrigger>
                  ))}
                </TabsList>

                {(
                  Object.entries(menuData) as [
                    keyof typeof menuData,
                    (typeof menuData)[keyof typeof menuData],
                  ][]
                ).map(([category, items]) => (
                  <TabsContent key={category} value={category}>
                    <div className="bg-warm-white rounded-xl shadow-sm border border-gold/10 overflow-hidden">
                      {items.map((item, idx) => (
                        <MenuItem key={item.name} item={item} index={idx} />
                      ))}
                    </div>
                  </TabsContent>
                ))}
              </Tabs>
            </AnimatedSection>
          </div>
        </section>

        {/* ─── Gallery Section ─── */}
        <section id="gallery" className="py-24 md:py-32 bg-dark-green">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <div className="text-center mb-16">
                <p className="text-gold font-medium tracking-[0.3em] uppercase text-sm mb-3">
                  Visual Journey
                </p>
                <h2 className="text-4xl md:text-5xl font-serif font-bold text-cream mb-6">
                  Our Gallery
                </h2>
                <div className="divider-ornament max-w-xs mx-auto">
                  <Star className="text-gold fill-gold w-5 h-5 shrink-0" />
                </div>
              </div>
            </AnimatedSection>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {galleryImages.map((img, idx) => (
                <AnimatedSection key={img.src} delay={idx * 0.1}>
                  <div className="gallery-item group cursor-pointer">
                    <div className="relative">
                      <img
                        src={img.src}
                        alt={img.alt}
                        className="w-full h-64 sm:h-72 object-cover"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-dark-green/0 group-hover:bg-dark-green/40 transition-colors duration-500 flex items-center justify-center">
                        <motion.p
                          initial={{ opacity: 0, y: 10 }}
                          whileHover={{ opacity: 1, y: 0 }}
                          className="text-cream font-serif text-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                        >
                          {img.alt}
                        </motion.p>
                      </div>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* ─── Reservation Section ─── */}
        <section id="reservation" className="py-24 md:py-32 bg-warm-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
              {/* Left: Info */}
              <AnimatedSection>
                <div>
                  <p className="text-gold font-medium tracking-[0.3em] uppercase text-sm mb-3">
                    Book Your Table
                  </p>
                  <h2 className="text-4xl md:text-5xl font-serif font-bold text-dark-green mb-8 leading-tight">
                    Make a Reservation
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-8">
                    Join us for an unforgettable dining experience. Whether it is an intimate
                    dinner for two or a celebration with family and friends, we would be honored
                    to welcome you to our table. For parties larger than eight, please call us
                    directly so we can arrange the perfect setting for your group.
                  </p>
                  <div className="space-y-5">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-gold/10 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                        <Clock className="w-5 h-5 text-gold" />
                      </div>
                      <div>
                        <h3 className="font-serif font-semibold text-dark-green mb-1">Opening Hours</h3>
                        <p className="text-sm text-muted-foreground">
                          Monday &ndash; Thursday: 11:30 AM &ndash; 10:00 PM
                        </p>
                        <p className="text-sm text-muted-foreground">
                          Friday &ndash; Saturday: 11:30 AM &ndash; 11:00 PM
                        </p>
                        <p className="text-sm text-muted-foreground">Sunday: 12:00 PM &ndash; 9:00 PM</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-gold/10 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                        <Phone className="w-5 h-5 text-gold" />
                      </div>
                      <div>
                        <h3 className="font-serif font-semibold text-dark-green mb-1">Call Us Directly</h3>
                        <p className="text-sm text-muted-foreground">(555) 234-5678</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          For parties of 8 or more, please call ahead
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </AnimatedSection>

              {/* Right: Form */}
              <AnimatedSection delay={0.2}>
                <form
                  onSubmit={handleReservationSubmit}
                  className="bg-cream p-8 md:p-10 rounded-xl shadow-lg border border-gold/10"
                >
                  <h3 className="text-2xl font-serif font-bold text-dark-green mb-8 text-center">
                    Reserve Your Table
                  </h3>
                  <div className="space-y-5">
                    <div>
                      <Label htmlFor="name" className="text-dark-green font-medium mb-2 block">
                        Full Name
                      </Label>
                      <Input
                        id="name"
                        type="text"
                        placeholder="e.g. John Smith"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData((prev) => ({ ...prev, name: e.target.value }))
                        }
                        className="bg-warm-white border-gold/30 rounded-none focus:border-gold"
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone" className="text-dark-green font-medium mb-2 block">
                        Phone Number
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="e.g. (555) 123-4567"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData((prev) => ({ ...prev, phone: e.target.value }))
                        }
                        className="bg-warm-white border-gold/30 rounded-none focus:border-gold"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="date" className="text-dark-green font-medium mb-2 block">
                          Date
                        </Label>
                        <Input
                          id="date"
                          type="date"
                          value={formData.date}
                          onChange={(e) =>
                            setFormData((prev) => ({ ...prev, date: e.target.value }))
                          }
                          className="bg-warm-white border-gold/30 rounded-none focus:border-gold"
                        />
                      </div>
                      <div>
                        <Label htmlFor="time" className="text-dark-green font-medium mb-2 block">
                          Time
                        </Label>
                        <Input
                          id="time"
                          type="time"
                          value={formData.time}
                          onChange={(e) =>
                            setFormData((prev) => ({ ...prev, time: e.target.value }))
                          }
                          className="bg-warm-white border-gold/30 rounded-none focus:border-gold"
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="guests" className="text-dark-green font-medium mb-2 block">
                        Number of Guests
                      </Label>
                      <select
                        id="guests"
                        value={formData.guests}
                        onChange={(e) =>
                          setFormData((prev) => ({ ...prev, guests: e.target.value }))
                        }
                        className="w-full h-10 bg-warm-white border border-gold/30 rounded-none px-3 text-sm text-dark-green focus:border-gold focus:ring-0 appearance-none cursor-pointer"
                      >
                        <option value="">Select guests</option>
                        {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                          <option key={n} value={n}>
                            {n} {n === 1 ? "Guest" : "Guests"}
                          </option>
                        ))}
                        <option value="8+">8+ (Please call)</option>
                      </select>
                    </div>
                    <Button
                      type="submit"
                      className="w-full bg-dark-green hover:bg-dark-green-light text-cream py-6 text-base font-semibold rounded-none transition-all duration-300 mt-2"
                    >
                      <CalendarDays className="w-4 h-4 mr-2" />
                      Confirm Reservation
                    </Button>
                  </div>
                </form>
              </AnimatedSection>
            </div>
          </div>
        </section>

        {/* ─── Contact Section ─── */}
        <section id="contact" className="py-24 md:py-32 bg-cream">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <SectionHeading title="Find Us" subtitle="Visit Us Today" />
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                {/* Address */}
                <div className="text-center p-8 bg-warm-white rounded-xl border border-gold/10 hover:shadow-lg transition-shadow duration-300 group">
                  <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-5 group-hover:bg-gold/20 transition-colors duration-300">
                    <MapPin className="w-7 h-7 text-gold" />
                  </div>
                  <h3 className="font-serif font-bold text-xl text-dark-green mb-3">
                    Our Address
                  </h3>
                  <p className="text-muted-foreground leading-relaxed text-sm">
                    742 Evergreen Terrace
                    <br />
                    Little Italy District
                    <br />
                    New York, NY 10013
                  </p>
                </div>

                {/* Phone */}
                <div className="text-center p-8 bg-warm-white rounded-xl border border-gold/10 hover:shadow-lg transition-shadow duration-300 group">
                  <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-5 group-hover:bg-gold/20 transition-colors duration-300">
                    <Phone className="w-7 h-7 text-gold" />
                  </div>
                  <h3 className="font-serif font-bold text-xl text-dark-green mb-3">
                    Call Us
                  </h3>
                  <p className="text-muted-foreground leading-relaxed text-sm">
                    <a
                      href="tel:+15552345678"
                      className="hover:text-gold-dark transition-colors"
                    >
                      (555) 234-5678
                    </a>
                    <br />
                    <a
                      href="mailto:info@latavola.com"
                      className="hover:text-gold-dark transition-colors"
                    >
                      info@latavola.com
                    </a>
                  </p>
                </div>

                {/* Hours */}
                <div className="text-center p-8 bg-warm-white rounded-xl border border-gold/10 hover:shadow-lg transition-shadow duration-300 group">
                  <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-5 group-hover:bg-gold/20 transition-colors duration-300">
                    <Clock className="w-7 h-7 text-gold" />
                  </div>
                  <h3 className="font-serif font-bold text-xl text-dark-green mb-3">
                    Hours
                  </h3>
                  <div className="text-muted-foreground text-sm space-y-1">
                    <p>
                      <span className="font-medium text-dark-green/80">Mon &ndash; Thu:</span>{" "}
                      11:30 AM &ndash; 10 PM
                    </p>
                    <p>
                      <span className="font-medium text-dark-green/80">Fri &ndash; Sat:</span>{" "}
                      11:30 AM &ndash; 11 PM
                    </p>
                    <p>
                      <span className="font-medium text-dark-green/80">Sunday:</span> 12 PM &ndash;
                      9 PM
                    </p>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            {/* Map Placeholder */}
            <AnimatedSection delay={0.3}>
              <div className="mt-16 max-w-4xl mx-auto rounded-xl overflow-hidden shadow-lg border border-gold/10">
                <div className="relative h-72 bg-dark-green/5 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-10 h-10 text-gold mx-auto mb-3" />
                    <p className="font-serif text-lg text-dark-green font-semibold">
                      742 Evergreen Terrace, Little Italy, NY
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">
                      Interactive map coming soon
                    </p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>
      </main>

      {/* ─── Footer ─── */}
      <footer className="bg-dark-green text-cream">
        {/* Main Footer */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
            {/* Brand */}
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-5">
                <UtensilsCrossed className="w-7 h-7 text-gold" />
                <div>
                  <h3 className="font-serif font-bold text-2xl">La Tavola</h3>
                  <p className="text-[10px] tracking-[0.25em] uppercase text-gold-light">
                    Italian Kitchen
                  </p>
                </div>
              </div>
              <p className="text-cream/60 leading-relaxed max-w-sm mb-6">
                Serving authentic Italian cuisine since 1999. Every dish is a tribute to the
                rich culinary heritage of Italy, crafted with love and the finest ingredients.
              </p>
              {/* Social Links */}
              <div className="flex gap-3">
                {[
                  { icon: Facebook, label: "Facebook" },
                  { icon: Instagram, label: "Instagram" },
                  { icon: Twitter, label: "Twitter" },
                  { icon: Mail, label: "Email" },
                ].map(({ icon: Icon, label }) => (
                  <a
                    key={label}
                    href="#"
                    aria-label={label}
                    className="w-10 h-10 border border-cream/20 rounded-full flex items-center justify-center text-cream/60 hover:text-gold hover:border-gold transition-all duration-300"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-serif font-semibold text-lg mb-5 text-gold">
                Quick Links
              </h4>
              <nav className="space-y-3">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="block text-cream/60 hover:text-gold text-sm transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>

            {/* Newsletter */}
            <div>
              <h4 className="font-serif font-semibold text-lg mb-5 text-gold">
                Stay Connected
              </h4>
              <p className="text-cream/60 text-sm mb-4 leading-relaxed">
                Subscribe to receive updates on special events, seasonal menus, and exclusive
                offers.
              </p>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 bg-cream/10 border border-cream/20 text-cream placeholder:text-cream/40 px-4 py-2 text-sm rounded-l-md focus:outline-none focus:border-gold"
                />
                <button className="bg-gold text-dark-green px-4 py-2 text-sm font-semibold rounded-r-md hover:bg-gold-light transition-colors duration-300">
                  Join
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-cream/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-cream/40 text-xs">
              &copy; {new Date().getFullYear()} La Tavola Italian Kitchen. All rights reserved.
            </p>
            <p className="text-cream/40 text-xs">
              Crafted with passion &bull; Authentic Italian flavors
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
