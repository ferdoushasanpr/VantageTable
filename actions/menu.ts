"use server";

import { Prisma } from "@/app/generated/prisma/client";
import { deleteImage, uploadImage } from "@/lib/cloudinary";
import { prisma } from "@/lib/prisma";
import { MenuSortField, MenuSortOrder } from "@/types/menu";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import slugify from "slugify";

export const menuSubmitHandler = async (formData: FormData) => {
  const name = formData.get("name") as string;
  const cat = formData.get("category") as string;
  const price = formData.get("price") as string;
  const desc = formData.get("desc") as string;
  const image = formData.get("image") as File;
  const status = formData.get("status") as string;

  if (!name || !cat || !price || !desc || !status) {
    throw new Error("All fields are required");
  }

  if (name.trim().length < 3 || name.trim().length > 100) {
    throw new Error("Name must be between 3 and 100 characters");
  }

  if (cat.trim().length < 2) {
    throw new Error("Category is invalid");
  }

  const parsedPrice = Number(price);

  if (isNaN(parsedPrice) || parsedPrice <= 0) {
    throw new Error("Price must be a valid positive number");
  }

  if (desc.trim().length < 10) {
    throw new Error("Description must be at least 10 characters");
  }

  if (!image || image.size === 0) {
    throw new Error("Image is required");
  }

  const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

  if (!allowedTypes.includes(image.type)) {
    throw new Error("Image must be JPG, PNG, or WEBP");
  }

  const maxSize = 2 * 1024 * 1024;

  if (image.size > maxSize) {
    throw new Error("Image must be smaller than 2MB");
  }

  if (status !== "true" && status !== "false") {
    throw new Error("Invalid status value");
  }

  const slug = slugify(name.toLowerCase(), { strict: true });

  const imageUrl = await uploadImage(image);

  await prisma.food.create({
    data: {
      name: name.trim(),
      cat: cat.trim(),
      price: parsedPrice,
      desc: desc.trim(),
      slug,
      image: imageUrl.secure_url,
      image_public_id: imageUrl.public_id,
      status: status === "true",
    },
  });

  revalidatePath("/menulist");

  redirect("/menulist");
};

export const updateMenuHandler = async (formData: FormData) => {
  const id = formData.get("id") as string;
  const name = formData.get("name") as string;
  const cat = formData.get("category") as string;
  const price = formData.get("price") as string;
  const desc = formData.get("desc") as string;
  const image = formData.get("image") as File;
  const status = formData.get("status") as string;

  if (!name || !cat || !price || !desc || !status) {
    throw new Error("All fields are required");
  }

  if (name.trim().length < 3 || name.trim().length > 100) {
    throw new Error("Name must be between 3 and 100 characters");
  }

  if (cat.trim().length < 2) {
    throw new Error("Category is invalid");
  }

  const parsedId = parseInt(id);

  if (isNaN(parsedId)) {
    throw new Error("Invalid id");
  }

  const parsedPrice = Number(price);

  if (isNaN(parsedPrice) || parsedPrice <= 0) {
    throw new Error("Price must be a valid positive number");
  }

  if (desc.trim().length < 10) {
    throw new Error("Description must be at least 10 characters");
  }

  let imageUrl: { secure_url: string; public_id: string } | null = null;

  if (image && image.size > 0) {
    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
    if (!allowedTypes.includes(image.type)) {
      throw new Error("Image must be JPG, PNG, or WEBP");
    }

    const maxSize = 2 * 1024 * 1024;

    if (image.size > maxSize) {
      throw new Error("Image must be smaller than 2MB");
    }
    imageUrl = await uploadImage(image);
  }

  if (image && image.size === 0) {
    const existingImageUrl = await fetchMenuImageById(parsedId);

    if (existingImageUrl) {
      imageUrl = {
        secure_url: existingImageUrl.secure_url,
        public_id: existingImageUrl.public_id,
      };
    }
  }

  const slug = slugify(name.toLowerCase(), { strict: true });

  await prisma.food.update({
    where: { id: parseInt(id) },
    data: {
      name: name.trim(),
      cat: cat.trim(),
      price: parsedPrice,
      desc: desc.trim(),
      slug,
      image: imageUrl?.secure_url,
      image_public_id: imageUrl?.public_id,
      status: status === "true",
    },
  });

  revalidatePath("/menulist");

  redirect("/menulist");
};

const CATEGORY_FILTER_MAP: Record<string, string[]> = {
  appetizers: ["Appetizers"],
  mains: ["Main Course", "Mains"],
  "main course": ["Main Course", "Mains"],
  desserts: ["Desserts"],
  drinks: ["Drinks"],
  specialties: ["Specialties"],
};

