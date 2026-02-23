'use client';import React from 'react';import{createPortal}from'react-dom';import{MenuToggleIcon}from'./menu-toggle-icon';import{cn}from'@/lib/utils';import{Button}from'./button';import{NavigationMenu,NavigationMenuContent,NavigationMenuItem,NavigationMenuLink,NavigationMenuList,NavigationMenuTrigger,}from'@/components/ui/navigation-menu';import{Code,Github,Linkedin,Mail,FileText,Briefcase,BookOpen,Award,ExternalLink,ArrowRight,}from'lucide-react';type LinkItem={title:string;href:string;icon:React.ComponentType<any>;description?:string;};export function Header({onLoginClick,onDemoSignClick}:{onLoginClick?:()=>void;onDemoSignClick?:()=>void}){const[open,setOpen]=React.useState(false);const scrolled=useScroll(10);React.useEffect(()=>{if(open){document.body.style.overflow='hidden';}else{document.body.style.overflow='';} return()=>{document.body.style.overflow='';};},[open]);
	return (
		<header
			className={cn('sticky top-0 z-50 w-full border-b border-transparent', {
				'bg-[#030303]/80 supports-[backdrop-filter]:bg-[#030303]/50 border-white/[0.08] backdrop-blur-lg':
					scrolled,
			})}
		>
			<nav className="mx-auto flex h-14 w-full max-w-5xl items-center justify-between px-4">
				<div className="flex items-center gap-5">
					<a href="#" className="hover:bg-white/[0.05] rounded-md p-2 transition" title="Home">
						<WordmarkIcon className="h-5 text-white" />
					</a>
					<nav className="hidden md:flex gap-4 items-center">
						<div className="relative group">
							<button className="text-white/80 hover:text-white hover:bg-white/[0.05] rounded-md p-2 transition">Work</button>
							<div className="absolute left-0 mt-2 w-48 bg-[#07070a] border border-white/[0.06] rounded-md shadow-lg opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-opacity">
								<a href="#projects" className="block px-4 py-2 text-sm text-white/80 hover:bg-white/[0.03]">Featured Projects</a>
								<a href="#case-studies" className="block px-4 py-2 text-sm text-white/80 hover:bg-white/[0.03]">Case Studies</a>
								<a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer" className="block px-4 py-2 text-sm text-white/80 hover:bg-white/[0.03]">GitHub</a>
							</div>
						</div>
						<div className="relative group">
							<button className="text-white/80 hover:text-white hover:bg-white/[0.05] rounded-md p-2 transition">About</button>
							<div className="absolute left-0 mt-2 w-48 bg-[#07070a] border border-white/[0.06] rounded-md shadow-lg opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-opacity">
								<a href="#about" className="block px-4 py-2 text-sm text-white/80 hover:bg-white/[0.03]">About Me</a>
								<a href="#experience" className="block px-4 py-2 text-sm text-white/80 hover:bg-white/[0.03]">Experience</a>
								<a href="#tech-stack" className="block px-4 py-2 text-sm text-white/80 hover:bg-white/[0.03]">Tech Stack</a>
							</div>
						</div>
						<a href="#skills" className="text-white/80 hover:text-white hover:bg-white/[0.05] rounded-md p-2 transition">Skills</a>
						<a href="#testimonials" className="text-white/80 hover:text-white hover:bg-white/[0.05] rounded-md p-2 transition">Testimonials</a>
						<a href="#contact" className="text-white/80 hover:text-white hover:bg-white/[0.05] rounded-md p-2 transition">Contact</a>
					</nav>
				</div>
				<div className="hidden items-center gap-2 md:flex">
					<Button
							className="bg-green-600 text-white hover:bg-green-700"
							onClick={onDemoSignClick}
						>
							Sign Demo
						</Button>
						<Button
							className="bg-blue-600 text-white hover:bg-blue-700"
							onClick={onLoginClick}
						>
							Login
						</Button>
					<Button className="bg-white text-[#030303] hover:bg-white/90" asChild>
						<a href="mailto:your.email@example.com?subject=Let's%20Work%20Together">
							Get in Touch
						</a>
					</Button>
				</div>
				<Button
					size="icon"
					variant="outline"
					onClick={() => setOpen(!open)}
					className="md:hidden border-white/[0.2] text-white/80"
					aria-expanded={open}
					aria-controls="mobile-menu"
					aria-label="Toggle menu"
				>
					<MenuToggleIcon open={open} className="h-5 w-5" duration={300} />
				</Button>
			</nav>
			<MobileMenu open={open} className="flex flex-col justify-between gap-2 overflow-y-auto">
				<NavigationMenu className="max-w-full">
					<div className="flex w-full flex-col gap-y-2 text-white/80">
						<span className="text-sm font-medium px-2 text-white">Work</span>
						{workLinks.map((link) => (
							<ListItem key={link.title} {...link} />
						))}
						<span className="text-sm font-medium px-2 text-white mt-2">About</span>
						{aboutLinks.map((link) => (
							<ListItem key={link.title} {...link} />
						))}
						{socialLinks.map((link) => (
							<ListItem key={link.title} {...link} />
						))}
					</div>
				</NavigationMenu>
				<div className="flex flex-col gap-2">
					<Button className="w-full bg-white text-[#030303] hover:bg-white/90" asChild>
						<a href="mailto:your.email@example.com?subject=Let's%20Work%20Together">
							Get in Touch
						</a>
					</Button>
				</div>
			</MobileMenu>
		</header>
	);
}
type MobileMenuProps = React.ComponentProps<'div'> & {
	open: boolean;
};
function MobileMenu({ open, children, className, ...props }: MobileMenuProps) {
	if (!open || typeof window === 'undefined') return null;
	return createPortal(
		<div
			id="mobile-menu"
			className={cn(
				'bg-[#030303]/95 supports-[backdrop-filter]:bg-[#030303]/50 backdrop-blur-lg',
				'fixed top-14 right-0 bottom-0 left-0 z-40 flex flex-col overflow-hidden border-y border-white/[0.08] md:hidden',
			)}
		>
			<div
				data-slot={open ? 'open' : 'closed'}
				className={cn(
					'data-[slot=open]:animate-in data-[slot=open]:zoom-in-97 ease-out',
					'w-full h-full p-4',
					className,
				)}
				{...props}
			>
				{children}
			</div>
		</div>,
		document.body,
	);
}
function ListItem({
	title,
	description,
	icon: Icon,
	className,
	href,
	...props
}: React.ComponentProps<typeof NavigationMenuLink> & LinkItem) {
	return (
		<NavigationMenuLink
			className={cn(
				'w-full flex flex-row gap-x-2 data-[active=true]:focus:bg-white/[0.08] data-[active=true]:hover:bg-white/[0.08] data-[active=true]:bg-white/[0.05] data-[active=true]:text-white hover:bg-white/[0.08] hover:text-white focus:bg-white/[0.08] focus:text-white rounded-sm p-2 transition text-white/80',
				className
			)}
			{...props}
			asChild
		>
			<a href={href}>
				<div className="bg-white/[0.03] flex aspect-square h-12 w-12 items-center justify-center rounded-md border border-white/[0.1] shadow-sm">
					<Icon className="text-white/60 h-5 w-5" />
				</div>
				<div className="flex flex-col items-start justify-center">
					<span className="font-medium text-white/90">{title}</span>
					<span className="text-white/40 text-xs">{description}</span>
				</div>
			</a>
		</NavigationMenuLink>
	);
}
const workLinks: LinkItem[] = [
	{
		title: 'Featured Projects',
		href: '#projects',
		description: 'Check out my best work',
		icon: Briefcase,
	},
	{
		title: 'Case Studies',
		href: '#case-studies',
		description: 'In-depth project breakdowns',
		icon: FileText,
	},
	{
		title: 'GitHub',
		href: 'https://github.com/yourusername',
		description: 'Explore my repositories',
		icon: Github,
	},
	{
		title: 'Open Source',
		href: 'https://github.com/yourusername?tab=repositories&q=&type=source&language=',
		description: 'Community contributions',
		icon: ExternalLink,
	},
];
const aboutLinks: LinkItem[] = [
	{
		title: 'My Story',
		href: '#about',
		description: 'Learn about my background',
		icon: BookOpen,
	},
	{
		title: 'Experience',
		href: '#experience',
		description: 'Skills and expertise',
		icon: Award,
	},
	{
		title: 'Tech Stack',
		href: '#tech-stack',
		description: 'Tools I work with',
		icon: Code,
	},
];
const socialLinks: LinkItem[] = [
	{
		title: 'GitHub',
		href: 'https://github.com/yourusername',
		icon: Github,
	},
	{
		title: 'LinkedIn',
		href: 'https://linkedin.com/in/yourprofile',
		icon: Linkedin,
	},
	{
		title: 'Email',
		href: 'mailto:your.email@example.com',
		icon: Mail,
	},
];
function useScroll(threshold: number) {
	const [scrolled, setScrolled] = React.useState(false);
	const onScroll = React.useCallback(() => {
		setScrolled(window.scrollY > threshold);
	}, [threshold]);
	React.useEffect(() => {
		window.addEventListener('scroll', onScroll);
		return () => window.removeEventListener('scroll', onScroll);
	}, [onScroll]);
	React.useEffect(() => {
		onScroll();
	}, [onScroll]);
	return scrolled;
}
const WordmarkIcon = (props: React.ComponentProps<"svg">) => (
	<svg viewBox="0 0 32 32" fill="currentColor" {...props}>
		<path d="M16 2C8.27 2 2 8.27 2 16s6.27 14 14 14 14-6.27 14-14S23.73 2 16 2zm0 4c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm4 16H12v-2.5c0-1.1.9-2 2-2h4c1.1 0 2 .9 2 2V22z" />
	</svg>
);