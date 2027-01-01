import { NavLink } from 'react-router-dom';
import { Reveal } from './service-bar';

const SolutionsPromo = () => (
    <section
        aria-labelledby="solutions-promo-title"
        className="relative bg-[#080B0B] px-5 pb-6 pt-16 text-white sm:px-8 lg:px-10"
    >
        <div className="mx-auto w-full max-w-6xl">
            <Reveal>
                <div className="relative overflow-hidden rounded-3xl border border-purple-400/30 bg-gradient-to-br from-purple-600/25 via-[#131019] to-[#101015] px-6 py-10 shadow-[0_16px_45px_rgba(168,85,247,0.12)] sm:px-10 sm:py-12">
                    <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-fuchsia-500/15 blur-[90px]" />

                    <div className="relative flex flex-col gap-8 xl:flex-row xl:items-center xl:justify-between xl:gap-12">
                        <div className="max-w-2xl">
                            <h2
                                id="solutions-promo-title"
                                className="text-balance text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl lg:text-4xl"
                            >
                                Take Your Business Digital with{' '}
                                <span className="bg-gradient-to-r from-purple-300 to-fuchsia-400 bg-clip-text text-transparent">
                                    SustainX Solutions.
                                </span>
                            </h2>
                            <p className="mt-4 text-sm leading-7 text-gray-300 sm:text-base">
                                Build your digital presence, develop powerful applications, and grow your
                                business with our technology and marketing solutions.
                            </p>
                        </div>

                        <NavLink
                            to="/solutions"
                            className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-purple-600 px-4 py-3.5 text-center font-semibold text-white shadow-[0_0_25px_rgba(168,85,247,0.2)] transition duration-300 hover:-translate-y-1 hover:bg-purple-500 hover:shadow-[0_0_35px_rgba(168,85,247,0.4)] sm:self-start sm:px-7 xl:self-center"
                        >
                            Explore SustainX Solutions
                            <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
                                →
                            </span>
                        </NavLink>
                    </div>
                </div>
            </Reveal>
        </div>
    </section>
);

export default SolutionsPromo;
