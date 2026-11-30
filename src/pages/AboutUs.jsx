import React from 'react';
import ModernCTA from '../components/ModernCTA';
import MetricTicker from '../components/MetricTicker';
import TuyoPageHero from '../components/TuyoPageHero';
import TuyoTriple from '../components/TuyoTriple';
import TuyoSpecSheet from '../components/TuyoSpecSheet';
import TuyoStatement from '../components/TuyoStatement';
import { useReveal } from '../hooks/useReveal';
import Picture from '../components/ui/Picture';
import { Link } from 'react-router-dom';

const APP_STORE = 'https://apps.apple.com/us/app/p-r-o/id6749865568';

const TICKER = [
  '39.8 KM THIS WEEK',
  '5 RUNNING SESSIONS',
  'HEART RATE ZONES',
  '12H 19M TRAINING',
  'PERSONAL RECORDS',
  'APPLE HEALTH SYNC',
  '50+ SPORTS',
  'WIDGET DASHBOARD',
  'STREAK TRACKER',
  'GOALS & RINGS',
];

const SPECS = [
  { label: 'Data source', value: 'Apple Health', note: 'Workouts, HR, sleep and steps from Apple Watch, Garmin, WHOOP or any other device.' },
  { label: 'Sports tracked', value: '50+ activities', note: 'Running, cycling, strength, swimming, and more.' },
  { label: 'Dashboard', value: 'Widget-rich grid', note: 'Rings, stats, streaks, and coach entry — all in one dense view.' },
  { label: 'AI coach', value: 'Tables, diagrams, plans', note: 'Answers grounded in your real training history.' },
  { label: 'MCP connector', value: 'Free for your AI', note: 'ChatGPT, Claude, Gemini and more read the Apple Health data you allow.' },
  { label: 'Privacy', value: 'On-device first', note: 'Your health data stays on your device until you choose to send it to an AI assistant.' },
];

function VideoShowcase() {
  const { ref, visible } = useReveal();

  return (
    <section ref={ref} className="relative overflow-hidden bg-black py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div
          className={`mb-10 max-w-2xl transition duration-700 ${visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}
        >
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-pink">See it in motion</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold text-white sm:text-4xl">
            Built for athletes who care about the details.
          </h2>
        </div>
        <div
          className={`relative transition duration-700 delay-100 ${visible ? 'scale-100 opacity-100' : 'scale-[0.98] opacity-0'}`}
        >
          <div className="absolute -inset-1 rounded-[2rem] bg-gradient-to-br from-brand-pink/30 via-transparent to-brand-pink/10 blur-xl" aria-hidden />
          {/* Видео (MP4/H.264, 160 КБ) начинает грузиться, только когда блок
              появился на экране; до этого виден постер того же размера. */}
          <video
            key={visible ? 'play' : 'idle'}
            className="relative h-auto w-full rounded-3xl border border-white/10 shadow-2xl"
            width={1104}
            height={684}
            poster="/app_gallery-poster.webp"
            preload={visible ? 'auto' : 'none'}
            autoPlay={visible}
            loop
            muted
            playsInline
          >
            <source src="/app_gallery.mp4" type="video/mp4" />
          </video>
        </div>
      </div>
    </section>
  );
}

function TrainingPlanBlock() {
  const { ref, visible } = useReveal();

  return (
    <section ref={ref} className="border-y border-white/5 bg-[#050505] py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
        <div className={`transition duration-700 ${visible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-pink">Live today</p>
          <h2 className="mt-4 font-display text-3xl font-extrabold text-white sm:text-4xl">
            Plans that adapt when you do.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-gray-500">
            Custom training plans built from your history and goals — adjusting daily as load, recovery,
            and performance shift. Not a static PDF. A living plan inside the app.
          </p>
          <a
            href={APP_STORE}
            target="_blank"
            rel="noopener"
            className="mt-8 inline-flex rounded-full border border-brand-pink/50 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-pink/10"
          >
            Download on the App Store
          </a>
        </div>
        <div className={`transition duration-700 delay-150 ${visible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <Picture
            src="training-plan-feature.png"
            alt="Custom training plan in P.R.O."
            sizes="(min-width: 1024px) 480px, 92vw"
            className="h-auto w-full rounded-3xl border border-white/10 shadow-2xl shadow-brand-pink/10"
          />
        </div>
      </div>
    </section>
  );
}

export default function AboutUs() {
  return (
    <div className="pro-page min-h-screen">
      <TuyoPageHero
        eyebrow="About P.R.O."
        lines={['Training history', "isn't optional.", "It's everything."]}
        accentIndex={1}
        description="We build tools for athletes who want every session counted, every trend visible, and every decision backed by real data — not guesswork."
      >
        <p className="text-sm text-gray-600">Join athletes analysing every session with P.R.O.</p>
      </TuyoPageHero>

      <MetricTicker items={TICKER} />

      <TuyoTriple
        headline="Log once. See everything."
        items={[
          {
            title: 'Every rep logged.',
            body: 'Apple Health feeds your dashboard automatically from Apple Watch, Garmin or any other device — distance, HR, sleep, and load in one place.',
          },
          {
            title: 'See the pattern.',
            body: 'Widget-dense views turn months of workouts into trends you can act on, not spreadsheets you ignore.',
          },
          {
            title: 'Ask your coach.',
            body: 'The Coach Assistant reads your history and answers with tables, diagrams, and plans tailored to you.',
          },
        ]}
      />

      <VideoShowcase />
      <TuyoSpecSheet title="What P.R.O. is built on" specs={SPECS} />
      <TrainingPlanBlock />

      <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6 sm:py-28" aria-labelledby="who-makes">
        <div className="privacy-md">
          <h2 id="who-makes">Who makes P.R.O.</h2>
          <p>
            P.R.O. is made by a small independent team. The app and this website are operated by HAOTONG TECHNOLOGY
            (HK) CO., LIMITED, and the <Link to="/terms">terms</Link> are governed by Hong Kong law. The MCP connector
            for AI assistants is run by an independent developer based in Armenia. The{' '}
            <Link to="/privacy">privacy policy</Link> says who processes which data.
          </p>
          <p>
            The app is free on the{' '}
            <a href={APP_STORE} target="_blank" rel="noopener">App Store</a>. If you have a question, or something on
            this site is wrong or out of date, write to <a href="mailto:mail@proapp.uk">mail@proapp.uk</a>.
          </p>
        </div>
      </section>

      <TuyoStatement
        lines={['ANALYSE', 'EVERY', 'SESSION']}
        accentIndex={1}
        cta={
          <a
            href={APP_STORE}
            target="_blank"
            rel="noopener"
            className="inline-block text-center rounded-full bg-brand-pink px-8 py-4 font-semibold text-white pro-glow transition hover:scale-105"
          >
            Get P.R.O.
          </a>
        }
      />

      <ModernCTA />
    </div>
  );
}
