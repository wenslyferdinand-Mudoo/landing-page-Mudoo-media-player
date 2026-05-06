import React from "react";
import { motion } from "framer-motion";
import Marquee from "react-fast-marquee";
import {
  FileAudio,
  Sliders,
  BarChart3,
  Heart,
  Search,
  Globe,
  Palette,
  Moon,
  RefreshCw,
} from "lucide-react";
import { useI18n } from "../i18n/LanguageContext";

const SCREEN_GENRE = "https://customer-assets.emergentagent.com/job_7a13c917-e4f1-451b-aedf-539ab9989b20/artifacts/rg5oryh6_IMG-20260415-WA0071.jpg";

const FeatureCard = ({ icon: Icon, title, desc, accent, delay = 0, span = "", testId }) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.6, delay }}
    whileHover={{ y: -4 }}
    data-testid={testId}
    className={`glass rounded-2xl p-6 group relative overflow-hidden ${span}`}
  >
    <div
      className="absolute -bottom-20 -right-20 w-44 h-44 rounded-full blur-3xl opacity-30 group-hover:opacity-60 transition-opacity"
      style={{ background: accent }}
    />
    <div className="relative">
      <div className="w-10 h-10 rounded-xl glass flex items-center justify-center mb-5">
        <Icon className="w-4.5 h-4.5 text-white" style={{ color: accent }} />
      </div>
      <h3 className="font-display text-lg md:text-xl font-semibold text-white mb-2 tracking-tight">
        {title}
      </h3>
      <p className="text-sm text-slate-400 leading-relaxed">{desc}</p>
    </div>
  </motion.div>
);

