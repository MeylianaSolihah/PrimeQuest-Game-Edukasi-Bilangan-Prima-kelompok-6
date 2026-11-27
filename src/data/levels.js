export const levels = [
  {
    id: 1, title: "Gerbang Bilangan", place: "Desa Numeria", icon: "🚪",
    topic: "Bilangan prima dan komposit",
    lesson: "Bilangan prima adalah bilangan bulat lebih dari 1 yang memiliki tepat dua faktor positif, yaitu 1 dan dirinya sendiri. Bilangan komposit memiliki lebih dari dua faktor. Angka 1 bukan prima dan bukan komposit.",
    mission: "Pilih satu-satunya bilangan prima dari pilihan berikut.",
    type: "choice", question: "Manakah bilangan prima?", options: ["9", "11", "15", "21"], answer: "11",
    explanation: "11 hanya dapat dibagi tepat oleh 1 dan 11. Bilangan lainnya memiliki faktor selain 1 dan dirinya sendiri."
  },
  {
    id: 2, title: "Hutan Faktor", place: "Rimba Pembagi", icon: "🌳",
    topic: "Faktor suatu bilangan",
    lesson: "Faktor dari suatu bilangan adalah bilangan yang membagi habis bilangan tersebut. Contohnya, faktor dari 12 adalah 1, 2, 3, 4, 6, dan 12.",
    mission: "Pilih semua faktor dari 18.",
    type: "multi", question: "Manakah yang merupakan faktor dari 18?", options: ["2", "3", "4", "6", "9", "12"], answer: ["2", "3", "6", "9"],
    explanation: "18 habis dibagi 2, 3, 6, dan 9. Angka 4 dan 12 bukan faktor 18."
  },
  {
    id: 3, title: "Labirin Prima", place: "Lorong Eratosthenes", icon: "🧩",
    topic: "Saringan Eratosthenes",
    lesson: "Saringan Eratosthenes menemukan bilangan prima dengan mencoret 1, lalu mencoret kelipatan bilangan prima secara berurutan. Bilangan yang tidak tercoret (selain 1) adalah bilangan prima.",
    mission: "Pilih semua bilangan prima dari 1 sampai 20.",
    type: "multi", question: "Pilih bilangan prima berikut.", options: ["1", "2", "3", "4", "5", "7", "9", "11", "13", "15", "17", "19"], answer: ["2", "3", "5", "7", "11", "13", "17", "19"],
    explanation: "Bilangan prima dari 1 sampai 20 adalah 2, 3, 5, 7, 11, 13, 17, dan 19. Angka 1 tidak termasuk bilangan prima."
  },
  {
    id: 4, title: "Kuil Faktorisasi", place: "Kuil Kuno", icon: "🏛️",
    topic: "Faktorisasi prima",
    lesson: "Faktorisasi prima adalah menyatakan suatu bilangan sebagai perkalian bilangan-bilangan prima. Contohnya, 36 = 2 × 2 × 3 × 3 = 2² × 3².",
    mission: "Tentukan faktorisasi prima dari 60.",
    type: "choice", question: "Manakah faktorisasi prima yang benar untuk 60?", options: ["2 × 3 × 10", "2² × 3 × 5", "2 × 5²", "3 × 4 × 5"], answer: "2² × 3 × 5",
    explanation: "60 = 2 × 2 × 3 × 5 = 2² × 3 × 5. Semua faktor pada bentuk akhir harus bilangan prima."
  },
  {
    id: 5, title: "Ujian Penjaga Prima", place: "Benteng Bilangan", icon: "🛡️",
    topic: "Uji primalitas sederhana",
    lesson: "Untuk memeriksa apakah n merupakan bilangan prima, cukup uji pembagi prima yang tidak melebihi akar kuadrat n. Jika tidak ada yang membagi habis, n adalah prima.",
    mission: "Gunakan pemahamanmu untuk menentukan status bilangan.",
    type: "choice", question: "Apakah 29 merupakan bilangan prima?", options: ["Ya, prima", "Tidak, komposit"], answer: "Ya, prima",
    explanation: "Akar 29 kurang dari 6. Uji pembagi prima 2, 3, dan 5: tidak satu pun membagi 29 habis. Jadi 29 prima."
  },
  {
    id: 6, title: "Misi Terakhir", place: "Kastel Pengetahuan", icon: "🏆",
    topic: "Tantangan gabungan",
    lesson: "Ini adalah misi akhir. Gunakan seluruh pengetahuanmu tentang bilangan prima, faktor, dan faktorisasi prima.",
    mission: "Selesaikan tantangan terakhir untuk menamatkan petualangan.",
    type: "choice", question: "Faktorisasi prima dari 84 adalah …", options: ["2 × 3 × 14", "2² × 3 × 7", "2 × 6 × 7", "3 × 4 × 7"], answer: "2² × 3 × 7",
    explanation: "84 = 2 × 2 × 3 × 7 = 2² × 3 × 7."
  }
];