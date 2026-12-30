export type Reservation = {
  id: number;
  name: string;
  date: Date;
  time: string;
  guests: number;
  phone: string;
  status: string;
};

export type ReservationSortField =
  | "date"
  | "name"
  | "phone"
  | "time"
  | "guests"
  | "status"
  | "updatedAt";

export type ReservationSortOrder = "asc" | "desc";
