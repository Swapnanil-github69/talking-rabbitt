import { useEffect, useState, type FormEvent } from 'react'
import rabbitIcon from '../talking-rabbit-icon.jpeg'

type View =
  | 'landing'
  | 'login'
  | 'register'
  | 'dashboard'
  | 'profile'
  | 'settings'
  | 'privacy'
  | 'help'

type IngestionStage = 'idle' | 'ingesting' | 'schema' | 'synced'

type Message = {
  role: 'assistant' | 'user'
  text: string
  graph?: 'bar' | 'line' | 'none'
}

const STORAGE_KEY = 'talking-rabbit-view'
const STORAGE_MESSAGES_KEY = 'talking-rabbit-messages'

function App() {
  const [view, setView] = useState<View>(() => {
    if (typeof window === 'undefined') return 'landing'
    const stored = window.localStorage.getItem(STORAGE_KEY) as View | null
    return stored ?? 'landing'
  })
  const [ingestionStage, setIngestionStage] = useState<IngestionStage>('idle')
  const [messages, setMessages] = useState<Message[]>(() => {
    if (typeof window === 'undefined') return []
    const stored = window.localStorage.getItem(STORAGE_MESSAGES_KEY)
    if (!stored) return []
    try {
      return JSON.parse(stored) as Message[]
    } catch {
      return []
    }
  })
  const [prompt, setPrompt] = useState('')

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, view)
  }, [view])

  useEffect(() => {
    window.localStorage.setItem(STORAGE_MESSAGES_KEY, JSON.stringify(messages))
  }, [messages])

  const navigate = (nextView: View) => setView(nextView)

  const handleIngestion = () => {
    if (ingestionStage === 'synced') return
    setIngestionStage('ingesting')
    window.setTimeout(() => {
      setIngestionStage('schema')
      window.setTimeout(() => {
        setIngestionStage('synced')
      }, 900)
    }, 900)
  }

  const handlePrompt = (event: FormEvent) => {
    event.preventDefault()
    if (!prompt.trim()) return
    const text = prompt.trim()
    const normalized = text.toLowerCase()
    const graph: Message['graph'] = normalized.includes('forecast')
      ? 'line'
      : normalized.includes('drop') || normalized.includes('sales')
        ? 'bar'
        : 'none'

    setMessages((current) => [
      ...current,
      { role: 'user', text },
      {
        role: 'assistant',
        text:
          graph === 'bar'
            ? 'The decline is concentrated in the Midwest region and channel mix shifted toward lower-margin SKUs.'
            : graph === 'line'
              ? 'Forward-looking demand remains resilient, with a projected growth corridor through Q4.'
              : 'I can summarize the latest shifts in your data or build a forecast model for the next cycle.',
        graph,
      },
    ])
    setPrompt('')
  }

  const renderLanding = () => (
    <div className="min-h-screen bg-[#05070B] text-white">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-8">
        <button className="flex items-center gap-3" onClick={() => navigate('dashboard')}>
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#00C48C]">
            <RabbitIcon />
          </span>
          <span className="text-xl font-semibold tracking-tight text-white">Talking Rabbitt</span>
        </button>
        <nav className="flex items-center gap-4 text-sm text-slate-300">
          <button className="transition hover:text-white" onClick={() => navigate('login')}>
            Log in
          </button>
          <button
            className="rounded-full bg-[#00C48C] px-4 py-2 font-medium text-[#03110c] transition hover:bg-[#00A877]"
            onClick={() => navigate('register')}
          >
            Get Started
          </button>
        </nav>
      </header>

      <main className="mx-auto flex max-w-7xl flex-col gap-8 px-6 pb-16 lg:px-8">
        <section className="rounded-[36px] border border-white/10 bg-[#0D121F] p-8 shadow-2xl shadow-black/20 lg:p-14">
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="max-w-2xl">
              <div className="mb-6 inline-flex rounded-full border border-[#00C48C]/30 bg-[#00C48C]/10 px-3 py-1 text-sm font-medium text-[#67f0c3]">
                New: Generative AI Forecasting is Live
              </div>
              <h1 className="text-5xl font-semibold leading-[0.9] tracking-tight text-white sm:text-6xl lg:text-7xl">
                Data Speaks.{' '}
                <span className="bg-gradient-to-r from-[#00C48C] to-[#8B5CF6] bg-clip-text text-transparent">
                  Rabbit Listens.
                </span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-400">
                Stop digging through spreadsheets. Talking Rabbit uses advanced AI to turn your raw data into natural language insights and predictive business strategies.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  className="rounded-full bg-[#00C48C] px-6 py-3 font-semibold text-[#03110c] transition hover:bg-[#00A877]"
                  onClick={() => navigate('register')}
                >
                  Get Started Free ➔
                </button>
                <button
                  className="rounded-full border border-white/15 px-6 py-3 font-semibold text-white transition hover:bg-white/5"
                  onClick={() => navigate('dashboard')}
                >
                  ▶ Watch Demo
                </button>
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-5">
                <div className="flex -space-x-3">
                  {[0, 1, 2, 3].map((item) => (
                    <div
                      key={item}
                      className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#0D121F] text-sm font-semibold"
                      style={{
                        background: ['#00C48C', '#8B5CF6', '#D97706', '#06b6d4'][item],
                      }}
                    >
                      {['A', 'K', 'T', 'N'][item]}
                    </div>
                  ))}
                </div>
                <div>
                  <div className="text-lg font-semibold text-white">Joined by 2,000+ teams</div>
                  <div className="text-xs uppercase tracking-[0.3em] text-slate-500">
                    ENTERPRISE READY FROM DAY ONE
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-[32px] border border-white/10 bg-[#0E131F] p-6 shadow-[0_30px_80px_rgba(0,0,0,0.35)]">
              <div className="rounded-[28px] border border-white/10 bg-[#111827] p-8">
                <div className="mx-auto flex h-56 w-full max-w-sm items-center justify-center rounded-[24px] bg-white p-6">
                  <div className="rounded-[24px] border border-black/10 bg-[#f4f4f5] p-8">
                    <RabbitIcon solid={true} className="h-32 w-32 text-black" />
                  </div>
                </div>
                <div className="mt-6 grid gap-3">
                  <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#0D121F] px-4 py-3">
                    <span className="text-sm text-slate-400">Live signal</span>
                    <span className="text-sm font-semibold text-[#00C48C]">+14.8%</span>
                  </div>
                  <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#0D121F] px-4 py-3">
                    <div className="h-3 w-3 rounded-full bg-[#00C48C]" />
                    <div className="h-2 flex-1 rounded-full bg-slate-800">
                      <div className="h-2 w-3/4 rounded-full bg-gradient-to-r from-[#00C48C] to-[#8B5CF6]" />
                    </div>
                    <span className="text-sm text-slate-400">94% tune</span>
                  </div>
                  <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#0D121F] px-4 py-3">
                    <div className="h-3 w-3 rounded-full bg-[#D97706]" />
                    <div className="h-2 flex-1 rounded-full bg-slate-800">
                      <div className="h-2 w-2/3 rounded-full bg-[#D97706]" />
                    </div>
                    <span className="text-sm text-slate-400">Forecast</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="rounded-[28px] border border-white/10 bg-[#0D121F] px-8 py-8 text-center">
          <div className="mb-8 text-xs uppercase tracking-[0.35em] text-slate-500">
            TRUSTED BY DATA-DRIVEN ENTERPRISES WORLDWIDE
          </div>
          <div className="grid gap-4 md:grid-cols-5">
            {['ApexCorp', 'QuantumLogic', 'VertexData', 'NexusGlobal', 'EcoStream'].map((logo) => (
              <div key={logo} className="rounded-2xl border border-white/10 bg-black/20 px-4 py-4 text-sm font-semibold uppercase tracking-[0.25em] text-slate-400">
                {logo}
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-[32px] border border-white/10 bg-[#0D121F] px-8 py-14 lg:px-12">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              Everything you need to{' '}
              <span className="text-[#00C48C]">Scale</span>
            </h2>
            <p className="mt-4 text-lg leading-8 text-slate-400">
              We combine the power of traditional BI with the speed of Generative AI to give you a competitive edge.
            </p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {features.map((feature) => (
              <div key={feature.title} className="rounded-[24px] border border-white/10 bg-[#0E131F] p-7">
                <div className={`mb-5 flex h-12 w-12 items-center justify-center rounded-2xl ${feature.iconClass}`}>
                  <span className="text-lg text-white">{feature.icon}</span>
                </div>
                <h3 className="text-xl font-semibold text-white">{feature.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-400">{feature.copy}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-[32px] border border-white/10 bg-gradient-to-r from-[#00C48C]/10 via-[#0E131F] to-[#8B5CF6]/10 px-8 py-8 lg:px-12">
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-[24px] border border-white/10 bg-[#0D121F]/80 p-6">
                <div className={`text-4xl font-semibold ${stat.color}`}>{stat.value}</div>
                <div className="mt-2 text-sm uppercase tracking-[0.3em] text-slate-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-[32px] border border-white/10 bg-gradient-to-br from-[#0D121F] via-[#0E131F] to-[#06131d] px-8 py-10 lg:px-12">
          <div className="mx-auto max-w-4xl rounded-[28px] border border-white/10 bg-[#05070B]/80 p-8 text-center shadow-2xl shadow-black/20">
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Ready to let your data talk?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-slate-400">
              Join hundreds of forward-thinking companies already using Talking Rabbits to outpace their competition.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <button className="rounded-full bg-[#00C48C] px-6 py-3 font-semibold text-[#03110c] transition hover:bg-[#00A877]">
                Start Your 14-Day Free Trial
              </button>
              <button className="rounded-full border border-white/15 bg-white/5 px-6 py-3 font-semibold text-slate-200 transition hover:bg-white/10">
                Contact Sales
              </button>
            </div>
            <p className="mt-5 text-sm text-slate-500">No credit card required. Cancel anytime.</p>
          </div>
        </section>

        <footer className="rounded-[32px] border border-white/10 bg-[#0D121F] px-8 py-10 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
            <div>
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#00C48C]">
                  <RabbitIcon />
                </span>
                <span className="text-xl font-semibold text-white">Talking Rabbitt</span>
              </div>
              <p className="mt-4 max-w-sm text-sm leading-7 text-slate-400">
                Revolutionizing Business Intelligence through generative AI and predictive analytics.
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-400">Product</h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-500">
                <li>Features</li>
                <li>Pricing</li>
                <li>Security</li>
                <li>Enterprise</li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-400">Resources</h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-500">
                <li>Documentation</li>
                <li>API Reference</li>
                <li>Blog</li>
                <li>Community</li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-400">Company</h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-500">
                <li>About Us</li>
                <li>Careers</li>
                <li>Privacy Policy</li>
                <li>Contact</li>
              </ul>
            </div>
          </div>
        </footer>
      </main>
    </div>
  )

  const renderPanel = (title: string, subtitle: string, children: React.ReactNode) => (
    <div className="min-h-screen bg-[#05070B] px-6 py-8 text-white lg:px-8">
      <header className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 rounded-full border border-white/10 bg-[#0D121F]/80 px-5 py-3">
        <button className="flex items-center gap-3" onClick={() => navigate('landing')}>
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#00C48C]">
            <RabbitIcon />
          </span>
          <span className="text-lg font-semibold text-white">Talking Rabbitt</span>
        </button>
        <nav className="flex flex-wrap items-center gap-2 text-sm text-slate-300">
          {[
            ['dashboard', 'Dashboard'],
            ['profile', 'Profile'],
            ['settings', 'Settings'],
            ['privacy', 'Privacy'],
            ['help', 'Help'],
          ].map(([key, label]) => (
            <button
              key={key}
              className={`rounded-full px-3 py-2 transition ${view === key ? 'bg-white/10 text-white' : 'hover:bg-white/5 hover:text-white'}`}
              onClick={() => navigate(key as View)}
            >
              {label}
            </button>
          ))}
        </nav>
      </header>

      <main className="mx-auto mt-8 max-w-7xl rounded-[32px] border border-white/10 bg-[#0D121F] p-8 shadow-2xl shadow-black/30 lg:p-12">
        <div className="mb-8">
          <div className="text-sm uppercase tracking-[0.35em] text-[#00C48C]">{title}</div>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white">{subtitle}</h2>
        </div>
        {children}
      </main>
    </div>
  )

  const renderLogin = () => renderPanel('Secure Access', 'Sign in to your workspace', <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
    <div className="rounded-[24px] border border-white/10 bg-[#0E131F] p-7">
      <label className="mb-2 block text-sm text-slate-400">Email address</label>
      <input className="w-full rounded-2xl border border-white/10 bg-[#05070B] px-4 py-3 text-white outline-none" placeholder="alex@northstar.ai" />
      <label className="mt-5 mb-2 block text-sm text-slate-400">Password</label>
      <input className="w-full rounded-2xl border border-white/10 bg-[#05070B] px-4 py-3 text-white outline-none" type="password" placeholder="••••••••" />
      <button className="mt-6 rounded-full bg-[#00C48C] px-6 py-3 font-semibold text-[#03110c]" onClick={() => navigate('dashboard')}>Sign in</button>
    </div>
    <div className="rounded-[24px] border border-[#00C48C]/20 bg-[#00C48C]/10 p-7 text-slate-300">
      <h3 className="text-xl font-semibold text-white">Secure controls</h3>
      <p className="mt-3 leading-7">Multi-factor authentication, audit logs, and role-aware dashboards keep your team productive and protected.</p>
      <ul className="mt-5 space-y-3 text-sm">
        <li>• SAML and SCIM provisioning</li>
        <li>• Private data governance</li>
        <li>• Instant notification routing</li>
      </ul>
    </div>
  </div>)

  const renderRegister = () => renderPanel('Start Free', 'Create your AI-native analytics workspace', <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
    <div className="rounded-[24px] border border-white/10 bg-[#0E131F] p-7">
      <label className="mb-2 block text-sm text-slate-400">Full name</label>
      <input className="w-full rounded-2xl border border-white/10 bg-[#05070B] px-4 py-3 text-white outline-none" placeholder="Mina Patel" />
      <label className="mt-5 mb-2 block text-sm text-slate-400">Work email</label>
      <input className="w-full rounded-2xl border border-white/10 bg-[#05070B] px-4 py-3 text-white outline-none" placeholder="mina@acme.com" />
      <label className="mt-5 mb-2 block text-sm text-slate-400">Company</label>
      <input className="w-full rounded-2xl border border-white/10 bg-[#05070B] px-4 py-3 text-white outline-none" placeholder="Northstar Labs" />
      <button className="mt-6 rounded-full bg-[#00C48C] px-6 py-3 font-semibold text-[#03110c]" onClick={() => navigate('dashboard')}>Create account</button>
    </div>
    <div className="rounded-[24px] border border-white/10 bg-[#0E131F] p-7 text-slate-300">
      <h3 className="text-xl font-semibold text-white">What gets installed</h3>
      <p className="mt-3 leading-7">Connect your data sources, activate predictive workflows, and give your team a single natural-language command surface.</p>
      <ul className="mt-5 space-y-3 text-sm">
        <li>• Unified ingestion pipeline</li>
        <li>• Forecasting and scenario planning</li>
        <li>• Embedded collaboration tools</li>
      </ul>
    </div>
  </div>)

  const renderDashboard = () => renderPanel('Command Center', 'Agentic AI workflow for your latest data signal', <div className="grid gap-8 xl:grid-cols-[0.95fr_1.05fr]">
    <div className="rounded-[24px] border border-white/10 bg-[#0E131F] p-7">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm uppercase tracking-[0.3em] text-slate-500">Live ingestion</div>
          <h3 className="mt-2 text-2xl font-semibold text-white">Revenue pulse</h3>
        </div>
        <button className="rounded-full border border-[#00C48C]/20 bg-[#00C48C]/10 px-4 py-2 text-sm text-[#67f0c3]" onClick={handleIngestion}>
          Run workflow
        </button>
      </div>

      <button className="mt-8 flex w-full flex-col items-center justify-center rounded-[24px] border border-dashed border-[#00C48C]/40 bg-[#05070B]/70 px-6 py-10 text-center transition hover:border-[#00C48C]" onClick={handleIngestion}>
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#00C48C] text-2xl text-[#03110c]">⬆</div>
        <div className="mt-4 text-lg font-semibold text-white">sales-forecast.csv</div>
        <div className="mt-2 text-sm text-slate-400">Click to launch the agentic ingestion sequence</div>
      </button>

      <div className="mt-6 rounded-[20px] border border-white/10 bg-[#05070B] p-5">
        <div className="flex items-center justify-between text-sm text-slate-400">
          <span>Stage</span>
          <span>{ingestionStage === 'idle' ? 'Waiting' : ingestionStage === 'ingesting' ? 'Ingesting' : ingestionStage === 'schema' ? 'Processing Schema' : 'Synced'}</span>
        </div>
        <div className="mt-4 h-2 rounded-full bg-slate-800">
          <div className={`h-2 rounded-full bg-gradient-to-r from-[#00C48C] to-[#8B5CF6] transition-all ${ingestionStage === 'idle' ? 'w-0' : ingestionStage === 'ingesting' ? 'w-1/3' : ingestionStage === 'schema' ? 'w-2/3' : 'w-full'}`} />
        </div>
      </div>
    </div>

    <div className="rounded-[24px] border border-white/10 bg-[#0E131F] p-7">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm uppercase tracking-[0.3em] text-slate-500">AI copilot</div>
          <h3 className="mt-2 text-2xl font-semibold text-white">Ask anything</h3>
        </div>
        <div className="rounded-full border border-[#00C48C]/20 bg-[#00C48C]/10 px-3 py-2 text-sm text-[#67f0c3]">Ready</div>
      </div>

      <div className="mt-6 space-y-4 rounded-[24px] border border-white/10 bg-[#05070B] p-4">
        {messages.length === 0 ? (
          <div className="rounded-[20px] border border-white/10 bg-[#0D121F] p-4 text-sm text-slate-400">
            Ask why sales dropped or request forecast trends to render a live insight panel.
          </div>
        ) : (
          messages.map((message, index) => (
            <div key={`${message.role}-${index}`} className={`rounded-[20px] border p-4 ${message.role === 'user' ? 'border-[#00C48C]/20 bg-[#00C48C]/10' : 'border-white/10 bg-[#0D121F]'}`}>
              <div className="text-sm font-medium text-white">{message.role === 'user' ? 'You' : 'Rabbit'}</div>
              <div className="mt-2 text-sm leading-7 text-slate-300">{message.text}</div>
              {message.graph === 'bar' && <BarChart />}
              {message.graph === 'line' && <LineChart />}
            </div>
          ))
        )}
      </div>

      {ingestionStage === 'synced' && (
        <form className="mt-5 flex flex-col gap-3" onSubmit={handlePrompt}>
          <textarea
            className="min-h-24 rounded-[20px] border border-white/10 bg-[#05070B] p-4 text-sm text-white outline-none"
            placeholder="Why did sales drop?"
            value={prompt}
            onChange={(event) => setPrompt(event.target.value)}
          />
          <button className="rounded-full bg-[#00C48C] px-5 py-3 font-semibold text-[#03110c]" type="submit">
            Send to Rabbit
          </button>
        </form>
      )}
    </div>
  </div>)

  const renderProfile = () => renderPanel('Profile', 'Team member controls and engagement preferences', <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
    <div className="rounded-[24px] border border-white/10 bg-[#0E131F] p-7">
      <div className="flex items-center gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#00C48C] to-[#8B5CF6] text-lg font-semibold text-white">AP</div>
        <div>
          <div className="text-xl font-semibold text-white">Aisha Patel</div>
          <div className="text-sm text-slate-400">VP Strategy</div>
        </div>
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-[20px] border border-white/10 bg-[#05070B] p-4">
          <div className="text-sm text-slate-500">Workspace role</div>
          <div className="mt-2 font-semibold text-white">Administrator</div>
        </div>
        <div className="rounded-[20px] border border-white/10 bg-[#05070B] p-4">
          <div className="text-sm text-slate-500">Reports shared</div>
          <div className="mt-2 font-semibold text-white">248 this month</div>
        </div>
      </div>
    </div>
    <div className="rounded-[24px] border border-white/10 bg-[#0E131F] p-7 text-slate-300">
      <h3 className="text-xl font-semibold text-white">Preferences</h3>
      <p className="mt-3 leading-7">Switch notification cadence, share dashboards, and keep your workflow aligned with executive updates.</p>
      <button className="mt-6 rounded-full border border-white/10 px-4 py-2 text-sm text-white">Manage profile</button>
    </div>
  </div>)

  const renderSettings = () => renderPanel('Configuration', 'System preferences and integration controls', <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
    <div className="rounded-[24px] border border-white/10 bg-[#0E131F] p-7">
      <div className="rounded-[20px] border border-white/10 bg-[#05070B] p-4">
        <div className="flex items-center justify-between">
          <span className="text-white">Default AI model</span>
          <span className="text-[#00C48C]">Forecast Pro</span>
        </div>
      </div>
      <div className="mt-4 rounded-[20px] border border-white/10 bg-[#05070B] p-4">
        <div className="flex items-center justify-between">
          <span className="text-white">Slack integration</span>
          <span className="text-[#00C48C]">Connected</span>
        </div>
      </div>
      <div className="mt-4 rounded-[20px] border border-white/10 bg-[#05070B] p-4">
        <div className="flex items-center justify-between">
          <span className="text-white">Auto-report cadence</span>
          <span className="text-[#00C48C]">Every Monday</span>
        </div>
      </div>
    </div>
    <div className="rounded-[24px] border border-white/10 bg-[#0E131F] p-7 text-slate-300">
      <h3 className="text-xl font-semibold text-white">Operational controls</h3>
      <p className="mt-3 leading-7">Tune retention policy, signal thresholds, and escalation rules for every deployment.</p>
      <button className="mt-6 rounded-full bg-[#00C48C] px-5 py-3 font-semibold text-[#03110c]">Save changes</button>
    </div>
  </div>)

  const renderPrivacy = () => renderPanel('Privacy', 'Terms and data protection documentation', <div className="rounded-[24px] border border-white/10 bg-[#0E131F] p-8 text-slate-300">
    <h3 className="text-xl font-semibold text-white">Data handling</h3>
    <p className="mt-3 leading-8">Talking Rabbitt encrypts all customer data in transit and at rest, provides SOC2-ready audit trails, and enables granular user permissions for regulated industries.</p>
    <p className="mt-4 leading-8">You may export, revoke, or delete your stored activity at any time from your privacy controls panel.</p>
  </div>)

  const renderHelp = () => renderPanel('Help', 'Support and walkthrough modules', <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
    <div className="rounded-[24px] border border-white/10 bg-[#0E131F] p-7">
      <h3 className="text-xl font-semibold text-white">Common workflows</h3>
      <ul className="mt-4 space-y-3 text-slate-300">
        <li>• Connect a CSV or SQL source</li>
        <li>• Launch forecasting for a KPI</li>
        <li>• Share a narrated insight report</li>
      </ul>
    </div>
    <div className="rounded-[24px] border border-white/10 bg-[#0E131F] p-7 text-slate-300">
      <h3 className="text-xl font-semibold text-white">Need more help?</h3>
      <p className="mt-3 leading-7">Our team is available 24/7 through the in-app concierge and follow-up playbooks for onboarding.</p>
      <button className="mt-6 rounded-full border border-white/10 px-4 py-2 text-sm text-white">Open support chat</button>
    </div>
  </div>)

  switch (view) {
    case 'login':
      return renderLogin()
    case 'register':
      return renderRegister()
    case 'dashboard':
      return renderDashboard()
    case 'profile':
      return renderProfile()
    case 'settings':
      return renderSettings()
    case 'privacy':
      return renderPrivacy()
    case 'help':
      return renderHelp()
    default:
      return renderLanding()
  }
}

function RabbitIcon({ className = 'h-5 w-5' }: { className?: string; solid?: boolean }) {
  return (
    <img
      src={rabbitIcon}
      alt="Talking Rabbit icon"
      className={`${className} object-contain`}
      style={{ borderRadius: '0.75rem' }}
    />
  )
}

function BarChart() {
  return (
    <div className="mt-4 rounded-[20px] border border-white/10 bg-[#0D121F] p-4">
      <div className="flex items-end gap-2">
        {[38, 52, 41, 67, 58].map((value, index) => (
          <div key={value + index} className="flex flex-1 flex-col items-center gap-2">
            <div className="w-full rounded-t-full bg-gradient-to-t from-[#00C48C] to-[#8B5CF6]" style={{ height: `${value}px` }} />
            <span className="text-[10px] uppercase tracking-[0.25em] text-slate-500">Q{index + 1}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function LineChart() {
  return (
    <div className="mt-4 rounded-[20px] border border-white/10 bg-[#0D121F] p-4">
      <svg viewBox="0 0 240 120" className="h-32 w-full">
        <path d="M0 85 C25 72, 40 70, 62 78 S110 92, 132 72 S190 38, 240 32" fill="none" stroke="#00C48C" strokeWidth="4" strokeLinecap="round" />
        <path d="M0 85 C25 72, 40 70, 62 78 S110 92, 132 72 S190 38, 240 32" fill="none" stroke="#8B5CF6" strokeWidth="2" strokeLinecap="round" strokeDasharray="4 4" />
      </svg>
    </div>
  )
}

const features = [
  {
    title: 'Real-time Processing',
    copy: 'Ingest millions of rows from CSV, Excel, or SQL and see insights in seconds, not hours.',
    iconClass: 'bg-[#00C48C]/20',
    icon: '↗',
  },
  {
    title: 'AI Narrative',
    copy: "Don't just look at charts. Get written summaries explaining exactly why your revenue changed.",
    iconClass: 'bg-[#8B5CF6]/20',
    icon: '✦',
  },
  {
    title: 'Predictive Models',
    copy: "Built-in forecasting tools predict next month's sales with up to 94% accuracy using ML.",
    iconClass: 'bg-[#D97706]/20',
    icon: '◌',
  },
  {
    title: 'Natural Language Query',
    copy: "Ask 'Why did sales drop in Ohio?' and get a visual dashboard and explanation instantly.",
    iconClass: 'bg-sky-500/20',
    icon: '⌘',
  },
  {
    title: 'Enterprise Security',
    copy: 'Bank-grade encryption and SOC2 compliance ensure your business data stays private.',
    iconClass: 'bg-teal-500/20',
    icon: '◈',
  },
  {
    title: 'Automated Reports',
    copy: "Schedule PDF reports to your team's Slack or Email every Monday at 8:00 AM.",
    iconClass: 'bg-orange-500/20',
    icon: '✉',
  },
]

const stats = [
  { value: '99.9%', label: 'UPTIME SLA', color: 'text-[#00C48C]' },
  { value: '10x', label: 'FASTER ANALYSIS', color: 'text-[#8B5CF6]' },
  { value: '24/7', label: 'AI SUPPORT', color: 'text-cyan-400' },
  { value: 'Zero', label: 'CODE REQUIRED', color: 'text-[#D97706]' },
]

export default App
