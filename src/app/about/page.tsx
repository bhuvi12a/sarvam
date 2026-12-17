import { Metadata } from "next";
import AboutPageClient from "./AboutPageClient";
import { getBaseUrl } from "@/lib/siteConfig";

export const metadata: Metadata = {
    title: "About Sarvam Builders & Realtors - Vision, Mission & Founder Ananth Prabhu",
    description: "Learn about Sarvam Builders & Realtors in Hosur. Founded by Ananth Prabhu with 18+ years in real estate development. Discover our vision, mission, DTCP plots, and luxury villas.",
    keywords: [
        "about sarvam builders",
        "ananth prabhu sarvam",
        "ananth prabhu ceo",
        "founder sarvam builders",
        "sarvam builders and realtors",
        "vision and mission sarvam",
        "real estate company hosur",
        "sarvam builders hosur",
        "property developers in hosur",
        "trusted real estate agent hosur"
    ],
    openGraph: {
        title: "About Sarvam Builders & Realtors | Vision, Mission & Founder Ananth Prabhu",
        description: "18+ years of real estate leadership in Hosur founded by Ananth Prabhu. Discover our mission, vision, and verified plots & luxury villas.",
        url: "/about",
        images: [
            {
                url: "/about_banner.png",
                width: 1200,
                height: 630,
                alt: "About Sarvam Builders & Realtors Hosur",
            },
        ],
    },
    alternates: {
        canonical: "/about",
    },
};

export default function AboutPage() {
    const baseUrl = getBaseUrl();

    const jsonLd = [
        {
            '@context': 'https://schema.org',
            '@type': 'AboutPage',
            'name': 'About Sarvam Builders & Realtors',
            'description': 'Sarvam Builders & Realtors was founded by Ananth Prabhu with 18+ years of real estate expertise in Hosur, delivering DTCP plots and luxury villas with 100% legal clarity.',
            'url': `${baseUrl}/about`,
            'mainEntity': {
                '@type': 'RealEstateAgent',
                'name': 'Sarvam Builders & Realtors',
                'url': baseUrl,
                'logo': `${baseUrl}/logo.png`,
                'telephone': '+919940066449',
                'email': 'info@sarvambuilders.com',
                'founder': {
                    '@type': 'Person',
                    'name': 'Ananth Prabhu',
                    'jobTitle': 'Founder & CEO',
                    'description': 'Founder and CEO of Sarvam Builders & Realtors with over 18 years in real estate development and construction in Hosur and South India.'
                },
                'address': {
                    '@type': 'PostalAddress',
                    'streetAddress': '3-a/7c-7, Teachers Colony, 4th Street, Bagalur Road',
                    'addressLocality': 'Hosur',
                    'addressRegion': 'Tamil Nadu',
                    'postalCode': '635109',
                    'addressCountry': 'IN'
                }
            }
        },
        {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            'itemListElement': [
                {
                    '@type': 'ListItem',
                    'position': 1,
                    'name': 'Home',
                    'item': baseUrl
                },
                {
                    '@type': 'ListItem',
                    'position': 2,
                    'name': 'About Us',
                    'item': `${baseUrl}/about`
                }
            ]
        }
    ];

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <AboutPageClient />
        </>
    );
}
