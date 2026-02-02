import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Send, 
  MessageCircle,
  CheckCircle,
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  ChevronDown,
  ArrowRight,
  Sparkles,
  Shield,
  Award,
  Users,
  Headphones
} from 'lucide-react';

const contactInfo = [
  {
    icon: Phone,
    title: 'Phone',
    value: '+254 722 123 456',
    subtext: 'Mon-Sat, 8am-6pm',
    color: 'from-green-500 to-emerald-600',
    bgColor: 'bg-green-50',
    href: 'tel:+254722123456',
  },
  {
    icon: Mail,
    title: 'Email',
    value: 'info@mumbele.co.ke',
    subtext: 'We reply within 24hrs',
    color: 'from-blue-500 to-blue-600',
    bgColor: 'bg-blue-50',
    href: 'mailto:info@mumbele.co.ke',
  },
  {
    icon: MapPin,
    title: 'Location',
    value: 'Nairobi, Kenya',
    subtext: 'Industrial Area, Enterprise Rd',
    color: 'from-orange-500 to-red-500',
    bgColor: 'bg-orange-50',
    href: '#map',
  },
  {
    icon: Clock,
    title: 'Working Hours',
    value: 'Mon - Sat: 8AM - 6PM',
    subtext: 'Sunday: Closed',
    color: 'from-purple-500 to-pink-500',
    bgColor: 'bg-purple-50',
    href: null,
  },
];

const faqs = [
  {
    question: 'Do you offer delivery services?',
    answer: 'Yes! We offer same-day delivery within Nairobi for orders placed before 2PM. For other locations in Kenya, delivery typically takes 1-3 business days depending on your location.',
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept M-Pesa, cash on delivery, bank transfers, and all major credit/debit cards. All transactions are secure and encrypted.',
  },
  {
    question: 'Do your products come with warranty?',
    answer: 'Absolutely! All our products come with manufacturer warranty. Additionally, we offer a 7-day return policy for defective items with full refund or replacement.',
  },
  {
    question: 'Can I get technical support for installation?',
    answer: 'Yes, our team of experts is available to provide installation guidance via phone, WhatsApp, or video call. For complex installations, we can recommend certified technicians in your area.',
  },
  {
    question: 'Do you offer bulk discounts?',
    answer: 'Yes! We offer special pricing for bulk orders. Contact our sales team via WhatsApp or email for a custom quote based on your requirements.',
  },
];

