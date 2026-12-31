"use server";

import { Prisma, ReservationStatus } from "@/app/generated/prisma/client";
import { prisma } from "@/lib/prisma";
import {
  ReservationDateFilter,
  ReservationSortField,
  ReservationSortOrder,
} from "@/types/reservation";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

type ReservationFormState = {
  error?: string;
};

export const reservationInputHandler = async (
  prevState: ReservationFormState,
  formData: FormData,
) => {
  const name = formData.get("name") as string | null;
  const phone = formData.get("phone") as string | null;
  const date = formData.get("date") as string | null;
  const time = formData.get("time") as string | null;
  const guestsRaw = formData.get("guests") as string | null;

  // Validation
  if (!name || name.trim().length < 2) {
    throw new Error("Name is required and must be at least 2 characters.");
  }

  if (!phone || !/^\+?\d{7,15}$/.test(phone)) {
    throw new Error("Phone is required and must be a valid number.");
  }

  if (!date || isNaN(Date.parse(date))) {
    throw new Error("Date is required and must be a valid date.");
  }

  if (!time || !/^\d{2}:\d{2}$/.test(time)) {
    throw new Error("Time is required and must be in HH:MM format.");
  }

  if (!guestsRaw || isNaN(Number(guestsRaw)) || Number(guestsRaw) < 1) {
    throw new Error("Guests is required and must be a number greater than 0.");
  }

  // Check existing reservation
  const existingReservation = await prisma.reservation.findFirst({
    where: {
      date: new Date(date),
      time: time.trim(),
    },
  });

  if (existingReservation) {
    return {
      error: "Reservation already exists for this time and date",
    };
  }

  // Create reservation
  await prisma.reservation.create({
    data: {
      name: name.trim(),
      phone: phone.trim(),
      date: new Date(date),
      time: time.trim(),
      guests: Number(guestsRaw),
    },
  });

  revalidatePath("/reservations");
  revalidatePath("/bookings");

  redirect("/bookings");
};

const RESERVATION_STATUSES: readonly ReservationStatus[] =
  Object.values(ReservationStatus);

const buildDateRangeCondition = (
  dateRange: ReservationDateFilter,
): Prisma.ReservationWhereInput => {
  const now = new Date();
  const startOfToday = new Date(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()),
  );
  const startOfTomorrow = new Date(startOfToday);
  startOfTomorrow.setUTCDate(startOfTomorrow.getUTCDate() + 1);

  switch (dateRange) {
    case "today":
      return { date: { gte: startOfToday, lt: startOfTomorrow } };
    case "upcoming":
      return { date: { gte: startOfToday } };
    case "past":
      return { date: { lt: startOfToday } };
  }
};

const buildReservationWhere = ({
  search,
  status,
  dateRange,
}: {
  search?: string;
  status?: ReservationStatus;
  dateRange?: ReservationDateFilter;
}): Prisma.ReservationWhereInput | undefined => {
  const conditions: Prisma.ReservationWhereInput[] = [];
  const trimmedSearch = search?.trim();

  if (trimmedSearch) {
    const normalizedSearch = trimmedSearch.toLowerCase();
    const matchingStatuses = RESERVATION_STATUSES.filter((item) =>
      item.includes(normalizedSearch),
    );

    const searchConditions: Prisma.ReservationWhereInput[] = [
      { name: { contains: trimmedSearch, mode: "insensitive" } },
      { phone: { contains: trimmedSearch, mode: "insensitive" } },
    ];

    if (matchingStatuses.length > 0) {
      searchConditions.push({ status: { in: matchingStatuses } });
    }

    conditions.push({ OR: searchConditions });
  }

  if (status) {
    conditions.push({ status });
  }

  if (dateRange) {
    conditions.push(buildDateRangeCondition(dateRange));
  }

  if (conditions.length === 0) {
    return undefined;
  }

  if (conditions.length === 1) {
    return conditions[0];
  }

  return { AND: conditions };
};

export const getAllReservations = async (
  type: "newest" | "oldest",
  search?: string,
) => {
  const where = buildReservationWhere({ search });

  const reservations = await prisma.reservation.findMany({
    where,
    orderBy: {
      date: type === "newest" ? "desc" : "asc",
    },
  });

  return reservations;
};

const buildReservationOrderBy = (
  sortBy: ReservationSortField = "date",
  sortOrder: ReservationSortOrder = "desc",
): Prisma.ReservationOrderByWithRelationInput[] => {
  const safeOrder: ReservationSortOrder = sortOrder === "asc" ? "asc" : "desc";

  switch (sortBy) {
    case "name":
      return [{ name: safeOrder }, { id: safeOrder }];
    case "phone":
      return [{ phone: safeOrder }, { id: safeOrder }];
    case "time":
      return [{ time: safeOrder }, { id: safeOrder }];
    case "guests":
      return [{ guests: safeOrder }, { id: safeOrder }];
    case "status":
      return [{ status: safeOrder }, { id: safeOrder }];
    case "updatedAt":
      return [{ updatedAt: safeOrder }, { id: safeOrder }];
    case "date":
    default:
      return [{ date: safeOrder }, { id: safeOrder }];
  }
};

export const getPaginatedReservations = async ({
  sortBy = "date",
  sortOrder = "desc",
  search,
  status,
  dateRange,
  page = 1,
  pageSize = 6,
}: {
  sortBy?: ReservationSortField;
  sortOrder?: ReservationSortOrder;
  search?: string;
  status?: ReservationStatus;
  dateRange?: ReservationDateFilter;
  page?: number;
  pageSize?: number;
}) => {
  const where = buildReservationWhere({ search, status, dateRange });
  const orderBy = buildReservationOrderBy(sortBy, sortOrder);
  const safePageSize =
    Number.isFinite(pageSize) && pageSize > 0 ? Math.floor(pageSize) : 6;
  const totalCount = await prisma.reservation.count({ where });
  const totalPages = Math.max(1, Math.ceil(totalCount / safePageSize));
  const safePage =
    Number.isFinite(page) && page > 0 ? Math.floor(page) : 1;
  const currentPage = Math.min(safePage, totalPages);

  const items = await prisma.reservation.findMany({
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

export const getLatestReservations = async () => {
  const reservations = await prisma.reservation.findMany({
    orderBy: {
      createdAt: "desc",
    },
    take: 6,
  });

  return reservations;
};

export const getCountReservations = async () => {
  const totalReservations = await prisma.reservation.count();

  const totalPendingReservations = await prisma.reservation.count({
    where: {
      status: "pending",
    },
  });

  const totalConfirmedGuests = await prisma.reservation.aggregate({
    _sum: {
      guests: true,
    },
    where: {
      status: "confirmed",
    },
  });

  return {
    totalReservations,
    totalPendingReservations,
    totalConfirmedGuests: totalConfirmedGuests._sum.guests || 0,
  };
};

export const updateReservationStatus = async (
  id: number,
  status: ReservationStatus,
) => {
  if (!id || !status) {
    throw new Error("Missing required fields");
  }

  const reservation = await prisma.reservation.update({
    where: { id },
    data: { status },
  });

  revalidatePath("/reservations");

  return reservation;
};

export const deleteReservation = async (id: number) => {
  if (!id) {
    throw new Error("Reservation id is required");
  }

  await prisma.reservation.delete({
    where: { id },
  });

  revalidatePath("/reservations");

  return {
    success: true,
    message: "Successfully deleted reservation",
  };
};
