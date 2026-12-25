import React from "react";
import UpdateFormMenu from "@/components/forms/update-form-menu";
import { fetchMenuById } from "@/actions/menu";

interface PageProps {
  searchParams: Promise<{
    id?: string;
  }>;
}

const UpdateMenuPage = async ({
  searchParams,
}: PageProps): Promise<React.ReactNode> => {
  const params = await searchParams;
  const id = params.id;

  if (!id) {
    throw new Error("ID is required");
  }

  const menu = await fetchMenuById(id);

  if (!menu) {
    throw new Error("Menu not found");
  }

  return (
    <main className="min-h-screen w-full flex-1 overflow-x-hidden overflow-y-auto px-3 py-5 sm:px-5 sm:py-6 md:px-8 md:py-8 lg:px-10 lg:py-10">
      <div className="mx-auto w-full max-w-7xl">
        <UpdateFormMenu menu={menu} />
      </div>
    </main>
  );
};

export default UpdateMenuPage;
