"use client"

import Image from "next/image"
import Link from "next/link"

export default function EditorialHome() {
	return (
		<main
			className="relative h-screen overflow-hidden bg-white text-black"
			style={{ fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif' }}
		>
			<h1
				className="group absolute left-0 right-0 top-0 z-20 w-full px-1 text-left text-[clamp(40px,4.2vw,76px)] font-extrabold uppercase leading-[0.92] tracking-[-0.04em]"
				style={{ wordSpacing: "0.18em" }}
			>
				<span className="home-line flex w-full items-baseline justify-between transition-transform duration-500 ease-out group-hover:translate-x-[8px]">
					<span className="whitespace-nowrap">I’M ROBIN,</span>
					<span className="whitespace-nowrap">A VISUAL DESIGN</span>
					<span className="whitespace-nowrap">STUDENT</span>
				</span>
				<span className="home-line flex w-full items-baseline justify-between transition-transform duration-500 ease-out delay-75 group-hover:translate-x-[-6px]">
					<span className="whitespace-nowrap">WORKING ACROSS</span>
					<span className="whitespace-nowrap">BRANDING, WEB</span>
				</span>
				<span className="home-line flex w-full items-baseline justify-between transition-transform duration-500 ease-out delay-100 group-hover:translate-x-[7px]">
					<span className="whitespace-nowrap">DESIGN,</span>
					<span className="whitespace-nowrap">EDITORIAL</span>
					<span className="whitespace-nowrap">DESIGN,</span>
				</span>
				<span className="home-line flex w-full items-baseline justify-between transition-transform duration-500 ease-out delay-150 group-hover:translate-x-[-5px]">
					<span className="whitespace-nowrap">PRINT,</span>
					<span className="whitespace-nowrap">VISUAL SYSTEMS</span>
					<span className="whitespace-nowrap">AND</span>
				</span>
				<span className="home-line block w-full transition-transform duration-500 ease-out delay-200 group-hover:translate-x-[9px]">IMAGE-MAKING.</span>
			</h1>

			<figure className="absolute bottom-0 left-[44%] z-10 h-[76vh] w-[clamp(320px,34vw,500px)] overflow-hidden bg-neutral-200">
				<Image
					src="/IMG22.jpg"
					alt="Robin portrait"
					width={900}
					height={1200}
					priority
					sizes="(max-width: 768px) 320px, 500px"
					className="h-full w-full object-cover object-center grayscale"
				/>
			</figure>

			<nav className="absolute bottom-3 left-3 z-20 flex flex-col text-[12px] font-bold uppercase leading-[0.9] md:bottom-4 md:left-4">
				<Link href="/projects" className="hover:text-black">
					Projects
				</Link>
				<Link href="/about" className="hover:text-black">
					About
				</Link>
				<a href="https://www.linkedin.com/in/robin-bruyninckx-ba01b6294/" target="_blank" rel="noopener noreferrer" className="hover:text-black">
					LinkedIn
				</a>
				<a href="https://www.instagram.com/robinbruyninck/" target="_blank" rel="noopener noreferrer" className="hover:text-black">
					Instagram
				</a>
				<Link href="/contact" className="hover:text-black">
					Contact
				</Link>
			</nav>

			<style jsx>{`
				@media (prefers-reduced-motion: reduce) {
					.home-line {
						transition: none !important;
						transform: none !important;
					}
				}
			`}</style>
		</main>
	)
}
