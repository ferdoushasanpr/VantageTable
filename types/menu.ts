export type Menuitem = {
  id: number;
  name: string;
  desc: string;
  cat: string;
  price: number;
  slug: string;
  image: string;
  status: boolean;
};

export type MenuSortField = "createdAt" | "name" | "cat" | "price" | "status";
export type MenuSortOrder = "asc" | "desc";
