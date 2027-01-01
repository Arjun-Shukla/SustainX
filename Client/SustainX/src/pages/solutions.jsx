import { useState } from 'react';
import { ArrowDown, ArrowUpRight, Check, ImageIcon, MessageCircle } from 'lucide-react';
import { Reveal } from '../components/service-bar';
import { getSolutionsWhatsAppUrl } from '../links';
import {
    clientProjects,
    marketingPackage,
    projectPricing,
    services,
    whatsAppMessages,
} from '../data/solutions';

const gradientText = 'bg-gradient-to-r from-purple-300 via-purple-500 to-fuchsia-400 bg-clip-text text-transparent';

const buttonBase = 'inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-center font-semibold transition duration-300';

const buttonStyles = {
    primary: 'bg-purple-600 text-white shadow-[0_0_25px_rgba(168,85,247,0.2)] hover:-translate-y-1 hover:bg-purple-500 hover:shadow-[0_0_35px_rgba(168,85,247,0.4)]',
    secondary: 'border border-purple-400/40 bg-purple-500/10 text-purple-200 hover:-translate-y-1 hover:border-purple-400 hover:bg-purple-500/20 hover:text-white hover:shadow-[0_0_20px_rgba(168,85,247,0.25)]',
    disabled: 'cursor-not-allowed border border-white/[0.08] bg-white/[0.03] text-gray-400',
};

