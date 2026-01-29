import Image from "next/image";
import Link from "next/link";
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";

export default function Home() {
  return (
    <body className="min-h-screen flex flex-col">
      <main className="bg-black font-sans flex-grow">
        <nav className="flex items-center justify-between px-10 py-4 bg-black shadow">
          <h1 className="font-bold text-xl text-white">PORTOFOLIO</h1>
          <div className="flex items-center gap-6 font-bold">
            <a href="#projects" className="text-white hover:text-purple-800">Projects</a>
            <a href="/data" className="text-white hover:text-purple-800">Data</a>
            <a href="/" className="text-white hover:text-purple-800">About Me</a>
            <Link href="/contact" className="bg-purple-800 text-white px-4 py-2 rounded-xl hover:bg-purple-900">
              Contact Me
            </Link>
          </div>
        </nav>

        {/* <section className="bg-gradient-to-r from-indigo-900 via-purple-400 to-yellow-300 px-20 py-30"> */}
        <section className="bg-black px-20 py-30">
          <div className="flex items-center justify-center">
            <Image
              src="/zira.jpeg"
              alt="Profile Picture"
              width={250}
              height={250}
              className="rounded-4xl"
            />
          </div>
          <div className="gap-4 flex flex-col items-center justify-center text-center py-5">
            <div>
              <h1 className="font-bold text-4xl text-white">Hello, I'm <span className="text-purple-800">Zira</span></h1>
            </div>
            <h1 className="font-bold text-4xl text-white">Fullstack Developer</h1>
            <p className="text-white text-sm max-w-xl">I am a student who is passionate about coding and has a strong interest in fullstack web development. I am experienced in building web applications from both the frontend and backend using HTML, CSS, Bootstrap, JavaScript, PHP, and frameworks such as Laravel, React, and Next.js, including API integration. For me, coding is a continuous learning process to create functional, efficient, and meaningful digital solutions.</p>
          </div>
          <div className="flex items-center justify-center">
            <Link href="https://github.com/NaziraWahdhani" className="font-bold bg-purple-800 text-white px-4 py-2 rounded-xl hover:bg-purple-900" target="_blank">
              My Github
            </Link>
          </div>
        </section>

        <div className="flex flex-col items-center justify-center">
          <h1 className="font-bold text-xl">Projects</h1>
          <p className="text-sm">Some of my projects i built, click view all for all projects.</p>
        </div>
      </main>


      <footer className="px-10 py-6 bg-black text-white">
        <h1 className="font-bold text-4xl">Naziratul Wahdhani</h1>
        <p className="text-sm">Built by me, avilable on <span><Link href="https://github.com/NaziraWahdhani" className="text-white hover:text-purple-800" target="_blank">GitHub</Link></span>.</p>
        <div className="flex gap-3 bg-slate-900 px-2 py-2 rounded-full w-fit">
          <Link href="https://github.com/NaziraWahdhani" className="hover:text-purple-400" target="_blank"><FaGithub /></Link>
          <Link href="https://www.instagram.com/naszira_/" className="hover:text-purple-400" target="_blank"><FaInstagram /></Link>
          <Link href="#linkedin" className="hover:text-purple-400" target="_blank"><FaLinkedin /></Link>
        </div>
        <div className="text-sm"><p>&copy; {new Date().getFullYear()} <span><Link href="https://github.com/NaziraWahdhani" className="text-white hover:text-purple-800" target="_blank">NaziraWahdhani</Link></span> All Rights Reserved.</p></div>
      </footer>
    </body>
  );
}
