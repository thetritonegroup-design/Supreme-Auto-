import { motion } from "motion/react";
import { 
  Wrench, ShieldCheck, Clock, CheckCircle2, Phone, ArrowRight, 
  Star, MapPin, Settings, Car, Battery, Activity, ChevronRight 
} from "lucide-react";

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-50 font-sans selection:bg-blue-500/30">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-zinc-950/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-zinc-100 rounded-lg flex items-center justify-center">
                <Wrench className="w-6 h-6 text-zinc-950" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-display font-bold text-white leading-none tracking-tight">SUPREME AUTO</span>
                <span className="text-[10px] font-medium text-zinc-400 tracking-widest uppercase mt-1">Christchurch Ltd</span>
              </div>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <a href="#" className="text-sm font-medium text-zinc-300 hover:text-white transition-colors">Services</a>
              <a href="#" className="text-sm font-medium text-zinc-300 hover:text-white transition-colors">About</a>
              <a href="#" className="text-sm font-medium text-zinc-300 hover:text-white transition-colors">Gallery</a>
              <a href="#" className="text-sm font-medium text-zinc-300 hover:text-white transition-colors">Contact</a>
            </div>

            <div className="flex items-center space-x-6">
              <a href="tel:031234567" className="hidden lg:flex items-center text-sm font-medium text-zinc-300 hover:text-white transition-colors">
                <Phone className="w-4 h-4 mr-2" />
                03 123 4567
              </a>
              <button className="px-5 py-2.5 bg-white text-zinc-950 text-sm font-semibold rounded-md hover:bg-zinc-200 transition-colors shadow-[0_0_15px_rgba(255,255,255,0.1)]">
                Book Now
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center bg-zinc-950 overflow-hidden pt-20">
        {/* Background Image & Overlays */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1580273916550-e323be2ae537?q=80&w=2080&auto=format&fit=crop" 
            alt="Premium Automotive Service" 
            className="w-full h-full object-cover object-[70%_center] opacity-40"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/90 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent"></div>
          <div className="absolute inset-0 bg-grid-pattern-dark opacity-[0.05]"></div>
          
          {/* Subtle light beam effect */}
          <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-blue-500/10 blur-[120px] rounded-full mix-blend-screen pointer-events-none"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-zinc-800/40 border border-zinc-700/50 backdrop-blur-md mb-8">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                </span>
                <span className="text-xs font-medium text-zinc-300 tracking-wide uppercase">Christchurch's Trusted Workshop</span>
              </div>
              
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-display font-bold text-white leading-[1.05] tracking-tight mb-6">
                Expert auto care.<br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-200 to-zinc-500">No compromises.</span>
              </h1>
              
              <p className="text-lg sm:text-xl text-zinc-400 mb-10 max-w-xl leading-relaxed font-light">
                Premium servicing, precise diagnostics, and reliable repairs. We keep your vehicle performing at its best with honest communication and expert workmanship.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="px-8 py-4 bg-white text-zinc-950 font-semibold rounded-lg hover:bg-zinc-100 transition-all flex items-center justify-center space-x-2 group shadow-[0_0_20px_rgba(255,255,255,0.15)]">
                  <span>Book a Service</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="px-8 py-4 bg-zinc-900/50 text-white border border-zinc-700/50 font-semibold rounded-lg hover:bg-zinc-800 transition-colors backdrop-blur-sm flex items-center justify-center space-x-2">
                  <Phone className="w-4 h-4 text-zinc-400" />
                  <span>03 123 4567</span>
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Value Proposition (Baseten style grid) */}
      <section className="py-24 bg-white relative border-b border-zinc-200">
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.02] pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-zinc-950 mb-4 tracking-tight">The Supreme Auto Standard</h2>
              <p className="text-zinc-500 text-lg font-light">We combine dealership-level technology with local workshop honesty. Your vehicle is in expert hands.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 border-t border-l border-zinc-200/60">
            {[
              { icon: Activity, title: "Expert Diagnostics", desc: "State-of-the-art scanning tools to pinpoint issues accurately the first time." },
              { icon: ShieldCheck, title: "Honest Advice", desc: "Transparent pricing and clear explanations. No jargon, no hidden costs." },
              { icon: Wrench, title: "Qualified Techs", desc: "Experienced, certified mechanics working on all makes and models." },
              { icon: Clock, title: "Fast Turnaround", desc: "Efficient service to get you back on the road safely and quickly." }
            ].map((feature, i) => (
              <div key={i} className="p-8 border-b border-r border-zinc-200/60 hover:bg-zinc-50/80 transition-colors group">
                <div className="w-12 h-12 rounded-lg bg-zinc-100 flex items-center justify-center mb-6 group-hover:bg-zinc-950 group-hover:text-white transition-colors duration-300">
                  <feature.icon className="w-6 h-6 text-zinc-900 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-semibold text-zinc-950 mb-3 tracking-tight">{feature.title}</h3>
                <p className="text-zinc-500 leading-relaxed font-light">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-32 bg-zinc-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-zinc-950 mb-4 tracking-tight">Comprehensive Auto Care</h2>
            <p className="text-zinc-500 text-lg font-light">From routine maintenance to complex mechanical repairs, we have the expertise and equipment to handle it all.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Vehicle Servicing", icon: Settings, desc: "Logbook servicing, oil changes, and comprehensive maintenance to keep your warranty intact." },
              { title: "WOF & Inspections", icon: CheckCircle2, desc: "Thorough Warrant of Fitness inspections and pre-purchase vehicle checks." },
              { title: "Brakes & Suspension", icon: ShieldCheck, desc: "Pad replacement, rotor machining, shock absorbers, and complete suspension repairs." },
              { title: "Engine Diagnostics", icon: Activity, desc: "Advanced computer diagnostics to identify and resolve check engine lights and running issues." },
              { title: "Tyres & Alignment", icon: Car, desc: "Premium tyre fitting, balancing, and precision wheel alignments for optimal handling." },
              { title: "Batteries & Electrical", icon: Battery, desc: "Battery testing, replacement, and complex auto-electrical fault finding." }
            ].map((service, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -4 }}
                className="bg-white p-8 rounded-2xl border border-zinc-200/80 shadow-sm hover:shadow-md transition-all cursor-pointer group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-6 opacity-0 group-hover:opacity-100 transition-opacity translate-x-4 group-hover:translate-x-0 duration-300">
                  <ChevronRight className="w-5 h-5 text-zinc-400" />
                </div>
                <div className="w-12 h-12 rounded-xl bg-zinc-100 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <service.icon className="w-6 h-6 text-zinc-700" />
                </div>
                <h3 className="text-xl font-semibold text-zinc-950 mb-3 tracking-tight">{service.title}</h3>
                <p className="text-zinc-500 leading-relaxed font-light">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust / Testimonials Section */}
      <section className="py-32 bg-white relative overflow-hidden border-t border-zinc-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-zinc-950 mb-4 tracking-tight">Trusted by Christchurch Drivers</h2>
              <p className="text-zinc-500 text-lg font-light">Don't just take our word for it. Here's what our customers have to say about our workmanship.</p>
            </div>
            <div className="flex items-center space-x-2 text-zinc-950 font-semibold">
              <span className="text-4xl font-display">4.9</span>
              <div className="flex flex-col">
                <div className="flex space-x-0.5">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-zinc-950 text-zinc-950" />
                  ))}
                </div>
                <span className="text-xs text-zinc-500 font-medium uppercase tracking-wider mt-1">Google Reviews</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: "Mark Davis", role: "Local Resident", text: "Absolutely brilliant service. They diagnosed an engine issue that two other mechanics missed. Transparent pricing and had my car back the next day.", rating: 5 },
              { name: "Sarah Jenkins", role: "Fleet Manager", text: "Supreme Auto handles all our company vehicles. They are reliable, communicate clearly, and understand that we need our vans on the road. Highly recommended.", rating: 5 },
              { name: "James Wilson", role: "Car Enthusiast", text: "It's hard to find a mechanic you can trust with a classic car, but these guys know what they're doing. Exceptional attention to detail and great communication.", rating: 5 }
            ].map((testimonial, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -8, scale: 1.01 }}
                className="bg-zinc-50 p-8 rounded-2xl border border-zinc-200/80 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex space-x-1 mb-6">
                    {[...Array(testimonial.rating)].map((_, j) => (
                      <Star key={j} className="w-4 h-4 fill-zinc-800 text-zinc-800" />
                    ))}
                  </div>
                  <p className="text-zinc-700 text-lg mb-8 leading-relaxed font-light">"{testimonial.text}"</p>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-zinc-200 flex items-center justify-center text-zinc-600 font-semibold">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-zinc-950 text-sm">{testimonial.name}</p>
                    <p className="text-xs text-zinc-500">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-32 bg-zinc-950 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern-dark opacity-[0.05]"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-zinc-800/50 blur-[120px] rounded-full pointer-events-none"></div>
        
        <div className="max-w-4xl mx-auto px-6 lg:px-8 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-6 tracking-tight">Ready to get your vehicle sorted?</h2>
          <p className="text-xl text-zinc-400 mb-10 max-w-2xl mx-auto font-light">
            Book your service online or give us a call. Experience premium automotive care without the dealership price tag.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-white text-zinc-950 font-semibold rounded-lg hover:bg-zinc-100 transition-colors flex items-center justify-center space-x-2 group">
              <span>Book an Appointment</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-8 py-4 bg-zinc-900 text-white border border-zinc-800 font-semibold rounded-lg hover:bg-zinc-800 transition-colors flex items-center justify-center space-x-2">
              <Phone className="w-4 h-4 text-zinc-400" />
              <span>03 123 4567</span>
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-zinc-950 pt-20 pb-10 border-t border-zinc-900">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-8 h-8 bg-zinc-100 rounded flex items-center justify-center">
                  <Wrench className="w-5 h-5 text-zinc-950" />
                </div>
                <span className="text-xl font-display font-bold text-white tracking-tight uppercase">Supreme Auto</span>
              </div>
              <p className="text-zinc-400 max-w-sm mb-6 font-light leading-relaxed">
                Premium automotive repairs and servicing in Christchurch. Honest advice, expert workmanship, and reliable results.
              </p>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-6 tracking-wide uppercase text-sm">Services</h4>
              <ul className="space-y-4 text-zinc-400 font-light text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Vehicle Servicing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">WOF Inspections</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Diagnostics</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Brakes & Suspension</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-6 tracking-wide uppercase text-sm">Contact</h4>
              <ul className="space-y-4 text-zinc-400 font-light text-sm">
                <li className="flex items-start space-x-3">
                  <MapPin className="w-4 h-4 text-zinc-500 shrink-0 mt-0.5" />
                  <span>123 Workshop Lane,<br/>Christchurch, NZ</span>
                </li>
                <li className="flex items-center space-x-3">
                  <Phone className="w-4 h-4 text-zinc-500 shrink-0" />
                  <span>03 123 4567</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-zinc-600 text-sm font-light">© {new Date().getFullYear()} Supreme Auto Christchurch Ltd. All rights reserved.</p>
            <div className="flex space-x-6 text-sm text-zinc-600 font-light">
              <a href="#" className="hover:text-zinc-400 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-zinc-400 transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
