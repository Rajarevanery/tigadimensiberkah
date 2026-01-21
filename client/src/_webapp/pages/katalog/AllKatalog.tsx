import { ImSearch } from "react-icons/im";
import Loading from "../../../_global/Loading";
import { HiDownload } from "react-icons/hi";
import { useGetAllKatalog } from "../../../lib/queries/queries";
import { IoCube } from "react-icons/io5";
import { BsFillGridFill } from "react-icons/bs";
import { GoListUnordered } from "react-icons/go";
import { useState } from "react";
import KatalogTable from "./components/KatalogTable";
import CreateKatalogModal from "./components/CreateKatalogModal";
import KatalogCard from "./components/KatalogCard";

const AllKatalog = () => {
  const { data: katalogData, isPending } = useGetAllKatalog();
  const [listView, setListView] = useState<string>("list");
  const [openCreateModal, setOpenCreateModal] = useState<boolean>(false);

  if (isPending) return <Loading />;

  return (
    <section className="border border-black/20 p-6 w-full rounded-lg">
      <div className="flex flex-row justify-between">
        <div className="flex flex-row gap-6 p-3 border border-black/20 rounded-xl items-center">
          <i>
            <ImSearch size={15} />
          </i>
          <input
            placeholder="Cari Barang"
            type="text"
            className="border-none outline-none"
          />
        </div>

        <div className="flex flex-row gap-6">
          <div className="flex flex-row border border-black/20 p-3 px-6 rounded-lg items-center gap-4 hover:bg-black hover:text-white transition cursor-pointer">
            <i>
              <HiDownload size={20} />
            </i>
            <button className="cursor-pointer">Download</button>
          </div>

          <div
            onClick={() => setOpenCreateModal((prevState) => !prevState)}
            className="flex flex-row border border-black/20 p-3 px-6 rounded-lg items-center gap-4 hover:bg-black hover:text-white transition cursor-pointer"
          >
            <i>
              <IoCube size={20} />
            </i>
            <button className="cursor-pointer">Tambah Barang</button>
          </div>

          <div className="flex flex-row items-center justify-center rounded-lg">
            <div
              className={`p-3 px-8 border border-black/20 cursor-pointer transition rounded-l-lg ${
                listView === "list" && "bg-black text-white"
              }`}
              onClick={() => setListView("list")}
            >
              <i>
                <GoListUnordered size={20} />
              </i>
            </div>

            <div
              className={`p-3 px-8 border border-black/20 cursor-pointer transition rounded-r-lg ${
                listView === "grid" && "bg-black text-white"
              }`}
              onClick={() => setListView("grid")}
            >
              <i>
                <BsFillGridFill size={20} />
              </i>
            </div>
          </div>
        </div>
      </div>

      {/* DATA KATALOG */}
      {listView === "list" ? (
        <KatalogTable katalogData={katalogData} />
      ) : (
        <KatalogCard katalogData={katalogData} />
      )}
      {/* DATA KATALOG */}

      {/* DIALOGUE CREATE KATALOG */}
      {openCreateModal && (
        <CreateKatalogModal setOpenCreateModal={setOpenCreateModal} />
      )}
      {/* DIALOGUE CREATE KATALOG */}
    </section>
  );
};

export default AllKatalog;
