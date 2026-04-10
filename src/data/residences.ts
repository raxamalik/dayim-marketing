export type UnitStatus = "sold" | "available";

export interface Unit {
  id: string;
  type: string;
  number: number;
  floor: string;
  floorLabel: string;
  area: number;
  status: UnitStatus;
  buyer?: string;
  subType?: string; 
  image: string;
}

export interface FloorSection {
  title: string;
  units: Unit[];
}

const project1Images = import.meta.glob<string>("../assets/project-1/*", {
  eager: true,
  import: "default",
});

const imageFor = (fileName: string): string =>
  Object.entries(project1Images).find(([path]) => path.endsWith(`/${fileName}`))?.[1] ?? "";

export const floors: FloorSection[] = [
  {
    title: "Lower Ground Floor",
    units: [
      { id: "lg-1", type: "Shop", number: 1, floor: "Lower Ground", floorLabel: "Lower Ground Floor", area: 202, status: "sold", buyer: "Surriya Parveen", image: imageFor("shop-1.jpg") },
      { id: "lg-2", type: "Shop", number: 2, floor: "Lower Ground", floorLabel: "Lower Ground Floor", area: 202, status: "sold", buyer: "Muhammad Faizan Ansari", image: imageFor("shop-2.jpg") },
      { id: "lg-3", type: "Shop", number: 3, floor: "Lower Ground", floorLabel: "Lower Ground Floor", area: 292, status: "sold", buyer: "Muhammad Afzal - Tasneem Rani", image: imageFor("shop-3.jpg") },
      { id: "lg-4", type: "Shop", number: 4, floor: "Lower Ground", floorLabel: "Lower Ground Floor", area: 315, status: "sold", buyer: "Sahil Yashib", image: imageFor("shop-4.jpg") },
      { id: "lg-5", type: "Shop", number: 5, floor: "Lower Ground", floorLabel: "Lower Ground Floor", area: 309, status: "available", image: imageFor("shop-5.jpg") },
      { id: "lg-6", type: "Shop", number: 6, floor: "Lower Ground", floorLabel: "Lower Ground Floor", area: 360, status: "available", image: imageFor("shop-6.png") },
      { id: "lg-7", type: "Shop", number: 7, floor: "Lower Ground", floorLabel: "Lower Ground Floor", area: 454, status: "sold", buyer: "Usman Liaqat", image: imageFor("shop-7.jpg") },
      { id: "lg-8", type: "Shop", number: 8, floor: "Lower Ground", floorLabel: "Lower Ground Floor", area: 542, status: "available", image: imageFor("shop-8.jpg") },
    ],
  },
  {
    title: "Ground Floor",
    units: [
      { id: "gf-1", type: "Office", number: 1, floor: "Ground", floorLabel: "Ground Floor", area: 683, status: "sold", buyer: "Junaid Akhtar", image: imageFor("office-1.jpg") },
      { id: "gf-2", type: "Office", number: 2, floor: "Ground", floorLabel: "Ground Floor", area: 734, status: "sold", buyer: "Zahir ul Haq", image: imageFor("office-2.jpg") },
      { id: "gf-3", type: "Office", number: 3, floor: "Ground", floorLabel: "Ground Floor", area: 819, status: "sold", buyer: "Muhammad Sadiq", image: imageFor("office-3.jpg") },
    ],
  },
  {
    title: "First Floor",
    units: [
      { id: "ff-1", type: "Shop", number: 1, floor: "1st", floorLabel: "1st Floor", area: 284, status: "sold", buyer: "Zeeshan Yousaf", image: imageFor("ff-shop-1.jpg") },
      { id: "ff-2", type: "Shop", number: 2, floor: "1st", floorLabel: "1st Floor", area: 306, status: "sold", buyer: "Ali Usman", image: imageFor("ff-shop-02.jpg") },
      { id: "ff-3", type: "Shop", number: 3, floor: "1st", floorLabel: "1st Floor", area: 310, status: "sold", buyer: "Faryad Ali", image: imageFor("ff-shop-3.jpg") },
      { id: "ff-4", type: "Shop", number: 4, floor: "1st", floorLabel: "1st Floor", area: 330, status: "sold", buyer: "Gazala Saleem", image: imageFor("ff-shop-4.jpg") },
      { id: "ff-5", type: "Shop", number: 5, floor: "1st", floorLabel: "1st Floor", area: 490, status: "sold", buyer: "Zohaib Ejaz", image: imageFor("ff-shop-5.jpg") },
      { id: "ff-6", type: "Shop", number: 6, floor: "1st", floorLabel: "1st Floor", area: 516, status: "available", image: imageFor("ff-shop-6.jpg") },
      { id: "ff-7", type: "Shop", number: 7, floor: "1st", floorLabel: "1st Floor", area: 631, status: "available", image: imageFor("ff-shop-7.jpg") },
    ],
  },
  {
    title: "Second Floor",
    units: [
      { id: "2f-1", type: "Apartment", number: 1, floor: "2nd", floorLabel: "2nd Floor", area: 625, status: "sold", buyer: "Mujahid Farooqui", subType: "One Bed Deluxe", image: imageFor("Sf-apartment-1.png") },
      { id: "2f-2", type: "Apartment", number: 2, floor: "2nd", floorLabel: "2nd Floor", area: 573, status: "sold", buyer: "Muhammad Sadiq", subType: "One Bed Executive", image: imageFor("Sf-apartment-2.png") },
      { id: "2f-3", type: "Apartment", number: 3, floor: "2nd", floorLabel: "2nd Floor", area: 595, status: "sold", buyer: "Shahbaz Tariq", subType: "One Bed Executive", image: imageFor("Sf-apartment-3.png") },
      { id: "2f-4", type: "Apartment", number: 4, floor: "2nd", floorLabel: "2nd Floor", area: 387, status: "sold", buyer: "Muhammad Sadiq", subType: "Studio Deluxe", image: imageFor("Sf-apartment-4.png") },
      { id: "2f-5", type: "Apartment", number: 5, floor: "2nd", floorLabel: "2nd Floor", area: 410, status: "sold", buyer: "Sohail Asghar", subType: "Studio Deluxe", image: imageFor("Sf-apartment-5.png") },
      { id: "2f-6", type: "Apartment", number: 6, floor: "2nd", floorLabel: "2nd Floor", area: 360, status: "sold", buyer: "Ali Imran", subType: "Studio Executive", image: imageFor("Sf-apartment-6.png") },
    ],
  },
  {
    title: "Third Floor",
    units: [
      { id: "3f-1", type: "Apartment", number: 1, floor: "3rd", floorLabel: "3rd Floor", area: 625, status: "sold", buyer: "Bilal Javed", subType: "One Bed Deluxe", image: imageFor("Tf-apartment-1.png") },
      { id: "3f-2", type: "Apartment", number: 2, floor: "3rd", floorLabel: "3rd Floor", area: 573, status: "sold", buyer: "INAM UL HAQ", subType: "One Bed Executive", image: imageFor("Tf-apartment-2.png") },
      { id: "3f-3", type: "Apartment", number: 3, floor: "3rd", floorLabel: "3rd Floor", area: 595, status: "sold", buyer: "Ahmed Bilal", subType: "One Bed Executive", image: imageFor("Tf-apartment-3.png") },
      { id: "3f-4", type: "Apartment", number: 4, floor: "3rd", floorLabel: "3rd Floor", area: 387, status: "sold", buyer: "Saqib Rafique", subType: "Studio Deluxe", image: imageFor("Tf-apartment-4.png") },
      { id: "3f-5", type: "Apartment", number: 5, floor: "3rd", floorLabel: "3rd Floor", area: 410, status: "sold", buyer: "Bilal Javed", subType: "Studio Deluxe", image: imageFor("Tf-apartment-5.png") },
      { id: "3f-6", type: "Apartment", number: 6, floor: "3rd", floorLabel: "3rd Floor", area: 360, status: "sold", buyer: "Imran Bin Ali", subType: "Studio Executive", image: imageFor("Tf-apartment-6.png") },
    ],
  },
  {
    title: "Fourth Floor",
    units: [
      { id: "4f-1", type: "Apartment", number: 1, floor: "4th", floorLabel: "4th Floor", area: 625, status: "sold", buyer: "Muhammad Anwar Qureshi", subType: "One Bed Deluxe", image: imageFor("Ff-apartment-1.png") },
      { id: "4f-2", type: "Apartment", number: 2, floor: "4th", floorLabel: "4th Floor", area: 573, status: "sold", buyer: "Nouman Anwar", subType: "One Bed Executive", image: imageFor("Ff-apartment-2.png") },
      { id: "4f-3", type: "Apartment", number: 3, floor: "4th", floorLabel: "4th Floor", area: 595, status: "sold", buyer: "Muhammad Imran", subType: "One Bed Executive", image: imageFor("Ff-apartment-3.png") },
      { id: "4f-4", type: "Apartment", number: 4, floor: "4th", floorLabel: "4th Floor", area: 387, status: "sold", buyer: "Yasmeen Haroon", subType: "Studio Deluxe", image: imageFor("Ff-apartment-4.png") },
      { id: "4f-5", type: "Apartment", number: 5, floor: "4th", floorLabel: "4th Floor", area: 410, status: "sold", buyer: "Daud Latif Bhatti", subType: "Studio Deluxe", image: imageFor("Ff-apartment-5.png") },
      { id: "4f-6", type: "Apartment", number: 6, floor: "4th", floorLabel: "4th Floor", area: 360, status: "sold", buyer: "Amir Saeed", subType: "Studio Executive", image: imageFor("Ff-apartment-6.png") },
    ],
  },
  {
    title: "Fifth Floor",
    units: [
      { id: "5f-1", type: "Apartment", number: 1, floor: "5th", floorLabel: "5th Floor", area: 595, status: "available", subType: "One Bed Executive", image: imageFor("Fifthf-apartment-1.png") },
      { id: "5f-2", type: "Apartment", number: 2, floor: "5th", floorLabel: "5th Floor", area: 625, status: "sold", buyer: "Adeel Ayub", subType: "One Bed Deluxe", image: imageFor("Fifthf-apartment-2.png") },
      { id: "5f-3", type: "Apartment", number: 3, floor: "5th", floorLabel: "5th Floor", area: 573, status: "sold", buyer: "Saima Shahzadi", subType: "One Bed Executive", image: imageFor("Fifthf-apartment-3.png") },
      { id: "5f-4", type: "Apartment", number: 4, floor: "5th", floorLabel: "5th Floor", area: 410, status: "sold", buyer: "Muhammad Altaf", subType: "Studio Deluxe", image: imageFor("Fifthf-apartment-4.png") },
      { id: "5f-5", type: "Apartment", number: 5, floor: "5th", floorLabel: "5th Floor", area: 360, status: "sold", buyer: "Faisal Shahid", subType: "Studio Executive", image: imageFor("Fifthf-apartment-5.png") },
      { id: "5f-6", type: "Apartment", number: 6, floor: "5th", floorLabel: "5th Floor", area: 387, status: "sold", buyer: "Adv Muhammad Yousuf", subType: "Studio Deluxe", image: imageFor("Fifthf-apartment-6.png") },
    ],
  },
  {
    title: "Sixth Floor",
    units: [
      { id: "6f-1", type: "Apartment", number: 1, floor: "6th", floorLabel: "6th Floor", area: 595, status: "sold", buyer: "Muhammad Zaheer", subType: "One Bed Executive", image: imageFor("Fifthf-apartment-1.png") },
      { id: "6f-2", type: "Apartment", number: 2, floor: "6th", floorLabel: "6th Floor", area: 625, status: "sold", buyer: "Kashif Iqbal", subType: "One Bed Deluxe", image: imageFor("Fifthf-apartment-2.png") },
      { id: "6f-3", type: "Apartment", number: 3, floor: "6th", floorLabel: "6th Floor", area: 573, status: "sold", buyer: "RAO SHAHRUKH", subType: "One Bed Executive", image: imageFor("Fifthf-apartment-3.png") },
      { id: "6f-4", type: "Apartment", number: 4, floor: "6th", floorLabel: "6th Floor", area: 410, status: "sold", buyer: "Kashif Iqbal", subType: "Studio Deluxe", image: imageFor("Fifthf-apartment-4.png") },
      { id: "6f-5", type: "Apartment", number: 5, floor: "6th", floorLabel: "6th Floor", area: 360, status: "sold", buyer: "Muhammad Maisam", subType: "Studio Executive", image: imageFor("Fifthf-apartment-5.png") },
      { id: "6f-6", type: "Apartment", number: 6, floor: "6th", floorLabel: "6th Floor", area: 387, status: "sold", buyer: "Rashid Ali", subType: "Studio Deluxe", image: imageFor("Fifthf-apartment-6.png") },
    ],
  },
];