const stats = [
  { value: '10K+', label: 'Happy Customers', icon: Users },
  { value: '15+', label: 'Years Experience', icon: Award },
  { value: '24/7', label: 'Support Available', icon: Headphones },
  { value: '100%', label: 'Quality Guaranteed', icon: Shield },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' as const },
  },
};

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    
    // Reset success message after 5 seconds
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="min-h-screen bg-[#FAF9F7]">
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#1B5233] via-[#256F46] to-[#0F3D28]" />
        
        {/* Pattern overlay */}
        <div className="absolute inset-0 opacity-[0.03]">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 1px)`,
            backgroundSize: '48px 48px',
          }} />
        </div>
        
        {/* Decorative orbs */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#E85D2B]/15 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#256F46]/30 rounded-full blur-[100px]" />
        
        <div className="container-premium relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full text-white/90 text-sm font-medium border border-white/20 mb-6">
              <MessageCircle className="w-4 h-4 text-[#F27A4E]" />
              <span>We'd love to hear from you</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Get in{' '}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#F27A4E] via-[#F9A06E] to-[#F27A4E]">
                Touch
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-white/80 leading-relaxed">
              Have questions about our products or need expert advice? Our team is here to help you 
              find the perfect solution for your needs.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative -mt-16 z-10">
        <div className="container-premium">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6"
          >
            {stats.map((stat) => (
              <motion.div key={stat.label} variants={itemVariants}>
                <Card className="border-0 glass-card">
                  <CardContent className="p-6 text-center">
                    <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-gradient-to-br from-[#E85D2B] to-[#C94A1E] flex items-center justify-center">
                      <stat.icon className="w-6 h-6 text-white" />
                    </div>
                    <p className="text-3xl font-bold text-[#1A1A1A] mb-1">{stat.value}</p>
                    <p className="text-sm text-[#6B7280]">{stat.label}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="section-padding">
        <div className="container-premium">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-flex items-center gap-2 text-[#E85D2B] font-semibold text-sm uppercase tracking-wider">
              <Sparkles className="w-4 h-4" />
              Contact Information
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1A1A1A] mt-3">
              Ways to Reach Us
            </h2>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {contactInfo.map((info) => (
              <motion.div key={info.title} variants={itemVariants}>
                {info.href ? (
                  <a href={info.href} className="block h-full">
                    <Card className="group h-full border-0 transition-all duration-500 hover:-translate-y-2 glass-card cursor-pointer">
                      <CardContent className="p-6">
                        <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${info.color} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                          <info.icon className="w-7 h-7 text-white" />
                        </div>
                        <h3 className="text-lg font-bold text-[#1A1A1A] mb-2">{info.title}</h3>
                        <p className="text-[#E85D2B] font-semibold mb-1">{info.value}</p>
                        <p className="text-sm text-[#6B7280]">{info.subtext}</p>
                      </CardContent>
                    </Card>
                  </a>
                ) : (
                  <Card className="group h-full border-0 transition-all duration-500 hover:-translate-y-2 glass-card">
                    <CardContent className="p-6">
                      <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${info.color} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                        <info.icon className="w-7 h-7 text-white" />
                      </div>
                      <h3 className="text-lg font-bold text-[#1A1A1A] mb-2">{info.title}</h3>
                      <p className="text-[#E85D2B] font-semibold mb-1">{info.value}</p>
                      <p className="text-sm text-[#6B7280]">{info.subtext}</p>
                    </CardContent>
                  </Card>
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Contact Form & Map Section */}
      <section className="section-padding bg-white relative overflow-hidden">
        {/* Decorative background */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-[#E85D2B]/5 to-transparent" />
        
        <div className="container-premium relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="mb-8">
                <span className="inline-flex items-center gap-2 text-[#E85D2B] font-semibold text-sm uppercase tracking-wider">
                  <Send className="w-4 h-4" />
                  Send Message
                </span>
                <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A1A] mt-3">
                  Drop Us a Line
                </h2>
                <p className="text-[#6B7280] mt-3">
                  Fill out the form below and we'll get back to you within 24 hours.
                </p>
              </div>

              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center"
                >
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="text-xl font-bold text-green-800 mb-2">Message Sent!</h3>
                  <p className="text-green-700">Thank you for reaching out. We'll get back to you soon.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <Label htmlFor="name" className="text-[#1A1A1A] font-medium mb-2 block">
                        Full Name <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                        required
                        className="h-12 rounded-xl border-gray-200 focus:border-[#E85D2B] focus:ring-[#E85D2B]/20"
                      />
                    </div>
                    <div>
                      <Label htmlFor="email" className="text-[#1A1A1A] font-medium mb-2 block">
                        Email Address <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                        required
                        className="h-12 rounded-xl border-gray-200 focus:border-[#E85D2B] focus:ring-[#E85D2B]/20"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <Label htmlFor="phone" className="text-[#1A1A1A] font-medium mb-2 block">
                        Phone Number
                      </Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+254 722 123 456"
                        className="h-12 rounded-xl border-gray-200 focus:border-[#E85D2B] focus:ring-[#E85D2B]/20"
                      />
                    </div>
                    <div>
                      <Label htmlFor="subject" className="text-[#1A1A1A] font-medium mb-2 block">
                        Subject <span className="text-red-500">*</span>
                      </Label>
                      <select
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        className="w-full h-12 px-4 rounded-xl border border-gray-200 focus:border-[#E85D2B] focus:ring-2 focus:ring-[#E85D2B]/20 outline-none bg-white"
                      >
                        <option value="">Select a subject</option>
                        <option value="general">General Inquiry</option>
                        <option value="products">Product Information</option>
                        <option value="order">Order Status</option>
                        <option value="support">Technical Support</option>
                        <option value="bulk">Bulk Order</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="message" className="text-[#1A1A1A] font-medium mb-2 block">
                      Message <span className="text-red-500">*</span>
                    </Label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us how we can help you..."
                      required
                      rows={5}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#E85D2B] focus:ring-2 focus:ring-[#E85D2B]/20 outline-none resize-none"
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full h-14 text-base font-semibold bg-[#E85D2B] hover:bg-[#C94A1E] rounded-xl shadow-lg shadow-orange-500/30"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Sending...
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <Send className="w-5 h-5" />
                        Send Message
                      </span>
                    )}
                  </Button>
                </form>
              )}
            </motion.div>

            {/* Map & Social Section */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="space-y-8"
            >
              {/* Map Placeholder */}
              <div className="relative h-[400px] rounded-3xl overflow-hidden shadow-2xl">
                <div className="absolute inset-0 bg-gradient-to-br from-gray-100 to-gray-200">
                  {/* Stylized Map Background */}
                  <div className="absolute inset-0 opacity-30">
                    <svg className="w-full h-full" viewBox="0 0 800 400">
                      <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#E85D2B" strokeWidth="0.5"/>
                      </pattern>
                      <rect width="100%" height="100%" fill="url(#grid)" />
                    </svg>
                  </div>
                  
                  {/* Location Marker */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="relative">
                      <div className="w-20 h-20 bg-[#E85D2B]/20 rounded-full animate-ping absolute" />
                      <div className="w-20 h-20 bg-[#E85D2B]/10 rounded-full animate-pulse absolute" />
                      <div className="relative w-14 h-14 bg-gradient-to-br from-[#E85D2B] to-[#C94A1E] rounded-full flex items-center justify-center shadow-xl">
                        <MapPin className="w-7 h-7 text-white" />
                      </div>
                    </div>
                  </div>
                  
                  {/* Location Info Card */}
                  <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm rounded-2xl p-5 shadow-xl">
                    <h3 className="font-bold text-[#1A1A1A] mb-1">Mumbele Hardware Store</h3>
                    <p className="text-sm text-[#6B7280] mb-3">Industrial Area, Enterprise Road, Nairobi</p>
                    <a 
                      href="https://maps.google.com" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-[#E85D2B] font-semibold text-sm hover:gap-3 transition-all"
                    >
                      Get Directions
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Social Media */}
              <div className="bg-gradient-to-br from-[#256F46] to-[#1B5233] rounded-3xl p-8 text-white">
                <h3 className="text-xl font-bold mb-3">Follow Us</h3>
                <p className="text-white/80 mb-6">Stay updated with our latest products and offers</p>
                <div className="flex gap-4">
                  {[
                    { icon: Facebook, href: '#' },
                    { icon: Instagram, href: '#' },
                    { icon: Twitter, href: '#' },
                    { icon: Linkedin, href: '#' },
                  ].map((social, index) => (
                    <a
                      key={index}
                      href={social.href}
                      className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center hover:bg-white/20 transition-all hover:scale-110 border border-white/20"
                    >
                      <social.icon className="w-5 h-5" />
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding bg-[#FAF9F7] relative">
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-[#E85D2B]/5 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2" />
        
        <div className="container-premium relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-flex items-center gap-2 text-[#256F46] font-semibold text-sm uppercase tracking-wider">
              <MessageCircle className="w-4 h-4" />
              FAQ
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1A1A1A] mt-3">
              Frequently Asked Questions
            </h2>
            <p className="text-[#6B7280] mt-4 max-w-2xl mx-auto text-lg">
              Find quick answers to common questions about our products and services
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="max-w-3xl mx-auto space-y-4"
          >
            {faqs.map((faq, index) => (
              <motion.div key={index} variants={itemVariants}>
                <Card className="border-0 transition-all duration-300 glass-card overflow-hidden hover:shadow-xl">
                  <button
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    className="w-full p-6 text-left flex items-center justify-between"
                  >
                    <span className="font-semibold text-[#1A1A1A] pr-4">{faq.question}</span>
                    <ChevronDown 
                      className={`w-5 h-5 text-[#E85D2B] flex-shrink-0 transition-transform duration-300 ${
                        openFaq === index ? 'rotate-180' : ''
                      }`} 
                    />
                  </button>
                  <motion.div
                    initial={false}
                    animate={{ height: openFaq === index ? 'auto' : 0 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6">
                      <Separator className="mb-4" />
                      <p className="text-[#6B7280] leading-relaxed">{faq.answer}</p>
                    </div>
                  </motion.div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-[#256F46] via-[#1B5233] to-[#0F3D28] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-40 h-40 border-2 border-white rounded-full" />
          <div className="absolute bottom-20 right-20 w-60 h-60 border-2 border-white rounded-full" />
        </div>
        
        <div className="absolute top-0 right-0 w-1/2 h-full bg-[#E85D2B]/10 blur-[150px]" />
        
        <div className="container-premium relative text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
              Prefer to Talk?
            </h2>
            <p className="text-white/70 mb-10 max-w-2xl mx-auto text-lg leading-relaxed">
              Our customer service team is available Monday to Saturday, 8AM to 6PM. 
              Call or WhatsApp us for immediate assistance.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="tel:+254722123456">
                <Button size="lg" className="btn-primary text-base h-14 px-8 rounded-xl">
                  <Phone className="w-5 h-5 mr-2" />
                  Call Now
                </Button>
              </a>
              <a href="https://wa.me/254722123456" target="_blank" rel="noopener noreferrer">
                <Button size="lg" variant="outline" className="h-14 px-8 text-base border-white/30 text-white hover:bg-white hover:text-[#256F46] bg-white/5 backdrop-blur-sm rounded-xl">
                  <MessageCircle className="w-5 h-5 mr-2" />
                  WhatsApp Us
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
