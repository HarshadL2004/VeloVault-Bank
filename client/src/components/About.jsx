import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  FiAward,
  FiCompass,
  FiEye,
  FiHeart,
  FiLayers,
  FiShield,
  FiUsers,
  FiZap,
} from 'react-icons/fi';
import AnimatedYPage from './AnimatedYPage';
import Footer from './Footer';

const VALUES = [
  {
    title: 'Trustworthy',
    description: 'Transparent pricing, regulated custody, and clear reporting in every transaction.',
    icon: FiShield,
  },
  {
    title: 'Innovative & Agile',
    description: 'Modern digital tools built to move at the pace of your personal and business goals.',
    icon: FiZap,
  },
  {
    title: 'People-First',
    description: 'We value our customers and communities, designing every flow around real clarity.',
    icon: FiHeart,
  },
  {
    title: 'Collaborative',
    description: 'Rooted in cooperative strength, sharing insight and enabling group prosperity.',
    icon: FiUsers,
  },
  {
    title: 'Passion for Excellence',
    description: 'Relentless attention to reliability, uptime, and customer delight.',
    icon: FiAward,
  },
  {
    title: 'Bold & Courageous',
    description: 'Reimagining financial access across Kenya and the wider East African region.',
    icon: FiLayers,
  },
];

function About() {
  return (
    <AnimatedYPage>
      <div>
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold text-emerald-300">
              Our Story & Purpose
            </span>
            <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Built on trust, powered by modern fintech.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              VeloVault is incorporated in Kenya under the Companies Act and licensed to conduct banking
              business under the Banking Act, combining cooperative heritage with digital-first
              convenience.
            </p>
          </div>

          {/* Vision & Mission */}
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-[#0B1120] p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-400">
                <FiEye className="h-6 w-6" />
              </div>
              <h2 className="mt-5 font-display text-2xl font-bold text-white">Our Vision</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                To be the leading digital-first bank in Kenya and the region, riding on a unique
                co-operative model to deliver innovative financial solutions and a distinctive
                customer experience.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-[#0B1120] p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-500/15 text-teal-300">
                <FiCompass className="h-6 w-6" />
              </div>
              <h2 className="mt-5 font-display text-2xl font-bold text-white">Our Mission</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                To offer a wide range of innovative financial solutions leveraging multi-channel
                digital infrastructure, national reach, and a focus on exceptional customer service
                by a dedicated, talented team.
              </p>
            </div>
          </div>

          {/* Values */}
          <div className="mt-16">
            <div className="text-center">
              <h2 className="font-display text-3xl font-bold text-white">Our Core Values</h2>
              <p className="mt-2 text-sm text-slate-400">
                Six principles guiding every product decision and customer interaction.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {VALUES.map(({ title, description, icon: Icon }) => (
                <div
                  key={title}
                  className="rounded-2xl border border-white/10 bg-[#0B1120] p-6 transition hover:border-emerald-500/35"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-white">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="mt-14 flex flex-col items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#0D1424] p-7 sm:flex-row">
            <div>
              <h3 className="font-display text-xl font-bold text-white">
                Partner with VeloVault today
              </h3>
              <p className="mt-1 text-sm text-slate-400">
                Explore our personal, business, and co-operative banking solutions.
              </p>
            </div>
            <div className="flex gap-3">
              <NavLink
                to="/services"
                className="rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
              >
                Explore Services
              </NavLink>
              <NavLink
                to="/register"
                className="rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-emerald-400"
              >
                Open Account
              </NavLink>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </AnimatedYPage>
  );
}

export default About;