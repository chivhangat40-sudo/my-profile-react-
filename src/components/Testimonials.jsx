import { motion } from 'framer-motion'
import TestimonialScroll from './ui/testimonial-scroll'
const testimonialsData = [
  {
    id: 1,
    quote:
      "He is super fast and creative, delivered the website design within a week. Highly skilled and professional designer!",
    name: "Tawanda Moyo",
    role: "Product Designer",
    image: "https://i.pinimg.com/1200x/7d/a2/67/7da2672e741e86f6898f683b67ccddaa.jpg",
    verified: true,
    url: "https://example.com/tawanda-moyo",
  },
  {
    id: 2,
    quote:
      "Impressed by the professionalism and attention to details in UI design. Highly Recommended!",
    name: "Nokuthula Dube",
    role: "Startup Founder",
    image: "https://i.pinimg.com/736x/12/df/35/12df350658692486879620cb58feee19.jpg",
    verified: true,
    url: "https://example.com/nokuthula-dube",
  },
  {
    id: 3,
    quote:
      "A seamless experience from start to finish. Made our app design and experience really impressive.",
    name: "Tendai Chirwa",
    role: "Tech Lead",
    image: "https://i.pinimg.com/736x/1c/65/b3/1c65b3c672767808e39ba1669c8e1482.jpg",
    verified: true,
    url: "https://example.com/tendai-chirwa",
  },
  {
    id: 4,
    quote:
      "Delivered beyond expectations — fast and with care for UX. Amazing work!",
    name: "Rudo Matheka",
    role: "Creative Director",
    image: "https://i.pinimg.com/736x/6e/63/58/6e6358ef349209617b2acd0f2f4125b6.jpg",
    verified: true,
    url: "https://example.com/rudo-matheka",
  },
  {
    id: 5,
    quote:
      "A pleasure to work with; pragmatic and creatively strong. Highly talented!",
    name: "Farai Ngoma",
    role: "CEO",
    image: "https://i.pinimg.com/736x/a9/90/56/a990569693c2a3594f78ab637926bc9f.jpg",
    verified: true,
    url: "https://example.com/farai-ngoma",
  },
  {
    id: 6,
    quote:
      "Helped our team ship a clean, well-documented frontend. Exceptional quality!",
    name: "Chiedza Nyoni",
    role: "PM",
    image: "https://i.pinimg.com/736x/b5/92/07/b5920724ed2120a34e511b75a06bdde2.jpg",
    verified: true,
    url: "https://example.com/chiedza-nyoni",
  },
  {
    id: 7,
    quote:
      "Outstanding portfolio and creativity. Recommended to anyone seeking professional design work.",
    name: "Anesu Johnson",
    role: "Marketing Director",
    image: "https://i.pinimg.com/736x/ac/b0/6f/acb06f8ba5b9e5c2d41eaf46869c64de.jpg",
    verified: true,
    url: "https://example.com/alex-johnson",
  },
  {
    id: 8,
    quote:
      "Exceptional attention to detail and user experience. A true professional!",
    name: "Sarudzai Chen",
    role: "Product Manager",
    image: "https://i.pinimg.com/736x/81/a2/74/81a274eb37bcdf025becdbcffe863470.jpg",
    verified: true,
    url: "https://example.com/sarah-chen",
  },
  {
    id: 9,
    quote:
      "Brilliant design solutions that exceeded all our expectations. Highly commended!",
    name: "Jemusi Wilson",
    role: "CTO",
    image: "https://i.pinimg.com/736x/ed/fa/2c/edfa2c18c4408cebee2d5a43a8c6f0d2.jpg",
    verified: true,
    url: "https://example.com/james-wilson",
  },
  {
    id: 10,
    quote:
      "Amazing work ethics and innovative approach. Would work together again!",
    name: "Ema Davis",
    role: "Founder",
    image: "https://i.pinimg.com/736x/a3/8b/76/a38b76a2832e89a3e132d2058a387385.jpg",
    verified: true,
    url: "https://example.com/emma-davis",
  },
]
export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        {}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mb-8"
        >
          <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-violet-400 via-cyan-300 to-violet-400 bg-clip-text text-transparent mb-2">
            What People Say
          </h2>
          <p className="text-slate-300 text-lg">
            Testimonials from amazing clients and collaborators around the world
          </p>
        </motion.div>
        <TestimonialScroll testimonials={testimonialsData} autoScrollDuration={50} />
      </div>
      {}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl opacity-20"></div>
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl opacity-20"></div>
        <div className="absolute bottom-40 left-10 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl opacity-15"></div>
      </div>
    </section>
  )
}