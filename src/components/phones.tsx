"use client";

import type { ReactNode } from "react";
import { AddCategory, AddPlace, AddVariant, BusinessPhone, DesignSheet, DragHint, EditorPhone, HeroSheet, HomeNotes, HomeScroll, HomeTop, ImageSheet, LoginCode, LoginName, LoginWelcome, NichePhone, SectionsSheet, TemplatePhone } from "./phones-start";
import { BulkProducts, CameraPhone, ColorWheel, ColorsPhone, CustomerProfile, CustomersPhone, DomainPhone, FontPhone, NoteSheet, OrderDetail, OrderStatusSheet, OrdersList, ProductInfoPhone, ProductSizesPhone, ProductsPhone, PublishPhone, SourcesPhone, StatsPhone, SuccessPhone, SwipeProduct, TopProducts } from "./phones-shop";
import { BillingPhone, BuildingPhone, ConfirmSheet, EmptyProducts, HelpPhone, MediaPhone, MorePhone, NotifyPhone, OfflinePhone, PageSettingsPhone, PagesPhone, PreviewPhone, ProfilePhone, PublicHomePhone, PublicPricingPhone, PublicTemplatesPhone, SettingsRows, SiteListPhone, TeamPhone, VoiceAction, VoiceListen } from "./phones-brand";
import { AboutSheet, ActionsSheet, ContactSheet, DragState, FaqSheet, FeaturesSheet, FooterSheet, GallerySheet, HeaderSheet, HiddenState, IconPicker, LinkPicker, ProductsSectionSheet, PromoSheet, TouchStates } from "./phones-edit";
import { DidntHear, Editor31, Lock32, MicPermission, Order32, Orders32, PromoForm81, PromoShare81, Promos81, Sections31, Text31, Voice50a, Voice50b, Voice50c, VoiceConfirmPhone, VoiceDone, VoicePhone, VoiceProductPhone } from "./phones-voice";

export { extraCaption } from "./phones-edit";

/** Screen height of each board, in CSS pixels of a 390 px wide phone. */
export const boardHeight: Record<string, number> = { "31": 825, "32": 825, "50": 825, "60": 858, "68": 871, "69": 826, "70": 826, "71": 826, "72": 871, "73": 871, "74": 858, "75": 766, "76": 826, "77": 871, "78": 871, "81": 858 };

export const phoneMap: Record<string, Record<string, (props: { dim?: boolean }) => ReactNode>> = {
  "52": { "1": LoginWelcome, "2": LoginCode, "3": LoginName },
  "53": { "1": NichePhone, "2": BusinessPhone, "3": TemplatePhone },
  "54": { "1": HomeTop, "2": HomeScroll, "3": HomeNotes },
  "55": { "1": EditorPhone, "2": SectionsSheet, "3": DragHint },
  "56": { "1": HeroSheet, "2": DesignSheet, "3": ImageSheet },
  "57": { "1": AddCategory, "2": AddVariant, "3": AddPlace },
  "58": { "1": ColorsPhone, "2": ColorWheel, "3": FontPhone },
  "59": { "1": ProductsPhone, "2": SwipeProduct, "3": BulkProducts },
  "60": { "1": CameraPhone, "2": ProductInfoPhone, "3": ProductSizesPhone },
  "61": { "1": OrdersList, "2": OrderDetail, "3": OrderStatusSheet },
  "62": { "1": CustomersPhone, "2": CustomerProfile, "3": NoteSheet },
  "63": { "1": StatsPhone, "2": TopProducts, "3": SourcesPhone },
  "64": { "1": PublishPhone, "2": SuccessPhone, "3": DomainPhone },
  "65": { "1": HelpPhone, "2": VoiceListen, "3": VoiceAction },
  "66": { "1": MorePhone, "2": SettingsRows, "3": NotifyPhone },
  "67": { "1": EmptyProducts, "2": ConfirmSheet, "3": OfflinePhone },
  "68": { "1": PublicHomePhone, "2": PublicTemplatesPhone, "3": PublicPricingPhone },
  "31": { "1": Editor31, "2": Sections31, "3": Text31 },
  "32": { "1": Orders32, "2": Order32, "3": Lock32 },
  "50": { "1": Voice50a, "2": Voice50b, "3": Voice50c },
  "69": { "1": SiteListPhone, "2": BuildingPhone, "3": PreviewPhone },
  "70": { "1": PagesPhone, "2": PageSettingsPhone, "3": MediaPhone },
  "72": { "1": HeaderSheet, "2": ProductsSectionSheet, "3": FeaturesSheet },
  "73": { "1": AboutSheet, "2": GallerySheet, "3": FaqSheet },
  "74": { "1": ContactSheet, "2": PromoSheet, "3": FooterSheet },
  "75": { "1": TouchStates, "2": DragState, "3": HiddenState },
  "76": { "1": ActionsSheet, "2": IconPicker, "3": LinkPicker },
  "77": { "1": VoicePhone, "2": VoiceConfirmPhone, "3": VoiceProductPhone },
  "71": { "1": BillingPhone, "2": ProfilePhone, "3": TeamPhone },
  "78": { "1": MicPermission, "2": DidntHear, "3": VoiceDone },
  "81": { "1": Promos81, "2": PromoForm81, "3": PromoShare81 },
};

