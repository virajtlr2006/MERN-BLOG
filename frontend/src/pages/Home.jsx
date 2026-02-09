import { Link } from 'react-router-dom';

function Home() {
  const userEmail = localStorage.getItem('userEmail');

  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl">
            <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-8 leading-[1.1] animate-fade-in">
              Crafting narratives for the <span className="text-gradient-accent">modern web</span>.
            </h1>
            <p className="text-xl text-brand-text-secondary max-w-2xl mb-12 font-light leading-relaxed animate-slide-up" style={{animationDelay: '0.1s'}}>
              A minimal, distraction-free space for developers and thinkers to share ideas, code snippets, and stories.
            </p>
            <div className="flex flex-wrap gap-4 animate-slide-up" style={{animationDelay: '0.2s'}}>
              {!userEmail ? (
                <>
                  <Link to="/signup" className="px-8 py-4 rounded-full bg-white text-black font-bold hover:bg-gray-100 hover:scale-105 transition-all duration-300 shadow-[0_0_15px_rgba(255,255,255,0.1)]">
                    Start Writing
                  </Link>
                  <Link to="/posts" className="px-8 py-4 rounded-full border border-brand-border text-brand-text hover:border-accent-primary hover:text-white transition-all duration-300">
                    Read Stories
                  </Link>
                </>
              ) : (
                <Link to="/create-post" className="relative group px-8 py-4 rounded-full bg-white text-black font-bold overflow-hidden transition-all duration-300 hover:shadow-[0_0_40px_rgba(245,158,11,0.4)] hover:-translate-y-1">
                  <span className="relative z-10 group-hover:text-accent-primary transition-colors">New Story</span>
                  <div className="absolute inset-0 bg-brand-surface opacity-0 group-hover:opacity-100 transition-opacity duration-300 border border-accent-primary rounded-full"></div>
                </Link>
              )}
            </div>
          </div>
        </div>
        
        {/* Abstract Deco */}
        <div className="absolute top-0 right-0 -z-10 opacity-20 pointer-events-none">
           <svg width="800" height="800" viewBox="0 0 100 100" className="animate-pulse duration-[10s]">
              <circle cx="80" cy="20" r="20" fill="var(--color-accent-primary)" filter="blur(40px)" />
              <circle cx="90" cy="50" r="15" fill="var(--color-accent-highlight)" filter="blur(30px)" />
           </svg>
        </div>
      </section>

      {/* Featured Bento Grid */}
      <section className="py-24 border-t border-brand-border/50">
        <div className="container mx-auto px-6">
           <div className="mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Designed for Focus</h2>
              <p className="text-brand-text-secondary max-w-xl">Everything you need to publish content that looks great on any device.</p>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-auto md:h-[600px]">
              {/* Large Card */}
              <div className="md:col-span-2 row-span-2 rounded-3xl bg-brand-surface border border-brand-border p-8 relative overflow-hidden group hover:border-brand-border/80 transition-all">
                 <div className="absolute inset-0 bg-gradient-to-br from-brand-surface-uplift to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                 <div className="relative z-10 h-full flex flex-col justify-between">
                    <div>
                      <div className="w-12 h-12 bg-brand-border rounded-xl mb-6 flex items-center justify-center text-accent-primary">
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                      </div>
                      <h3 className="text-3xl font-bold mb-4">Markdown Support</h3>
                      <p className="text-brand-text-secondary text-lg">Write in your favorite format. We support standard Markdown with syntax highlighting for code blocks.</p>
                    </div>
                    {/* Fake Editor UI */}
                    <div className="mt-8 bg-brand-bg rounded-lg border border-brand-border p-4 font-mono text-xs opacity-70 group-hover:opacity-100 transition-opacity">
                       <span className="text-blue-400"># Hello World</span><br/>
                       <span className="text-gray-500">Just start typing...</span>
                    </div>
                 </div>
              </div>

              {/* Smaller Cards */}
              <div className="rounded-3xl bg-brand-surface border border-brand-border p-8 hover:bg-brand-surface-uplift transition-colors">
                 <h3 className="text-xl font-bold mb-2">Community Driven</h3>
                 <p className="text-brand-text-secondary text-sm">Connect with other authors via comments and likes.</p>
              </div>

              <div className="rounded-3xl bg-brand-surface border border-brand-border p-8 hover:bg-brand-surface-uplift transition-colors flex flex-col justify-center items-center text-center">
                 <div className="text-4xl font-bold text-gradient-accent mb-2">10k+</div>
                 <p className="text-brand-text-secondary text-sm">Active Readers</p>
              </div>
           </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 bg-brand-surface-uplift border-y border-brand-border">
         <div className="container mx-auto px-6 text-center">
            <h2 className="text-4xl font-bold mb-8">Ready to publish?</h2>
            <Link to="/signup" className="inline-flex items-center gap-2 text-accent-primary hover:text-accent-highlight transition-colors text-lg font-medium">
               Create your account <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            </Link>
         </div>
      </section>
    </div>
  );
}

export default Home;