const Features = () => {
  const { t } = useI18n();

  const tags = [
    "Compas",
    "Zouk",
    "Hip-Hop",
    "Afro",
    "Latino",
    "Reggae",
    "Gospel",
    "Kompa",
    "R&B",
    "Soul",
    "Folk",
    "Rap",
    "Salsa",
    "Bachata",
    "Pop",
  ];

  return (
    <section
      id="features"
      data-testid="features-section"
      className="relative py-24 md:py-32 overflow-hidden"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="text-center mb-14 md:mb-20">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 text-[11px] md:text-xs font-bold uppercase tracking-[0.25em] text-teal-300"
          >
            <span className="w-8 h-px bg-teal-400" />
            FEATURES
            <span className="w-8 h-px bg-teal-400" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="font-display mt-5 text-3xl md:text-5xl font-semibold tracking-tight text-white"
          >
            {t("features.heading")}
          </motion.h2>
          <p className="mt-4 max-w-2xl mx-auto text-slate-400">{t("features.sub")}</p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-12 gap-4 md:gap-6">
          {/* Big card with phone screen — cultural tags */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            data-testid="feature-bento-tags"
            className="col-span-12 md:col-span-8 glass rounded-3xl p-7 md:p-9 relative overflow-hidden min-h-[320px] flex flex-col justify-between"
          >
            <div className="absolute inset-0 opacity-30">
              <div className="absolute top-1/2 -translate-y-1/2 -left-20 w-80 h-80 rounded-full bg-purple-500 blur-[100px]" />
              <div className="absolute top-0 right-0 w-72 h-72 rounded-full bg-teal-400 blur-[100px]" />
            </div>
            <div className="relative">
              <div className="text-[11px] uppercase tracking-[0.25em] text-purple-300 font-semibold">
                Cultural Tags
              </div>
              <h3 className="font-display mt-3 text-2xl md:text-3xl font-semibold text-white tracking-tight max-w-md">
                {t("features.f6_title")}
              </h3>
              <p className="mt-3 text-slate-400 text-sm md:text-base max-w-lg">
                {t("features.f6_desc")}
              </p>
            </div>
            <div className="relative mt-8 marquee-fade">
              <Marquee speed={40} gradient={false} pauseOnHover>
                {tags.map((tag, i) => (
                  <span
                    key={i}
                    className="mx-2 inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm glass text-slate-200 hover:text-white"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-teal-400 to-purple-400" />
                    {tag}
                  </span>
                ))}
              </Marquee>
            </div>
          </motion.div>

          {/* Equalizer card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            data-testid="feature-bento-eq"
            className="col-span-12 md:col-span-4 glass rounded-3xl p-7 relative overflow-hidden min-h-[320px] flex flex-col"
          >
            <div className="absolute -top-20 -right-20 w-56 h-56 rounded-full bg-pink-500/30 blur-3xl" />
            <Sliders className="w-5 h-5 text-pink-300 mb-5" />
            <h3 className="font-display text-xl md:text-2xl font-semibold text-white tracking-tight">
              {t("features.f2_title")}
            </h3>
            <p className="mt-2 text-sm text-slate-400">{t("features.f2_desc")}</p>
            <div className="mt-auto flex items-end justify-between gap-1 h-24 pt-6">
              {Array.from({ length: 14 }).map((_, i) => (
                <span
                  key={i}
                  className="eq-bar flex-1 rounded-full bg-gradient-to-t from-pink-500/80 via-purple-400 to-teal-300"
                  style={{
                    height: `${30 + ((i * 13) % 70)}%`,
                    animationDelay: `${i * 0.12}s`,
                    animationDuration: `${1 + (i % 3) * 0.3}s`,
                  }}
                />
              ))}
            </div>
          </motion.div>

          {/* Library Organizer w/ phone screen */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.05 }}
            data-testid="feature-bento-organizer"
            className="col-span-12 md:col-span-7 glass rounded-3xl p-7 md:p-8 relative overflow-hidden min-h-[400px] flex flex-col md:flex-row gap-6"
          >
            <div className="absolute -top-32 -left-20 w-72 h-72 rounded-full bg-blue-500/30 blur-3xl" />
            <div className="relative flex-1 z-10">
              <div className="text-[11px] uppercase tracking-[0.25em] text-blue-300 font-semibold">
                Auto Library
              </div>
              <h3 className="font-display mt-3 text-2xl md:text-3xl font-semibold text-white tracking-tight">
                {t("features.f5_title")}
              </h3>
              <p className="mt-3 text-sm md:text-base text-slate-400">
                {t("features.f5_desc")}
              </p>
              <ul className="mt-6 space-y-2 text-sm text-slate-300">
                <li className="flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-teal-300" /> Genre · Style · Lang
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-purple-300" /> Album · Artist · Year
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-pink-300" /> Mood · Energy · Time
                </li>
              </ul>
            </div>
            <div className="relative flex justify-center md:justify-end items-end z-10">
              <div className="relative phone-bezel rounded-[36px] !p-2 transform rotate-3 hover:rotate-1 transition-transform duration-700">
                <img
                  src={SCREEN_GENRE}
                  alt="Library by genre"
                  className="block w-[200px] md:w-[230px] rounded-[28px]"
                />
              </div>
            </div>
          </motion.div>

          <FeatureCard
            icon={FileAudio}
            title={t("features.f1_title")}
            desc={t("features.f1_desc")}
            accent="#5EEAD4"
            delay={0.1}
            span="col-span-6 md:col-span-5"
            testId="feature-card-formats"
          />

          <FeatureCard
            icon={BarChart3}
            title={t("features.f3_title")}
            desc={t("features.f3_desc")}
            accent="#A78BFA"
            delay={0.15}
            span="col-span-6 md:col-span-3"
            testId="feature-card-analytics"
          />

          <FeatureCard
            icon={Heart}
            title={t("features.f4_title")}
            desc={t("features.f4_desc")}
            accent="#F472B6"
            delay={0.2}
            span="col-span-6 md:col-span-3"
            testId="feature-card-favorites"
          />

          <FeatureCard
            icon={Search}
            title="Search"
            desc={t("features.f5_desc")}
            accent="#60A5FA"
            delay={0.25}
            span="col-span-12 md:col-span-3"
            testId="feature-card-search"
          />

          <FeatureCard
            icon={Globe}
            title={t("features.f6_title")}
            desc={t("features.f6_desc")}
            accent="#5EEAD4"
            delay={0.3}
            span="col-span-6 md:col-span-3"
            testId="feature-card-multilang"
          />

          <FeatureCard
            icon={Palette}
            title={t("features.f7_title")}
            desc={t("features.f7_desc")}
            accent="#A78BFA"
            delay={0.35}
            span="col-span-6 md:col-span-3"
            testId="feature-card-themes"
          />

          <FeatureCard
            icon={Moon}
            title={t("features.f8_title")}
            desc={t("features.f8_desc")}
            accent="#F472B6"
            delay={0.4}
            span="col-span-12 md:col-span-3"
            testId="feature-card-sleep"
          />

          <FeatureCard
            icon={RefreshCw}
            title={t("features.f9_title")}
            desc={t("features.f9_desc")}
            accent="#60A5FA"
            delay={0.45}
            span="col-span-12 md:col-span-3"
            testId="feature-card-sync"
          />
        </div>
      </div>
    </section>
  );
};

export default Features;
