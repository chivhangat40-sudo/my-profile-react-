import React from 'react'
import { motion } from 'framer-motion'
import Gallery4 from './ui/gallery4'
export default function Projects() {
  const portfolioProjects = [
    {
      id: 1,
      title: 'The Ludo Game',
      description: 'A browser Ludo board game with multiplayer support and animation.',
      image: 'https://i.pinimg.com/736x/7f/47/6f/7f476f7d3d4a6984f98d0fc5780c99bb.jpg',
      tech: ['React', 'Canvas', 'WebSocket'],
      github: 'https://github.com/chivhangat40-sudo/ludo-game',
      demo: 'https://trevourtchivhanga.sigmasystems.co.zw/projects/ludo-game-javascript/',
    },
    {
      id: 2,
      title: 'Simple Age Checker',
      description: 'Small utility that validates age and offers recommendations based on input.',
      image: 'https://i.pinimg.com/736x/17/fa/96/17fa969e049786c5e2abc270ab98522d.jpg',
      tech: ['Vanilla JS', 'HTML', 'CSS'],
      github: 'https://github.com/chivhangat40-sudo/simple-age-checker',
      cpanel: 'https://trevourtchivhanga.sigmasystems.co.zw/projects/simple-age-checker/',
    },
    {
      id: 3,
      title: 'Tip Calculator',
      description: 'Calculate service tip amounts and split bills easily.',
      image: 'https://i.pinimg.com/1200x/71/d9/4b/71d94bcf2ed49b8ac473fc9fe3e75798.jpg',
      tech: ['React', 'Tailwind CSS'],
      github: 'https://github.com/chivhangat40-sudo/tip-calculator',
      cpanel: 'https://trevourtchivhanga.sigmasystems.co.zw/projects/tip-calculator/',
    },
    {
      id: 4,
      title: 'My Mentors Bio',
      description: 'A simple biography showcase for mentors with contact links.',
      image: 'https://i.pinimg.com/1200x/d3/17/ea/d317ea47ba5b473ee7fa65bcc3247595.jpg',
      tech: ['React', 'CSS'],
      github: 'https://github.com/chivhangat40-sudo/my-mentors-bio',
      cpanel: 'https://trevourtchivhanga.sigmasystems.co.zw/projects/my-mentors-bio/',
    },
    {
      id: 5,
      title: 'Mixins Assignment',
      description: 'A collection of reusable SCSS mixin components and utilities.',
      image: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=800&q=80&auto=format&fit=crop',
      tech: ['SCSS', 'CSS'],
      github: 'https://github.com/chivhangat40-sudo/mixins-assignment',
      cpanel: 'https://trevourtchivhanga.sigmasystems.co.zw/projects/mixins-assignment/',
    },
    {
      id: 6,
      title: 'LudoGame React',
      description: 'A React rewrite of the Ludo game with improved UX and single-player mode.',
      image: 'https://i.pinimg.com/736x/dd/2f/f7/dd2ff711ce0ecf70e5170f5de81cf816.jpg',
      tech: ['React', 'TypeScript'],
      github: 'https://github.com/chivhangat40-sudo/ludo-react-game',
      demo: 'https://trevourtchivhanga.sigmasystems.co.zw/projects/ludo-game-javascript/',
    },
    {
      id: 7,
      title: 'React Web Application',
      description: 'A modern web application built with React and responsive design.',
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80&auto=format&fit=crop',
      tech: ['React', 'Tailwind CSS'],
      github: 'https://github.com/chivhangat40-sudo/react-web-application',
      cpanel: 'https://trevourtchivhanga.sigmasystems.co.zw/projects/react-web-application/',
      netlify: 'https://website-react-app1.netlify.app/',
    },
    {
      id: 8,
      title: 'Array Loop Assignment',
      description: 'Assignment demonstrating array methods and loop concepts.',
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80&auto=format&fit=crop',
      tech: ['JavaScript', 'HTML', 'CSS'],
      github: 'https://github.com/chivhangat40-sudo/array-loop-assignment',
      cpanel: 'https://trevourtchivhanga.sigmasystems.co.zw/projects/array-loop-assignment/',
    },
    {
      id: 9,
      title: 'The Box Assignment',
      description: 'CSS layout and styling assignment for box model mastery.',
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80&auto=format&fit=crop',
      tech: ['HTML', 'CSS'],
      github: 'https://github.com/chivhangat40-sudo/the-box-assignment',
      cpanel: 'https://trevourtchivhanga.sigmasystems.co.zw/projects/the-box-assignment/',
    },
    {
      id: 10,
      title: 'My Bio Website (HTML)',
      description: 'Personal biography website built with semantic HTML.',
      image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&q=80&auto=format&fit=crop',
      tech: ['HTML'],
      github: 'https://github.com/chivhangat40-sudo/my-bio-website-html',
      cpanel: 'https://trevourtchivhanga.sigmasystems.co.zw/projects/my-personal-profile-html-only/',
    },
    {
      id: 11,
      title: 'My Bio Website (HTML + CSS)',
      description: 'Enhanced biography website with styling and responsive design.',
      image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&q=80&auto=format&fit=crop',
      tech: ['HTML', 'CSS'],
      github: 'https://github.com/chivhangat40-sudo/my-bio-website-html-css',
      cpanel: 'https://trevourtchivhanga.sigmasystems.co.zw/my-personal-website-html%2bcss/',
    },
    {
      id: 12,
      title: 'My Bio Website (Bootstrap + SASS)',
      description: 'Advanced biography website using Bootstrap framework and SASS preprocessing.',
      image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&q=80&auto=format&fit=crop',
      tech: ['Bootstrap', 'SASS', 'HTML'],
      github: 'https://github.com/chivhangat40-sudo/my-bio-website-bootstrap-sass',
      cpanel: 'https://trevourtchivhanga.sigmasystems.co.zw/projects/my-personal-profile-bootstrap%2bsass/',
    },
    {
      id: 13,
      title: 'Number of Times App',
      description: 'Application to calculate and track number of times for various tasks.',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80&auto=format&fit=crop',
      tech: ['JavaScript', 'HTML', 'CSS'],
      github: 'https://github.com/chivhangat40-sudo/number-of-times-calculator',
      cpanel: 'https://trevourtchivhanga.sigmasystems.co.zw/projects/number-of-times-calculator/',
    },
    {
      id: 14,
      title: 'Students Program',
      description: 'Educational application for managing student data and programs.',
      image: 'https://images.unsplash.com/photo-1516321318423-f06f70504ce0?w=800&q=80&auto=format&fit=crop',
      tech: ['JavaScript', 'HTML', 'CSS'],
      github: 'https://github.com/chivhangat40-sudo/student-program',
      cpanel: 'https://trevourtchivhanga.sigmasystems.co.zw/projects/student-program/',
    },
    {
      id: 15,
      title: 'ECommerce Project',
      description: 'Full-featured e-commerce platform with shopping cart, product catalog, and payment integration.',
      image: 'https://images.unsplash.com/photo-1460925895917-adf4e565db91?w=800&q=80&auto=format&fit=crop',
      tech: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      github: 'https://github.com/chivhangat40-sudo/ecommerce-project',
      cpanel: 'https://trevourtchivhanga.sigmasystems.co.zw/projects/ecommerce-project/',
      netlify: 'https://e-commerce-project-react12.netlify.app/',
    },
    {
      id: 16,
      title: 'My Markdown Project',
      description: 'A fast, modern markdown-powered blog platform with live preview and easy publishing.',
      image: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=800&q=80&auto=format&fit=crop',
      tech: ['React', 'Markdown', 'Vite', 'Tailwind CSS'],
      github: 'https://github.com/chivhangat40-sudo/my-markdown-blog',
      cpanel: 'https://trevourtchivhanga.sigmasystems.co.zw/projects/my-markdown-project/',
      netlify: 'https://my-markdown-bog.netlify.app/',
    },
    {
      id: 17,
      title: 'Blog API + React',
      description: 'RESTful Blog API with a React frontend for seamless content management.',
      image: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?w=800&q=80&auto=format&fit=crop',
      tech: ['React', 'Express', 'MongoDB', 'REST API'],
      github: 'https://github.com/chivhangat40-sudo/my-blog-API-react-',
      cpanel: 'https://trevourtchivhanga.sigmasystems.co.zw/projects/blog-api/',
      netlify: 'https://my-blog-api-react.netlify.app/',
    },
    {
      id: 18,
      title: 'React Profile',
      description: 'Personal profile site built with React, featuring projects, skills, and contact info.',
      image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&q=80&auto=format&fit=crop',
      tech: ['React', 'Framer Motion', 'Tailwind CSS'],
      github: 'https://github.com/chivhangat40-sudo/my-profile-react-',
      cpanel: 'https://trevourtchivhanga.sigmasystems.co.zw/projects/personal-profile-website/',
      netlify: 'https://personal-profile-website.netlify.app/',
    },
  ]
  return (
    <section id="projects" className="container mx-auto px-4 py-16 md:py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="mb-8"
      >
        <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-violet-400 via-cyan-300 to-violet-400 bg-clip-text text-transparent mb-2">
          Featured Projects
        </h2>
        <p className="text-slate-300 text-lg">
          Explore my latest work and creative solutions
        </p>
      </motion.div>
      <Gallery4 projects={portfolioProjects} />
    </section>
  )
}