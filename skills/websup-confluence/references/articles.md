# Указатель статей WebSup

Вложенность соответствует меню Confluence. У каждой страницы указано, для какого случая она пригодится. Пометка «обнови меня» перенесена из названия источника.

## [Работа с SEO](https://confluence.travelline.lan/pages/viewpage.action?pageId=179062992)

Метатеги, адреса страниц, микроразметка и отображение ссылок.

- [Выполнение задач по SEO](https://confluence.travelline.lan/pages/viewpage.action?pageId=197664726) — Массовые правки метатегов по таблице, инструменты обхода сайта и проверки результата.
- [Вывод ошибки 404 для несуществующих страниц](https://confluence.travelline.lan/pages/viewpage.action?pageId=151522142) — Различай отсутствующий раздел, детальную страницу и пагинацию. Проверь HTTP-статус ответа и правила urlrewrite.
- [Настройка событий на форме бронирования](https://confluence.travelline.lan/pages/viewpage.action?pageId=213931554) — Для аналитики бронирования сопоставь нужное событие, счётчик и способ подключения в профиле.
- [Редиректы](https://confluence.travelline.lan/pages/viewpage.action?pageId=189376268) — Подбери правило под вид адреса. Проверь итоговый URL и число переходов.
- [Ссылки для переключателя языков и для тега alternate](https://confluence.travelline.lan/pages/viewpage.action?pageId=193463910) — Сначала выясни, вынесен ли основной язык в отдельную папку. Пример проверяет существование раздела и имеет ограничение для детальных страниц.
- [Функция для текста под meta description](https://confluence.travelline.lan/pages/viewpage.action?pageId=179062995) — В статье разобраны параметры и результат функции. Актуальный вариант авторы указывают в материале «Выполнение задач по SEO».
- [Настройка сайта под соцсети](https://confluence.travelline.lan/pages/viewpage.action?pageId=146409064) — Выбери задачу по тому, что требуется посетителю при отправке ссылки.
  - [Кнопка «Посмотреть» для ссылки в Telegram](https://confluence.travelline.lan/pages/viewpage.action?pageId=146409066) — Справочная страница для задачи о просмотре ссылки в Telegram.
  - [Превью ссылок в соцсетях (Open Graph)](https://confluence.travelline.lan/pages/viewpage.action?pageId=146410083) — Для карточки опубликованной ссылки проверь формирование Open Graph и источник данных текущей страницы.
  - [Расшаривание страниц («Поделиться»)](https://confluence.travelline.lan/pages/viewpage.action?pageId=111438035) — Кнопка делится адресом текущей страницы. В статье есть форматы ссылок для разных соцсетей и пример разметки.
- [Настройка заголовков страницы после аудита](https://confluence.travelline.lan/pages/viewpage.action?pageId=200497795) — Кейс про HTTP-заголовки ответа сервера. Выбери значения по пунктам конкретного аудита.
- [Сниппеты Яндекс и Google / микроразметка schema.org](https://confluence.travelline.lan/pages/viewpage.action?pageId=146428056) — Определи тип данных и поисковую систему. Результат в выдаче зависит от её актуальных правил.
  - [Общая информация о микроразметке schema.org](https://confluence.travelline.lan/pages/viewpage.action?pageId=204407674) — Как обозначить тип и свойства сущности в существующей HTML-разметке.
    - [Кейсы микроразметки](https://confluence.travelline.lan/pages/viewpage.action?pageId=306620121) — Примеры Product и QAPage и их вывода из шаблона через буфер Bitrix.
  - [Быстрые ответы](https://confluence.travelline.lan/pages/viewpage.action?pageId=150308579) — Кейс о структуре вопроса, заголовка и видимого ответа на странице.
  - [Интересное рядом](https://confluence.travelline.lan/pages/viewpage.action?pageId=295921055) — Для достопримечательностей различай данные списка и детальной страницы.
  - [Раскрывающийся список FAQ](https://confluence.travelline.lan/pages/viewpage.action?pageId=146428059) — Разметка вопросов и ответов должна соответствовать содержимому, доступному посетителю.
  - [Рейтинг](https://confluence.travelline.lan/pages/viewpage.action?pageId=146428063) — Сверь источник оценок и условия поисковой системы для рейтинга самой организации.
  - [Семантическая вёрстка](https://confluence.travelline.lan/pages/viewpage.action?pageId=146428320) — Примеры структурирования списков вопросов и ответов для поисковых систем.
  - [События](https://confluence.travelline.lan/pages/viewpage.action?pageId=150306847) — Микроразметка мероприятий. Уточни поддержку нужного вида результата в целевом регионе.
  - [Эмодзи в хлебных крошках](https://confluence.travelline.lan/pages/viewpage.action?pageId=146428061) — Пример шаблона хлебных крошек, где дополнительные символы заданы языковыми переменными.
  - [Отзывы](https://confluence.travelline.lan/pages/viewpage.action?pageId=346403156) — Проверь видимость отзывов в HTML и привязку к нужному отелю, особенно на сетевом сайте.
- [Htaccess Redirect Manager](https://confluence.travelline.lan/pages/viewpage.action?pageId=337649972) — Командный инструмент для формирования правил Apache из CSV. Сверь исходные адреса и изменения в .htaccess.

## [Работа с формами](https://confluence.travelline.lan/pages/viewpage.action?pageId=167252743)

Выбери материал по действию посетителя, технологии формы и обработчику сайта.

- [Добавить загрузку файла в форму, сохранить его в инфоблок и отправить в письме](https://confluence.travelline.lan/pages/viewpage.action?pageId=167252796) — В примере Vue передаёт файл через FormData, а обработчик Bitrix сохраняет его. Отдельно проверь файл в инфоблоке и вложение в почтовом событии.
  - [Загрузка нескольких файлов](https://confluence.travelline.lan/pages/viewpage.action?pageId=179057754) — Согласуй множественность в разметке, JS, обработчике и файловом свойстве инфоблока.
- [Изменение данных/состояния формы другими скриптами](https://confluence.travelline.lan/pages/viewpage.action?pageId=170180300) — Если кнопка карточки выбирает зал или услугу, обновляй модель уже созданной Vue-формы. Проверь повторное открытие и выбор другой карточки.
- [Интеграция формы подписки на рассылку с Unisender](https://confluence.travelline.lan/pages/viewpage.action?pageId=213928345) — Для подписки посмотри, как обработчик сайта передаёт данные в список рассылки.
- [Календарь на форме](https://confluence.travelline.lan/pages/viewpage.action?pageId=170181145) — Выбор между нативным полем даты и Flatpickr для Vue зависит от нужного начального значения и правил валидации.
- [Отправка цели в Яндекс.Метрику при отправке формы](https://confluence.travelline.lan/pages/viewpage.action?pageId=295903188) — Свяжи цель с успешным ответом обработчика. Для проверки нужны идентификатор счётчика и название цели.
- [Работа с vue-mask](https://confluence.travelline.lan/pages/viewpage.action?pageId=210376103) — Проверь, как подключается маска на данной версии шаблона, и где инициализируется Vue.
- [Установка bitrix капчи](https://confluence.travelline.lan/pages/viewpage.action?pageId=202998873) — Сверь серверную часть и разметку с технологией формы. В статье отдельно отмечено состояние примера для Angular.
- [Установка Yandex SmartCaptcha](https://confluence.travelline.lan/pages/viewpage.action?pageId=222009182) — Выбери пример для Vue, Angular или формы на обычном JS. Проверь соответствие клиентской интеграции и серверной проверки.
- [Установка капчи на формы (reCAPTCHA)](https://confluence.travelline.lan/pages/viewpage.action?pageId=175546676) — Выбери материал для версии reCAPTCHA, которую действительно использует сайт.
- [Формы битрикса](https://confluence.travelline.lan/pages/viewpage.action?pageId=200493070) — Страница указывает на пример штатного модуля веб-форм. Сначала установи, используется ли этот модуль в проекте.

## [Кейсы. Добавление/редактирование элементов/блоков/разделов](https://confluence.travelline.lan/pages/viewpage.action?pageId=143505941)

Изменения страниц, контента и отдельных функций по ТЗ.

- [Адаптация слайдера](https://confluence.travelline.lan/pages/viewpage.action?pageId=100893257) *(обнови меня)* — При обрезании изображения пересчитай высоту контейнера по пропорциям и проверь адаптив. Статья помечена для обновления.
- [Всплывающий баннер при уходе со страницы бронирования](https://confluence.travelline.lan/pages/viewpage.action?pageId=100892809) *(обнови меня)* — Для сценария ухода со страницы разобраны баннер, локализация и обработчик. Проверь актуальность старого примера.
- [Добавление видео на сайт](https://confluence.travelline.lan/pages/viewpage.action?pageId=95959185) *(обнови меня)* — Выбери вариант для главного слайдера, Fancybox или нативного video с учётом источника и веса файла.
- [Добавление новой языковой версии на сайт (шаблоны TL)](https://confluence.travelline.lan/pages/viewpage.action?pageId=88017333) — Проверь структуру разделов, языковые файлы, подписи форм и перевод почтовых шаблонов.
- [Добавление стороннего кода](https://confluence.travelline.lan/pages/viewpage.action?pageId=127591582) — Для рейтингового виджета статья предлагает проверить, достаточно ли согласованной картинки со ссылкой.
- [Замена WebP на AVIF](https://confluence.travelline.lan/pages/viewpage.action?pageId=318950591) — Проверь системные требования, регистрацию обработчика и настройки качества.
- [Изменение дефолтной языковой версии на сайте](https://confluence.travelline.lan/pages/viewpage.action?pageId=253634807) — Сначала выясни, вынесены ли все языки в каталоги или основной язык находится в корне.
- [Инструкция по добавлению кастомной всплывашки на карту](https://confluence.travelline.lan/pages/viewpage.action?pageId=102011162) *(обнови меня)* — Для окна на метке проверь API и функцию инициализации карты из проекта.
- [Инструкция по добавлению поиска по таблицам](https://confluence.travelline.lan/pages/viewpage.action?pageId=271364646) — Пример поиска по вводу с подсветкой и счётчиком совпадений.
- [Инструкция по добавлению постоянной ссылки на файл в Bitrix](https://confluence.travelline.lan/pages/viewpage.action?pageId=146416231) — Способ зависит от одиночного или множественного файла и от того, поле это раздела или свойство элемента.
- [Инструкция по созданию 3Д тура](https://confluence.travelline.lan/pages/viewpage.action?pageId=143495152) — Подготовка панорамы из фотографий в pano2vr, проекция и экспорт.
- [Как тестировать события счётчиков для формы бронирования](https://confluence.travelline.lan/pages/viewpage.action?pageId=100893608) *(обнови меня)* — Проверка события завершения бронирования в тестовом сценарии под параметром.
- [Нарезка изображений для полей HTML/text](https://confluence.travelline.lan/pages/viewpage.action?pageId=337660597) — Преобразование изображений в копии HTML при выводе. Уточни, где формируется значение поля.
- [Настройка передачи данных в Roistat](https://confluence.travelline.lan/pages/viewpage.action?pageId=100893573) *(обнови меня)* — Различай подключение основного счётчика и передачу результата успешного бронирования.
- [Определение геолокации пользователя на ванильном JS](https://confluence.travelline.lan/pages/viewpage.action?pageId=206226184) — Для координат через браузер учитывай разрешение посетителя.
- [Подключение шрифтов](https://confluence.travelline.lan/pages/viewpage.action?pageId=106054405) *(обнови меня)* — Проверь загрузку шрифта в текущем шаблоне и нужные наборы символов. Старый пример требует сверки.
- [Поиск слов и изображений в базе данных Bitrix](https://confluence.travelline.lan/pages/viewpage.action?pageId=318957445) — Сначала выбери область поиска — текст элемента, строковое свойство или данные файла.
- [Правила добавления виртуальных туров на сайт](https://confluence.travelline.lan/pages/viewpage.action?pageId=134614854) — Для нескольких туров используй общий каталог с вложенными разделами.
- [Решение проблемы ресайза изображений для шаблона №3](https://confluence.travelline.lan/pages/viewpage.action?pageId=150309872) — Проследи генерацию picture от TL::getPictureCustom до ResizeImageGet и кэша.
- [Создание фавикона](https://confluence.travelline.lan/pages/viewpage.action?pageId=136725620) — На странице есть обновлённый вариант инструкции по подготовке из SVG.
- [Создание фида для Google Merchant, Google Ads, Яндекс Вебмастер](https://confluence.travelline.lan/pages/viewpage.action?pageId=111413971) *(обнови меня)* — Уточни целевой сервис до выбора состава и формата фида.
- [Установка интернет-эквайринга Сбербанк](https://confluence.travelline.lan/pages/viewpage.action?pageId=90419896) *(обнови меня)* — Исторический пример раздела оплаты с отдельным обработчиком. Для интеграции сверь требования проекта и актуальность примера.

## [Что делать, если...](https://confluence.travelline.lan/pages/viewpage.action?pageId=143505934)

Выбирай кейс по наблюдаемому симптому и проверяй его причину на конкретном сайте.

- [403 Forbidden. Access denied](https://confluence.travelline.lan/pages/viewpage.action?pageId=102006796) *(обнови меня)* — Для отказа в доступе выясни, какой слой вернул 403. В кейсе разбираются ограничения Bitrix и хостинга.
- [404 ошибка для несуществующих страниц на Стартах](https://confluence.travelline.lan/pages/viewpage.action?pageId=102011728) *(обнови меня)* — Для несуществующего символьного кода проверь обработку пустого результата компонентом детальной страницы.
- [Mysql connect error \[localhost\]: (1040) Too many connections](https://confluence.travelline.lan/pages/viewpage.action?pageId=222007411) — Сопоставь время ошибки с графиком нагрузки БД и журналом событий.
- [SmartScreen блокирует установку программы](https://confluence.travelline.lan/pages/viewpage.action?pageId=227542648) — Кейс про предупреждение Windows при запуске скачанного установщика.
- [svg-viewer.php не работает](https://confluence.travelline.lan/pages/viewpage.action?pageId=100893680) *(обнови меня)* — Для старого сайта проверь совместимость синтаксиса PHP просмотрщика с версией интерпретатора.
- [Алгоритм проверки и исправления проблем при сборе статистики](https://confluence.travelline.lan/pages/viewpage.action?pageId=95950757) *(обнови меня)* — Сверь идентификаторы счётчика в профиле интеграции и в TL-аналитике.
- [В шрифте числа «прыгающие»](https://confluence.travelline.lan/pages/viewpage.action?pageId=290120326) — Кейс о высоте цифр в Raleway. Проверь доступные в используемом шрифте варианты начертания цифр.
- [Данные в файле hotel.php не обновились при сохранении](https://confluence.travelline.lan/pages/viewpage.action?pageId=206225886) — Если изменения отстают на одно сохранение, проверь события инфоблока, на которых генерируется файл.
- [Как убрать домен (техдомен) из индекса, если он уже проиндексировался](https://confluence.travelline.lan/pages/viewpage.action?pageId=337644510) — Кейс ограничения индексирования технического домена. Автор отмечает неопределённость результата. Проверь область действия по имени хоста.
- [Ломаются фото на сайте после ресайза](https://confluence.travelline.lan/pages/viewpage.action?pageId=257262705) — Проверь фактический тип исходного файла и обработку WebP и PNG в используемой версии PHP.
- [На сайте бесконечная перезагрузка](https://confluence.travelline.lan/pages/viewpage.action?pageId=186650311) — В описанном случае цикл был связан с защитой хостинга Beget. Сопоставь сетевые запросы с проявлением симптома.
- [Не доходят письма с форм после обновления PHP на 8.1](https://confluence.travelline.lan/pages/viewpage.action?pageId=179076079) — Для отправки доменной почтой проверь фактический заголовок From и настройки отправителя в Bitrix.
- [Не доходят почтовые сообщения до адресата](https://confluence.travelline.lan/pages/viewpage.action?pageId=242294076) — Отдели подтверждение отправки приложением от доставки получателю, затем проверь настройки доменной почты.
- [Не загружается файл на сервер через FTP в PhpStorm](https://confluence.travelline.lan/pages/viewpage.action?pageId=206224463) — Если передача ломается для одного файла, сравни его путь и возможность записи с успешно загруженными файлами.
- [Не работает какая-либо языковая версия сайта](https://confluence.travelline.lan/pages/viewpage.action?pageId=175549550) — Страница отсылает к ошибкам обновления Bitrix. Самостоятельного решения для других причин в ней нет.
- [Ошибка при установке пакетов npm](https://confluence.travelline.lan/pages/viewpage.action?pageId=197660642) — Для сбоя в старой сборке статья рассматривает зависимости обработки изображений и ошибку cb() never called.
- [Ошибки компиляции gulp](https://confluence.travelline.lan/pages/viewpage.action?pageId=90423656) *(обнови меня)* — Сопоставь конкретный вывод Sass или gulp с версиями пакетов и зависимостями шаблона.
- [Периодически теряется SSH-соединение, блокировка по IP](https://confluence.travelline.lan/pages/viewpage.action?pageId=194551885) — В кейсе Beget причиной оказался лимит одновременных соединений. Сверь симптомы с данными хостинга.
- [Плохое качество изображений на шаблоне Resort](https://confluence.travelline.lan/pages/viewpage.action?pageId=179051241) — Проверь сжатие при загрузке в инфоблок и повторное сжатие при выводе.
- [Работоспособность формы поиска при включённом Адблокере](https://confluence.travelline.lan/pages/viewpage.action?pageId=106037781) *(обнови меня)* — Для проблем с поиском проверь работу формы при недоступности скрипта аналитики.
- [Сломалась пагинация на странице](https://confluence.travelline.lan/pages/viewpage.action?pageId=253626986) — Если URL меняется, а список остаётся прежним, сравни параметр PAGEN с правилом urlrewrite и номером навигации компонента.
- [Страницы сайта исключены из поиска в мобильных сетях. Опыт лечения вируса](https://confluence.travelline.lan/pages/viewpage.action?pageId=179061526) — Кейс расследования нежелательного перенаправления, проявлявшегося только у части мобильных посетителей.
- [Форма авторизации вместо контента после переноса на новый хостинг](https://confluence.travelline.lan/pages/viewpage.action?pageId=90413184) *(обнови меня)* — Если контент виден только администратору, проверь права, кэш и корневую папку сайта в Bitrix.
- [Что делать, если на сайте обнаружен вирус 2.0](https://confluence.travelline.lan/pages/viewpage.action?pageId=179061612) — Материал для расследования инцидента и восстановления. Начни с журналов и фиксации затронутых файлов.
- [Что делать, если упал сайт?](https://confluence.travelline.lan/pages/viewpage.action?pageId=95953355) *(обнови меня)* — Для первичной диагностики установи масштаб сбоя и проверь состояние услуг хостинга.
