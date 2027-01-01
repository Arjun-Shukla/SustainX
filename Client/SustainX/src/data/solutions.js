import { Globe, Megaphone, Smartphone } from 'lucide-react';

/*
 * CLIENT PROJECTS: edit these four entries to update "Our Work & Trusted Clients".
 *
 * websiteUrl   Full address including https://. While blank, the visit button is disabled.
 * image        Put the screenshot in public/clients/ and write its path here,
 *              e.g. "/clients/angels-one.png". While blank, a placeholder is shown.
 *              Landscape screenshots around 1600x1000 fit best.
 * description  One or two sentences. While blank, a "coming soon" line is shown.
 * category     Short label under the name. While blank, it is hidden.
 */
export const clientProjects = [
    {
        name: 'Angels One Health Care Services',
        category: 'Health Care Services',
        websiteUrl: '',
        image: '',
        description: '',
    },
    {
        name: 'Sports Spirit',
        category: 'E-commerce Platform',
        websiteUrl: '',
        image: '',
        description: '',
    },
    {
        name: 'Oakwood Home Care Services',
        category: 'Home Care Services',
        websiteUrl: '',
        image: '',
        description: '',
    },
    {
        name: 'Digi Scrap',
        category: '',
        websiteUrl: '',
        image: '',
        description: '',
    },
];

export const whatsAppMessages = {
    general: 'Hello SustainX Solutions! I would like to know more about your services.',
    website: 'Hello SustainX Solutions! I am interested in your website development services. I would like to discuss my project.',
    mobile: 'Hello SustainX Solutions! I am interested in mobile application development. I would like to discuss my requirements.',
    marketing: 'Hello SustainX Solutions! I am interested in your digital marketing and social media management package.',
};

export const services = [
    {
        id: 'website',
        title: 'Website & Web Application Development',
        description:
            'We develop modern, responsive, secure, and scalable websites and web applications that help businesses establish their digital presence.',
        offerings: [
            'Business Websites',
            'Portfolio Websites',
            'E-commerce Websites',
            'Custom Web Applications',
            'Business Management Platforms',
            'Responsive Website Development',
        ],
        Icon: Globe,
    },
    {
        id: 'mobile',
        title: 'Mobile Application Development',
        description:
            'We develop user-friendly and feature-rich mobile applications that help businesses connect with their customers.',
        offerings: [
            'Android Application Development',
            'Business Applications',
            'E-commerce Applications',
            'Custom Mobile Applications',
            'Google Play Store Deployment',
        ],
        Icon: Smartphone,
    },
    {
        id: 'marketing',
        title: 'Digital Marketing & Social Media Management',
        description:
            'We help businesses build their online presence, reach their target audience, generate leads, and grow their brands through strategic digital marketing.',
        offerings: [
            'Social Media Management',
            'Meta Ads',
            'Google Ads',
            'Google SEO',
            'Lead Generation',
            'Digital Promotion',
        ],
        Icon: Megaphone,
    },
];

export const projectPricing = [
    {
        id: 'website',
        title: 'Website & Web Application Development',
        Icon: Globe,
        plans: [
            { name: 'Basic Website', price: '₹3,000' },
            { name: 'Intermediate Website', price: '₹6,000' },
            { name: 'Heavy Website', price: '₹9,000' },
        ],
    },
    {
        id: 'mobile',
        title: 'Mobile Application Development',
        Icon: Smartphone,
        plans: [
            { name: 'Simple App', price: '₹5,500' },
            { name: 'Intermediate App', price: '₹7,500' },
            { name: 'Heavy App', price: '₹11,500' },
        ],
    },
];

export const marketingPackage = {
    title: 'Digital Marketing & Social Media Management',
    price: '₹17,000',
    platforms: ['WhatsApp', 'Facebook', 'Instagram', 'LinkedIn'],
    weeklyTotal: 7,
    weeklyContent: [
        { count: 1, label: 'Reel' },
        { count: 2, label: 'Carousel Posts' },
        { count: 4, label: 'Regular Posts' },
    ],
    additionalServices: [
        'Lead Generation Guaranteed',
        'Meta Ads',
        'Google Ads',
        'Google SEO',
        'Digital Promotion',
    ],
};
