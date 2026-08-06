import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FadeIn } from './FadeIn';
import { 
  Zap, ArrowRight, Factory, Building2, Sun, Wind, 
  Wrench, PenTool, Truck, HardHat, Cable, Settings, 
  MapPin, Mail, Phone, Check, Droplets, Battery 
} from 'lucide-react';

const ParallaxImage = ({ src, alt, className }: { src: string, alt: string, className?: string }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.img 
        src={src} 
        alt={alt} 
        className="w-full h-full object-cover scale-110" 
        style={{ y }} 
      />
    </div>
  );
};

export const Sections = () => {
  return (
    <div className="bg-white dark:bg-black text-black dark:text-white w-full transition-colors duration-500">
      {/* About Section */}
      <section className="py-24 lg:py-32 bg-zinc-50 dark:bg-zinc-950 border-t border-black/10 dark:border-white/10 transition-colors duration-500" id="about">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <FadeIn>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold mb-6 text-black dark:text-white transition-colors duration-500">
                  55+ Years of Industry Experience.
                </h2>
                <div className="w-16 h-1 bg-black dark:bg-white mb-8 transition-colors duration-500"></div>
                <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed transition-colors duration-500">
                  Panaskar Energy stands at the vanguard of heavy electrical infrastructure. We are the silent engine behind power grids, industrial manufacturing facilities, and renewable energy sectors worldwide.
                </p>
                <p className="text-base text-gray-600 dark:text-gray-400 mb-8 leading-relaxed transition-colors duration-500">
                  Our approach bridges deep engineering heritage with modern operational scale. We manage the entire lifecycle of complex power projects from initial procurement and design to high-voltage installation and ongoing maintenance. We don't just build grids; we architect the backbone of modern industry.
                </p>
                <div className="grid grid-cols-2 gap-8 border-t border-black/10 dark:border-white/10 pt-8 transition-colors duration-500">
                  <div>
                    <p className="text-3xl font-semibold text-black dark:text-white transition-colors duration-500">115MW+</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400 uppercase mt-2 tracking-wider transition-colors duration-500">Installed Capacity</p>
                  </div>
                  <div>
                    <p className="text-3xl font-semibold text-black dark:text-white transition-colors duration-500">27+</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400 uppercase mt-2 tracking-wider transition-colors duration-500">Active Projects</p>
                  </div>
                </div>
              </FadeIn>
            </div>
            <FadeIn delay={0.2} className="relative h-[600px] rounded-xl">
              <div className="absolute inset-0 bg-black/5 dark:bg-white/5 translate-x-4 translate-y-4 rounded-xl border border-black/10 dark:border-white/10 transition-colors duration-500"></div>
              <ParallaxImage 
                src="https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=1200&q=80"
                alt="Renewable Energy and Zero Carbon"
                className="absolute inset-0 w-full h-full rounded-xl z-10"
              />
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 lg:py-32 bg-white dark:bg-black transition-colors duration-500" id="services">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
          <FadeIn className="mb-20 text-center max-w-3xl mx-auto">
            <span className="text-sm text-gray-600 dark:text-gray-400 uppercase tracking-widest mb-3 block transition-colors duration-500">Core Offerings</span>
            <h2 className="text-3xl md:text-5xl font-semibold text-black dark:text-white transition-colors duration-500">Integrated Solutions</h2>
          </FadeIn>

          <div className="space-y-32">
            {/* 1. Solar Energy Solutions */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <FadeIn className="lg:col-span-7 h-[500px] rounded-xl">
                <ParallaxImage 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDCXlFjhf2ACiM9gEDf6tmhhOk3wHtEmTOPQNKBmTCnjCJiH9GpnMQWyiIW_4IashSsKM42pWS7rE4FT1V3pf58zJKe0WzyvLTxuzW725qNpOXNQ4pXPdwb2yvtjfUA5hoXGOPcGTpVSDgg82F64lTQdluWx-iCGOR5xIsHSLU8wLzZj7OH8EvmD8pX3jlzZUHqMd_chBHuW5glLP2pDXP1-7YZS53Fod-BCN0rlKX5JH9Aog380twfxbLLml-s7emzbqpTaVVHKls"
                  alt="Solar Energy Solutions"
                  className="w-full h-full rounded-xl"
                />
              </FadeIn>
              <FadeIn delay={0.2} className="lg:col-span-5 lg:pl-8">
                <div className="flex items-center gap-4 mb-6">
                  <Sun className="w-8 h-8 text-black dark:text-white transition-colors duration-500" />
                  <h3 className="text-2xl font-semibold text-black dark:text-white transition-colors duration-500">Solar Energy Solutions</h3>
                </div>
                <p className="text-base text-gray-600 dark:text-gray-400 mb-8 leading-relaxed transition-colors duration-500">
                  Utility-scale solar power generation plants designed for maximum efficiency and longevity. We handle site assessment, engineering, procurement of premium panels, and complete grid integration.
                </p>
                <ul className="space-y-4 mb-8">
                  <li className="flex items-start gap-3 text-gray-700 dark:text-gray-300 transition-colors duration-500">
                    <Check className="w-5 h-5 text-black dark:text-white shrink-0 mt-0.5 transition-colors duration-500" />
                    <span>Utility-Scale Solar Farms</span>
                  </li>
                  <li className="flex items-start gap-3 text-gray-700 dark:text-gray-300 transition-colors duration-500">
                    <Check className="w-5 h-5 text-black dark:text-white shrink-0 mt-0.5 transition-colors duration-500" />
                    <span>Grid Interconnection</span>
                  </li>
                  <li className="flex items-start gap-3 text-gray-700 dark:text-gray-300 transition-colors duration-500">
                    <Check className="w-5 h-5 text-black dark:text-white shrink-0 mt-0.5 transition-colors duration-500" />
                    <span>Rooftop & Commercial Solar</span>
                  </li>
                </ul>
                <a href="#" className="text-sm text-black dark:text-white uppercase tracking-wider hover:text-gray-600 dark:hover:text-gray-300 transition-colors flex items-center gap-2 group">
                  View Details <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </FadeIn>
            </div>

            {/* 2. Wind Energy Solutions */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <FadeIn className="lg:col-span-5 lg:pr-8 order-2 lg:order-1">
                <div className="flex items-center gap-4 mb-6">
                  <Wind className="w-8 h-8 text-black dark:text-white transition-colors duration-500" />
                  <h3 className="text-2xl font-semibold text-black dark:text-white transition-colors duration-500">Wind Energy Solutions</h3>
                </div>
                <p className="text-base text-gray-600 dark:text-gray-400 mb-8 leading-relaxed transition-colors duration-500">
                  Comprehensive wind farm development and construction. From onshore foundation engineering to offshore turbine erection, we provide robust solutions for sustainable power generation.
                </p>
                <ul className="space-y-4 mb-8">
                  <li className="flex items-start gap-3 text-gray-700 dark:text-gray-300 transition-colors duration-500">
                    <Check className="w-5 h-5 text-black dark:text-white shrink-0 mt-0.5 transition-colors duration-500" />
                    <span>Onshore & Offshore Wind Farms</span>
                  </li>
                  <li className="flex items-start gap-3 text-gray-700 dark:text-gray-300 transition-colors duration-500">
                    <Check className="w-5 h-5 text-black dark:text-white shrink-0 mt-0.5 transition-colors duration-500" />
                    <span>Turbine Foundation Engineering</span>
                  </li>
                  <li className="flex items-start gap-3 text-gray-700 dark:text-gray-300 transition-colors duration-500">
                    <Check className="w-5 h-5 text-black dark:text-white shrink-0 mt-0.5 transition-colors duration-500" />
                    <span>High-Voltage Transmission</span>
                  </li>
                </ul>
                <a href="#" className="text-sm text-black dark:text-white uppercase tracking-wider hover:text-gray-600 dark:hover:text-gray-300 transition-colors flex items-center gap-2 group">
                  View Details <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </FadeIn>
              <FadeIn delay={0.2} className="lg:col-span-7 h-[500px] rounded-xl order-1 lg:order-2">
                <ParallaxImage 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAZ5bkhOdix9rt8PmJYShxqL2_BEJ6ukdRTNN2VMtHGTw1sab9MVd471Su4eCgMwt6DoXqQ89FxkBjriAGTvpaus98Mlj7Xe_d-FcFzQEBK0yHUn-ASHu1tuEHDa6wUlLUAKdSEgm25jFrTc7KAvm-YjejjJ1hESp4REWaJsFGd2gMdpIClgtzR1ajAb-CjkejgLNpGy7QZhuwRS4OtaBWCxJ3LiR5MY65guLk4wzs2gseg1GWueWeCDDAeXWllQJcGOg-v_Arp3MY"
                  alt="Wind Energy Solutions"
                  className="w-full h-full rounded-xl"
                />
              </FadeIn>
            </div>

            {/* 3. Industry EPC */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <FadeIn className="lg:col-span-7 h-[500px] rounded-xl">
                <ParallaxImage 
                  src="https://images.pexels.com/photos/18468536/pexels-photo-18468536.jpeg"
                  alt="Industry EPC"
                  className="w-full h-full rounded-xl"
                />
              </FadeIn>
              <FadeIn delay={0.2} className="lg:col-span-5 lg:pl-8">
                <div className="flex items-center gap-4 mb-6">
                  <Building2 className="w-8 h-8 text-black dark:text-white transition-colors duration-500" />
                  <h3 className="text-2xl font-semibold text-black dark:text-white transition-colors duration-500">Industry EPC</h3>
                </div>
                <p className="text-base text-gray-600 dark:text-gray-400 mb-8 leading-relaxed transition-colors duration-500">
                  Turnkey Engineering, Procurement, and Construction services for industrial sites. We manage end-to-end delivery of complex substations and grid expansions with rigorous adherence to regulatory standards.
                </p>
                <ul className="space-y-4 mb-8">
                  <li className="flex items-start gap-3 text-gray-700 dark:text-gray-300 transition-colors duration-500">
                    <Check className="w-5 h-5 text-black dark:text-white shrink-0 mt-0.5 transition-colors duration-500" />
                    <span>High-Voltage Substation Design</span>
                  </li>
                  <li className="flex items-start gap-3 text-gray-700 dark:text-gray-300 transition-colors duration-500">
                    <Check className="w-5 h-5 text-black dark:text-white shrink-0 mt-0.5 transition-colors duration-500" />
                    <span>Transmission Line Implementation</span>
                  </li>
                  <li className="flex items-start gap-3 text-gray-700 dark:text-gray-300 transition-colors duration-500">
                    <Check className="w-5 h-5 text-black dark:text-white shrink-0 mt-0.5 transition-colors duration-500" />
                    <span>Regulatory Compliance Management</span>
                  </li>
                </ul>
                <a href="#" className="text-sm text-black dark:text-white uppercase tracking-wider hover:text-gray-600 dark:hover:text-gray-300 transition-colors flex items-center gap-2 group">
                  View Details <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </FadeIn>
            </div>

            {/* 4. Hydro PowerPlant */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <FadeIn className="lg:col-span-5 lg:pr-8 order-2 lg:order-1">
                <div className="flex items-center gap-4 mb-6">
                  <Droplets className="w-8 h-8 text-black dark:text-white transition-colors duration-500" />
                  <h3 className="text-2xl font-semibold text-black dark:text-white transition-colors duration-500">Hydro PowerPlant</h3>
                </div>
                <p className="text-base text-gray-600 dark:text-gray-400 mb-8 leading-relaxed transition-colors duration-500">
                  Comprehensive infrastructure solutions for hydroelectric power generation. We specialize in robust civil engineering and electrical systems tailored to harness water power efficiently and sustainably.
                </p>
                <ul className="space-y-4 mb-8">
                  <li className="flex items-start gap-3 text-gray-700 dark:text-gray-300 transition-colors duration-500">
                    <Check className="w-5 h-5 text-black dark:text-white shrink-0 mt-0.5 transition-colors duration-500" />
                    <span>Hydraulic Turbines & Generators</span>
                  </li>
                  <li className="flex items-start gap-3 text-gray-700 dark:text-gray-300 transition-colors duration-500">
                    <Check className="w-5 h-5 text-black dark:text-white shrink-0 mt-0.5 transition-colors duration-500" />
                    <span>Control & Switchyard Systems</span>
                  </li>
                  <li className="flex items-start gap-3 text-gray-700 dark:text-gray-300 transition-colors duration-500">
                    <Check className="w-5 h-5 text-black dark:text-white shrink-0 mt-0.5 transition-colors duration-500" />
                    <span>Dam Infrastructure Management</span>
                  </li>
                </ul>
                <a href="#" className="text-sm text-black dark:text-white uppercase tracking-wider hover:text-gray-600 dark:hover:text-gray-300 transition-colors flex items-center gap-2 group">
                  View Details <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </FadeIn>
              <FadeIn delay={0.2} className="lg:col-span-7 h-[500px] rounded-xl order-1 lg:order-2">
                <ParallaxImage 
                  src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=80"
                  alt="Hydro PowerPlant Solutions"
                  className="w-full h-full rounded-xl"
                />
              </FadeIn>
            </div>

            {/* 5. BESS (Battery Energy Storage System) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <FadeIn className="lg:col-span-7 h-[500px] rounded-xl">
                <ParallaxImage 
                  src="https://images.pexels.com/photos/2569839/pexels-photo-2569839.jpeg"
                  alt="Battery Energy Storage Systems"
                  className="w-full h-full rounded-xl"
                />
              </FadeIn>
              <FadeIn delay={0.2} className="lg:col-span-5 lg:pl-8">
                <div className="flex items-center gap-4 mb-6">
                  <Battery className="w-8 h-8 text-black dark:text-white transition-colors duration-500" />
                  <h3 className="text-2xl font-semibold text-black dark:text-white transition-colors duration-500">BESS Solutions</h3>
                </div>
                <p className="text-base text-gray-600 dark:text-gray-400 mb-8 leading-relaxed transition-colors duration-500">
                  Advanced Battery Energy Storage Systems designed for grid stabilization, peak shaving, and renewable integration. We provide scalable solutions to ensure a resilient and continuous power supply.
                </p>
                <ul className="space-y-4 mb-8">
                  <li className="flex items-start gap-3 text-gray-700 dark:text-gray-300 transition-colors duration-500">
                    <Check className="w-5 h-5 text-black dark:text-white shrink-0 mt-0.5 transition-colors duration-500" />
                    <span>Grid-Scale Battery Storage</span>
                  </li>
                  <li className="flex items-start gap-3 text-gray-700 dark:text-gray-300 transition-colors duration-500">
                    <Check className="w-5 h-5 text-black dark:text-white shrink-0 mt-0.5 transition-colors duration-500" />
                    <span>Renewable Energy Integration</span>
                  </li>
                  <li className="flex items-start gap-3 text-gray-700 dark:text-gray-300 transition-colors duration-500">
                    <Check className="w-5 h-5 text-black dark:text-white shrink-0 mt-0.5 transition-colors duration-500" />
                    <span>Microgrid Support Systems</span>
                  </li>
                </ul>
                <a href="#" className="text-sm text-black dark:text-white uppercase tracking-wider hover:text-gray-600 dark:hover:text-gray-300 transition-colors flex items-center gap-2 group">
                  View Details <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </FadeIn>
            </div>

            {/* 6. Electrical Manufacturing */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <FadeIn className="lg:col-span-5 lg:pr-8 order-2 lg:order-1">
                <div className="flex items-center gap-4 mb-6">
                  <Factory className="w-8 h-8 text-black dark:text-white transition-colors duration-500" />
                  <h3 className="text-2xl font-semibold text-black dark:text-white transition-colors duration-500">Electrical Manufacturing</h3>
                </div>
                <p className="text-base text-gray-600 dark:text-gray-400 mb-8 leading-relaxed transition-colors duration-500">
                  State-of-the-art production of high-voltage transformers, switchgears, and custom control panels. Our ISO-certified facilities ensure absolute precision and reliability for mission-critical industrial applications.
                </p>
                <ul className="space-y-4 mb-8">
                  <li className="flex items-start gap-3 text-gray-700 dark:text-gray-300 transition-colors duration-500">
                    <Check className="w-5 h-5 text-black dark:text-white shrink-0 mt-0.5 transition-colors duration-500" />
                    <span>Custom Switchgear Assembly</span>
                  </li>
                  <li className="flex items-start gap-3 text-gray-700 dark:text-gray-300 transition-colors duration-500">
                    <Check className="w-5 h-5 text-black dark:text-white shrink-0 mt-0.5 transition-colors duration-500" />
                    <span>Power Transformer Production</span>
                  </li>
                  <li className="flex items-start gap-3 text-gray-700 dark:text-gray-300 transition-colors duration-500">
                    <Check className="w-5 h-5 text-black dark:text-white shrink-0 mt-0.5 transition-colors duration-500" />
                    <span>Control & Protection Panels</span>
                  </li>
                </ul>
                <a href="#" className="text-sm text-black dark:text-white uppercase tracking-wider hover:text-gray-600 dark:hover:text-gray-300 transition-colors flex items-center gap-2 group">
                  View Details <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </FadeIn>
              <FadeIn delay={0.2} className="lg:col-span-7 h-[500px] rounded-xl order-1 lg:order-2">
                <ParallaxImage 
                  src="https://images.unsplash.com/photo-1563770660941-20978e870e26?auto=format&fit=crop&w=1200&q=80"
                  alt="Electrical Manufacturing"
                  className="w-full h-full rounded-xl"
                />
              </FadeIn>
            </div>

            {/* 7. Operations & Maintenance */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <FadeIn className="lg:col-span-7 h-[500px] rounded-xl">
                <ParallaxImage 
                  src="https://images.pexels.com/photos/10871565/pexels-photo-10871565.jpeg"
                  alt="Operations & Maintenance"
                  className="w-full h-full rounded-xl"
                />
              </FadeIn>
              <FadeIn delay={0.2} className="lg:col-span-5 lg:pl-8">
                <div className="flex items-center gap-4 mb-6">
                  <Wrench className="w-8 h-8 text-black dark:text-white transition-colors duration-500" />
                  <h3 className="text-2xl font-semibold text-black dark:text-white transition-colors duration-500">Operations & Maintenance</h3>
                </div>
                <p className="text-base text-gray-600 dark:text-gray-400 mb-8 leading-relaxed transition-colors duration-500">
                  Proactive and predictive maintenance services for critical infrastructure. Our advanced control centers monitor asset performance 24/7 to ensure minimal downtime and optimal operational life.
                </p>
                <ul className="space-y-4 mb-8">
                  <li className="flex items-start gap-3 text-gray-700 dark:text-gray-300 transition-colors duration-500">
                    <Check className="w-5 h-5 text-black dark:text-white shrink-0 mt-0.5 transition-colors duration-500" />
                    <span>24/7 Asset Monitoring</span>
                  </li>
                  <li className="flex items-start gap-3 text-gray-700 dark:text-gray-300 transition-colors duration-500">
                    <Check className="w-5 h-5 text-black dark:text-white shrink-0 mt-0.5 transition-colors duration-500" />
                    <span>Predictive Maintenance Programs</span>
                  </li>
                  <li className="flex items-start gap-3 text-gray-700 dark:text-gray-300 transition-colors duration-500">
                    <Check className="w-5 h-5 text-black dark:text-white shrink-0 mt-0.5 transition-colors duration-500" />
                    <span>Rapid Response Field Teams</span>
                  </li>
                </ul>
                <a href="#" className="text-sm text-black dark:text-white uppercase tracking-wider hover:text-gray-600 dark:hover:text-gray-300 transition-colors flex items-center gap-2 group">
                  View Details <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities Section */}
      <section className="py-24 lg:py-32 bg-zinc-50 dark:bg-zinc-950 border-t border-b border-black/10 dark:border-white/10 transition-colors duration-500" id="capabilities">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
          <FadeIn className="mb-16 text-center max-w-3xl mx-auto">
            <span className="text-sm text-gray-600 dark:text-gray-400 uppercase tracking-widest mb-3 block transition-colors duration-500">Our Expertise</span>
            <h2 className="text-3xl md:text-5xl font-semibold text-black dark:text-white transition-colors duration-500">Core Capabilities</h2>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Factory, title: "Manufacturing", desc: "In-house production of specialized electrical components, ensuring quality control and supply chain reliability for large-scale projects." },
              { icon: PenTool, title: "Engineering", desc: "Comprehensive structural, electrical, and civil engineering design services tailored for robust industrial and renewable energy infrastructure." },
              { icon: Truck, title: "Procurement", desc: "Global sourcing and logistics management for critical equipment, mitigating delays and optimizing costs for major capital projects." },
              { icon: HardHat, title: "Construction", desc: "Expert civil works and heavy construction execution, adhering to the highest safety and environmental standards on complex sites." },
              { icon: Cable, title: "Installation", desc: "Precision installation of high-voltage systems, switchgears, and specialized machinery by certified industrial technicians." },
              { icon: Settings, title: "Maintenance", desc: "Ongoing lifecycle support, predictive analytics, and preventative maintenance to maximize uptime and asset performance." },
            ].map((cap, i) => (
              <FadeIn key={i} delay={i * 0.1} className="liquid-glass p-8 rounded-xl hover:border-black/30 dark:hover:border-white/40 transition-colors duration-300">
                <cap.icon className="w-10 h-10 text-black dark:text-white mb-6 transition-colors duration-500" />
                <h4 className="text-xl font-semibold mb-4 text-black dark:text-white transition-colors duration-500">{cap.title}</h4>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed transition-colors duration-500">{cap.desc}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 lg:py-32 bg-white dark:bg-black relative transition-colors duration-500" id="why-us">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <FadeIn className="lg:sticky lg:top-32 self-start mb-12 lg:mb-0">
              <span className="text-sm text-gray-600 dark:text-gray-400 uppercase tracking-widest mb-3 block transition-colors duration-500">Why Choose Us</span>
              <h2 className="text-3xl md:text-5xl font-semibold text-black dark:text-white mb-6 transition-colors duration-500">The Panaskar Advantage</h2>
              <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed transition-colors duration-500">
                We deliver certainty in a complex world. Our integrated approach minimizes risk and maximizes value across the entire project lifecycle.
              </p>
            </FadeIn>
            <div className="space-y-16">
              {[
                { title: "Integrated Expertise", desc: "By handling engineering, procurement, and construction under one roof, we eliminate vendor silos, ensuring seamless communication and faster project delivery." },
                { title: "Cost Efficiency", desc: "Our global procurement network and in-house manufacturing capabilities allow us to control costs rigorously, providing high-value solutions without compromising quality." },
                { title: "Reliable Execution", desc: "With a proven track record of over 400 successful projects, our project management methodologies ensure we deliver on time and within budget, regardless of complexity." },
                { title: "Quality Engineering", desc: "We don't compromise on engineering integrity. Every design undergoes rigorous safety and compliance checks, ensuring infrastructure that stands the test of time." },
                { title: "Future Ready Solutions", desc: "We design with tomorrow in mind. From integrating smart grid technologies to preparing assets for future renewable expansions, we build for longevity." }
              ].map((adv, i) => (
                <FadeIn key={i} delay={0.1} className="border-l-2 border-black/20 dark:border-white/20 pl-8 py-2 hover:border-black dark:hover:border-white transition-colors duration-300">
                  <h3 className="text-2xl font-semibold mb-4 text-black dark:text-white transition-colors duration-500">{adv.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed transition-colors duration-500">{adv.desc}</p>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 lg:py-32 bg-zinc-50 dark:bg-zinc-950 border-t border-b border-black/10 dark:border-white/10 transition-colors duration-500" id="process">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
          <FadeIn className="mb-20 text-center max-w-3xl mx-auto">
            <span className="text-sm text-gray-600 dark:text-gray-400 uppercase tracking-widest mb-3 block transition-colors duration-500">Methodology</span>
            <h2 className="text-3xl md:text-5xl font-semibold text-black dark:text-white transition-colors duration-500">Project Execution Process</h2>
          </FadeIn>
          <div className="relative mt-16">
            <div className="hidden md:block absolute top-6 left-0 w-full h-px bg-black/10 dark:bg-white/10 z-0 transition-colors duration-500"></div>
            <div className="grid grid-cols-1 md:grid-cols-7 gap-8 relative z-10">
              {[
                { step: "1", title: "Consultation", desc: "Site assessment & feasibility" },
                { step: "2", title: "Engineering", desc: "Detailed design & planning" },
                { step: "3", title: "Manufacturing", desc: "Custom component build" },
                { step: "4", title: "Procurement", desc: "Sourcing & logistics" },
                { step: "5", title: "Execution", desc: "Construction & install" },
                { step: "6", title: "Testing", desc: "Commissioning & safety" },
                { step: "7", title: "Maintenance", desc: "Ongoing O&M support" }
              ].map((p, i) => (
                <FadeIn key={i} delay={i * 0.1} className="flex flex-col items-center text-center">
                  <div className="w-12 h-12 rounded-full bg-white dark:bg-black text-black dark:text-white border border-black/20 dark:border-white/20 flex items-center justify-center font-semibold mb-6 shadow-[0_0_15px_rgba(0,0,0,0.05)] dark:shadow-[0_0_15px_rgba(255,255,255,0.1)] transition-colors duration-500">
                    {p.step}
                  </div>
                  <h4 className="text-base font-semibold mb-2 text-black dark:text-white transition-colors duration-500">{p.title}</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400 transition-colors duration-500">{p.desc}</p>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="py-24 lg:py-32 bg-white dark:bg-black transition-colors duration-500" id="leadership">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
          <FadeIn className="mb-20 text-center max-w-3xl mx-auto">
            <span className="text-sm text-gray-600 dark:text-gray-400 uppercase tracking-widest mb-3 block transition-colors duration-500">Leadership</span>
            <h2 className="text-3xl md:text-5xl font-semibold text-black dark:text-white transition-colors duration-500">Guiding the Future of Energy</h2>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
            {[
              {
                name: "Mr. Shankar Ganpat Panaskar",
                role: "Founder & Promoter",
                exp: "55 Years",
               
              },
              {
                name: "Mr. Sagar Shankar Panaskar",
                role: "Co-Founder / Director",
                edu: "MBA Finance",
                exp: "23 Years",
              },
              {
                name: "Mrs. Lalita Deepak Panaskar",
                role: "Director",
                edu: "M.A.",
                exp: "9 Years",
              },
              {
                name: "Mugdha Sagar Shankar",
                role: "Director",
                edu: "B.Com",
                exp: "7 Years",
               
              }
            ].map((member, i) => (
              <FadeIn key={i} delay={i * 0.1} className="border-l-2 border-black/20 dark:border-white/20 pl-8 py-2">
                <h3 className="text-2xl font-semibold text-black dark:text-white mb-2 transition-colors duration-500">{member.name}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 uppercase tracking-widest mb-4 transition-colors duration-500">{member.role}</p>
                <div className="space-y-1">
                  {member.edu && (
                    <p className="text-base text-gray-700 dark:text-gray-300 transition-colors duration-500">
                      <span className="font-medium text-black dark:text-white">Education:</span> {member.edu}
                    </p>
                  )}
                  {member.exp && (
                    <p className="text-base text-gray-700 dark:text-gray-300 transition-colors duration-500">
                      <span className="font-medium text-black dark:text-white">Work Experience:</span> {member.exp}
                    </p>
                  )}
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 lg:py-32 bg-zinc-50 dark:bg-zinc-950 border-t border-black/10 dark:border-white/10 transition-colors duration-500" id="contact">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <FadeIn>
              <h2 className="text-4xl md:text-5xl font-semibold mb-8 text-black dark:text-white leading-tight transition-colors duration-500">
                Let's Build Sustainable Infrastructure Together.
              </h2>
              <p className="text-lg mb-10 text-gray-700 dark:text-gray-300 leading-relaxed transition-colors duration-500">
                Connect with our engineering and development team to discuss your next major industrial or renewable energy project.
              </p>
              <div className="space-y-6">
                <div className="flex items-center gap-5 text-gray-700 dark:text-gray-300 transition-colors duration-500">
                  <MapPin className="w-6 h-6 shrink-0 text-black dark:text-white transition-colors duration-500" />
                  <span className="text-base">DADOBA ROAD, SATPUR, NASHIK - 422007,<br/>Maharashtra</span>
                </div>
                <div className="flex items-center gap-5 text-gray-700 dark:text-gray-300 transition-colors duration-500">
                  <Mail className="w-6 h-6 shrink-0 text-black dark:text-white transition-colors duration-500" />
                  <span className="text-base">panaskarenergy@gmail.com</span>
                </div>
                <div className="flex items-center gap-5 text-gray-700 dark:text-gray-300 transition-colors duration-500">
                  <Phone className="w-6 h-6 shrink-0 text-black dark:text-white transition-colors duration-500" />
                  <span className="text-base">+91-9930555521</span>
                </div>
                
                <div className="mt-8 pt-4 w-full">
                  <iframe 
                    src="https://maps.google.com/maps?q=DADOBA%20ROAD,%20SATPUR,%20NASHIK%20-%20422007,%20Maharashtra&t=&z=14&ie=UTF8&iwloc=&output=embed" 
                    width="100%" 
                    height="250" 
                    style={{ border: 0, borderRadius: '0.75rem' }} 
                    allowFullScreen 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Office Location Map"
                    className="shadow-sm border border-black/10 dark:border-white/10"
                  ></iframe>
                </div>
              </div>
            </FadeIn>
            <FadeIn delay={0.2} className="liquid-glass p-8 md:p-12 rounded-xl">
              <form className="space-y-6">
                <div>
                  <label className="block text-xs text-gray-600 dark:text-gray-400 uppercase tracking-widest mb-3 transition-colors duration-500" htmlFor="name">Full Name</label>
                  <input className="w-full bg-white/50 dark:bg-black/50 border border-black/20 dark:border-white/20 rounded-lg px-4 py-3 text-black dark:text-white focus:outline-none focus:border-black dark:focus:border-white focus:ring-1 focus:ring-black dark:focus:ring-white transition-colors" id="name" type="text" />
                </div>
                <div>
                  <label className="block text-xs text-gray-600 dark:text-gray-400 uppercase tracking-widest mb-3 transition-colors duration-500" htmlFor="email">Corporate Email</label>
                  <input className="w-full bg-white/50 dark:bg-black/50 border border-black/20 dark:border-white/20 rounded-lg px-4 py-3 text-black dark:text-white focus:outline-none focus:border-black dark:focus:border-white focus:ring-1 focus:ring-black dark:focus:ring-white transition-colors" id="email" type="email" />
                </div>
                <div>
                  <label className="block text-xs text-gray-600 dark:text-gray-400 uppercase tracking-widest mb-3 transition-colors duration-500" htmlFor="interest">Project Interest</label>
                  <select className="w-full bg-white/50 dark:bg-black/50 border border-black/20 dark:border-white/20 rounded-lg px-4 py-3 text-black dark:text-white focus:outline-none focus:border-black dark:focus:border-white focus:ring-1 focus:ring-black dark:focus:ring-white transition-colors appearance-none" id="interest">
                    <option className="bg-white dark:bg-zinc-900 text-black dark:text-white">Electrical Manufacturing</option>
                    <option className="bg-white dark:bg-zinc-900 text-black dark:text-white">EPC Services</option>
                    <option className="bg-white dark:bg-zinc-900 text-black dark:text-white">Renewable Energy (Solar/Wind)</option>
                    <option className="bg-white dark:bg-zinc-900 text-black dark:text-white">Operations & Maintenance</option>
                    <option className="bg-white dark:bg-zinc-900 text-black dark:text-white">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-gray-600 dark:text-gray-400 uppercase tracking-widest mb-3 transition-colors duration-500" htmlFor="message">Project Details</label>
                  <textarea className="w-full bg-white/50 dark:bg-black/50 border border-black/20 dark:border-white/20 rounded-lg px-4 py-3 text-black dark:text-white focus:outline-none focus:border-black dark:focus:border-white focus:ring-1 focus:ring-black dark:focus:ring-white transition-colors h-32 resize-none" id="message"></textarea>
                </div>
                <button className="w-full bg-black dark:bg-white text-white dark:text-black px-8 py-4 rounded-lg hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors duration-200 text-sm font-semibold uppercase tracking-wider mt-4">
                  Request Consultation
                </button>
              </form>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white dark:bg-black border-t border-black/10 dark:border-white/10 w-full py-20 transition-colors duration-500">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-1 mb-8 md:mb-0">
            <a className="text-2xl font-semibold tracking-tight text-black dark:text-white flex items-center gap-2 mb-6 transition-colors duration-500" href="#">
              <Zap className="w-6 h-6 fill-black dark:fill-white transition-colors duration-500" />
              Panaskar
            </a>
            <p className="text-gray-600 dark:text-gray-400 max-w-xs leading-relaxed transition-colors duration-500">
              Engineering the backbone of global industrial infrastructure.
            </p>
          </div>
          <div className="col-span-1 flex flex-col gap-4">
            <span className="text-sm font-semibold uppercase text-black dark:text-white tracking-wider mb-2 transition-colors duration-500">Quick Links</span>
            <a className="text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors duration-200" href="#about">About Us</a>
            <a className="text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors duration-200" href="#services">Core Offerings</a>
            <a className="text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors duration-200" href="#capabilities">Capabilities</a>
          </div>
          <div className="col-span-1 flex flex-col gap-4">
            <span className="text-sm font-semibold uppercase text-black dark:text-white tracking-wider mb-2 transition-colors duration-500">Company</span>
            <a className="text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors duration-200" href="#">Leadership</a>
            <a className="text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors duration-200" href="#">Careers</a>
            <a className="text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors duration-200" href="#contact">Contact Us</a>
          </div>
          <div className="col-span-1 flex flex-col gap-4">
            <span className="text-sm font-semibold uppercase text-black dark:text-white tracking-wider mb-2 transition-colors duration-500">Legal & Impact</span>
            <a className="text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors duration-200" href="#">Privacy Policy</a>
            <a className="text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors duration-200" href="#">Terms of Service</a>
            <a className="text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors duration-200" href="#">Sustainability Report</a>
          </div>
        </div>

        {/* Footer Bottom Strip */}
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 mt-20 pt-8 border-t border-black/10 dark:border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 transition-colors duration-500">
          <p className="text-sm text-gray-500 text-center md:text-left">© 2026 Panaskar Energy Infrastructure Group. All rights reserved.</p>
          <p className="text-sm text-gray-500 text-center md:text-right">
            Crafted with ♡ by <a href="https://smeexperts.in" target="_blank" rel="noopener noreferrer" className="text-black dark:text-white hover:underline font-medium transition-colors duration-500">SME Experts</a>
          </p>
        </div>
      </footer>
    </div>
  );
};
