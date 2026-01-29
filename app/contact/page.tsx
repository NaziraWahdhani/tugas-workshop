import Link from "next/link";
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";

export default function ContactPage() {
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

                <section className="flex items-center justify-center px-10 py-10">
                    <div className="max-w-4xl text-center">
                        <h1 className="text-3xl font-bold text-white">Contact Me</h1>
                        <p className="text-white">Feel free to contact me if you have any questions or works.</p>
                        <div className="mt-6 flex flex-col gap-4">
                            <input type="text" placeholder="Your Name" className="bg-black border border-purple-800 text-white px-4 py-2 rounded-xl" />
                            <input type="email" placeholder="email@gmail.com" className="bg-black border border-purple-800 text-white px-4 py-2 rounded-xl" />
                            <textarea placeholder="Your Message" className="bg-black border border-purple-800 text-white px-4 py-2 rounded-xl h-32"></textarea>
                            <button className="bg-purple-800 text-white px-4 py-2 rounded-xl hover:bg-purple-900">Send Message</button>
                        </div>
                    </div>
                </section>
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
