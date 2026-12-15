export const navItems = [
	{ name: "About", link: "#about", id: 1 },
	{ name: "Projects", link: "#projects", id: 2 },
	{ name: "Testimonials", link: "#testimonials", id: 3 },
	{ name: "Experiences", link: "#experiences", id: 4 },
	{ name: "Contact", link: "#contact", id: 5 },
];

export const gridItems = [
	{
		id: 1,
		title:
			"I prioritize quality over quantity, and fostering open communication ",
		description: "",
		className: "lg:col-span-3 md:col-span-6 md:row-span-4 lg:min-h-[60vh]",
		imgClassName: "w-full h-full",
		titleClassName: "justify-end",
		img: "/b1.svg",
		spareImg: "",
	},
	{
		id: 2,
		title: "I'm flexible with time zone communications",
		description: "",
		className: "lg:col-span-2 md:col-span-3 md:row-span-2 text-center",
		imgClassName: "",
		titleClassName: "justify-start",
		img: "",
		spareImg: "",
	},
	{
		id: 3,
		title: "My tech stack",
		description: "I constantly try to learn",
		className: "lg:col-span-2 md:col-span-3 md:row-span-2",
		imgClassName: "",
		titleClassName: "justify-center",
		img: "",
		spareImg: "",
	},
	{
		id: 4,
		title: "Tech enthusiast with a passion for development.",
		description: "",
		className: "lg:col-span-2 md:col-span-3 md:row-span-1",
		imgClassName: "",
		titleClassName: "justify-start",
		img: "/grid.svg",
		spareImg: "/b4.svg",
	},

	{
		id: 5,
		title: "Always try new features in a Playground",
		description: "The Inside Scoop",
		className: "md:col-span-3 md:row-span-2",
		imgClassName: "absolute right-0 bottom-0 md:w-96 w-60",
		titleClassName: "justify-center md:justify-start lg:justify-center",
		img: "/b5.svg",
		spareImg: "/grid.svg",
	},
	{
		id: 6,
		title: "Do you want to start a project together ?",
		description: "",
		className: "lg:col-span-2 md:col-span-3 md:row-span-1",
		imgClassName: "",
		titleClassName: "justify-center md:max-w-full max-w-60 text-center",
		img: "",
		spareImg: "",
	},
];

export const projects = [
	{
		id: 1,
		title: "LivePaper - Animated Wallpaper for Windows",
		des: "Animated wallpaper app for Windows built in Rust: library, rotation, smart pause on fullscreen and system tray integration",
		img: "/livepaper.png",
		iconLists: ["/rust.svg"],
		link: "https://github.com/Mathieux83/LivePaper/releases/tag/v0.3.0",
	},
	{
		id: 2,
		title: "anime-sama-cli-api - Python CLI",
		des: "Terminal application to download anime in VOSTFR and/or VF from anime-sama, published on PyPI",
		img: "/anime-sama.png",
		iconLists: ["/python.svg"],
		link: "https://github.com/Mathieux83/anime-sama_api",
	},
	{
		id: 3,
		title: "Liste-Courses - Web Application",
		des: "Web application to manage and organize shopping lists",
		img: "/p2.svg",
		iconLists: ["/re.svg", "/tail.svg", "/ts.svg", "/js.svg", "/pwa.svg"],
		link: "https://github.com/Mathieux83/Liste-Courses",
	},
	{
		id: 4,
		title: "GigiHesse 2.0 - Website",
		des: 'A simple website for "GigiHesse" to learn more about him and what he does',
		img: "/gighesse_site.svg",
		iconLists: ["/re.svg", "/tail.svg", "/ts.svg", "/three.svg", "/next.svg"],
		link: "https://github.com/Mathieux83/gigihesse2.0",
	},
	{
		id: 5,
		title: "ListMe - PWA Application",
		des: "Simplify your shopping with an all-in-one shopping list management PWA app",
		img: "/ListMe.svg",
		iconLists: ["/re.svg", "/tail.svg", "/ts.svg", "/js.svg", "/pwa.svg"],
		link: "https://github.com/Mathieux83/ListMe",
	},
];

export const testimonials = [
	{
		id: 1,
		quote:
			"Collaborating with Mathieux was an absolute pleasure. His professionalism, promptness and dedication to delivering outstanding results were evident throughout our project, even if he works alone. Mathieux’s enthusiasm for every facet of development really stands out. If you are looking to elevate your website and brand, Mathieux is the perfect partner.",
		name: "GigiHesse",
		title: "Artist - Independent",
		img: "/gigi.svg",
	},
];

export const companies = [
	{
		id: 1,
		name: "ovh",
		img: "/vh.svg",
		nameImg: "/ovhName.svg",
	},
	{
		id: 2,
		name: "github",
		img: "/github-mark-white.svg",
		nameImg: "/GitHub_Logo_White.svg",
	},
	{
		id: 3,
		name: "HOSTINGER",
		img: "/host.svg",
		nameImg: "/hostName.svg",
	},
	{
		id: 4,
		name: "Vercel",
		img: "/vercel.svg",
		nameImg: "/vercelName.svg",
	},
	{
		id: 5,
		name: "docker.",
		img: "/dock.svg",
		nameImg: "/dockerName.svg",
	},
];

export const workExperience = [
	{
		id: 1,
		title: "Full-Stack Developer",
		desc: "Building complete projects from scratch to deployment and maintenance.",
		className: "md:col-span-2",
		thumbnail: "/exp1.svg",
	},
	{
		id: 2,
		title: "Mobile App Dev - PWA Tech",
		desc: "Designed and developed progressive web apps (PWA) for mobile and desktop.",
		className: "md:col-span-2", // change to md:col-span-2
		thumbnail: "/exp2.svg",
	},
	{
		id: 3,
		title: "Freelance App Dev Project",
		desc: "Led the development of a web application for a client, from initial concept to deployment.",
		className: "md:col-span-2", // change to md:col-span-2
		thumbnail: "/exp3.svg",
	},
	{
		id: 4,
		title: "Lead Frontend & Backend Developer",
		desc: "Developed and maintained user-facing features using modern technologies.",
		className: "md:col-span-2",
		thumbnail: "/exp4.svg",
	},
];

export const socialMedia = [
	{
		id: 1,
		img: "/git.svg",
		title: "GitHub",
		link: "https://github.com/Mathieux83",
	},
	{
		id: 2,
		title: "Discord",
		img: "/discord.svg",
		link: "https://discord.com/users/480428304390684704",
	},
	{
		id: 3,
		title: "Facebook",
		img: "/facebook.svg",
		link: "https://www.facebook.com/profile.php?id=61578383736666",
	},
];
