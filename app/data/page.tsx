"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";

export default function DataPage() {
    const [provinces, setprovinces] = useState<any[]>([]);
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;
    const totalPages = Math.ceil(provinces.length / itemsPerPage);
    useEffect(() => {
        fetch("/api")
            .then((res) => {
                if (!res.ok) {
                    throw new Error("Gagal mengambil data");
                }
                return res.json();
            })
            .then((json) => {
                setprovinces(json.data);
            })
    }, []);

    const currentData = provinces.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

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

                <section className="px-10 py-10">
                    <div className="overflow-hidden rounded-xl shadow-lg">
                        <table className="table-auto w-full shadow bg-purple-300">
                            <thead>
                                <tr>
                                    <th className="text-xl text-purple-800 font-bold mb-4 p-2">No</th>
                                    <th className="text-xl text-purple-800 font-bold mb-4 p-2">Nama Provinsi</th>
                                    <th className="text-xl text-purple-800 font-bold mb-4 p-2">Kode Provinsi</th>
                                </tr>
                            </thead>
                            <tbody>
                                {currentData.map((prov, index) => (
                                    <tr key={prov.code} className="bg-black border border-purple-800">
                                        <td className="p-2 text-center text-white">{(currentPage - 1) * itemsPerPage + index + 1}</td>
                                        <td className="p-2 text-center text-white">{prov.name}</td>
                                        <td className="p-2 text-center text-white">{prov.code}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div className="flex justify-center items-center gap-2 mt-6">
                        <button
                            onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
                            disabled={currentPage === 1}
                            className="text-white px-3 py-1 border rounded-xl disabled:opacity-50"
                        >
                            Prev
                        </button>

                        {[...Array(totalPages)].map((_, i) => (
                            <button
                                key={i}
                                onClick={() => setCurrentPage(i + 1)}
                                className={`text-white px-3 py-1 border rounded-xl ${currentPage === i + 1
                                    ? "bg-purple-500 text-white"
                                    : "bg-black"
                                    }`}
                            >
                                {i + 1}
                            </button>
                        ))}

                        <button
                            onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
                            disabled={currentPage === totalPages}
                            className="text-white px-3 py-1 border rounded-xl disabled:opacity-50"
                        >
                            Next
                        </button>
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