import {
  Clock,
  Globe,
  Instagram,
  MapPin,
  Phone,
  Send,
  Youtube,
} from 'lucide-react';
import autozoneLogo from './assets/images/autozone-logo.png';

function App() {
  const socialLinks = [
    {
      name: 'Veb Saytimiz',
      subtitle: 'Autozone Shop',
      url: 'https://autozoneshop.uz',
      icon: Globe,
      color: 'from-blue-400 to-cyan-400',
    },
    {
      name: 'YouTube',
      subtitle: 'Autozone Shop',
      url: 'https://www.youtube.com/@AutoZoneShop',
      icon: Youtube,
      color: 'from-red-500 to-red-600',
    },
    {
      name: 'Instagram',
      subtitle: '@autozone_shop_servis',
      url: 'https://www.instagram.com/autozone_shop_servis/',
      icon: Instagram,
      color: 'from-pink-500 to-purple-500',
    },
    {
      name: 'Telegram',
      subtitle: '@autozone_shop',
      url: 'https://t.me/autozone_shop',
      icon: Send,
      color: 'from-blue-400 to-blue-600',
    },
  ];

  const phoneNumbers = [
    {
      name: 'Telefon Dokon',
      number: '+998993736015',
    },
    {
      name: 'Telefon Dokon 2',
      number: '+998996336015',
    },
  ];

  const mapLinks = [
    {
      name: 'Google Maps',
      subtitle: 'Autozone Shop',
      url: 'https://maps.app.goo.gl/a72e6jmWfmbthzP67',
    },
    {
      name: 'Yandex Maps',
      subtitle: 'Autozone Shop',
      url: 'https://yandex.uz/maps/-/CHdMQP3HDo',
    },
  ];

  return (
    <div className='min-h-screen bg-gradient-to-br from-slate-800 via-gray-800 to-slate-900 text-white overflow-x-hidden'>
      {/* Animated background elements */}
      <div className='fixed inset-0 overflow-hidden pointer-events-none'>
        <div className='absolute -top-40 -right-40 w-80 h-80 bg-slate-600 rounded-full mix-blend-multiply filter blur-xl opacity-15 animate-pulse'></div>
        <div className='absolute -bottom-40 -left-40 w-80 h-80 bg-gray-600 rounded-full mix-blend-multiply filter blur-xl opacity-15 animate-pulse'></div>
        <div className='absolute top-40 left-40 w-60 h-60 bg-slate-500 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-pulse'></div>
      </div>

      <div className='relative z-10 container mx-auto px-4 py-8 max-w-2xl'>
        <div className='text-center mb-12'>
          <div className='relative inline-block mb-4'>
            <img
              src={autozoneLogo}
              alt='AutoZone Shop Logo'
              className='w-52 mx-auto hover:scale-105 transition-transform duration-300 drop-shadow-2xl hover:drop-shadow-[0_0_20px_rgba(239,68,68,0.3)]'
            />
          </div>
          <div className='relative inline-block'>
            <h1 className='text-4xl md:text-6xl font-bold bg-gradient-to-r from-slate-300 via-gray-300 to-slate-400 bg-clip-text text-transparent mb-4'>
              AutoZone Shop
            </h1>
            <div className='absolute inset-0 bg-gradient-to-r from-slate-400 via-gray-400 to-slate-500 blur-2xl opacity-20 -z-10'></div>
          </div>
          <p className='text-slate-300 text-lg md:text-xl'>
            Avtomobil ehtiyot qismlari va servis
          </p>
        </div>

        {/* Social Links */}
        <div className='space-y-4 mb-12'>
          {socialLinks.map((link, index) => (
            <a
              key={index}
              href={link.url}
              target='_blank'
              rel='noopener noreferrer'
              className='group block w-full'
            >
              <div className='relative bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-4 transition-all duration-300 hover:border-cyan-400 hover:shadow-2xl hover:shadow-cyan-400/25 hover:scale-105'>
                <div className='flex items-center space-x-4'>
                  <div
                    className={`p-3 rounded-xl bg-gradient-to-r ${link.color} shadow-lg group-hover:shadow-2xl transition-all duration-300`}
                  >
                    <link.icon className='w-6 h-6 text-white' />
                  </div>
                  <div className='flex-1'>
                    <h3 className='text-lg font-semibold text-white group-hover:text-cyan-400 transition-colors duration-300'>
                      {link.name}
                    </h3>
                    <p className='text-sm text-gray-400 group-hover:text-cyan-300 transition-colors duration-300'>
                      {link.subtitle}
                    </p>
                  </div>
                  <div className='w-2 h-2 bg-gradient-to-r from-cyan-400 to-purple-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300'></div>
                </div>
                <div className='absolute inset-0 bg-gradient-to-r from-cyan-400/10 to-purple-400/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300'></div>
              </div>
            </a>
          ))}
        </div>

        {/* Phone Numbers */}
        <div className='space-y-4 mb-12'>
          {phoneNumbers.map((phone, index) => (
            <a
              key={index}
              href={`tel:${phone.number}`}
              className='group block w-full'
            >
              <div className='relative bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-4 transition-all duration-300 hover:border-green-400 hover:shadow-2xl hover:shadow-green-400/25 hover:scale-105'>
                <div className='flex items-center space-x-4'>
                  <div className='p-3 rounded-xl bg-gradient-to-r from-green-400 to-emerald-500 shadow-lg group-hover:shadow-2xl transition-all duration-300'>
                    <Phone className='w-6 h-6 text-white' />
                  </div>
                  <div className='flex-1'>
                    <h3 className='text-lg font-semibold text-white group-hover:text-green-400 transition-colors duration-300'>
                      {phone.name}
                    </h3>

                    <p className='text-gray-400 group-hover:text-green-300 transition-colors duration-300'>
                      {phone.number}
                    </p>
                  </div>
                  <div className='w-2 h-2 bg-gradient-to-r from-green-400 to-emerald-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300'></div>
                </div>
                <div className='absolute inset-0 bg-gradient-to-r from-green-400/10 to-emerald-400/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300'></div>
              </div>
            </a>
          ))}
        </div>

        {/* Working Hours */}
        <div className='text-center mb-12'>
          <div className='relative inline-block bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-6'>
            <div className='flex items-center justify-center space-x-3 mb-2'>
              <Clock className='w-6 h-6 text-slate-400' />
              <h2 className='text-xl font-semibold text-slate-300'>
                Ish vaqti
              </h2>
            </div>
            <p className='text-2xl font-bold bg-gradient-to-r from-slate-300 to-gray-300 bg-clip-text text-transparent'>
              09:00 - 20:00
            </p>
            <div className='absolute inset-0 bg-gradient-to-r from-slate-400/5 to-gray-400/5 rounded-2xl'></div>
          </div>
        </div>

        {/* Location */}
        <div className='mb-8'>
          <div className='text-center mb-6'>
            <h2 className='text-2xl md:text-3xl font-bold bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent'>
              Manzilimiz
            </h2>
          </div>

          <div className='space-y-4'>
            {mapLinks.map((map, index) => (
              <a
                key={index}
                href={map.url}
                target='_blank'
                rel='noopener noreferrer'
                className='group block w-full'
              >
                <div className='relative bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-4 transition-all duration-300 hover:border-yellow-400 hover:shadow-2xl hover:shadow-yellow-400/25 hover:scale-105'>
                  <div className='flex items-center space-x-4'>
                    <div className='p-3 rounded-xl bg-gradient-to-r from-yellow-400 to-orange-500 shadow-lg group-hover:shadow-2xl transition-all duration-300'>
                      <MapPin className='w-6 h-6 text-white' />
                    </div>
                    <div className='flex-1'>
                      <h3 className='text-lg font-semibold text-white group-hover:text-yellow-400 transition-colors duration-300'>
                        {map.name}
                      </h3>
                      <p className='text-sm text-gray-400 group-hover:text-yellow-300 transition-colors duration-300'>
                        {map.subtitle}
                      </p>
                    </div>
                    <div className='w-2 h-2 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300'></div>
                  </div>
                  <div className='absolute inset-0 bg-gradient-to-r from-yellow-400/10 to-orange-400/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300'></div>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className='text-center pt-8 border-t border-gray-800'>
          <p className='text-gray-500 text-sm'>
            © 2025 AutoZone Shop. Barcha huquqlar himoyalangan.
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
