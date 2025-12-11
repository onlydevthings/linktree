// CUSTOMIZE YOUR PROFILE HERE
const PROFILE = {
  name: "Diana",
  bio: "Software Engineer",
  avatar: "/pic.jpg",
}

// BACKGROUND IMAGE - Change this!
const BACKGROUND_IMAGE = "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&q=80"

// CUSTOMIZE YOUR LINKS HERE
const LINKS = [
  { title: "Portfolio", url: "https://example.com" },
  { title: "GitHub", url: "https://github.com" },
  { title: "LinkedIn", url: "https://linkedin.com" },
  { title: "Twitter", url: "https://twitter.com" },
  { title: "Email Me", url: "mailto:hello@example.com" },
]

// SOCIAL LINKS (bottom icons)
const SOCIALS = [
  { name: "GitHub", url: "https://github.com", icon: "github" },
  { name: "Twitter", url: "https://twitter.com", icon: "twitter" },
  { name: "LinkedIn", url: "https://linkedin.com", icon: "linkedin" },
  { name: "Instagram", url: "https://instagram.com", icon: "instagram" },
]

// MAIN PAGE
export default function Home() {
  return (
    <main className="min-h-screen relative">
      {/* Background Image */}
      <div 
        className="fixed inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url('${BACKGROUND_IMAGE}')` }}
      />
      
      {/* Dark Overlay */}
      <div className="fixed inset-0 bg-black/40" />

      {/* Content */}
      <div className="relative z-10 min-h-screen px-6 py-16 flex items-center justify-center">
        <div className="w-full max-w-[400px]">
          
          {/* Profile */}
          <div className="text-center mb-10">
            <img
              src={PROFILE.avatar}
              alt={PROFILE.name}
              className="w-24 h-24 rounded-full mx-auto mb-4 object-cover border-2 border-white/30"
            />
            <h1 className="text-2xl font-semibold text-white mb-1">
              {PROFILE.name}
            </h1>
            <p className="text-white/70 text-sm">
              {PROFILE.bio}
            </p>
          </div>

          {/* Links */}
          <div className="space-y-3 mb-12">
            {LINKS.map((link, index) => (
              <a
                key={index}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full py-4 px-6 text-center rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-white font-medium transition-all duration-200 hover:bg-white hover:text-neutral-900"
              >
                {link.title}
              </a>
            ))}
          </div>

          {/* Social Icons */}
          <div className="flex justify-center gap-5 mb-10">
            {SOCIALS.map((social, index) => (
              <a
                key={index}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/60 hover:text-white transition-colors duration-200"
                aria-label={social.name}
              >
                <SocialIcon name={social.icon} />
              </a>
            ))}
          </div>

          {/* Footer */}
          <p className="text-center text-white/30 text-xs">
            Made with Next.js
          </p>

        </div>
      </div>
    </main>
  )
}


// SOCIAL ICON COMPONENT
function SocialIcon({ name }: { name: string }) {
  const icons: Record<string, JSX.Element> = {
    github: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
      </svg>
    ),
    twitter: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    ),
    linkedin: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
    instagram: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
      </svg>
    ),
  }

  return icons[name] || null
}
