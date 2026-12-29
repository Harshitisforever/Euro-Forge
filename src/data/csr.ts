import type { PhotoGalleryImage } from "@/components/ui/PhotoGallery";

const photo = (file: string, alt: string, caption?: string): PhotoGalleryImage => ({ src: `/assets/csr/${file}.jpg`, alt, caption });

export const csr = {
  vanitaPhoto: "/assets/csr/vanita-goswami-muffin.jpg",
  grandparentsPhoto: "/assets/csr/grandparents.jpg",
  animalCare: [
    photo("animals-cooking", "Stirring a large pot of food over a wood fire, with a dog waiting beside it", "Cooking for the animals"),
    photo("animals-feeding-1", "A large group of dogs gathered around a woman carrying a bucket of food", "Feeding time"),
    photo("animals-feeding-2", "Dogs crowding around a woman bringing them food", "Food for street dogs"),
    photo("animals-monkeys", "A troop of monkeys eating on a stone wall below a hill", "Monkeys eating on a hillside"),
  ],
  physiotherapy: [
    photo("physio-treatment", "A physiotherapist treating a seated patient's neck and shoulders", "Treatment at the centre"),
    photo("physio-inauguration", "Invitation to the inauguration of the Ajit Goswami Physiotherapy Centre on 11 August 2025", "Inauguration, August 2025"),
    photo("physio-news", "Hindi newspaper report about the Ajit Goswami Physiotherapy Centre at Geeta Mandir, Urban Estate Phase 1", "The centre in the news"),
  ],
  camps: [
    photo("camp-2013", "A doctor writing notes beside a patient at a free orthopedic camp", "Free orthopedic camp, September 2013"),
    photo("camp-diabetic-2014", "Members of the Gulistan society at a free diabetic camp", "Free diabetic camp, March 2014"),
    photo("camp-orthopedic-2014-1", "A doctor examining a patient's arm at a free orthopedic camp", "Free orthopedic camp, September 2014"),
    photo("camp-orthopedic-2014-2", "A doctor and Gulistan members with a patient at a free orthopedic camp", "Free orthopedic camp, September 2014"),
  ],
  sewing: [
    photo("sewing-1", "Young women working at sewing machines", "Learning to sew"),
    photo("sewing-2", "Gulistan members seated in the sewing room, with finished clothes hanging behind them", "In the sewing room"),
  ],
};
