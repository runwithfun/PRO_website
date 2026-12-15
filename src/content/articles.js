import { MCP_URL } from './mcpGuides.js';

const APP_STORE = 'https://apps.apple.com/us/app/p-r-o/id6749865568';

export const ARTICLES_PATH = '/articles';
export const ARTICLES_HUB = {
  title: 'Articles — P.R.O. on Apple Health, MCP and Training',
  description:
    'Essays from the P.R.O. team on Apple Health, MCP for athletes, adaptive training plans and year-in-review data that survives a change of watch.',
  h1: 'Articles',
  lead: 'Notes from building P.R.O.: connecting fitness data to AI, adaptive plans, and a year wrap that follows you across devices.',
};

// Newest first. Paths stay flat for SEO, same as the rest of the site.
export const articles = [
  {
    id: 'year-review',
    path: '/a-year-in-review-that-follows-you',
    medium: 'https://medium.com/@mariianik04/a-year-in-review-that-follows-you-not-your-watch-062cdcf106b6',
    published: '2026-12-15',
    publishedLabel: '15 December 2026',
    title: 'A Year in Review That Follows You, Not Your Watch — P.R.O.',
    description:
      'A free Apple Health year wrap in P.R.O.: sports, rhythm, training load and sleep across every device you used — not only the app that recorded each workout.',
    eyebrow: 'ARTICLE · 15 DEC 2026',
    h1: 'A year in review that follows you, not your watch',
    teaser: 'A free Apple Health year wrap: sports, rhythm, training load and sleep across every device you used.',
    lead: [
      'Every December, fitness apps send you a recap. Strava gives you collectible cards. Garmin’s year in review sits behind Connect+. They’re fun — and they only see what happened inside their own app.',
      'If you switched devices this year, your story is cut in half. The yearly wrap in P.R.O. is built on Apple Health instead, so it shows the whole year no matter which watch recorded each workout.',
    ],
    sections: [
      {
        h2: 'One year, many devices',
        paragraphs: [
          'I’ve changed wearables more than once, and every time my history started from scratch. Most fitness trackers write to Apple Health, and that data stays even if you change the watch. That’s the source for the wrap: one year, many devices.',
        ],
      },
      {
        h2: 'What’s inside',
        paragraphs: [
          'Numbers like kilometres are the easy part. Patterns are more interesting.',
        ],
        image: {
          src: 'articles/year-patterns.png',
          alt: 'P.R.O. year wrap screens for sleep stars, weekly training load and weekday-by-hour rhythm',
          caption: 'Sleep, training load and rhythm — patterns across the year, not just totals.',
          wide: true,
        },
        list: [
          'Sports breakdown — running, cycling, walking and swimming, each with its share of the year.',
          'Best days — the days when you did the most.',
          'Weekly rhythm — the most common day for your workouts.',
          'Consistency — how many weeks of the year you stayed active.',
          'Training load — which weeks were heavy, and which sat in the optimal range.',
          'Sleep and heart rate — average sleep, best month, and how resting heart rate changed month by month.',
        ],
      },
      {
        h2: 'Because it’s not all serious',
        paragraphs: [
          'Some things in the recap are just for fun. For example, how many times you covered the distance from London to Paris. Nobody needs that number to train better — but it’s the first thing you want to share.',
        ],
        image: {
          src: 'articles/year-scale.png',
          alt: 'P.R.O. Scale card comparing yearly distance to London–Paris, the Ming Great Wall and London–New York',
          caption: 'The same distance and hours, set next to a road, a wall and a flight.',
          phone: true,
        },
      },
      {
        h2: 'Privacy by default',
        paragraphs: [
          'It shows only your own data, collected on your device. No comparisons with others, no global statistics — just your personal year.',
        ],
      },
      {
        h2: 'Why we built it this way',
        paragraphs: [
          'We wanted a recap that answers a different question. Not “how much did I do compared with others”, but “how was my year”. Was I consistent? Did I sleep? Did I recover? When did I overdo it?',
          'And we wanted it to work after a change of device, because that’s when you most want to see the whole picture. It’s free for everyone. Tell us what you’d like to see in the wrap, and we’ll try to add it.',
        ],
      },
    ],
    cta: {
      text: 'Open P.R.O. on iPhone to see your year wrap from Apple Health — free, across every device you used.',
      href: APP_STORE,
      label: 'Get P.R.O. — free on the App Store',
    },
  },
  {
    id: 'adaptive-plans',
    path: '/static-vs-adaptive-training-plans',
    medium: 'https://medium.com/@mariianik04/static-vs-adaptive-training-plans-what-changes-when-your-plan-reads-your-data-73442114d1b5',
    published: '2026-12-09',
    publishedLabel: '9 December 2026',
    title: 'Static vs Adaptive Training Plans: When the Plan Reads Your Data — P.R.O.',
    description:
      'Static plans are written once. Adaptive plans rebuild from sleep, load and how you felt. What the science says, and how daily updates work in P.R.O.',
    eyebrow: 'ARTICLE · 9 DEC 2026',
    h1: 'Static vs adaptive training plans: what changes when your plan reads your data',
    teaser: 'Static plans are written once. Adaptive plans rebuild from sleep, load and how you felt — with you still in charge.',
    lead: [
      'Most training plans are written once. Twelve weeks. Sixteen weeks. A PDF or a spreadsheet, made for a race and for an average athlete who doesn’t exist.',
      'Then real life happens: bad sleep, a busy week, a cold, a great workout that left you more tired than planned. The plan doesn’t know. It just says: today is a tempo run.',
    ],
    sections: [
      {
        h2: 'Static vs adaptive',
        paragraphs: [
          'A static plan is a sequence of workouts laid out in advance. An adaptive plan keeps a similar structure — a target race, a build phase and a taper — but the specific workouts are generated week by week or day by day, based on what has actually happened.',
        ],
        quote: 'In the era of trackers and apps, the second option should be the default. Your watch already knows how you slept, how hard you trained and how your body responds. It would be strange not to use it.',
      },
      {
        h2: 'What the science says',
        paragraphs: [
          'I want to be careful here, because many apps promise too much.',
          'Two 2021 meta-analyses, each covering eight controlled studies, compared HRV-guided endurance training with predefined plans. Neither found a significant advantage for VO₂max or endurance performance.',
          'What they did find: fewer people responded badly to training, and adaptations were more consistent. In one trial, runners on an HRV-guided plan did fewer moderate and hard sessions (13 instead of 18) and still improved their 3000 m time.',
          'So the point of a daily-adaptive plan is not magic speed. It’s avoiding the bad weeks. One more detail: the rolling weekly average tracks adaptation better than a single day, because daily swings come from sleep, caffeine, alcohol, hydration and stress. A good adaptive plan looks at trends, not at one morning’s number.',
        ],
      },
      {
        h2: 'How it works in P.R.O.',
        paragraphs: [
          'This is the logic we implemented for training plans.',
        ],
        numbered: [
          {
            title: 'Set your goal',
            text: 'You choose your goal, preferred training days and a deadline. The system builds a plan for the first 10 days: the first 2 in detail, the next 8 briefly. The initial plan is based on your real metrics for the past 3 months.',
          },
          {
            title: 'Update once a day',
            text: 'You decide when to update, once per 24 hours. An update unlocks the next detailed workouts. The app looks at whether you did the recommended session or something else, steps, sleep and how you felt. Before anything changes, you can preview the update — or regenerate it.',
          },
          {
            title: 'Real life counts',
            text: 'Every activity counts, even if it wasn’t planned. If you report an injury or illness, the plan takes it into account. All changes can reasonably affect how fast you move towards your main goal.',
          },
        ],
      },
      {
        h2: 'Where it doesn’t help',
        list: [
          'It can’t know about an acute injury or illness unless you tell it.',
          'Wearable data is not perfect: a sensor can be wrong, and a sync can be late.',
          'Adaptive doesn’t mean random. You still need a structure and a goal.',
        ],
      },
      {
        h2: 'Your plan, your decision',
        paragraphs: [
          'An AI that quietly rewrites your plan would make me nervous. So in P.R.O., when an assistant suggests a change, it appears as a pending proposal. The plan changes only after you accept it.',
          'You stay the coach. The data and the AI just do the homework.',
        ],
      },
    ],
    cta: {
      text: 'Adaptive plans in P.R.O. rebuild from your Apple Health data and how you felt — with a preview before anything changes.',
      href: APP_STORE,
      label: 'Get P.R.O. — free on the App Store',
    },
  },
  {
    id: 'mcp-where',
    path: '/where-to-connect-fitness-data-via-mcp',
    medium: 'https://medium.com/@mariianik04/where-to-connect-your-fitness-data-via-mcp-chatgpt-claude-cursor-or-grok-e4fd07ca48ee',
    published: '2026-11-25',
    publishedLabel: '25 November 2026',
    title: 'Where to Connect Fitness Data via MCP: ChatGPT, Claude, Cursor or Grok — P.R.O.',
    description:
      'Same Apple Health data and the same “Analyze my last month” ask in ChatGPT, Perplexity, Cursor and Grok Bot. Who formats best, who builds, who monitors daily.',
    eyebrow: 'ARTICLE · 25 NOV 2026',
    h1: 'Where to connect your fitness data via MCP: ChatGPT, Claude, Cursor or Grok?',
    teaser: 'Same Apple Health data, same “Analyze my last month” ask — who formats best, who builds, who monitors daily.',
    lead: [
      'You have your training data in one place. You have an MCP server. Now the question: which AI should you connect it to?',
      'I tested it. Same data, same request in every assistant: “Analyze my last month.” No special prompts. No tuning. Just that.',
    ],
    sections: [
      {
        h2: 'The setup',
        list: [
          'Data: my own workouts from Apple Health',
          'Connection: one MCP server, added to each assistant',
          'Request: analysis of the last month',
        ],
      },
      {
        h2: 'Test 1: Who formats the answer best?',
        paragraphs: [
          'ChatGPT built a nicely formatted report on its own — cards, breakdowns, pace tables. Other assistants answered with plain text, plus the widgets that come from the MCP server itself.',
          'So if you want a good-looking answer without any extra work, ChatGPT did best in my test.',
        ],
        image: {
          src: 'articles/chatgpt-breakdown.png',
          alt: 'ChatGPT workout breakdown with running and cycling cards and a pace table from P.R.O. data',
          caption: 'ChatGPT — structured report without extra prompting.',
          phone: true,
        },
        image2: {
          src: 'articles/perplexity-month.png',
          alt: 'Perplexity analysing the last month of P.R.O. fitness data with a sport table',
          caption: 'Perplexity — clear text summary plus its own layout.',
          phone: true,
        },
      },
      {
        h2: 'Test 2: Can you build something on top of your data?',
        paragraphs: [
          'Here Cursor was my favorite. Same request, but Cursor wrote code and assembled a full report — weekly charts, month-by-month tables, the kind of canvas you’d keep for a personal project.',
          'This matters for anyone who builds on their own data. MCP gives you ready numbers; you don’t need to write a parser or sync. Claude works well in this scenario too.',
        ],
        image: {
          src: 'articles/cursor-canvas.jpg',
          alt: 'Cursor canvas with a cycling weekly distance chart and month-by-month table from P.R.O. MCP data',
          caption: 'Cursor — MCP data turned into a report you can keep and extend.',
        },
      },
      {
        h2: 'Test 3: Daily monitoring',
        paragraphs: [
          'A chat answers once. Sometimes you want a check every day. Grok Bot is an assistant you can ask to review your data on a schedule — that felt the most natural for daily monitoring. Similar bots, like Muse, can fill the same role.',
        ],
        image: {
          src: 'articles/grok-week.jpg',
          alt: 'Grok Bot week summary using P.R.O., with run details and training-load ratio',
          caption: 'Grok Bot — a weekly check without opening another analytics app.',
          phone: true,
        },
      },
      {
        h2: 'Which one to choose',
        paragraphs: [
          'It depends on what you want from your data.',
        ],
        list: [
          'Nice answer with no effort — ChatGPT. In my test, it formatted the report on its own.',
          'Build your own reports and projects — Cursor or Claude. They turn MCP data into something you can use in code.',
          'Daily monitoring — Grok Bot or similar assistants you can ask to check every day.',
        ],
        paragraphsAfter: [
          'Whatever you choose, the data stays the same. Connect it once, and you can switch assistants anytime.',
          `I’m one of the people building P.R.O., the service whose MCP server I used for this test. It’s free and has built-in widgets. Add ${MCP_URL} in your assistant, or install P.R.O. from ChatGPT’s connectors catalog.`,
        ],
      },
    ],
    cta: {
      text: 'Connect Apple Health once, then ask ChatGPT, Claude, Cursor or Grok the same questions.',
      to: '/mcp-connect',
      label: 'Connect your AI assistant',
      secondary: { to: '/apple-health-mcp', label: 'How the Apple Health MCP server works →' },
    },
  },
  {
    id: 'mcp-athletes',
    path: '/mcp-for-athletes',
    medium: 'https://medium.com/@mariianik04/mcp-for-athletes-why-your-ai-coach-doesnt-need-screenshots-769421c8980d',
    published: '2026-11-24',
    publishedLabel: '24 November 2026',
    title: 'MCP for Athletes: Why Your AI Coach Doesn’t Need Screenshots — P.R.O.',
    description:
      'Screenshots of a single workout aren’t coaching. MCP lets ChatGPT, Claude and other AIs read your Apple Health history — tools, widgets and how to try it safely.',
    eyebrow: 'ARTICLE · 24 NOV 2026',
    h1: 'MCP for athletes: why your AI coach doesn’t need screenshots',
    teaser: 'Screenshots of a single workout aren’t coaching. MCP lets your assistant read years of Apple Health history.',
    lead: [
      'You know this routine. Finish a workout. Open the app. Take a screenshot. Send it to ChatGPT. Type: “Here is my run, what do you think?”',
      'Tomorrow, do it again. The AI doesn’t remember yesterday. It sees one workout, not your training. And a coach who sees one workout is not a coach.',
    ],
    sections: [
      {
        h2: 'The real problem: AI has no access to your data',
        paragraphs: [
          'Language models are smart, but they live in a chat window. Your data lives somewhere else: Apple Health, Garmin, Strava, your own database.',
          'Screenshots are a bridge between the two — a bad one. They are manual, incomplete, and impossible to scale to years of history.',
        ],
      },
      {
        h2: 'Enter MCP',
        paragraphs: [
          'MCP stands for Model Context Protocol. It’s an open standard for connecting AI applications to external systems. Think of it as USB-C for AI: one standard plug instead of a custom cable for every device.',
          'Before MCP, every AI tool needed its own custom integration with every data source. With MCP, a service publishes its data once, and any compatible AI app can connect to it. In plain words: your AI can ask for the data itself, instead of waiting for you to paste it.',
        ],
      },
      {
        h2: 'What changes for an athlete',
        paragraphs: [
          'Instead of “here is a screenshot”, you can ask:',
        ],
        list: [
          'How has my pace at the same heart rate changed over the last 3 years?',
          'Am I running more or less than before my last race?',
          'Which weeks looked like overtraining?',
          'Build next week’s plan based on what I actually did.',
        ],
        paragraphsAfter: [
          'The agent doesn’t guess. It reads your real history, then answers. Some services can add interactive widgets directly in the chat.',
        ],
        image: {
          src: 'articles/mcp-widgets.png',
          alt: 'P.R.O. MCP widgets in chat: last run map and pace, sleep stages, and upcoming training plan',
          caption: 'Interactive cards from the MCP server — run, sleep and plan — inside the assistant.',
        },
      },
      {
        h2: 'How it works, simply',
        paragraphs: [
          'An MCP server exposes three kinds of things: tools (actions the AI can run), resources (data it can read), and prompts (ready-made templates). For fitness, that could look like a tool to get workouts for a date range, a resource for personal records, and a prompt for a weekly training review.',
          'You connect the server to your AI app once. After that, the AI uses it whenever it needs.',
        ],
      },
      {
        h2: 'What to be careful about',
        paragraphs: [
          'Health data is personal. Before you connect anything, check:',
        ],
        list: [
          'What exactly can the agent read? Only workouts, or everything?',
          'Can it change or delete data, or only read?',
          'Where is the data stored, and who else can see it?',
          'How do you revoke access?',
        ],
        paragraphsAfter: [
          'If a service can’t answer these clearly, don’t connect it.',
        ],
      },
      {
        h2: 'How to try it',
        numbered: [
          { title: 'Gather history', text: 'Get your workout history into one place. Apple Health is a good start.' },
          { title: 'Pick a server', text: 'Choose a service that offers an MCP server for your data.' },
          { title: 'Connect once', text: 'Add the server to Claude, ChatGPT or another MCP-compatible client.' },
          { title: 'Ask something real', text: 'Start with a simple question. Then get more specific.' },
        ],
        paragraphsAfter: [
          `I’m building one such service, P.R.O. It’s free, and it has an MCP server for Apple Health at ${MCP_URL}. But the idea works with any tool, so try what fits you.`,
          'The best training plan is not the smartest one. It’s the one built on your real data and updated when your life changes. MCP makes that possible without a single screenshot.',
        ],
      },
    ],
    cta: {
      text: 'Add the free P.R.O. connector once, then ask about years of Apple Health history — no screenshots.',
      to: '/mcp-connect',
      label: 'Connect in about two minutes',
      secondary: { to: '/analyze-apple-health-data-with-ai', label: 'Ways to analyse Apple Health with AI →' },
    },
  },
  {
    id: 'fitness-data',
    path: '/how-to-make-the-most-from-your-fitness-data',
    medium: 'https://medium.com/@mariianik04/how-to-make-the-most-from-your-fitness-data-a84f160b48bd',
    published: '2026-11-23',
    publishedLabel: '23 November 2026',
    title: 'How to Make the Most from Your Fitness Data — P.R.O.',
    description:
      'New wearable, new app, history gone. Keep years of workouts in Apple Health, visualise them, and connect ChatGPT or Claude via MCP without starting from scratch.',
    eyebrow: 'ARTICLE · 23 NOV 2026',
    h1: 'How to make the most from your fitness data',
    teaser: 'New wearable, new app, history gone. Keep years of workouts in Apple Health and connect AI without starting over.',
    lead: [
      'Like all endurance athletes, I’ve been collecting training data for years — switching wearables along the way. The common story: new wearable, new app. And just like that, training history starts from scratch. Again.',
      'After my latest switch from Apple Watch to Garmin, I wasn’t ready to lose years of workouts. I wanted the whole picture of progress over time. Here’s the problem, and a practical way through it.',
    ],
    sections: [
      {
        h2: 'Where your data already lives',
        paragraphs: [
          'On iPhones, many fitness trackers write their data — fully or at least partially — to Apple Health, and it stays there even if you change the wearable. What’s missing is comprehensive analysis and visualisation.',
          'Almost anyone can vibe-code a dashboard for themselves. That works for a weekend. To get the most out of your data day after day, a system should collect everyday metrics, sync new workouts, track records, make fresh reports, adapt to changes — and, ideally, connect to AI. That’s a lot of work. Luckily, there are free, ready-to-use services.',
        ],
      },
      {
        h2: 'What you can do',
        paragraphs: [
          'Import the whole training history once and use it for your needs:',
        ],
        list: [
          'Connect to your AI agent through MCP',
          'Use a built-in free chat for insights',
          'Visualise data with interactive widgets and charts',
        ],
        paragraphsAfter: [
          'It also helps to create proper training plans without sending screenshots to any AI, because the agent has up-to-date activity data. For example, the training plan in P.R.O. updates daily based on your activity.',
        ],
        image: {
          src: 'articles/training-history.png',
          alt: 'P.R.O. training history widgets: steps, heart rate, goals, overview stats, streak and calendar',
          caption: 'Sport splits, volume, heart rate and records — the full picture from Apple Health.',
        },
      },
      {
        h2: 'How to start',
        numbered: [
          { title: 'Apple Health first', text: 'Make sure your workouts are in Apple Health.' },
          { title: 'Import once', text: 'Import your history into the app once.' },
          { title: 'Connect AI', text: 'Connect your AI agent via MCP, or open the built-in chat.' },
          { title: 'Ask a real question', text: 'Try: “How has my pace at the same heart rate changed over the last 3 years?”' },
        ],
        paragraphsAfter: [
          'I’m one of the people building this service. I made it to solve my own problem. Turns out thousands of other athletes had the same one. The service is called P.R.O. It’s free to use, and I’d love to hear what’s missing.',
        ],
      },
    ],
    cta: {
      text: 'Keep years of workouts in one place, visualise them, and ask any AI through the free MCP connector.',
      href: APP_STORE,
      label: 'Get P.R.O. — free on the App Store',
      secondary: { to: '/apple-health-sync', label: 'Sync any tracker with Apple Health →' },
    },
  },
];

export const articleById = (id) => articles.find((a) => a.id === id);
export const articleByPath = (path) => articles.find((a) => a.path === path);
