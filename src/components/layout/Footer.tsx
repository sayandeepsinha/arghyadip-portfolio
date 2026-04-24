import Link from 'next/link'
import { client } from '@/sanity/lib/client'
import { siteSettingsQuery, profileQuery } from '@/sanity/lib/queries'

export async function Footer() {
  const siteSettings = await client.fetch(siteSettingsQuery).catch(() => null);
  const profile = await client.fetch(profileQuery).catch(() => null);
  const name = profile?.name || "Arghyadip Sinha";


  return (
    <footer className="max-w-6xl mx-auto px-4 lg:px-8 py-8">
      <div className="border-4 border-black rounded-[40px] overflow-hidden bg-black">
        {/* Main Footer Body - White card with rounded bottom to create inverse effect */}
        <div className="p-6 md:p-8 flex flex-col items-center bg-white rounded-b-[40px]">
          <div className="text-4xl md:text-6xl font-black tracking-tighter mb-6 text-black">
            {name}
          </div>
          
          <div className="w-full border-t-2 border-dotted border-black mb-6 opacity-30"></div>
          
          <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-8 px-4">
            {/* About - Left Aligned */}
            <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-2">
              <h4 className="font-bold text-base">About</h4>
              <p className="text-gray-600 text-sm leading-relaxed max-w-xs">
                {profile?.bio || "I help brands grow through clean and effective digital design."}
              </p>
            </div>
            
            {/* Menu - Centered */}
            <div className="flex flex-col items-center text-center space-y-2">
              <h4 className="font-bold text-base">Menu</h4>
              <nav className="flex flex-col items-center gap-1 font-medium text-sm">
                <Link href="/" className="hover:underline transition-all">[ HOME ]</Link>
                <Link href="/portfolio" className="hover:underline transition-all">[ PORTFOLIO ]</Link>
                <Link href="/blog" className="hover:underline transition-all">[ BLOG ]</Link>
              </nav>
            </div>
            
            {/* Follow Us - Right Aligned */}
            <div className="flex flex-col items-center md:items-end text-center md:text-right space-y-2">
              <h4 className="font-bold text-base">Follow Us</h4>
              <nav className="flex flex-col items-center md:items-end gap-1 font-medium text-sm uppercase">
                {(() => {
                  const links = profile?.socialLinks?.length > 0 ? profile.socialLinks : [
                    { platform: 'INSTAGRAM', url: '#' },
                    { platform: 'LINKEDIN', url: '#' }
                  ];

                  return links.map((link: any, i: number) => (
                    <a key={i} href={link.url || "#"} target={link.url !== '#' ? '_blank' : undefined} rel="noreferrer" className="hover:underline transition-all">
                      [ {link.platform} ]
                    </a>
                  ));
                })()}
              </nav>
            </div>
          </div>
        </div>
        
        {/* Bottom Bar - Naturally fills the space below the rounded white section */}
        <div className="bg-black text-white py-3 px-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[10px] font-medium tracking-widest">
          <div className="uppercase opacity-70">
            @{new Date().getFullYear()} {name}.
          </div>
          
          <div className="flex items-center gap-2.5 bg-[#111] px-3 py-1.5 rounded-full border border-white/10">
            <span className="text-gray-500">Crafted by</span>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full overflow-hidden border border-white/20">
                <img 
                  src={profile?.imageUrl || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=100&auto=format&fit=crop"} 
                  alt="Creator" 
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-white">{name}</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
