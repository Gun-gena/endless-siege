const siegeQuestions = [
  {
    "step": 1,
    "title": "О чём сообщение?",
    "fields": [
      {
        "id": "type",
        "question": "О чём сообщение?",
        "answer": "one",
        "required": true,
        "show_if": null,
        "options": [
          {
            "value": "bug",
            "code": "ОШИБКА",
            "label": "Ошибка",
            "note": "Вылет, зависание или сбой"
          },
          {
            "value": "balance",
            "code": "БАЛАНС",
            "label": "Баланс",
            "note": "Сложность, цены и сила войск"
          },
          {
            "value": "idea",
            "code": "ИДЕЯ",
            "label": "Идея, пожелание",
            "note": "Новая механика или улучшение"
          },
          {
            "value": "text",
            "code": "ТЕКСТ",
            "label": "Текст или картинка",
            "note": "Опечатка, значок или окно"
          }
        ]
      }
    ]
  },
  {
    "step": 2,
    "title": "Уточнение вида",
    "fields": [
      {
        "id": "kind",
        "answer": "one",
        "required": true,
        "show_if": null,
        "options_by": "type",
        "variants": {
          "bug": {
            "question": "Что случилось?",
            "hint": "",
            "options": [
              {
                "code": "О1",
                "label": "Игра закрылась (вылет)"
              },
              {
                "code": "О2",
                "label": "Игра зависла или очень долго думает"
              },
              {
                "code": "О3",
                "label": "Не запускается / закрывается сразу при запуске",
                "hint": "Укажите, на каком этапе запуска закрылась игра и появилось ли окно с ошибкой."
              },
              {
                "code": "О4",
                "label": "Волна или бой не начались, бой не кончается"
              },
              {
                "code": "О5",
                "label": "Работает не так, как написано в описании"
              },
              {
                "code": "О6",
                "label": "Что-то пропало: отряд, награда, ресурсы, артефакт"
              },
              {
                "code": "О7",
                "label": "Не загружается сохранение"
              },
              {
                "code": "О0",
                "label": "Другое"
              }
            ]
          },
          "balance": {
            "question": "Что не так с балансом?",
            "hint": "Расскажите, на какой волне или при каком усилении вы это заметили.",
            "options": [
              {
                "code": "Л1",
                "label": "Слишком трудно"
              },
              {
                "code": "Л2",
                "label": "Слишком легко"
              },
              {
                "code": "Л3",
                "label": "Что-то одно слишком сильное"
              },
              {
                "code": "Л4",
                "label": "Что-то бесполезное, никогда не беру"
              },
              {
                "code": "Л5",
                "label": "Слишком дорого / слишком дёшево"
              },
              {
                "code": "Л6",
                "label": "Скучно, затянуто, однообразно"
              },
              {
                "code": "Л0",
                "label": "Другое"
              }
            ]
          },
          "idea": {
            "question": "Что за идея?",
            "hint": "",
            "options": [
              {
                "code": "П1",
                "label": "Новая механика, постройка, карточка"
              },
              {
                "code": "П2",
                "label": "Изменить то, что уже есть"
              },
              {
                "code": "П3",
                "label": "Удобство: окна, кнопки, подсказки"
              },
              {
                "code": "П4",
                "label": "Новый город, герой, босс, волна"
              },
              {
                "code": "П0",
                "label": "Другое"
              }
            ]
          },
          "text": {
            "question": "Что не так?",
            "hint": "Если описание расходится с тем, что происходит в бою, выберите «Ошибка».",
            "options": [
              {
                "code": "Т1",
                "label": "Опечатка, ошибка в слове"
              },
              {
                "code": "Т2",
                "label": "Текст обрезан, не влезает"
              },
              {
                "code": "Т3",
                "label": "Окна налезают друг на друга или за край экрана"
              },
              {
                "code": "Т4",
                "label": "Непонятно написано"
              },
              {
                "code": "Т5",
                "label": "Не переведено, английский текст"
              },
              {
                "code": "Т6",
                "label": "Картинка, значок, портрет"
              },
              {
                "code": "Т0",
                "label": "Другое"
              }
            ]
          }
        }
      }
    ]
  },
  {
    "step": 3,
    "title": "Где это в игре?",
    "hint": "Выберите раздел, потом уточните. Не знаете — «Другое / не знаю».",
    "fields": [
      {
        "id": "area",
        "question": "Раздел",
        "answer": "one",
        "required": true,
        "required_note": "у «Идеи» — по желанию",
        "required_except": {
          "type": [
            "idea"
          ]
        },
        "show_if": null,
        "options": [
          {
            "code": "З",
            "label": "Запуск, меню, сохранения"
          },
          {
            "code": "В",
            "label": "Волны и бой"
          },
          {
            "code": "Б",
            "label": "Боссы и финал"
          },
          {
            "code": "А",
            "label": "Армия и награды"
          },
          {
            "code": "С",
            "label": "Город и постройки"
          },
          {
            "code": "Г",
            "label": "Герой"
          },
          {
            "code": "Н",
            "label": "Некрополис"
          },
          {
            "code": "И",
            "label": "Экран, управление, звук"
          },
          {
            "code": "Ц",
            "label": "Сложность в целом"
          },
          {
            "code": "Д",
            "label": "Другое / не знаю",
            "place_code": "Д0"
          }
        ]
      },
      {
        "id": "sub",
        "question": "Уточните",
        "answer": "one",
        "required": true,
        "show_if": {
          "area": [
            "З",
            "В",
            "Б",
            "А",
            "С",
            "Г",
            "Н",
            "И",
            "Ц"
          ]
        },
        "options_by": "area",
        "variants": {
          "З": {
            "options": [
              {
                "code": "З1",
                "label": "Первый запуск, полный экран"
              },
              {
                "code": "З2",
                "label": "Главное меню, выбор города и героя"
              },
              {
                "code": "З3",
                "label": "Сохранение и загрузка"
              },
              {
                "code": "З4",
                "label": "«Продолжить», автосохранение"
              },
              {
                "code": "З0",
                "label": "Другое"
              }
            ]
          },
          "В": {
            "options": [
              {
                "code": "В1",
                "label": "Враги не выходят, волна не началась"
              },
              {
                "code": "В2",
                "label": "Враги стоят у ворот или стен, бой не кончается"
              },
              {
                "code": "В3",
                "label": "Долгие паузы в бою"
              },
              {
                "code": "В4",
                "label": "Стены, ворота, башни"
              },
              {
                "code": "В5",
                "label": "Баллиста и палатка"
              },
              {
                "code": "В6",
                "label": "Мины"
              },
              {
                "code": "В7",
                "label": "Быстрый бой (Q), автобой"
              },
              {
                "code": "В8",
                "label": "Вражеский герой, катапульта"
              },
              {
                "code": "В9",
                "label": "Особые волны: орды, великаны"
              },
              {
                "code": "В0",
                "label": "Другое"
              }
            ]
          },
          "Б": {
            "options": [
              {
                "code": "Б1",
                "label": "Умения босса"
              },
              {
                "code": "Б2",
                "label": "Призванные существа и свита"
              },
              {
                "code": "Б3",
                "label": "Удар героя по боссу"
              },
              {
                "code": "Б4",
                "label": "Босс не умирает, победу не дали"
              },
              {
                "code": "Б5",
                "label": "Камень души, Заклинатель душ"
              },
              {
                "code": "Б6",
                "label": "Финал «три дракона»"
              },
              {
                "code": "Б0",
                "label": "Другое"
              }
            ]
          },
          "А": {
            "options": [
              {
                "code": "А1",
                "label": "Нет награды после победы"
              },
              {
                "code": "А2",
                "label": "Пропал или не пришёл отряд пополнения"
              },
              {
                "code": "А3",
                "label": "Выбор из трёх отрядов"
              },
              {
                "code": "А4",
                "label": "Сундук, трофей вражеского героя"
              },
              {
                "code": "А5",
                "label": "Найм и прирост существ"
              },
              {
                "code": "А0",
                "label": "Другое"
              }
            ]
          },
          "С": {
            "options": [
              {
                "code": "С1",
                "label": "Кузница (баллиста)"
              },
              {
                "code": "С2",
                "label": "Склад (артефакты)"
              },
              {
                "code": "С3",
                "label": "Дом старейшин … Капитолий"
              },
              {
                "code": "С4",
                "label": "Заём и Коллектор"
              },
              {
                "code": "С5",
                "label": "Осадный инженер"
              },
              {
                "code": "С6",
                "label": "Гильдия разведчиков, диверсия"
              },
              {
                "code": "С7",
                "label": "Гильдия магов"
              },
              {
                "code": "С8",
                "label": "Таверна: Астролог, Плотник, Ментор"
              },
              {
                "code": "С9",
                "label": "Строительство, цены зданий"
              },
              {
                "code": "С0",
                "label": "Другое"
              }
            ]
          },
          "Г": {
            "options": [
              {
                "code": "Г1",
                "label": "Навыки и умения"
              },
              {
                "code": "Г2",
                "label": "Заклинания героя"
              },
              {
                "code": "Г3",
                "label": "Артефакт"
              },
              {
                "code": "Г4",
                "label": "Комплект артефактов"
              },
              {
                "code": "Г5",
                "label": "Уровни, опыт, колесо навыков"
              },
              {
                "code": "Г6",
                "label": "Мана, боевой дух, удача"
              },
              {
                "code": "Г7",
                "label": "Выбор героя, стартовая армия"
              },
              {
                "code": "Г0",
                "label": "Другое"
              }
            ]
          },
          "Н": {
            "options": [
              {
                "code": "Н1",
                "label": "Подъём нежити после боя"
              },
              {
                "code": "Н2",
                "label": "Тёмная энергия"
              },
              {
                "code": "Н3",
                "label": "Костяной столп"
              },
              {
                "code": "Н4",
                "label": "Герои-некроманты"
              },
              {
                "code": "Н0",
                "label": "Другое"
              }
            ]
          },
          "И": {
            "options": [
              {
                "code": "И1",
                "label": "Размер экрана, разрешение, окно"
              },
              {
                "code": "И2",
                "label": "Окно не закрывается, кнопка не жмётся"
              },
              {
                "code": "И3",
                "label": "Клавиши, управление"
              },
              {
                "code": "И4",
                "label": "Звук и музыка"
              },
              {
                "code": "И5",
                "label": "Справка (книга у мини-карты)"
              },
              {
                "code": "И0",
                "label": "Другое"
              }
            ]
          },
          "Ц": {
            "options": [
              {
                "code": "Ц1",
                "label": "Первые дни (волны 1–6)"
              },
              {
                "code": "Ц2",
                "label": "Первые боссы (волны 7–42)"
              },
              {
                "code": "Ц3",
                "label": "После финала (50+)"
              },
              {
                "code": "Ц4",
                "label": "Разница «Нормально» и «Тяжело»"
              },
              {
                "code": "Ц5",
                "label": "Золото и ресурсы"
              },
              {
                "code": "Ц0",
                "label": "Другое"
              }
            ]
          }
        }
      },
      {
        "id": "boss",
        "question": "Какой босс?",
        "answer": "one",
        "required": false,
        "show_if": {
          "area": [
            "Б"
          ]
        },
        "options": [
          {
            "code": "",
            "label": "Повелитель чертей"
          },
          {
            "code": "",
            "label": "Гоблин-шаман"
          },
          {
            "code": "",
            "label": "Пещерный владыка"
          },
          {
            "code": "",
            "label": "Банши"
          },
          {
            "code": "",
            "label": "Король мёртвых"
          },
          {
            "code": "",
            "label": "Султан джиннов"
          },
          {
            "code": "",
            "label": "Древний энт"
          },
          {
            "code": "",
            "label": "Водный элементаль"
          },
          {
            "code": "",
            "label": "Три дракона"
          },
          {
            "code": "",
            "label": "Не знаю"
          }
        ]
      }
    ]
  },
  {
    "step": 4,
    "title": "Обстоятельства",
    "fields": [
      {
        "id": "version",
        "question": "Версия мода",
        "note": "внизу слева в главном меню",
        "answer": "text",
        "required": false,
        "show_if": null,
        "placeholder": "v0.1"
      },
      {
        "id": "wave",
        "question": "Волна",
        "note": "«Начинается волна N»",
        "answer": "number",
        "required": false,
        "min": 1,
        "max": 999,
        "placeholder": "№",
        "show_if": null
      },
      {
        "id": "wave_approx",
        "question": "примерно",
        "answer": "checkbox",
        "required": false,
        "show_if": null,
        "note": "галочка рядом с полем «Волна»"
      },
      {
        "id": "hero",
        "question": "Герой",
        "note": "по желанию",
        "answer": "text",
        "required": false,
        "placeholder": "например, Дугал",
        "show_if": null
      },
      {
        "id": "city",
        "question": "Город",
        "answer": "one",
        "required": false,
        "show_if": null,
        "options": [
          {
            "code": "",
            "label": "Орден порядка",
            "tag": "Орден"
          },
          {
            "code": "",
            "label": "Некрополис",
            "tag": "Некрополис"
          },
          {
            "code": "",
            "label": "Не важно",
            "tag": ""
          }
        ]
      },
      {
        "id": "diff",
        "question": "Сложность",
        "answer": "one",
        "required": false,
        "show_if": null,
        "options": [
          {
            "code": "",
            "label": "Нормально",
            "tag": "Нормально"
          },
          {
            "code": "",
            "label": "Тяжело",
            "tag": "Тяжело"
          },
          {
            "code": "",
            "label": "Не важно",
            "tag": ""
          }
        ]
      },
      {
        "id": "save",
        "question": "Какая игра?",
        "answer": "one",
        "required": true,
        "show_if": {
          "type": [
            "bug"
          ]
        },
        "options": [
          {
            "value": "new",
            "code": "",
            "label": "Новая игра на этой версии"
          },
          {
            "value": "same",
            "code": "",
            "label": "Сохранение с этой версии"
          },
          {
            "value": "old",
            "code": "",
            "label": "Сохранение с прошлой версии",
            "hint": "Старое сохранение продолжает игру по правилам той версии, на которой она начата: часть исправлений в нём не действует. Если можете, проверьте, повторяется ли то же самое в новой игре."
          }
        ]
      },
      {
        "id": "rep",
        "question": "Повторяется?",
        "answer": "one",
        "required": false,
        "show_if": {
          "type": [
            "bug"
          ]
        },
        "options": [
          {
            "code": "",
            "label": "Каждый раз"
          },
          {
            "code": "",
            "label": "Иногда"
          },
          {
            "code": "",
            "label": "Один раз"
          },
          {
            "code": "",
            "label": "Не пробовал повторить"
          }
        ]
      },
      {
        "id": "imp",
        "question": "Насколько мешает?",
        "answer": "one",
        "required": false,
        "show_if": {
          "type": [
            "bug"
          ]
        },
        "options": [
          {
            "code": "",
            "label": "Играть дальше нельзя"
          },
          {
            "code": "",
            "label": "Мешает, но играть можно"
          },
          {
            "code": "",
            "label": "Мелочь"
          }
        ]
      }
    ]
  },
  {
    "step": 5,
    "title": "Своими словами",
    "hint": "Коротко, по одной-две фразы. Названия — как в игре.",
    "fields": [
      {
        "id": "bug_did",
        "question": "Что вы делали",
        "out": "Что вы делали",
        "answer": "longtext",
        "required": false,
        "show_if": {
          "type": [
            "bug"
          ]
        },
        "placeholder": "Нажал «Конец хода» на 23-й волне"
      },
      {
        "id": "bug_what",
        "question": "Что случилось",
        "out": "Что случилось",
        "answer": "longtext",
        "required": true,
        "show_if": {
          "type": [
            "bug"
          ]
        },
        "placeholder": "Бой начался, через минуту игра закрылась"
      },
      {
        "id": "bug_expect",
        "question": "Чего ждали",
        "out": "Чего ждали",
        "answer": "longtext",
        "required": false,
        "show_if": {
          "type": [
            "bug"
          ]
        },
        "placeholder": "Обычного боя"
      },
      {
        "id": "bal_what",
        "question": "Что именно и почему",
        "out": "Что именно и почему",
        "answer": "longtext",
        "required": true,
        "show_if": {
          "type": [
            "balance"
          ]
        },
        "placeholder": "«Кольцо …» сильнее всех, беру его всегда"
      },
      {
        "id": "bal_fix",
        "question": "Как бы поправили (по желанию)",
        "out": "Как бы поправили",
        "answer": "longtext",
        "required": false,
        "show_if": {
          "type": [
            "balance"
          ]
        },
        "placeholder": ""
      },
      {
        "id": "idea_what",
        "question": "Идея",
        "out": "Идея",
        "answer": "longtext",
        "required": true,
        "show_if": {
          "type": [
            "idea"
          ]
        },
        "placeholder": "Что добавить или изменить?"
      },
      {
        "id": "idea_why",
        "question": "Что она даст игре (по желанию)",
        "out": "Что она даст игре",
        "answer": "longtext",
        "required": false,
        "show_if": {
          "type": [
            "idea"
          ]
        },
        "placeholder": "Как это повлияет на оборону замка?"
      },
      {
        "id": "text_where",
        "question": "Где это (окно, кнопка, карточка)",
        "out": "Где это",
        "answer": "longtext",
        "required": true,
        "show_if": {
          "type": [
            "text"
          ]
        },
        "placeholder": "Склад, описание «Кольца …»"
      },
      {
        "id": "text_fix",
        "question": "Что написано и как правильно",
        "out": "Что написано и как правильно",
        "answer": "longtext",
        "required": false,
        "show_if": {
          "type": [
            "text"
          ]
        },
        "placeholder": ""
      }
    ]
  },
  {
    "step": 6,
    "title": "Что приложите",
    "note": "по желанию, но очень помогает",
    "show_if": {
      "type": [
        "bug",
        "balance",
        "text"
      ]
    },
    "fields": [
      {
        "id": "att_shot",
        "question": "Скриншот",
        "out": "скриншот",
        "answer": "checkbox",
        "required": false,
        "show_if": {
          "type": [
            "bug",
            "balance",
            "text"
          ]
        },
        "help": "В оконном режиме нажмите Win + Shift + S и выделите нужную область. Клавиша PrintScreen в игре сохраняет снимок в папку screenshots внутри папки игры."
      },
      {
        "id": "att_save",
        "question": "Сохранение",
        "out": "сохранение",
        "answer": "checkbox",
        "required": false,
        "show_if": {
          "type": [
            "bug",
            "balance",
            "text"
          ]
        },
        "help": "<папка игры>\\UniverseTeam\\Universe Mod\\Profiles\\<имя профиля>\\Saves\\ — файлы save_N.sav, возьмите самый свежий по дате (обычно это автосохранение перед ошибкой). Перед отправкой проверьте, что готовы поделиться именем игрового профиля."
      },
      {
        "id": "att_crash",
        "question": "Сведения о вылете (три строки)",
        "out": "сведения о вылете",
        "answer": "checkbox",
        "required": false,
        "show_if": {
          "type": [
            "bug"
          ]
        },
        "auto": {
          "check_when": {
            "kind": [
              "О1"
            ]
          },
          "rule": "При выборе О1 страница сама ставит галочку и раскрывает подсказку. Если галочку поставила страница, при выборе другого варианта она снимается; если игрок поставил или снял её сам — страница её больше не трогает."
        },
        "help": "1) Нажмите Win + R, введите perfmon /rel, Enter — откроется «Монитор стабильности системы». 2) Найдите красный крестик в день вылета, внизу строку H5_Game_TD.exe — «Просмотр технических сведений». 3) Перепишите сюда только три строки.",
        "warning": "Остальное из того окна не копируйте: в путях к файлам там бывает имя вашей учётной записи Windows."
      },
      {
        "id": "crash_module",
        "question": "Имя модуля с ошибкой",
        "answer": "text",
        "required": false,
        "show_if": {
          "att_crash": [
            true
          ]
        }
      },
      {
        "id": "crash_code",
        "question": "Код исключения",
        "answer": "text",
        "required": false,
        "show_if": {
          "att_crash": [
            true
          ]
        }
      },
      {
        "id": "crash_offset",
        "question": "Смещение исключения",
        "answer": "text",
        "required": false,
        "show_if": {
          "att_crash": [
            true
          ]
        }
      }
    ]
  },
  {
    "step": 7,
    "title": "Как с вами связаться",
    "note": "по желанию",
    "fields": [
      {
        "id": "contact",
        "question": "Как с вами связаться",
        "answer": "text",
        "required": false,
        "show_if": null,
        "hint": "Ник в Telegram, Discord или на форуме — если вы не против уточняющего вопроса.",
        "placeholder": "например, @nickname"
      }
    ]
  }
];