export const boardCaptions: Record<string, [string, string, string]> = {
  "52": ["1. Xush kelibsiz (kirish)", "2. SMS kodni tasdiqlash", "3. Ism va bildirishnomalar"],
  "53": ["1. Sohani tanlash", "2. Biznes ma’lumotlari", "3. Dizayn va rangni tanlash"],
  "54": ["1. Bosh sahifa (yuqori qism)", "2. Bosh sahifa (davomi)", "3. Bildirishnomalar"],
  "55": ["1. Sayt ko‘rinishi (bo‘lim tanlash)", "2. Bo‘limlar ro‘yxati", "3. Sudrash (tartibini o‘zgartirish)"],
  "31": ["", "", ""],
  "32": ["", "", ""],
  "50": ["", "", ""],
  "56": ["1. Bosh qism (Kontent)", "2. Bosh qism (Dizayn)", "3. Rasmni almashtirish"],
  "57": ["1. Bo‘lim qo‘shish (kategoriyalar)", "2. Aksiya banneri (dizayn tanlash)", "3. Qayerga qo‘yish (joylashuv)"],
  "58": ["1. Ranglar (mavzu tanlash)", "2. O‘z rangingiz (rang tanlash)", "3. Shrift (font tanlash)"],
  "59": ["1. Mahsulotlar ro‘yxati", "2. Surish amallari (tezkor amallar)", "3. Guruhli tanlash (ommaviy amallar)"],
  "60": ["", "", ""],
  "61": ["1. Buyurtmalar ro‘yxati", "2. Buyurtma tafsilotlari", "3. Holatni o‘zgartirish"],
  "62": ["1. Mijozlar ro‘yxati", "2. Mijoz profili", "3. Eslatma qo‘shish"],
  "63": ["1. Umumiy statistika", "2. Eng ko‘p sotilgan", "3. Mijozlar manbasi"],
  "64": ["1. Chop etish – tayyorlash", "2. Sayt chop etildi", "3. O‘z domenini ulash"],
  "65": ["1. Chat va tezkor amallar", "2. Ovozli buyruq", "3. AI taklif va tez harakat"],
  "66": ["1. Yana – Asosiy menyu", "2. Sayt sozlamalari", "3. Bildirishnomalar"],
  "67": ["1. Bo‘sh holat (Empty state)", "2. Tasdiq (Confirm)", "3. Internet yo‘q (Offline)"],
  "68": ["", "", ""],
  "69": ["1. Saytlarim (My sites)", "2. Sayt tayyorlanmoqda (Building)", "3. Ko‘rish rejimi (Preview)"],
  "70": ["1. Sahifalar (Pages)", "2. Sahifa sozlamalari (Page settings)", "3. Rasmlar (Images)"],
  "71": ["1. Tarif va to‘lov (Billing)", "2. Profil (Profile)", "3. Jamoa (Team & Roles)"],
  "72": ["", "", ""],
  "73": ["", "", ""],
  "74": ["", "", ""],
  "75": ["", "", ""],
  "76": ["1. ... (Amallar menyusi)", "2. Ikonka tanlash", "3. Havola tanlash (+ Rang tanlash)"],
  "77": ["", "", ""],
  "78": ["", "", ""],
  "81": ["", "", ""],
};
