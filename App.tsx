import { BriefcaseBusiness, Camera, Circle, MessageCircle } from 'lucide-react';
import type { FormEvent, ReactNode } from 'react';
import { useState } from 'react';

const VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260602_150901_c45b90ec-18d7-42ff-90e2-b95d7109e330.mp4';

const SERVICES = [
  'Website',
  'Mobile App',
  'Web App',
  'E-Commerce',
  'Visual Identity',
  '3D & Motion',
  'Digital Marketing',
  'Growth & Consulting',
  'Other',
];

type SocialBtnProps = {
  label: string;
  className: string;
  children: ReactNode;
};

function SocialBtn({ label, className, children }: SocialBtnProps) {
  return (
    <button
      aria-label={label}
      className={`w-8 h-8 rounded-xl flex items-center justify-center hover:opacity-80 transition-opacity ${className}`}
      type="button"
    >
      {children}
    </button>
  );
}

function App() {
  const [selected, setSelected] = useState<string[]>([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const toggleService = (service: string) => {
    setSelected((current) =>
      current.includes(service)
        ? current.filter((item) => item !== service)
        : [...current, service],
    );
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSending(true);
    await new Promise<void>((resolve) => {
      setTimeout(resolve, 1000);
    });
    setSending(false);
    setSent(true);
  };

  return (
    <main className="min-h-screen bg-white p-3 sm:p-4 md:p-6">
      <section className="relative overflow-hidden rounded-2xl sm:rounded-3xl min-h-[calc(100vh-24px)] sm:min-h-[calc(100vh-32px)] md:min-h-[calc(100vh-48px)] lg:h-[calc(100vh-48px)]">
        <video
          autoPlay
          className="absolute inset-0 w-full h-full object-cover"
          loop
          muted
          playsInline
          src={VIDEO_URL}
        />

        <div className="relative z-10 flex flex-col min-h-[calc(100vh-24px)] sm:min-h-[calc(100vh-32px)] md:min-h-[calc(100vh-48px)] lg:h-full p-4 sm:p-6 md:p-8 gap-6">
          <nav className="bg-white/60 backdrop-blur-md rounded-2xl shadow-sm pl-3 sm:pl-4 pr-2 py-2 w-full sm:w-auto flex items-center gap-3 sm:gap-6">
            <svg
              aria-label="Forma"
              className="w-8 h-8 shrink-0"
              role="img"
              viewBox="0 0 256 256"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M 256 256 L 128 256 L 0 128 L 128 128 Z" fill="black" />
              <path d="M 256 128 L 128 128 L 0 0 L 128 0 Z" fill="black" />
            </svg>

            <div className="hidden sm:flex items-center gap-6">
              {['Our story', 'Expertise', 'Our work', 'Journal'].map((link) => (
                <a
                  className="text-gray-800 text-sm font-medium hover:opacity-60 transition-opacity whitespace-nowrap"
                  href="#"
                  key={link}
                >
                  {link}
                </a>
              ))}
            </div>

            <button
              className="ml-auto bg-black text-white text-sm font-medium px-4 sm:px-5 py-2 rounded-xl hover:bg-gray-800 transition-colors"
              type="button"
            >
              Start a project
            </button>
          </nav>

          <div className="flex-1 min-h-[2rem]" />

          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <p className="text-white text-3xl sm:text-4xl xl:text-5xl font-medium leading-tight drop-shadow-lg lg:max-w-lg xl:max-w-2xl shrink-0">
              We craft bold ideas
              <br />
              and ship them as{' '}
              <span
                style={{
                  fontFamily: "'Instrument Serif', serif",
                  fontStyle: 'italic',
                  fontWeight: 400,
                }}
              >
                products
              </span>
            </p>

            <div className="w-full lg:w-[min(480px,45%)] shrink-0">
              <div className="bg-white rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden p-4 sm:p-6 flex flex-col gap-4">
                <h1 className="text-xl sm:text-2xl font-semibold text-black tracking-tight">
                  Say hello! 👋
                </h1>

                <div className="flex flex-row items-center justify-between gap-3 bg-gray-50 rounded-2xl px-4 py-2.5">
                  <div className="min-w-0">
                    <p className="text-xs text-gray-400 font-medium">Drop us a line</p>
                    <a
                      className="block text-blue-600 font-semibold hover:underline truncate"
                      href="mailto:hello@forma.co"
                    >
                      hello@forma.co
                    </a>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <SocialBtn label="Twitter" className="bg-gray-100 text-gray-800">
                      <MessageCircle size={13} />
                    </SocialBtn>
                    <SocialBtn label="Circle" className="bg-pink-100 text-pink-500">
                      <Circle size={13} />
                    </SocialBtn>
                    <SocialBtn label="Instagram" className="bg-orange-100 text-orange-400">
                      <Camera size={13} />
                    </SocialBtn>
                    <SocialBtn label="Linkedin" className="bg-blue-100 text-blue-600">
                      <BriefcaseBusiness size={13} />
                    </SocialBtn>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex-1 h-px bg-gray-200" />
                  <span className="text-gray-400 font-medium text-sm">OR</span>
                  <div className="flex-1 h-px bg-gray-200" />
                </div>

                {sent ? (
                  <div className="flex flex-col items-center justify-center text-center py-6 gap-3">
                    <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center text-xl">
                      ✓
                    </div>
                    <h2 className="text-base font-semibold text-gray-900">You're all set!</h2>
                    <p className="text-sm text-gray-500">Expect a reply within 24 hours.</p>
                  </div>
                ) : (
                  <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
                    <label className="text-sm font-medium text-black" htmlFor="message">
                      Tell us about your vision
                    </label>

                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        className="flex-1 min-w-0 text-sm px-3 py-2.5 rounded-xl border border-gray-200 bg-transparent placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition"
                        onChange={(event) => setName(event.target.value)}
                        placeholder="Full name"
                        type="text"
                        value={name}
                      />
                      <input
                        className="flex-1 min-w-0 text-sm px-3 py-2.5 rounded-xl border border-gray-200 bg-transparent placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition"
                        onChange={(event) => setEmail(event.target.value)}
                        placeholder="Email"
                        type="email"
                        value={email}
                      />
                    </div>

                    <textarea
                      className="text-sm px-3 py-2.5 rounded-xl border border-gray-200 bg-transparent placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition resize-none"
                      id="message"
                      onChange={(event) => setMessage(event.target.value)}
                      placeholder="What are you looking to build or improve..."
                      rows={4}
                      value={message}
                    />

                    <div className="flex flex-col gap-2">
                      <p className="text-sm font-medium text-black">I need help with...</p>
                      <div className="flex flex-wrap gap-1.5">
                        {SERVICES.map((service) => {
                          const isActive = selected.includes(service);

                          return (
                            <button
                              className={`text-xs font-medium px-3 py-2 rounded-lg border transition-all ${
                                isActive
                                  ? 'bg-gray-100 text-black border-black'
                                  : 'bg-white text-gray-700 border-gray-200 hover:border-gray-400'
                              }`}
                              key={service}
                              onClick={() => toggleService(service)}
                              type="button"
                            >
                              {service}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <button
                      className="w-full bg-black text-white text-sm font-semibold py-3 rounded-2xl hover:bg-gray-800 transition-colors disabled:opacity-60"
                      disabled={sending}
                      type="submit"
                    >
                      {sending ? 'Sending...' : 'Send my message'}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default App;
