/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Sector {
  id: string;
  title: string;
  englishTitle: string;
  iconName: string;
  description: string;
  subcategories: string[];
  metrics: { label: string; value: string }[];
  color: string; // Tailwinds border/shadow glowing color classes
}

export interface ValueNode {
  title: string;
  description: string;
  iconName: string;
  detail: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "model";
  content: string;
  timestamp: Date;
}

export interface BookingForm {
  name: string;
  email: string;
  phone: string;
  sector: string;
  message: string;
  consultationType: "strategic" | "technical" | "investment" | "general";
  timeSlot: string;
}
