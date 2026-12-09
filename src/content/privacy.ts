import type { Lang } from "@/i18n/config";

export type PrivacySection = { heading: string; paragraphs: string[] };

export type PrivacyContent = {
  title: string;
  description: string;
  updated: string;
  back: string;
  intro: string;
  sections: PrivacySection[];
};

// where the policy lives in each language; the footer links here
export const privacyPath: Record<Lang, string> = {
  az: "/mexfilik-siyaseti",
  en: "/en/privacy-policy",
  ru: "/ru/privacy-policy",
};

const email = "info@millistandart.az";
const phone = "+994 50 200 51 21";

export const privacy: Record<Lang, PrivacyContent> = {
  az: {
    title: "Məxfilik siyasəti",
    description: "VR Global Group saytında fərdi məlumatların necə istifadə olunduğu və qorunduğu barədə.",
    updated: "Son yenilənmə: 9 dekabr 2026",
    back: "Ana səhifəyə qayıt",
    intro:
      "Bu siyasət VR Global Group-un (bundan sonra — «biz») millistandart.az saytında ziyarətçilərin məlumatlarını necə topladığını, istifadə etdiyini və qoruduğunu izah edir. Saytdan istifadə etməklə bu siyasətlə razılaşmış olursunuz.",
    sections: [
      {
        heading: "1. Hansı məlumatları toplayırıq",
        paragraphs: [
          "Saytda qeydiyyat, şəxsi kabinet və ya məlumat daxil etmək üçün forma yoxdur. Ad, telefon və ya e-poçt ünvanınızı sayt vasitəsilə toplamırıq.",
          "VR adaptiv hesablama zamanı daxil etdiyiniz boy yalnız cari hesablama üçün istifadə olunur və bazamızda saxlanılmır.",
          "Bizimlə WhatsApp, telefon və ya e-poçt vasitəsilə əlaqə saxladıqda, göndərdiyiniz məlumatlar (ad, nömrə, mesajın mətni) bizə həmin xidmət vasitəsilə çatır və yalnız müraciətinizə cavab vermək üçün istifadə olunur.",
        ],
      },
      {
        heading: "2. Texniki məlumatlar və cookie",
        paragraphs: [
          "Saytda reklam izləyiciləri, analitika sistemləri və marketinq cookie-ləri istifadə olunmur.",
          "Sayt Vercel platformasında yerləşir. Təhlükəsizlik və sabit işləmə üçün hostinq provayderi IP ünvanı, brauzer növü və sorğu vaxtı kimi texniki məlumatları qısa müddətə qeydə ala bilər.",
          "İdarəetmə panelinə daxil olan əməkdaşlar üçün yalnız giriş üçün zəruri cookie istifadə olunur; adi ziyarətçilərə aid deyil.",
        ],
      },
      {
        heading: "3. Məlumatların ötürülməsi",
        paragraphs: [
          "Məlumatlarınızı satmırıq və reklam məqsədilə üçüncü şəxslərə vermirik. Məlumatlar yalnız qanunla tələb olunduqda səlahiyyətli dövlət orqanlarına təqdim edilə bilər.",
        ],
      },
      {
        heading: "4. Xarici keçidlər",
        paragraphs: [
          "Saytda WhatsApp, sosial şəbəkələr və VR Akademiya (vracademy.pro) kimi xarici saytlara keçidlər var. Bu saytların öz məxfilik siyasətləri var və onların fəaliyyətinə görə məsuliyyət daşımırıq.",
        ],
      },
      {
        heading: "5. Hüquqlarınız",
        paragraphs: [
          "Azərbaycan Respublikasının «Fərdi məlumatlar haqqında» Qanununa uyğun olaraq, bizdə olan məlumatlarınız barədə məlumat almaq, onların düzəldilməsini və ya silinməsini tələb etmək hüququnuz var. Bunun üçün aşağıdakı əlaqə vasitələri ilə bizə müraciət edin.",
        ],
      },
      {
        heading: "6. Dəyişikliklər",
        paragraphs: [
          "Bu siyasəti zaman-zaman yeniləyə bilərik. Yeni versiya bu səhifədə dərc olunduğu andan qüvvəyə minir.",
        ],
      },
      {
        heading: "7. Əlaqə",
        paragraphs: [`VR Global Group, Bakı, Azərbaycan. E-poçt: ${email}. Telefon: ${phone}.`],
      },
    ],
  },
  en: {
    title: "Privacy policy",
    description: "How the VR Global Group website uses and protects personal data.",
    updated: "Last updated: 9 December 2026",
    back: "Back to home",
    intro:
      "This policy explains how VR Global Group (“we”) collects, uses and protects visitors’ information on the millistandart.az website. By using the site you agree to this policy.",
    sections: [
      {
        heading: "1. What we collect",
        paragraphs: [
          "The site has no registration, user accounts or data-entry forms. We do not collect your name, phone number or e-mail address through the site.",
          "The height you enter in the VR adaptive calculator is used only for the current calculation and is not stored in our database.",
          "When you contact us by WhatsApp, phone or e-mail, what you send (name, number, message text) reaches us through that service and is used only to answer your request.",
        ],
      },
      {
        heading: "2. Technical data and cookies",
        paragraphs: [
          "The site uses no advertising trackers, analytics systems or marketing cookies.",
          "The site is hosted on Vercel. For security and reliability the hosting provider may briefly log technical data such as IP address, browser type and request time.",
          "Staff who sign in to the admin panel get a cookie needed only for signing in; it does not apply to ordinary visitors.",
        ],
      },
      {
        heading: "3. Sharing",
        paragraphs: [
          "We do not sell your data or pass it to third parties for advertising. Data may be disclosed to competent authorities only where the law requires it.",
        ],
      },
      {
        heading: "4. External links",
        paragraphs: [
          "The site links to external sites such as WhatsApp, social networks and VR Academy (vracademy.pro). Those sites have their own privacy policies and we are not responsible for them.",
        ],
      },
      {
        heading: "5. Your rights",
        paragraphs: [
          "Under the Law of the Republic of Azerbaijan “On Personal Data”, you may ask what data we hold about you and request that it be corrected or deleted. Contact us using the details below.",
        ],
      },
      {
        heading: "6. Changes",
        paragraphs: ["We may update this policy from time to time. A new version takes effect when it is published on this page."],
      },
      {
        heading: "7. Contact",
        paragraphs: [`VR Global Group, Baku, Azerbaijan. E-mail: ${email}. Phone: ${phone}.`],
      },
    ],
  },
  ru: {
    title: "Политика конфиденциальности",
    description: "Как сайт VR Global Group использует и защищает персональные данные.",
    updated: "Последнее обновление: 9 декабря 2026",
    back: "На главную",
    intro:
      "Эта политика объясняет, как VR Global Group («мы») собирает, использует и защищает информацию посетителей сайта millistandart.az. Пользуясь сайтом, вы соглашаетесь с этой политикой.",
    sections: [
      {
        heading: "1. Какие данные мы собираем",
        paragraphs: [
          "На сайте нет регистрации, личного кабинета и форм для ввода данных. Мы не собираем через сайт ваше имя, телефон или e-mail.",
          "Рост, который вы вводите в VR адаптивном расчёте, используется только для текущего расчёта и не сохраняется в нашей базе.",
          "Когда вы связываетесь с нами через WhatsApp, по телефону или e-mail, отправленные данные (имя, номер, текст сообщения) приходят к нам через этот сервис и используются только для ответа на ваше обращение.",
        ],
      },
      {
        heading: "2. Технические данные и cookie",
        paragraphs: [
          "На сайте нет рекламных трекеров, систем аналитики и маркетинговых cookie.",
          "Сайт размещён на платформе Vercel. Для безопасности и стабильной работы хостинг-провайдер может кратковременно записывать технические данные: IP-адрес, тип браузера, время запроса.",
          "Сотрудникам, входящим в панель управления, ставится cookie, нужный только для входа; к обычным посетителям это не относится.",
        ],
      },
      {
        heading: "3. Передача данных",
        paragraphs: [
          "Мы не продаём ваши данные и не передаём их третьим лицам в рекламных целях. Данные могут быть предоставлены компетентным органам только в случаях, предусмотренных законом.",
        ],
      },
      {
        heading: "4. Внешние ссылки",
        paragraphs: [
          "На сайте есть ссылки на внешние ресурсы: WhatsApp, социальные сети, VR Академию (vracademy.pro). У этих сайтов свои политики конфиденциальности, и мы не отвечаем за их работу.",
        ],
      },
      {
        heading: "5. Ваши права",
        paragraphs: [
          "В соответствии с Законом Азербайджанской Республики «О персональных данных» вы можете узнать, какие ваши данные у нас есть, и потребовать их исправления или удаления. Для этого свяжитесь с нами по контактам ниже.",
        ],
      },
      {
        heading: "6. Изменения",
        paragraphs: ["Мы можем время от времени обновлять эту политику. Новая версия вступает в силу с момента публикации на этой странице."],
      },
      {
        heading: "7. Контакты",
        paragraphs: [`VR Global Group, Баку, Азербайджан. E-mail: ${email}. Телефон: ${phone}.`],
      },
    ],
  },
};
