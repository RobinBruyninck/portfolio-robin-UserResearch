import Image from "next/image"
import Link from "next/link"

export default function ProjectsPage() {
  return (
    <main
      className="relative flex min-h-screen bg-white px-4 py-6 text-black md:px-8 md:py-8"
      style={{ fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif' }}
    >
      <h1 className="pointer-events-none relative z-40 mx-auto flex h-[84vh] w-full max-w-[1600px] flex-col justify-between pl-[6%] md:pl-[8%] text-[clamp(3.2rem,15vw,11rem)] font-black uppercase leading-[0.76] tracking-[-0.065em]">
        <span className="block">PRO</span>
        <span className="block pl-[27%] md:pl-[35%]">JEC</span>
        <span className="block pl-[56%] md:pl-[66%]">TS</span>
      </h1>

      <a
        href="/Project%201.jpg"
        target="_blank"
        rel="noopener noreferrer"
        className="pointer-events-auto absolute bottom-[4%] left-[14%] z-10 hidden w-[clamp(290px,26vw,410px)] cursor-pointer transition-transform duration-300 ease-out hover:scale-[1.015] active:scale-[0.995] md:block"
      >
        <div className="w-full">
          <Image
            src="/Project 1.jpg"
            alt="Artwork poster"
            width={1200}
            height={1200}
            sizes="16vw"
            className="h-auto w-full object-contain"
            priority
          />
        </div>
      </a>

      <a
        href="/project2.jpg"
        target="_blank"
        rel="noopener noreferrer"
        className="pointer-events-auto absolute left-[46%] top-[8%] z-10 hidden w-[clamp(240px,32vw,460px)] cursor-pointer transition-transform duration-300 ease-out hover:scale-[1.015] active:scale-[0.995] md:block"
      >
        <div className="relative aspect-[16/9] w-full overflow-hidden">
          <Image
            src="/project2.jpg"
            alt="Graphic artwork"
            fill
            sizes="32vw"
            className="object-contain"
            priority
          />
        </div>
      </a>

      <a
        href="/Project%204.jpg"
        target="_blank"
        rel="noopener noreferrer"
        className="pointer-events-auto absolute left-[6%] top-[40px] z-0 hidden w-[clamp(350px,32vw,520px)] cursor-pointer transition-transform duration-300 ease-out hover:scale-[1.015] active:scale-[0.995] md:block"
      >
        <div className="relative aspect-[3/4] w-full overflow-hidden">
          <Image
            src="/Project 4.jpg"
            alt="Project artwork four"
            fill
            sizes="14vw"
            className="object-contain"
            priority
          />
        </div>
      </a>

      <a
        href="/project3.jpg"
        target="_blank"
        rel="noopener noreferrer"
        className="pointer-events-auto absolute right-[6%] top-[28%] z-10 hidden w-[clamp(240px,18vw,320px)] cursor-pointer transition-transform duration-300 ease-out hover:scale-[1.015] active:scale-[0.995] md:block"
      >
        <div className="relative aspect-[3/4] w-full overflow-hidden">
          <Image
            src="/project3.jpg"
            alt="Project artwork three"
            fill
            sizes="13vw"
            className="object-contain"
            priority
          />
        </div>
      </a>

      <Link
        href="/projects/portfolio-video"
        className="absolute bottom-[9%] left-[46%] z-20 hidden w-[clamp(240px,24vw,420px)] cursor-pointer transition-transform duration-300 ease-out hover:scale-[1.015] active:scale-[0.995] md:block"
      >
        <div className="relative aspect-[16/9] w-full overflow-hidden">
          <video
            className="pointer-events-none h-full w-full object-cover"
            muted
            playsInline
            preload="metadata"
          >
            <source src="/portfolio%20.mp4#t=0.8" type="video/mp4" />
          </video>
        </div>
      </Link>

      <nav className="absolute bottom-3 left-3 z-20 flex flex-col text-[12px] font-bold uppercase leading-[0.9] md:bottom-4 md:left-4">
        <Link href="/" className="hover:text-black">
          Home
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
    </main>
  )
}