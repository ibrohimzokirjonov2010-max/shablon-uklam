"use client";

import { PhonePeople } from "@/components/shop-phone";
import { useApp } from "@/lib/data/store";
import { useClinic } from "@/components/clinic-kit";
import { ClinicPatients } from "@/components/clinic-patients";
import { useFood } from "@/components/food-admin";
import { useSalon } from "@/components/salon-admin";
import { SalonGuests } from "@/components/salon-guests";
import { FoodGuests } from "@/components/food-guests";
import { CustomersScreen } from "@/components/studio-sales";
import { useAtir } from "@/components/atir-kit";
import { AtirPeople } from "@/components/atir-people";

function Other() {
  const { own } = useApp();
  const [food, salon] = [useFood(), useSalon()];
  return food ? <FoodGuests /> : salon ? <SalonGuests /> : own ? <><div className="md:hidden"><PhonePeople /></div><div className="dense-ui max-md:hidden"><CustomersScreen /></div></> : <CustomersScreen />;
}

export default function Page() {
  // Klinika egasi kirganda shifokor paneli ochiladi.
  const [atir, clinic] = [useAtir(), useClinic()];
  return atir ? <AtirPeople /> : clinic ? <ClinicPatients /> : <Other />;
}