const buildMenuWhere = (
  category?: string,
  search?: string,
): Prisma.FoodWhereInput | undefined => {
  const conditions: Prisma.FoodWhereInput[] = [];
  const trimmedCategory = category?.trim();
  const normalizedCategory = trimmedCategory?.toLowerCase();

  if (
    trimmedCategory &&
    normalizedCategory &&
    normalizedCategory !== "all" &&
    normalizedCategory !== "all menu"
  ) {
    const mappedCategories = CATEGORY_FILTER_MAP[normalizedCategory];

    if (mappedCategories) {
      conditions.push({
        OR: mappedCategories.map((cat) => ({
          cat: { equals: cat, mode: "insensitive" },
        })),
      });
    } else {
      conditions.push({
        cat: { equals: trimmedCategory, mode: "insensitive" },
      });
    }
  }

  const trimmedSearch = search?.trim();

  if (trimmedSearch) {
    conditions.push({
      OR: [
        { name: { contains: trimmedSearch, mode: "insensitive" } },
        { desc: { contains: trimmedSearch, mode: "insensitive" } },
        { cat: { contains: trimmedSearch, mode: "insensitive" } },
      ],
    });
  }

  if (conditions.length === 0) {
    return undefined;
  }

  return conditions.length === 1 ? conditions[0] : { AND: conditions };
};

const buildMenuOrderBy = (
  sortBy: MenuSortField = "createdAt",
  sortOrder: MenuSortOrder = "desc",
): Prisma.FoodOrderByWithRelationInput[] => {
  const safeOrder: MenuSortOrder = sortOrder === "asc" ? "asc" : "desc";

  switch (sortBy) {
    case "name":
      return [{ name: safeOrder }, { id: safeOrder }];
    case "cat":
      return [{ cat: safeOrder }, { id: safeOrder }];
    case "price":
      return [{ price: safeOrder }, { id: safeOrder }];
    case "status":
      return [{ status: safeOrder }, { id: safeOrder }];
    case "createdAt":
    default:
      return [{ createdAt: safeOrder }, { id: safeOrder }];
  }
};

export const fetchMenu = async (category?: string, search?: string) => {
  const where = buildMenuWhere(category, search);

  return prisma.food.findMany({ where });
};

export const fetchPaginatedMenu = async ({
  category,
  search,
  page = 1,
  pageSize = 6,
  sortBy = "createdAt",
  sortOrder = "desc",
}: {
  category?: string;
  search?: string;
  page?: number;
  pageSize?: number;
  sortBy?: MenuSortField;
  sortOrder?: MenuSortOrder;
}) => {
  const where = buildMenuWhere(category, search);
  const orderBy = buildMenuOrderBy(sortBy, sortOrder);
  const safePageSize =
    Number.isFinite(pageSize) && pageSize > 0 ? Math.floor(pageSize) : 6;
  const totalCount = await prisma.food.count({ where });
  const totalPages = Math.max(1, Math.ceil(totalCount / safePageSize));
  const safePage =
    Number.isFinite(page) && page > 0 ? Math.floor(page) : 1;
  const currentPage = Math.min(safePage, totalPages);

  const items = await prisma.food.findMany({
    where,
    orderBy,
    skip: (currentPage - 1) * safePageSize,
    take: safePageSize,
  });

  return {
    items,
    totalCount,
    totalPages,
    currentPage,
    pageSize: safePageSize,
  };
};

export const fetchMenuBySlug = async (slug: string) => {
  const menu = await prisma.food.findFirst({
    where: { slug },
  });

  return menu;
};

export const getCountFoods = async () => {
  const totalFoods = await prisma.food.count();

  return totalFoods.toString();
};

export const getLatestFoods = async () => {
  const foods = await prisma.food.findMany({
    orderBy: {
      createdAt: "desc",
    },
    take: 6,
  });

  return foods;
};

export const deleteMenu = async (id: number) => {
  const food = await prisma.food.delete({
    where: { id },
  });

  if (food.image_public_id) {
    await deleteImage(food.image_public_id);
  }

  revalidatePath("/menulist");

  return food;
};

export const fetchMenuById = async (id: string) => {
  const parsedId = parseInt(id);

  if (isNaN(parsedId)) {
    throw new Error("Invalid id");
  }

  const food = await prisma.food.findFirst({
    where: { id: parsedId },
  });

  return food;
};

export const fetchMenuImageById = async (id: number) => {
  const existing = await prisma.food.findFirst({
    where: { id: id },
    select: { image: true, image_public_id: true },
  });

  if (existing) {
    return {
      secure_url: existing.image,
      public_id: existing.image_public_id,
    };
  }
};
