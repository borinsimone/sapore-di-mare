// Selezione dalla carta pubblicata dal locale (file luglio 2023).
// [nome, prezzo in euro, descrizione facoltativa]
module.exports = [
  {
    slug: "menu",
    title: "Di mare",
    sections: [
      [
        "Antipasti",
        [
          ["Antipasto misto “Sapore di Mare”", 14],
          ["Polpo con patate", 11, "Olio, aglio e prezzemolo"],
          ["Cocktail di gamberetti", 10],
          [
            "Tris di mare marinato",
            10,
            "Spada, alici, salmone ed erbe aromatiche",
          ],
          ["Insalata di mare calda", 13, "Frutti di mare, olio e aglio"],
        ],
      ],
      [
        "Primi",
        [
          ["Paccheri ai crostacei", 16],
          ["Spaghetti allo scoglio", 14],
          ["Linguine vongole e bottarga", 12],
          ["Risotto ai frutti di mare", 12],
          ["Gnocchi terra e mare", 13, "Gamberi, zucchine e zafferano"],
        ],
      ],
      [
        "Secondi",
        [
          ["Fritto misto di pesce", 16],
          ["Pesce spada alla siciliana", 14],
          ["Zuppa di pesce", 19],
          ["Grigliata mista di pesce", 18],
          ["Branzino o orata alla griglia", 13],
        ],
      ],
    ],
  },
  {
    slug: "terra",
    title: "Di terra",
    sections: [
      [
        "Antipasti",
        [
          ["Affettato di salumi misti", 10],
          [
            "Battuta di Fassona",
            14,
            "Filetto di manzo, cipolla rossa, capperi, acciughe e uovo crudo",
          ],
          ["Chiacchiere fritte con salumi", 12],
          ["Carpaccio di manzo", 10, "Rucola, pomodorini e grana"],
        ],
      ],
      [
        "Primi",
        [
          ["Spaghetti alla carbonara", 10],
          ["Gnocchi alla sorrentina", 10],
          ["Gnocchi gorgonzola e pistacchio", 9],
          ["Pappardelle ai funghi porcini", 12],
          ["Risotto ai porcini", 12],
        ],
      ],
      [
        "Secondi",
        [
          ["Filetto al pepe verde", 20],
          ["Fiorentina di manzo con verdure", 32],
          ["Costata di manzo", 15],
          ["Tagliata di manzo", 14, "Pomodorini, rucola e grana"],
          ["Grigliata mista di carne", 15],
        ],
      ],
    ],
  },
  {
    slug: "pizze",
    title: "Pizze",
    sections: [
      [
        "Le classiche",
        [
          ["Marinara", 5, "Pomodoro, aglio e olio"],
          ["Margherita", 5.5, "Pomodoro e mozzarella"],
          ["Bufala", 7, "Pomodoro e mozzarella di bufala"],
          ["Diavola", 6.5, "Pomodoro, mozzarella e salame piccante"],
          ["Napoli", 6, "Pomodoro, mozzarella, acciughe e origano"],
        ],
      ],
      [
        "Le specialità",
        [
          [
            "Affumicata",
            7.5,
            "Pomodoro, mozzarella, trevisana, scamorza e speck",
          ],
          [
            "Calabrese",
            7,
            "Pomodoro, mozzarella, salame piccante, peperoni e peperoncino",
          ],
          ["Gorgonzola e noci", 7, "Mozzarella, gorgonzola e noci"],
        ],
      ],
      [
        "Dal mare",
        [
          ["Frutti di mare", 9, "Pomodoro, mozzarella e frutti di mare"],
          [
            "Mare e monti",
            8,
            "Pomodoro, mozzarella, funghi porcini e gamberetti",
          ],
          [
            "Calamari e gamberetti fritti",
            9,
            "Pomodoro, mozzarella, calamari e gamberetti",
          ],
        ],
      ],
    ],
  },
  {
    slug: "bevande",
    title: "Bevande",
    sections: [
      [
        "Da bere",
        [
          ["Acqua minerale · 50 cl", 1.5],
          ["Acqua minerale · 1 l", 3],
          ["Bibite in lattina · 33 cl", 3],
        ],
      ],
      [
        "Birre",
        [
          ["Birra in bottiglia · 66 cl", 5],
          ["Chiara piccola alla spina", 3.5],
          ["Chiara media alla spina", 6],
          ["Leffe rossa · 33 cl", 5],
        ],
      ],
      [
        "Vino alla spina",
        [
          ["Bianco · ¼ l", 3],
          ["Rosso · ¼ l", 3],
          ["Rosato · ¼ l", 3],
        ],
      ],
      [
        "Al bar",
        [
          ["Caffè", 1.5],
          ["Caffè corretto", 2],
          ["Caffè decaffeinato", 1.5],
          ["Amari", 4],
        ],
      ],
    ],
  },
];
