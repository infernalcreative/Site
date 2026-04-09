/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Mail, Home, Info, Star, MessageSquare, Construction } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen p-4 md:p-8">
      {/* Marquee Header */}
      <div className="marquee mb-4">
        <div className="marquee-content">
          !!! ДОБРО ПОЖАЛОВАТЬ НА МОЮ ДОМАШНЮЮ СТРАНИЦУ !!! ЛУЧШИЙ ПРОСМОТР В INTERNET EXPLORER 4.0 !!! 800x600 РАЗРЕШЕНИЕ !!!
        </div>
      </div>

      <div className="retro-container">
        <header className="text-center mb-8">
          <img 
            src="https://picsum.photos/seed/retro-globe/100/100" 
            alt="Spinning Globe" 
            className="mx-auto mb-4 border-2 border-gray-400"
            referrerPolicy="no-referrer"
          />
          <h1>Мир Романа в Сети</h1>
          <p className="font-comic text-red-600 font-bold italic">
            <span className="blink">НОВОЕ!</span> Последнее обновление: 9 апреля 1996 г.
          </p>
        </header>

        {/* Anchor Menu */}
        <nav className="bg-gray-400 p-2 border-2 border-inset border-gray-500 mb-8 flex flex-wrap justify-center gap-4">
          <a href="#about" className="retro-button">Обо мне</a>
          <a href="#hobbies" className="retro-button">Хобби</a>
          <a href="#links" className="retro-button">Ссылки</a>
          <a href="#guestbook" className="retro-button">Гостевая книга</a>
          <a href="#contact" className="retro-button">Контакты</a>
        </nav>

        <main className="space-y-12">
          {/* Section: About */}
          <section id="about">
            <h2><Home className="inline mr-2" size={20} /> Обо мне</h2>
            <div className="flex flex-col md:flex-row gap-4 items-start">
              <img 
                src="https://picsum.photos/seed/me/150/150" 
                alt="My Photo" 
                className="border-4 border-outset border-gray-100"
                referrerPolicy="no-referrer"
              />
              <p className="leading-relaxed">
                Привет! Меня зовут Роман. Я студент и увлекаюсь компьютерами. 
                Эта страница создана для того, чтобы поделиться моими мыслями и находками в этой новой штуке под названием "Всемирная Паутина". 
                Я изучаю HTML и JavaScript, чтобы сделать интернет лучше!
              </p>
            </div>
          </section>

          {/* Section: Hobbies */}
          <section id="hobbies">
            <h2><Star className="inline mr-2" size={20} /> Мои Хобби</h2>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Сборка компьютеров на базе процессоров Pentium</li>
              <li>Игра в DOOM и Quake по локальной сети</li>
              <li>Коллекционирование вкладышей от жвачки Turbo</li>
              <li>Программирование на Pascal и Basic</li>
            </ul>
          </section>

          {/* Section: Links */}
          <section id="links">
            <h2><Info className="inline mr-2" size={20} /> Полезные Ссылки</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-2 border border-dashed border-gray-500">
                <a href="https://www.google.com" target="_blank">Google</a> - Новый поисковик, говорят очень быстрый!
              </div>
              <div className="p-2 border border-dashed border-gray-500">
                <a href="https://www.yahoo.com" target="_blank">Yahoo!</a> - Самый большой каталог сайтов.
              </div>
              <div className="p-2 border border-dashed border-gray-500">
                <a href="https://www.geocities.com" target="_blank">GeoCities</a> - Здесь живут мои друзья.
              </div>
              <div className="p-2 border border-dashed border-gray-500">
                <a href="https://www.altavista.com" target="_blank">AltaVista</a> - Еще один крутой поиск.
              </div>
            </div>
          </section>

          {/* Section: Guestbook */}
          <section id="guestbook">
            <h2><MessageSquare className="inline mr-2" size={20} /> Гостевая Книга</h2>
            <div className="bg-white p-4 border-2 border-inset border-gray-400 font-sans text-sm">
              <p className="mb-2"><strong>Админ (10.04.1996):</strong> Спасибо, что зашли! Оставляйте свои сообщения.</p>
              <p className="mb-2"><strong>User123 (08.04.1996):</strong> Классный сайт, чувак! Добавь больше гифок.</p>
              <div className="mt-4 pt-4 border-t border-gray-300">
                <button className="retro-button">Оставить запись</button>
              </div>
            </div>
          </section>

          {/* Section: Contact */}
          <section id="contact">
            <h2><Mail className="inline mr-2" size={20} /> Контакты</h2>
            <p className="text-center">
              Пишите мне на e-mail: <a href="mailto:roman@example.com">roman@example.com</a>
            </p>
            <div className="flex justify-center mt-4">
              <img 
                src="https://picsum.photos/seed/email-gif/50/50" 
                alt="Email GIF" 
                referrerPolicy="no-referrer"
              />
            </div>
          </section>
        </main>

        <footer className="mt-12 pt-8 border-t-4 border-double border-gray-400 text-center space-y-4">
          <div className="flex justify-center items-center gap-4">
            <Construction className="text-yellow-600" size={32} />
            <span className="font-bold text-red-700 uppercase">Страница находится в разработке!</span>
            <Construction className="text-yellow-600" size={32} />
          </div>
          
          <div className="inline-block bg-black text-green-500 font-mono px-4 py-1 border-2 border-gray-600">
            Вы посетитель №: <span className="text-xl">000432</span>
          </div>

          <p className="text-xs text-gray-600">
            &copy; 1996 Roman's Web Studio. Все права защищены. 
            <br />
            Сделано с любовью в Блокноте.
          </p>
        </footer>
      </div>

      {/* Floating "Back to Top" for that extra 90s feel */}
      <div className="fixed bottom-4 right-4">
        <a href="#" className="retro-button bg-yellow-200">Наверх ^</a>
      </div>
    </div>
  );
}
