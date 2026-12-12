# Sayt Studio — qabul qilingan qarorlar

Ekranlar orasidagi ziddiyatlar bitta mahsulotga keltirildi. Manba: dizayn rasmlari, `architecture.md`, egasi tasdig'i (2026-12-12).

| Mavzu | Qaror |
|---|---|
| Asosiy rang | `#0060FF`. Hover `#0050D6`, bosilgan `#0044B8`, och fon `#E8F1FF`. |
| Logo | 01–79 dagi yumaloq ko'k kvadrat va oq geometrik «S». Qog'oz samolyot ishlatilmaydi, super-admin ham shu belgi. |
| Tarif nomlari | Start / Biznes / Pro. |
| Narxlar | Start 89 000, Biznes 720 000, Pro 1 490 000 so'm/oy. Yillik −20%. Bu raqamlar 88–89 (eng to'liq billing) bilan mos. 29-ekrandagi 199 000 shu yagona narxga almashtirildi. |
| Platforma tushumi | Oylik tushum 28 450 000, MRR 27 600 000, ARPU 222 656 (83 va 88). 96/103 dagi 72,4 mln shu raqamga birlashtirildi, chunki ARPU bilan hisob-kitob 28 mln atrofida chiqadi. |
| Obuna yangilanishi | 10.01.2027. |
| DNS | A `@` `76.76.21.21`, CNAME `www` → `cname.saytstudio.uz` (24-ekran). |
| Yordamchi | 46–51 dagi ayol maslahatchi ohangi. Ovoz rejimi simulyatsiya: bosib turish, transkript maydoni, tasdiq. |
| Muharrir qobig'i | 34–49 (ikonka panel + sahifa tuzilmasi + o'ng Kontent/Dizayn). 12–30 dagi matnli chap menyu klassik qobiq sifatida saqlangan, chunki o'sha rasmlar shunday. |
| Kabinet menyusi | 09: Saytlarim, Buyurtmalar, Mijozlar, Analitika, Tarif, Sozlamalar, Yordam. |
| Super-admin menyusi | SA00 dagi 15 band. 83-rasmdagi 8 band ishlatilmadi. Badge qizil kontur. |
| Rollar (do'kon) | Egasi binafsha, Menejer ko'k, Operator yashil (30-ekran). |
| Til | O'zbek lotin. Inter. Lucide. |
| Yo'q rasmlar | 11 yo'q — asosiy muharrir 13 va 34 asosida. 14 — 13 ning nusxasi, ranglar paneli prompt bo'yicha. |

Ma'lumot qatlami `src/lib/data`: turlar, seed va klient store. Keyinroq Supabase repozitoriyasi shu turlar ustiga qo'yiladi.
