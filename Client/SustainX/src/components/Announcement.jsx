import React from 'react';
import { ArrowUpRight, CalendarDays, Megaphone, Video } from 'lucide-react';

const announcements = [
    
    // {
    //     id: 1,
    //     color: 'blue',
    //     tag: 'Meeting',
    //     title: 'Community Meet-up',
    //     message: 'Join us to discuss upcoming hackathons and form your teams.',
    //     date: '30 Dec 2026, 7:00 PM',
    //     link: 'https://meet.google.com/abc-defg-hij', 
    // },
    {
        id: 2,
        color: 'yellow',
        tag: 'Update',
        title: 'Team selection is open',
        message: 'Pick your team and start building with fellow members.',
    },

    {
        id: 3,
        color: 'red',
        tag: 'Important',
        title: 'Registration closes soon',
        message: 'Complete your registration before the deadline.',
    },
    // {
    //     id: 4,
    //     color: 'red',
    //     tag: 'Urgent',
    //     message: 'Submit your project idea today.',
    // },
    // {
    //     id: 5,
    //     color: 'green',
    //     tag: 'Good News',
    //     message: 'New freelance opportunities are now available.',
    // },
    {
        id: 6,
        color: 'blue',
        tag: 'Event',
        message: 'Interviews coming Shortly for the Team SustainX',
    },
];

const styles = {
    default: {
        card: 'border-white/[0.08] bg-[#101015] hover:border-purple-400/40 hover:bg-[#131019]',
        tag: 'border-purple-400/20 bg-purple-500/[0.08] text-purple-300',
        title: 'text-white',
        button: 'border-purple-400/40 bg-purple-500/10 text-purple-200 hover:bg-purple-500/25',
    },
    yellow: {
        card: 'border-yellow-300/70 border-l-4 bg-yellow-300/[0.10] shadow-[0_0_28px_rgba(253,224,71,0.15)]',
        tag: 'border-yellow-300 bg-yellow-300 text-black',
        title: 'text-yellow-300',
        button: 'border-yellow-300 bg-yellow-300 text-black hover:bg-yellow-200',
    },
    red: {
        card: 'border-red-400/70 border-l-4 bg-red-500/[0.10] shadow-[0_0_28px_rgba(248,113,113,0.15)]',
        tag: 'border-red-500 bg-red-500 text-white',
        title: 'text-red-300',
        button: 'border-red-500 bg-red-500 text-white hover:bg-red-400',
    },
    green: {
        card: 'border-emerald-400/60 border-l-4 bg-emerald-400/[0.08]',
        tag: 'border-emerald-400 bg-emerald-400 text-black',
        title: 'text-emerald-300',
        button: 'border-emerald-400 bg-emerald-400 text-black hover:bg-emerald-300',
    },
    blue: {
        card: 'border-sky-400/60 border-l-4 bg-sky-400/[0.08]',
        tag: 'border-sky-400 bg-sky-400 text-black',
        title: 'text-sky-300',
        button: 'border-sky-400 bg-sky-400 text-black hover:bg-sky-300',
    },
};

const Announcement = () => {

    if (announcements.length === 0) return null;

    return (
        <section
            id="announcements"
            className="relative bg-[#080B0B] px-5 py-10 text-white sm:px-8 lg:px-10"
        >
            <div className="mx-auto w-full max-w-6xl">

                {/* Section heading */}
                <div className="mb-8 text-center">
                    <span className="inline-flex items-center gap-2 rounded-full border border-purple-500/20 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em]">
                        <Megaphone size={14} className="text-purple-400" />
                        Announcements
                    </span>

                    {/* <h2 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl">
                        Latest{' '}
                        <span className="bg-gradient-to-r from-purple-300 via-purple-500 to-fuchsia-400 bg-clip-text text-transparent">
                            Updates
                        </span>
                    </h2> */}
                </div>

                <div className="flex flex-col gap-4">
                    {announcements.map(({ id, color, tag, title, message, date, link, linkText }) => {
                        const isMeet = link?.includes('meet.google.com');
                        const style = styles[color] || styles.default;

                        return (
                            <article
                                key={id}
                                className={`flex flex-col gap-5 rounded-2xl border p-5 transition-colors duration-300 sm:flex-row sm:items-center sm:justify-between sm:p-6 ${style.card}`}
                            >
                                <div className="min-w-0">
                                    {(tag || date) && (
                                        <div className="flex flex-wrap items-center gap-3 text-xs">
                                            {tag && (
                                                <span className={`rounded-full border px-3 py-1 font-semibold uppercase tracking-[0.15em] ${style.tag}`}>
                                                    {tag}
                                                </span>
                                            )}

                                            {date && (
                                                <span className="inline-flex items-center gap-1.5 text-gray-400">
                                                    <CalendarDays size={14} />
                                                    {date}
                                                </span>
                                            )}
                                        </div>
                                    )}

                                    {title && (
                                        <h3 className={`mt-3 text-lg font-bold tracking-tight break-words sm:text-xl ${style.title}`}>
                                            {title}
                                        </h3>
                                    )}

                                    {message && (
                                        <p className={`mt-2 whitespace-pre-line break-words text-sm leading-7 ${color ? 'text-gray-200' : 'text-gray-400'}`}>
                                            {message}
                                        </p>
                                    )}
                                </div>

                                {/* Button appears only when a link is given */}
                                {link && (
                                    <a
                                        href={link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={`inline-flex shrink-0 items-center justify-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${style.button}`}
                                    >
                                        {isMeet && <Video size={16} />}
                                        {linkText || (isMeet ? 'Join Google Meet' : 'Open Link')}
                                        <ArrowUpRight size={16} />
                                    </a>
                                )}
                            </article>
                        );
                    })}
                </div>

            </div>
        </section>
    );
};

export default Announcement;