const ContactButton = ({ service = 'general', about, variant = 'primary', className = '' }) => (
    <a
        href={getSolutionsWhatsAppUrl(whatsAppMessages[service])}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Contact Us${about ? ` about ${about}` : ''} on WhatsApp`}
        className={`${buttonBase} ${buttonStyles[variant]} ${className}`}
    >
        <MessageCircle size={18} className="shrink-0" aria-hidden="true" />
        Contact Us
    </a>
);

const SectionHeading = ({ id, title, highlight, children }) => (
    <Reveal>
        <div className="mb-10 text-center sm:mb-12">
            <h2 id={id} className="text-balance text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
                {title} <span className={gradientText}>{highlight}</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
                {children}
            </p>
        </div>
    </Reveal>
);

const CheckItem = ({ children }) => (
    <li className="flex items-start gap-3 text-sm leading-6 text-gray-300">
        <Check size={17} strokeWidth={2.4} className="mt-1 shrink-0 text-purple-400" aria-hidden="true" />
        {children}
    </li>
);

/* Decorative: a website, an app and a growth curve, one for each service. */
const HeroVisual = () => (
    <div
        aria-hidden="true"
        className="relative mx-auto w-full max-w-md pb-14 animate-[fadeUp_0.7s_ease-out_0.2s_both] xl:max-w-none"
    >
        <div className="overflow-hidden rounded-2xl border border-purple-400/25 bg-[#101015] shadow-[0_24px_70px_rgba(168,85,247,0.18)]">
            <div className="flex items-center gap-1.5 border-b border-white/[0.08] px-4 py-3">
                <span className="h-2 w-2 rounded-full bg-purple-400/70" />
                <span className="h-2 w-2 rounded-full bg-purple-400/40" />
                <span className="h-2 w-2 rounded-full bg-purple-400/20" />
                <span className="ml-3 h-4 flex-1 rounded-full bg-white/[0.06]" />
            </div>
            <div className="p-5">
                <div className="rounded-xl bg-gradient-to-br from-purple-600/50 via-purple-500/20 to-fuchsia-500/20 p-5">
                    <div className="h-3 w-3/5 rounded-full bg-white/80" />
                    <div className="mt-2.5 h-3 w-2/5 rounded-full bg-white/50" />
                    <div className="mt-5 h-6 w-20 rounded-lg bg-purple-500" />
                </div>
                <div className="mt-4 grid grid-cols-3 gap-3 pb-16">
                    {services.map(({ id, Icon }) => (
                        <div key={id} className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-3 text-purple-300">
                            <Icon size={18} strokeWidth={1.7} />
                            <div className="mt-3 h-1.5 w-full rounded-full bg-white/15" />
                            <div className="mt-1.5 h-1.5 w-2/3 rounded-full bg-white/10" />
                        </div>
                    ))}
                </div>
            </div>
        </div>

        <div className="absolute bottom-0 left-4 w-[56%] rounded-2xl border border-purple-400/30 bg-[#15111d] p-4 shadow-[0_16px_45px_rgba(0,0,0,0.5)]">
            <svg viewBox="0 0 200 80" className="block w-full" fill="none">
                <defs>
                    <linearGradient id="solutions-growth" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0" stopColor="#a855f7" stopOpacity="0.45" />
                        <stop offset="1" stopColor="#a855f7" stopOpacity="0" />
                    </linearGradient>
                </defs>
                <path d="M4 70C40 66 52 54 82 50S128 42 146 28S178 12 194 9V80H4Z" fill="url(#solutions-growth)" />
                <path d="M4 70C40 66 52 54 82 50S128 42 146 28S178 12 194 9" stroke="#c084fc" strokeWidth="3" strokeLinecap="round" />
                <circle cx="194" cy="9" r="4.5" fill="#e879f9" />
            </svg>
        </div>

        <div className="absolute -right-1 bottom-3 w-[27%] rounded-[1.4rem] border border-purple-400/40 bg-[#0B0B0F] p-2 shadow-[0_16px_45px_rgba(0,0,0,0.6)] sm:right-5">
            <div className="rounded-[1rem] bg-gradient-to-b from-purple-600/40 to-[#131019] px-2.5 pb-3 pt-2.5">
                <div className="mx-auto h-1 w-7 rounded-full bg-white/30" />
                <div className="mt-4 h-9 rounded-lg bg-gradient-to-r from-purple-500 to-fuchsia-500" />
                <div className="mt-2.5 h-1.5 w-4/5 rounded-full bg-white/40" />
                <div className="mt-1.5 h-1.5 w-3/5 rounded-full bg-white/20" />
                <div className="mt-3 grid grid-cols-2 gap-1.5">
                    <div className="h-7 rounded-md bg-white/10" />
                    <div className="h-7 rounded-md bg-white/10" />
                </div>
                <div className="mt-3 h-4 rounded-md bg-purple-500/80" />
            </div>
        </div>
    </div>
);

const Hero = () => (
    <section className="relative px-1 pb-16 pt-14 sm:px-8 sm:pt-16 lg:px-10 xl:pb-24 xl:pt-24">
        <div className="pointer-events-none absolute left-1/2 top-1/4 h-72 w-72 -translate-x-1/2 rounded-full bg-purple-600/15 blur-[120px] sm:h-96 sm:w-96" />

        <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-14 xl:grid-cols-[1.1fr_1fr]">
            <div className="animate-[fadeUp_0.7s_ease-out_both] text-center xl:text-left">
                <p className="inline-flex rounded-full border border-purple-400/20 px-4 py-2 text-sm font-medium text-purple-200">
                    SustainX Solutions
                </p>
                <h1 className="mt-6 text-balance text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl md:text-6xl">
                    Helping Businesses <span className={gradientText}>Grow Digital.</span>
                </h1>
                <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-400 sm:text-lg xl:mx-0">
                    From building powerful websites and mobile applications to growing your brand
                    through digital marketing, we help businesses transform their ideas into
                    impactful digital experiences.
                </p>
                <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row xl:justify-start">
                    <button
                        type="button"
                        onClick={() => document.getElementById('our-services')?.scrollIntoView()}
                        className={`${buttonBase} ${buttonStyles.primary} cursor-pointer`}
                    >
                        Explore Our Services
                        <ArrowDown size={18} aria-hidden="true" />
                    </button>
                    <ContactButton variant="secondary" />
                </div>
            </div>

            <HeroVisual />
        </div>
    </section>
);

const Services = () => (
    <section id="our-services" aria-labelledby="our-services-title" className="py-14 sm:px-8 sm:py-20 lg:px-10">
        <div className="mx-auto w-full max-w-6xl">
            <SectionHeading id="our-services-title" title="Our" highlight="Services">
                We help startups, small businesses, entrepreneurs, and established businesses build
                their digital presence and grow through technology and digital marketing.
            </SectionHeading>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:[&>*:last-child]:col-span-2 xl:grid-cols-3 xl:[&>*:last-child]:col-span-1">
                {services.map(({ id, title, description, offerings, Icon }, index) => (
                    <Reveal key={id} delay={index * 120}>
                        <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#101015] p-6 transition-all duration-300 hover:-translate-y-2 hover:border-purple-400/40 hover:bg-[#131019] hover:shadow-[0_16px_45px_rgba(168,85,247,0.10)] sm:p-7">
                            <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-purple-500/[0.06] blur-3xl transition-all duration-500 group-hover:bg-purple-500/20" />

                            <div className="relative flex h-12 w-12 items-center justify-center rounded-xl border border-purple-400/20 bg-purple-500/[0.08] text-purple-300 transition-all duration-300 group-hover:border-purple-400/50 group-hover:bg-purple-500/20 group-hover:shadow-[0_0_22px_rgba(168,85,247,0.18)]">
                                <Icon size={23} strokeWidth={1.7} aria-hidden="true" />
                            </div>

                            <h3 className="relative mt-6 text-xl font-bold tracking-tight text-white transition-colors group-hover:text-purple-200">
                                {title}
                            </h3>
                            <p className="relative mt-3 text-sm leading-7 text-gray-400">{description}</p>

                            <ul className="relative mb-7 mt-5 space-y-2.5 border-t border-white/[0.08] pt-5">
                                {offerings.map((offering) => <CheckItem key={offering}>{offering}</CheckItem>)}
                            </ul>

                            <ContactButton service={id} about={title} variant="secondary" className="relative mt-auto" />
                        </article>
                    </Reveal>
                ))}
            </div>
        </div>
    </section>
);

const PricingGroupTitle = ({ Icon, children }) => (
    <h3 className="mb-5 flex items-center gap-3 text-lg font-bold tracking-tight text-white sm:text-xl">
        <Icon size={22} strokeWidth={1.8} className="shrink-0 text-purple-400" aria-hidden="true" />
        {children}
    </h3>
);

const pricingCard = 'rounded-2xl border bg-[#101015] transition-all duration-300 hover:border-purple-400/60 hover:bg-[#131019] hover:shadow-[0_16px_45px_rgba(168,85,247,0.14)]';

const MarketingCard = () => {
    const { title, price, platforms, weeklyTotal, weeklyContent, additionalServices } = marketingPackage;

    return (
        <article className={`${pricingCard} grid overflow-hidden border-purple-400/40 shadow-[0_16px_45px_rgba(168,85,247,0.10)] xl:grid-cols-[1fr_1.7fr]`}>
            <div className="flex flex-col bg-gradient-to-br from-purple-600/30 via-purple-600/10 to-transparent p-6 sm:p-8">
                <h3 className="text-xl font-bold leading-snug tracking-tight text-white sm:text-2xl">{title}</h3>
                <p className="mt-6 flex flex-wrap items-baseline gap-x-2">
                    <span className="text-5xl font-extrabold tracking-tight text-white">{price}</span>
                    <span className="text-lg font-semibold text-purple-200">/ Month</span>
                </p>
                <ContactButton service="marketing" about={title} className="mt-8 xl:mt-auto" />
            </div>

            <div className="grid gap-8 border-t border-white/[0.08] p-6 sm:grid-cols-2 sm:p-8 xl:border-l xl:border-t-0">
                <div>
                    <h4 className="font-bold text-white">Social Media Management</h4>
                    <ul aria-label="Platforms" className="mt-4 flex flex-wrap gap-2">
                        {platforms.map((platform) => (
                            <li key={platform} className="rounded-full border border-purple-400/20 bg-purple-500/[0.08] px-3 py-1 text-xs font-semibold text-purple-200">
                                {platform}
                            </li>
                        ))}
                    </ul>

                    <p className="mt-6 text-sm font-semibold text-gray-200">{weeklyTotal} content pieces per week</p>
                    <dl className="mt-3 divide-y divide-white/[0.08] rounded-xl border border-white/[0.08]">
                        {weeklyContent.map(({ count, label }) => (
                            <div key={label} className="flex items-center justify-between px-4 py-2.5 text-sm">
                                <dt className="text-gray-300">{label}</dt>
                                <dd className="font-bold text-white">{count}</dd>
                            </div>
                        ))}
                    </dl>
                    <ul className="mt-4">
                        <CheckItem>Daily Stories</CheckItem>
                    </ul>
                </div>

                <div>
                    <h4 className="font-bold text-white">Additional Digital Marketing Services</h4>
                    <ul className="mt-4 space-y-3">
                        {additionalServices.map((service) => <CheckItem key={service}>{service}</CheckItem>)}
                    </ul>
                </div>
            </div>
        </article>
    );
};

const Pricing = () => (
    <section id="pricing" aria-labelledby="pricing-title" className="py-14 sm:px-8 sm:py-20 lg:px-10">
        <div className="mx-auto w-full max-w-6xl">
            <SectionHeading id="pricing-title" title="Transparent" highlight="Pricing">
                Pick the starting point that fits your business, then talk to us about what you need.
            </SectionHeading>

            <div className="space-y-14">
                {projectPricing.map(({ id, title, Icon, plans }) => (
                    <div key={id}>
                        <PricingGroupTitle Icon={Icon}>{title}</PricingGroupTitle>
                        <div className="grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-4 xl:gap-5">
                            {plans.map(({ name, price }, index) => (
                                <Reveal key={name} delay={index * 100}>
                                    <article className={`${pricingCard} flex h-full flex-col border-white/[0.08] p-6 hover:-translate-y-2 md:p-5 xl:p-7`}>
                                        <h4 className="text-lg font-bold tracking-tight text-white">{name}</h4>
                                        <p className="mt-auto pt-6 text-sm text-gray-400">Starting Price</p>
                                        <p className="mt-1 text-4xl font-extrabold tracking-tight text-white xl:text-5xl">{price}</p>
                                        <p className="mb-7 mt-4 text-sm leading-6 text-gray-400">
                                            Additional charges applicable depending on requirements.
                                        </p>
                                        <ContactButton service={id} about={name} />
                                    </article>
                                </Reveal>
                            ))}
                        </div>
                    </div>
                ))}

                <Reveal>
                    <MarketingCard />
                </Reveal>
            </div>

            <p className="mt-8 text-center text-sm leading-6 text-gray-400">
                Final pricing may vary depending on project requirements and additional features.
            </p>
        </div>
    </section>
);

const ProjectImage = ({ name, image }) => {
    const [failed, setFailed] = useState(false);

    if (!image || failed) {
        return (
            <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-purple-600/25 via-[#17101f] to-[#101015] text-purple-300/80">
                <ImageIcon size={32} strokeWidth={1.5} aria-hidden="true" />
                <span className="text-sm text-gray-400">Screenshot coming soon</span>
            </div>
        );
    }

    return (
        <img
            src={image}
            alt={`${name} website`}
            loading="lazy"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
    );
};

const Clients = () => (
    <section id="our-work" aria-labelledby="our-work-title" className="pb-20 pt-14 sm:px-8 sm:pt-20 lg:px-10">
        <div className="mx-auto w-full max-w-6xl">
            <SectionHeading id="our-work-title" title="Our Work &" highlight="Trusted Clients">
                Explore some of the businesses and platforms we&apos;ve worked with to bring digital ideas to life.
            </SectionHeading>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {clientProjects.map(({ name, category, websiteUrl, image, description }, index) => (
                    <Reveal key={name} delay={(index % 2) * 120}>
                        <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#101015] transition-all duration-300 hover:-translate-y-2 hover:border-purple-400/40 hover:bg-[#131019] hover:shadow-[0_16px_45px_rgba(168,85,247,0.10)]">
                            <div className="aspect-[16/10] overflow-hidden border-b border-white/[0.08] bg-[#1b1523]">
                                <ProjectImage key={image} name={name} image={image} />
                            </div>

                            <div className="flex flex-1 flex-col p-6">
                                <h3 className="text-xl font-bold tracking-tight text-white">{name}</h3>
                                {category && <p className="mt-1.5 text-sm font-medium text-purple-300">{category}</p>}
                                <p className="mb-6 mt-3 text-sm leading-7 text-gray-400">
                                    {description || 'Project details coming soon.'}
                                </p>

                                {websiteUrl ? (
                                    <a
                                        href={websiteUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`Visit Website: ${name}`}
                                        className={`${buttonBase} ${buttonStyles.secondary} mt-auto`}
                                    >
                                        Visit Website
                                        <ArrowUpRight size={18} aria-hidden="true" />
                                    </a>
                                ) : (
                                    <button type="button" disabled className={`${buttonBase} ${buttonStyles.disabled} mt-auto`}>
                                        Website link coming soon
                                    </button>
                                )}
                            </div>
                        </article>
                    </Reveal>
                ))}
            </div>
        </div>
    </section>
);

const Solutions = () => (
    <div className="text-white">
        <Hero />
        <Services />
        <Pricing />
        <Clients />
    </div>
);

export default Solutions;
