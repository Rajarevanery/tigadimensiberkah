import type React from "react";
import { IoChevronDownOutline } from "react-icons/io5";
import { useState } from "react";
import { toast } from "react-toastify";
import { useCreateKatalog } from "../../../../lib/mutations/mutations";

const CreateKatalogModal = ({
  setOpenCreateModal,
}: {
  setOpenCreateModal: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const { mutateAsync: createKatalog } = useCreateKatalog();

  const [openCategoryDropdown, setOpenCategoryDropdown] =
    useState<boolean>(false);

  const [katalogData, setKatalogData] = useState({
    sku: "",
    nama: "",
    harga: "",
    stok: "",
    category: "",
  });

  const categories = ["FNB", "MEUBEL"];

  const handleInput = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setKatalogData((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value,
    }));
  };

  const handleCategorySelect = (category: string) => {
    setKatalogData((prev) => ({ ...prev, category }));
    setOpenCategoryDropdown(false);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const requiredFields = [
      "sku",
      "nama",
      "harga",
      "stok",
      "category",
    ] as const;

    const missingValues = requiredFields.filter((field) => {
      return String(katalogData[field]).trim() === "";
    });

    if (missingValues.length > 0) {
      return toast.error(`Field ${missingValues.join(", ")} is empty`);
    }

    try {
      await createKatalog({
        ...katalogData,
        harga: Number(katalogData.harga),
        stok: Number(katalogData.stok),
      });
      toast.success("Produk berhasil dibuat");
      setOpenCreateModal(false);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="bg-black/50 backdrop-blur-sm w-screen h-screen flex justify-center items-center absolute top-0 left-0 p-4">
      <div className="bg-white rounded-lg p-7 w-full max-w-lg">
        <div className="flex flex-row justify-between items-center gap-10">
          <span className="text-2xl font-semibold">Create Produk</span>
        </div>

        <hr className="my-6 opacity-20" />

        <form onSubmit={handleSubmit} className="">
          <fieldset className="space-y-4">
            <div className="flex flex-col">
              <label htmlFor="sku" className="font-semibold">
                SKU
              </label>
              <input
                type="text"
                placeholder="SKU"
                name="sku"
                value={katalogData.sku}
                onChange={handleInput}
                className="border border-black/20 p-2 rounded-lg outline-none w-full"
              />
            </div>
            <div className="flex flex-col">
              <label htmlFor="nama" className="font-semibold">
                Nama Produk
              </label>
              <input
                type="text"
                placeholder="Nama Produk"
                name="nama"
                value={katalogData.nama}
                onChange={handleInput}
                className="border border-black/20 p-2 rounded-lg outline-none w-full"
              />
            </div>
            <div className="flex flex-col xl:flex-row gap-2">
              <div className="flex flex-col w-full">
                <label htmlFor="harga" className="font-semibold">
                  Harga
                </label>
                <input
                  type="number"
                  name="harga"
                  value={katalogData.harga}
                  onChange={handleInput}
                  className="border border-black/20 p-2 rounded-lg outline-none"
                />
              </div>
              <div className="flex flex-col w-full">
                <label htmlFor="stok" className="font-semibold">
                  Stok
                </label>
                <input
                  type="number"
                  name="stok"
                  value={katalogData.stok}
                  onChange={handleInput}
                  className="border border-black/20 p-2 rounded-lg outline-none w-full"
                />
              </div>
            </div>

            <div
              className="flex flex-col"
            >
              <label htmlFor="category" className="font-semibold">
                <span>Kategori</span>
                <span className="text-sm opacity-50">
                  {" "}
                  - Pilih Kategori
                </span>
              </label>

              <div className="relative">
                <div
                  onClick={() => setOpenCategoryDropdown(!openCategoryDropdown)}
                  className="border border-black/20 p-2 rounded-lg outline-none w-full flex flex-row gap-2 items-center justify-between cursor-pointer bg-white"
                >
                  <span className={!katalogData.category ? "text-gray-400" : ""}>
                    {katalogData.category || "Pilih Kategori"}
                  </span>

                  <i>
                    <IoChevronDownOutline />
                  </i>
                </div>
                {openCategoryDropdown && (
                  <div className="absolute border border-black/20 bg-white p-2 rounded-lg outline-none w-full flex flex-col gap-2 z-50 mt-1 max-h-40 overflow-scroll shadow-lg">
                    {categories.map((cat) => (
                      <div
                        key={cat}
                        className="flex gap-2 items-center p-2 hover:bg-gray-100 cursor-pointer rounded-md"
                        onClick={() => handleCategorySelect(cat)}
                      >
                        <span className={katalogData.category === cat ? "font-bold" : ""}>
                          {cat}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </fieldset>

          <div className="flex flex-row gap-4 justify-end mt-4 items-center">
            <button
              type="button"
              onClick={() => setOpenCreateModal(false)}
              className="border border-black/20 p-2 px-4 rounded-full cursor-pointer hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-black text-white p-2 px-4 rounded-full cursor-pointer hover:bg-gray-800"
            >
              Create
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateKatalogModal;
