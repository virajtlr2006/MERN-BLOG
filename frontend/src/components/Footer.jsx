function Footer() {
  return (
    <footer className="bg-brand-bg border-t border-brand-border pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-accent-primary to-accent-highlight flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <span className="text-xl font-bold text-white tracking-tight">BlogHub</span>
            </div>
            <p className="text-brand-text-secondary max-w-sm leading-relaxed">
              Curating the best stories for developers, designers, and tech enthusiasts. Join our thinking community.
            </p>
            <div className="flex gap-4 pt-2">
              {[
                { icon: "M22 6c0-7.77-3.07-8-3.07-8s-4.2-.03-8.58 5.3C6.34-5.3 2 6 2 6s-2 2.81-2 8c0 5.25 4.38 8 11 8 6.63 0 11-2.75 11-8 0-5.19-2-8-3-8zm-11 5h-1v5h1v-5zm3 0h-1v5h1v-5z" }, // Just a placeholder path, using simplistic loop
                { icon: "M24 4.56v14.9c0 2.5-2.06 4.54-4.56 4.54H4.56C2.06 24 0 21.96 0 19.46V4.56C0 2.06 2.06 0 4.56 0h14.88C21.94 0 24 2.06 24 4.56z" },
              ].map((item, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full border border-brand-border flex items-center justify-center text-brand-text-secondary hover:text-white hover:border-accent-primary hover:bg-accent-primary/10 transition-all duration-300">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d={item.icon} /></svg>
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold text-white mb-6">Explore</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="/posts" className="text-brand-text-secondary hover:text-accent-primary transition-colors">Trending</a></li>
              <li><a href="/categories" className="text-brand-text-secondary hover:text-accent-primary transition-colors">Topics</a></li>
              <li><a href="#" className="text-brand-text-secondary hover:text-accent-primary transition-colors">Design System</a></li>
              <li><a href="#" className="text-brand-text-secondary hover:text-accent-primary transition-colors">Authors</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-white mb-6">Company</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="text-brand-text-secondary hover:text-accent-primary transition-colors">About</a></li>
              <li><a href="#" className="text-brand-text-secondary hover:text-accent-primary transition-colors">Careers</a></li>
              <li><a href="#" className="text-brand-text-secondary hover:text-accent-primary transition-colors">Privacy</a></li>
              <li><a href="#" className="text-brand-text-secondary hover:text-accent-primary transition-colors">Contact</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-brand-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-brand-text-secondary">© 2026 BlogHub Inc. All rights reserved.</p>
          <div className="flex gap-6 text-sm text-brand-text-secondary">
             <span>v2.0.0 (Midnight)</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
