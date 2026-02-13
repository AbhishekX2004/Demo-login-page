import Link from 'next/link';
import React from 'react';

// 1. Define the shape of your data for TypeScript
interface LinkItem {
    name: string;
    href: string;
}

const Footer = () => {
    const links: LinkItem[] = [
        { name: 'Meta', href: 'https://about.meta.com/' },
        { name: 'About', href: 'https://about.instagram.com/' },
        { name: 'Blog', href: 'https://about.instagram.com/blog/' },
        { name: 'Jobs', href: 'https://about.instagram.com/about-us/careers' },
        { name: 'Help', href: 'https://help.instagram.com/' },
        { name: 'API', href: 'https://developers.facebook.com/docs/instagram' },
        { name: 'Privacy', href: '/legal/privacy/' },
        { name: 'Terms', href: '/legal/terms/' },
        { name: 'Locations', href: '/explore/locations/' },
        { name: 'Instagram Lite', href: '/web/lite/' },
        { name: 'Meta AI', href: 'https://www.meta.ai/' },
        { name: 'Threads', href: 'https://www.threads.com/' },
        { name: 'Contact uploading and non-users', href: 'https://www.facebook.com/help/instagram/261704639352628' },
        { name: 'Meta Verified', href: '/accounts/meta_verified/' },
    ];

    return (
        <footer className="w-full bg-[#0c1014] border-t border-t-[#3d4f5c] px-4 pb-12 pt-4" role="contentinfo">
            <div className="mx-auto max-w-5xl flex flex-col items-center">

                {/* Top Section: Links */}
                <div className="flex flex-wrap justify-center gap-x-4 gap-y-3 mb-4">
                    {links.map((link, index) => {
                        const isExternal = link.href.startsWith('http');
                        const classes = "text-[12px] text-gray-400 hover:underline font-normal text-center leading-4";

                        // 2. Logic to choose between Next.js Link (internal) or standard <a> (external)
                        if (isExternal) {
                            return (
                                <a
                                    key={index}
                                    href={link.href}
                                    target="_blank"
                                    rel="nofollow noopener noreferrer"
                                    className={classes}
                                >
                                    {link.name}
                                </a>
                            );
                        }

                        return (
                            <Link
                                key={index}
                                href={link.href}
                                className={classes}
                                // Optional: keep target="_blank" if you want legal pages to open in new tab, 
                                // otherwise remove these two lines for standard SPA navigation.
                                target="_blank"
                                rel="nofollow noopener noreferrer"
                            >
                                {link.name}
                            </Link>
                        );
                    })}
                </div>

                {/* Bottom Section: Language & Copyright */}
                <div className="flex flex-wrap justify-center items-center gap-4 mt-2">

                    {/* Language Selector */}
                    <div className="relative group cursor-pointer flex items-center gap-1">
                        <span className="text-[12px] text-gray-400">English (UK)</span>
                        <span className="transform rotate-180">
                            <svg
                                aria-label="Down Chevron Icon"
                                className="fill-gray-400"
                                height="12"
                                role="img"
                                viewBox="0 0 24 24"
                                width="12"
                            >
                                <path d="M21 17.502a.997.997 0 0 1-.707-.293L12 8.913l-8.293 8.296a1 1 0 1 1-1.414-1.414l9-9.004a1.03 1.03 0 0 1 1.414 0l9 9.004A1 1 0 0 1 21 17.502Z"></path>
                            </svg>
                        </span>

                        <select
                            aria-label="Switch display language"
                            className="absolute top-0 left-0 w-full h-full opacity-0 cursor-pointer"
                            defaultValue="en-gb"
                        >
                            <option value="en">English</option>
                            <option value="en-gb">English (UK)</option>
                            <option value="es">Español (España)</option>
                            <option value="fr">Français</option>
                        </select>
                    </div>

                    {/* Copyright */}
                    <div className="text-[12px] text-gray-400">
                        © {new Date().getFullYear()} Instagram from Meta
                    </div>
                </div>

            </div>
        </footer>
    );
};

export default Footer;