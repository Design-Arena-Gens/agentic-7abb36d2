import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200/60 bg-white py-10 text-sm text-zinc-600 dark:border-zinc-800/60 dark:bg-zinc-950 dark:text-zinc-400">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:grid-cols-3 sm:px-6">
        <div>
          <h3 className="text-zinc-900 dark:text-zinc-100 font-semibold">DesignHub Studio</h3>
          <p className="mt-2 max-w-sm">AI-powered web design and digital marketing agency based in Warangal, India.</p>
        </div>
        <div className="grid grid-cols-2 gap-6 sm:col-span-2 sm:grid-cols-3">
          <div>
            <h4 className="font-medium text-zinc-900 dark:text-zinc-100">Company</h4>
            <ul className="mt-2 space-y-2">
              <li><Link href="/about" className="hover:text-zinc-900 dark:hover:text-white">About</Link></li>
              <li><Link href="/services" className="hover:text-zinc-900 dark:hover:text-white">Services</Link></li>
              <li><Link href="/portfolio" className="hover:text-zinc-900 dark:hover:text-white">Portfolio</Link></li>
              <li><Link href="/contact" className="hover:text-zinc-900 dark:hover:text-white">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-zinc-900 dark:text-zinc-100">Legal</h4>
            <ul className="mt-2 space-y-2">
              <li><Link href="#" className="hover:text-zinc-900 dark:hover:text-white">Privacy</Link></li>
              <li><Link href="#" className="hover:text-zinc-900 dark:hover:text-white">Terms</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-zinc-900 dark:text-zinc-100">Contact</h4>
            <ul className="mt-2 space-y-2">
              <li><a href="mailto:hello@designhubstudio.in" className="hover:text-zinc-900 dark:hover:text-white">hello@designhubstudio.in</a></li>
              <li><a href="https://wa.me/0000000000" target="_blank" rel="noopener noreferrer" className="hover:text-zinc-900 dark:hover:text-white">WhatsApp</a></li>
              <li className="flex gap-3">
                <a href="https://www.linkedin.com" target="_blank" rel="noopener" aria-label="LinkedIn" className="hover:text-zinc-900 dark:hover:text-white">LinkedIn</a>
                <a href="https://www.instagram.com" target="_blank" rel="noopener" aria-label="Instagram" className="hover:text-zinc-900 dark:hover:text-white">Instagram</a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-3 border-t border-zinc-200/60 py-4 text-xs text-zinc-500 sm:flex-row dark:border-zinc-800/60">
          <p>© {new Date().getFullYear()} DesignHub Studio. All rights reserved.</p>
          <p>Made with Next.js & Tailwind.</p>
        </div>
      </div>
    </footer>
  );
}
