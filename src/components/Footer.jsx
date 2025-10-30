import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="glass-nav mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {/* Left: Sierra High Logo */}
          <div className="flex items-center justify-center md:justify-start">
            <Link to="/" className="flex items-center space-x-3">
              <div className="w-30 h-fit glass rounded-lg flex items-center justify-center">
                <img src="/shs.png" alt="Sierra High School Logo" className="w-full h-full object-contain"/>
              </div>
              <div>
                <div className="text-primary font-bold text-lg">Sierra High</div>
                <div className="text-secondary subtitle text-sm">School</div>
              </div>
            </Link>
          </div>

          {/* Center: Contact Info */}
          <div className="text-center">
            <div className="space-y-2">
              <div className="text-primary font-medium subtitle">Sierra High School</div>
              <div className="text-secondary text-sm">Manteca, CA</div>
              <div className="text-secondary text-sm">
                Advisor: Mrs. Andrade
              </div>
              <a 
                href="mailto:bandrade@musd.net"
                className="text-primary hover:text-secondary text-sm transition-colors duration-200"
              >
                bandrade@musd.net
              </a>
              <div className="flex justify-center items-center space-x-4 mt-3">
                <a 
                  href="https://instagram.com/sierrahs.acadec"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:text-secondary transition-colors duration-200"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 28 28">
                    <g>
                      <path d="M22.3,8.4c-0.8,0-1.4,0.6-1.4,1.4c0,0.8,0.6,1.4,1.4,1.4c0.8,0,1.4-0.6,1.4-1.4C23.7,9,23.1,8.4,22.3,8.4z" />
                      <path d="M16,10.2c-3.3,0-5.9,2.7-5.9,5.9s2.7,5.9,5.9,5.9s5.9-2.7,5.9-5.9S19.3,10.2,16,10.2z M16,19.9c-2.1,0-3.8-1.7-3.8-3.8   c0-2.1,1.7-3.8,3.8-3.8c2.1,0,3.8,1.7,3.8,3.8C19.8,18.2,18.1,19.9,16,19.9z" />
                      <path d="M20.8,4h-9.5C7.2,4,4,7.2,4,11.2v9.5c0,4,3.2,7.2,7.2,7.2h9.5c4,0,7.2-3.2,7.2-7.2v-9.5C28,7.2,24.8,4,20.8,4z M25.7,20.8   c0,2.7-2.2,5-5,5h-9.5c-2.7,0-5-2.2-5-5v-9.5c0-2.7,2.2-5,5-5h9.5c2.7,0,5,2.2,5,5V20.8z" />
                    </g>
                  </svg>
                </a>
                <span className="text-secondary text-sm">@sierrahs.acadec</span>
              </div>
            </div>
          </div>

          {/* Right: Academic Decathlon Logo */}
          <div className="flex items-center justify-center md:justify-end">
            <div className="flex items-center space-x-3">
              <div>
                <div className="text-primary font-bold text-lg text-right">Academic</div>
                <div className="text-secondary subtitle text-sm text-right">Decathlon</div>
              </div>
              <div className="w-30 h-30 glass rounded-lg flex items-center justify-center">
                <img src="/SHSAcaDecLogo.png" alt="SHS Academic Decathlon Logo" className="w-full h-full object-contain"/>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom border */}
        <div className="mt-8 pt-6 border-t border-glass-border">
          <div className="text-center">
            <p className="text-secondary text-sm">
              © 2025 Sierra High School Academic Decathlon. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;