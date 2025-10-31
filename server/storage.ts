import { 
  type Contact, 
  type InsertContact,
  type Story,
  type InsertStory,
  type Volunteer,
  type InsertVolunteer
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Contacts
  createContact(contact: InsertContact): Promise<Contact>;
  getContacts(): Promise<Contact[]>;
  
  // Stories
  createStory(story: InsertStory): Promise<Story>;
  getStories(): Promise<Story[]>;
  getStory(id: string): Promise<Story | undefined>;
  
  // Volunteers
  createVolunteer(volunteer: InsertVolunteer): Promise<Volunteer>;
  getVolunteers(): Promise<Volunteer[]>;
  getVolunteer(id: string): Promise<Volunteer | undefined>;
}

export class MemStorage implements IStorage {
  private contacts: Map<string, Contact>;
  private stories: Map<string, Story>;
  private volunteers: Map<string, Volunteer>;

  constructor() {
    this.contacts = new Map();
    this.stories = new Map();
    this.volunteers = new Map();
    this.seedInitialData();
  }

  private async seedInitialData() {
    // Seed success stories from JSON
    const storiesData = [
      {
        name: "Rajeshwari Patil",
        location: "Sangli District, Maharashtra",
        story: "A 58-year-old farmer who learned to use UPI payments and online banking through SmartConnect. She now manages her farm expenses digitally and receives government subsidies directly into her bank account. She has also started selling her organic produce online.",
        category: "Digital Payments",
        image: null,
        impact: "Saved ₹15,000 in travel costs and broker fees in the first year. Now teaches other women in her village about digital payments."
      },
      {
        name: "Arjun Kamble",
        location: "Pune, Maharashtra",
        story: "A 24-year-old graduate who learned web development skills through free courses linked on SmartConnect. He completed a 6-month online certification and secured a remote job with a Bangalore-based startup.",
        category: "Skill Development",
        image: null,
        impact: "Went from unemployment to earning ₹35,000/month. Now mentors 10 other youth in his community about online job opportunities."
      },
      {
        name: "Savita Deshmukh",
        location: "Nashik District, Maharashtra",
        story: "A widow who received help applying for the Widow Pension Scheme through SmartConnect volunteer assistance. She was unaware of her eligibility and the application process seemed too complex.",
        category: "Government Schemes",
        image: null,
        impact: "Now receives ₹600/month pension. Also enrolled her granddaughter in a scholarship program through the portal."
      },
      {
        name: "Mahesh Pawar",
        location: "Ahmednagar, Maharashtra",
        story: "A 45-year-old auto-rickshaw driver who avoided a ₹50,000 fraud attempt after learning about common UPI scams through SmartConnect's finance safety tutorials. He recognized the fake customer care call immediately.",
        category: "Financial Safety",
        image: null,
        impact: "Protected his life savings. Now actively shares fraud prevention tips with his fellow auto drivers at the stand."
      },
      {
        name: "Priya Shinde",
        location: "Mumbai, Maharashtra",
        story: "A 32-year-old homemaker who started her own tailoring business after learning about Mudra loans through SmartConnect. She applied online with volunteer support and received ₹2 lakh loan to buy sewing machines.",
        category: "Business & Entrepreneurship",
        image: null,
        impact: "Built a successful business with 5 employees. Monthly income increased from ₹8,000 to ₹45,000."
      },
      {
        name: "Ganesh Bhosale",
        location: "Kolhapur District, Maharashtra",
        story: "A 67-year-old senior citizen who learned to video call his children abroad using smartphone tutorials on SmartConnect. He also now books his own medical appointments online and orders medicines through apps.",
        category: "Digital Literacy",
        image: null,
        impact: "Improved quality of life and independence. Reduced dependency on others for basic digital tasks. Regular video calls with family abroad."
      }
    ];

    for (const storyData of storiesData) {
      await this.createStory(storyData);
    }
  }

  // Contacts
  async createContact(insertContact: InsertContact): Promise<Contact> {
    const id = randomUUID();
    const contact: Contact = {
      ...insertContact,
      volunteerType: insertContact.volunteerType ?? null,
      id,
      createdAt: new Date(),
    };
    this.contacts.set(id, contact);
    return contact;
  }

  async getContacts(): Promise<Contact[]> {
    return Array.from(this.contacts.values()).sort((a, b) => 
      b.createdAt.getTime() - a.createdAt.getTime()
    );
  }

  // Stories
  async createStory(insertStory: InsertStory): Promise<Story> {
    const id = randomUUID();
    const story: Story = {
      ...insertStory,
      image: insertStory.image ?? null,
      id,
      createdAt: new Date(),
    };
    this.stories.set(id, story);
    return story;
  }

  async getStories(): Promise<Story[]> {
    return Array.from(this.stories.values()).sort((a, b) => 
      b.createdAt.getTime() - a.createdAt.getTime()
    );
  }

  async getStory(id: string): Promise<Story | undefined> {
    return this.stories.get(id);
  }

  // Volunteers
  async createVolunteer(insertVolunteer: InsertVolunteer): Promise<Volunteer> {
    const id = randomUUID();
    const volunteer: Volunteer = {
      ...insertVolunteer,
      message: insertVolunteer.message ?? null,
      id,
      createdAt: new Date(),
    };
    this.volunteers.set(id, volunteer);
    return volunteer;
  }

  async getVolunteers(): Promise<Volunteer[]> {
    return Array.from(this.volunteers.values()).sort((a, b) => 
      b.createdAt.getTime() - a.createdAt.getTime()
    );
  }

  async getVolunteer(id: string): Promise<Volunteer | undefined> {
    return this.volunteers.get(id);
  }
}

export const storage = new MemStorage();
