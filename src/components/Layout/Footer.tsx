import Link from 'next/link'
import { Film, Mail, Phone, MapPin } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Film className="h-8 w-8 text-red-600" />
              <span className="text-xl font-bold text-white">HotFlix</span>
            </div>
            <p className="text-sm mb-4">
              Монголын шилдэг кино стриминг платформ. Таны дуртай кинонуудыг хаана ч, хэзээ ч үзээрэй.
            </p>
            <div className="flex space-x-4 text-sm">
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4" />
                <span>info@hotflix.mn</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4" />
                <span>+976 9999 9999</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Холбоос</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-white">Нүүр хуудас</Link>
              </li>
              <li>
                <Link href="/movies" className="hover:text-white">Кинонууд</Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white">Бидний тухай</Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white">Холбогдох</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Тусламж</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/help" className="hover:text-white">Тусламж</Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-white">Үйлчилгээний нөхцөл</Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-white">Нууцлалын бодлого</Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-white">Түгээмэл асуулт</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          <p>&copy; 2024 HotFlix. Бүх эрх хуулиар хамгаалагдсан.</p>
        </div>
      </div>
    </footer>
  )
}
