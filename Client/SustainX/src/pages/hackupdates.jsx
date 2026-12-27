import { ArrowRight, CalendarDays, Check, ExternalLink, Trophy } from "lucide-react";
import { NavLink } from "react-router-dom";

const hackathons = [
    { name: "LightHouse Hackathon", lastDate: "31 Dec 2026", link: "https://unstop.com/o/3GXySDL?lb=ZGKLtTlK&utm_medium=Share&utm_source=online_coding_challenge&utm_campaign=Priyakum81759" },
    { name: "Hacksprint 3.0", lastDate: "28 Dec 2026", link: "https://hacksprint-3.devfolio.co/overview" },
    { name: "Winter of Code 6.0", lastDate: "31 Dec 2026", link: "https://woc6.devfolio.co/overview" },
    { name: "404 Not Found:Hackathon edition", lastDate: "30 Jan 27", link: "https://unstop.com/hackathons/404-not-foundhackathon-edition-404-afterhours-1828118" },
    { name: "IRYS Presents Prove & Build", lastDate: "01 Jan 2027", link: "https://hack2skill.com/event/irys_hackathon/?utm_source=hack2skill&utm_medium=homepage" },
    { name: "CodeBuild 2.0", lastDate: "04 Jan 2027", link: "https://unstop.com/hackathons/codebuild-20-cobuild-1772164" },
    { name: "Flat Hack 605", lastDate: "06 Jan 2027", link: "https://unstop.com/hackathons/flat-hack-605-ceptra-labs-1892403" },
    { name: "HACKFEST 2027", lastDate: "15 Jan 2027", link: "https://hackfest.co.in/register?utm_source=chatgpt.com" },
    { name: "LNMHacks 9.0", lastDate: "21 Jan 2027", link: "https://dorahacks.io/hackathon/lnmhacks9/detail" },
    { name: "TecHacks 5.0", lastDate: "31 Dec 2027", link: "https://techacks05.devfolio.co/overview" },
    { name: "ECLIPSE 7.0", lastDate: "20 Mar 2027", link: "https://eclipse.devfolio.co/overview" },
    { name: "Hack Nexus 2027", lastDate: "31 Dec 2026", link: "https://hack-nexus.devfolio.co/overview" },
    { name: "HACK 6.0", lastDate: "03 Jan 2027", link: "https://hack-1736.devfolio.co/overview" },
    { name: "GOA BUILDATHON 27", lastDate: "31 Dec 2026", link: "https://goa-buildathon.devfolio.co/overview" },
    { name: "Hack&Chill 4.0", lastDate: "25 Jan 27", link: "https://unstop.com/hackathons/hackchill-40-gdgc-adgips-1874966" },
    { name: "Open Terminal Season 1", lastDate: "01 Feb 27", link: "https://unstop.com/hackathons/open-terminal-season-1-eleccio-1867333" },
    { name: "HackRift", lastDate: "19 Feb 27", link: "https://unstop.com/hackathons/hackrift-hoollow-1865420" },
    { name: "NEST 3.0", lastDate: "24 January 2027", link: "https://hack2skill.com/event/nest3/#overview" },
    { name: "HACKMoR 2027", lastDate: "6th January 2027", link: "https://unstop.com/hackathons/hackmor-2027-manav-rachna-university-faridabad-1851375" },
    { name: "Hacksmart 2.0 Hackathon", lastDate: "15 Jan 2027", link: "https://unstop.com/hackathons/hacksmart-20-geek-room-1799091" },
];

const HackUpdates = ({ user }) => {
    return (
        <div className="relative min-h-screen w-full bg-[#080611] px-4 pt-24 pb-16 text-white sm:px-8">

            <div className="fixed right-4 top-28 z-30 sm:right-8 lg:top-24">
                {user?.teamsSelected ? (
                    <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-950/90 px-5 py-3 text-sm font-semibold text-emerald-300">
                        Teams Joined
                        <Check size={17} strokeWidth={2.5} />
                    </span>
                ) : (
                    <NavLink
                        to="/select"
                        className="group inline-flex animate-bounce items-center gap-2 rounded-full bg-yellow-300 px-6 py-3 text-sm font-extrabold uppercase tracking-wide text-black shadow-[0_0_30px_rgba(253,224,71,0.65)] transition hover:scale-110 hover:bg-yellow-200 sm:text-base"
                    >
                        Join Teams Now
                        <ArrowRight size={19} strokeWidth={3} className="transition-transform group-hover:translate-x-1" />
                    </NavLink>
                )}
            </div>

            <div className="mb-12 text-center">
                <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-purple-400/20 bg-purple-500/20">
                    <Trophy size={28} className="text-purple-300" />
                </div>

                <h1 className="text-3xl font-extrabold sm:text-4xl">
                    Hackathon{" "}
                    <span className="bg-gradient-to-r from-purple-400 to-fuchsia-500 bg-clip-text text-transparent">
                        Updates
                    </span>
                </h1>

                <p className="mt-4 text-sm text-gray-400 sm:text-base">
                    Stay on top of upcoming hackathons and their last dates.
                </p>

                <div className="mx-auto mt-6 h-1 w-24 rounded-full bg-gradient-to-r from-purple-500 to-fuchsia-500" />
            </div>

            <div className="mx-auto max-w-5xl overflow-x-auto rounded-2xl border border-purple-400/30 shadow-[0_0_35px_rgba(168,85,247,0.2)]">
                <table className="w-full border-collapse text-left text-sm sm:text-base">
                    <thead className="bg-gradient-to-r from-purple-600 to-fuchsia-600">
                        <tr>
                            <th scope="col" className="px-4 py-4 font-bold sm:px-6">Hackathon Name</th>
                            <th scope="col" className="px-4 py-4 font-bold sm:px-6">Last Date</th>
                            <th scope="col" className="px-4 py-4 font-bold sm:px-6">Link</th>
                        </tr>
                    </thead>

                    <tbody>
                        {hackathons.map(({ name, lastDate, link }, index) => {
                            const hue = (index * 360) / hackathons.length;

                            return (
                                <tr
                                    key={`${name}-${index}`}
                                    className="border-t border-white/10 transition hover:brightness-150"
                                    style={{ backgroundColor: `hsl(${hue} 70% 22%)` }}
                                >
                                    <td className="px-4 py-4 font-semibold sm:px-6">{name}</td>
                                    <td className="px-4 py-4 sm:px-6">
                                        <span className="inline-flex items-center gap-2">
                                            <CalendarDays size={16} className="hidden shrink-0 sm:block" />
                                            {lastDate}
                                        </span>
                                    </td>
                                    <td className="px-4 py-4 sm:px-6">
                                        <a
                                            href={link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-2 font-semibold underline underline-offset-4 hover:text-yellow-300"
                                        >
                                            Visit
                                            <ExternalLink size={15} />
                                        </a>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default HackUpdates;
