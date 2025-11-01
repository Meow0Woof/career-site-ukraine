import React, { useState } from "react";

export default function CareerSiteUkraine() {
  const [modal, setModal] = useState(null);
  const [selected, setSelected] = useState(null);
  const [register, setRegister] = useState(false);

  const professions = {
    Водій: {
      salary: "25 000 – 40 000 грн/міс",
      training: "3–12 місяців",
      pros: ["Стабільний попит", "Різні напрямки роботи"],
      cons: ["Довгі години", "Фізичне навантаження"],
      course: "https://mon.gov.ua/ua/osvita/profesijno-tehnichna-osvita"
    },
    Поліцейський: {
      salary: "20 000 – 35 000 грн/міс",
      training: "6 міс. – 1 рік",
      pros: ["Соціальні гарантії", "Стабільність"],
      cons: ["Ризик для життя", "Стрес"],
      course: "https://www.npu.gov.ua/"
    },
    Будівельник: {
      salary: "18 000 – 45 000 грн/міс",
      training: "6 міс. – 2 роки",
      pros: ["Попит на ринку", "Можливість роботи за кордоном"],
      cons: ["Фізично важко", "Сезонність"],
      course: "https://budcollege.kiev.ua/"
    },
    Інженер: {
      salary: "30 000 – 70 000 грн/міс",
      training: "4–5 років",
      pros: ["Гідна зарплата", "Кар’єрне зростання"],
      cons: ["Високі вимоги", "Потрібен досвід"],
      course: "https://www.kpi.ua/"
    },
    Програміст: {
      salary: "40 000 – 150 000 грн/міс",
      training: "3–36 місяців",
      pros: ["Гнучкий графік", "Можливість дистанційної роботи"],
      cons: ["Постійне навчання", "Сидяча робота"],
      course: "https://prometheus.org.ua/"
    },
    Пілот: {
      salary: "60 000 – 200 000 грн/міс",
      training: "2–4 роки",
      pros: ["Престиж", "Мандрівки світом"],
      cons: ["Висока відповідальність", "Дороге навчання"],
      course: "https://pilot.ua/"
    }
  };

  const faqs = [
    { q: "Чи можуть жінки бути водіями вантажівок?", a: "Так, сьогодні жінки працюють у транспортних компаніях по всій Україні." },
    { q: "Де навчитися на програмістку?", a: "Є безкоштовні онлайн-курси, наприклад на Prometheus чи Coursera." },
    { q: "Який середній термін навчання на пілота?", a: "В Україні навчання займає близько 3 років, включно з практикою." },
    { q: "Чи є державна підтримка для перевчання?", a: "Так, існують програми перекваліфікації від Державної служби зайнятості." }
  ];

  const info = `Жінки почали активніше працювати у традиційно чоловічих професіях приблизно з 1990-х років. З того часу, разом із розвитком рівності прав та освіти, все більше жінок обирають технічні, інженерні та силові напрямки. Сьогодні в Україні жінки становлять близько 30–40% працівників у сферах, які колись вважались виключно чоловічими.`;

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-200 text-black font-[Verdana] relative">
      <button className="absolute top-4 right-4 bg-white shadow px-4 py-2 rounded" onClick={() => setModal('login')}>
        Реєстрація / Вхід
      </button>

      <header className="text-center py-10">
        <h1 className="text-2xl font-bold mb-4">Професії у яких не важливий гендер</h1>
        <p className="text-base mb-6">Якщо ви бажаєте навчитись чомусь новому, або перевчитися — цей сайт саме для вас!</p>
        <div className="flex justify-center gap-3 flex-wrap">
          <button className="bg-white shadow px-4 py-2 rounded" onClick={() => setModal('faq')}>Часті запитання</button>
          <button className="bg-white shadow px-4 py-2 rounded" onClick={() => setModal('info')}>Дізнатись більше</button>
        </div>
      </header>

      <main className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 px-6 max-w-5xl mx-auto">
        {Object.keys(professions).map(name => (
          <div key={name} className="bg-white shadow p-4 rounded text-center cursor-pointer" onClick={() => {setSelected(name); setModal('profession');}}>
            <p className="font-semibold">{name}</p>
          </div>
        ))}
      </main>

      <footer className="text-center py-6 mt-8 bg-gray-100">
        <p><strong>Гарячі номери:</strong> 0 800 123 456 | <a href="mailto:info@example.com">info@example.com</a></p>
      </footer>

      {modal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50" onClick={() => setModal(null)}>
          <div className="bg-white rounded-lg shadow-lg max-w-lg w-full p-6 relative" onClick={(e) => e.stopPropagation()}>
            <button className="absolute top-2 right-3 text-lg" onClick={() => setModal(null)}>✕</button>

            {modal === 'profession' && selected && (
              <div>
                <h2 className="text-xl font-bold mb-3">{selected}</h2>
                <p><strong>Зарплата:</strong> {professions[selected].salary}</p>
                <p><strong>Строк навчання:</strong> {professions[selected].training}</p>
                <p className="mt-2"><strong>Переваги:</strong></p>
                <ul className="list-disc ml-5">
                  {professions[selected].pros.map((p, i) => <li key={i}>{p}</li>)}
                </ul>
                <p className="mt-2"><strong>Недоліки:</strong></p>
                <ul className="list-disc ml-5">
                  {professions[selected].cons.map((c, i) => <li key={i}>{c}</li>)}
                </ul>
                <a href={professions[selected].course} target="_blank" className="text-blue-600 underline mt-3 inline-block">Перейти до курсів</a>
              </div>
            )}

            {modal === 'faq' && (
              <div>
                <h2 className="text-xl font-bold mb-3">Часті запитання</h2>
                {faqs.map((f, i) => (
                  <div key={i} className="mb-3">
                    <p className="font-semibold">{f.q}</p>
                    <p>{f.a}</p>
                  </div>
                ))}
              </div>
            )}

            {modal === 'info' && (
              <div>
                <h2 className="text-xl font-bold mb-3">Дізнатись більше</h2>
                <p>{info}</p>
              </div>
            )}

            {modal === 'login' && !register && (
              <div>
                <h2 className="text-xl font-bold mb-4">Вхід / Реєстрація</h2>
                <div className="flex flex-col gap-3">
                  <button className="bg-red-500 text-white px-4 py-2 rounded flex items-center justify-center gap-2">
                    <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" className="w-5 h-5" />
                    Увійти через Google
                  </button>
                  <button className="bg-blue-600 text-white px-4 py-2 rounded flex items-center justify-center gap-2">
                    <img src="https://www.svgrepo.com/show/448224/facebook.svg" alt="Facebook" className="w-5 h-5" />
                    Увійти через Facebook
                  </button>
                </div>
                <form className="mt-4 flex flex-col gap-2">
                  <input type="email" placeholder="Електронна пошта" className="border p-2 rounded" />
                  <input type="password" placeholder="Пароль" className="border p-2 rounded" />
                  <div className="flex justify-between mt-2">
                    <button type="submit" className="bg-black text-white px-4 py-2 rounded">Увійти</button>
                    <button type="button" className="border px-4 py-2 rounded" onClick={() => setRegister(true)}>Зареєструватись</button>
                  </div>
                </form>
              </div>
            )}

            {modal === 'login' && register && (
              <div>
                <h2 className="text-xl font-bold mb-4">Реєстрація нового користувача</h2>
                <form className="flex flex-col gap-2">
                  <input type="text" placeholder="Ім'я" className="border p-2 rounded" />
                  <input type="text" placeholder="Прізвище" className="border p-2 rounded" />
                  <input type="tel" placeholder="+380_________" className="border p-2 rounded" />
                  <div className="flex gap-2">
                    <select className="border p-2 rounded w-1/3">
                      <option>День</option>
                      {[...Array(31)].map((_, i) => (<option key={i}>{i + 1}</option>))}
                    </select>
                    <select className="border p-2 rounded w-1/3">
                      <option>Місяць</option>
                      {[...Array(12)].map((_, i) => (<option key={i}>{i + 1}</option>))}
                    </select>
                    <select className="border p-2 rounded w-1/3">
                      <option>Рік</option>
                      {[...Array(70)].map((_, i) => (<option key={i}>{1955 + i}</option>))}
                    </select>
                  </div>
                  <input type="email" placeholder="Електронна пошта" className="border p-2 rounded" />
                  <input type="password" placeholder="Пароль" className="border p-2 rounded" />
                  <div className="flex justify-between mt-2">
                    <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded">Зареєструватись</button>
                    <button type="button" className="border px-4 py-2 rounded" onClick={() => setRegister(false)}>Назад</button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
