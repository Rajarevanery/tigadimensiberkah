import { MdEdit } from "react-icons/md";
import { BsTrash } from "react-icons/bs";
import type { IKatalog } from "../../../../types/types";

type KatalogCardProps = {
  katalogData: IKatalog[];
};

const KatalogCard = ({ katalogData }: KatalogCardProps) => {
    const formatRupiah = (number: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(number);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mt-4">
      {katalogData?.map((item) => (
        <div
          key={item.id}
          className="group rounded-2xl bg-zinc-900 p-5 text-white shadow-md"
        >
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-lg font-semibold tracking-tight">
                {item.nama}
              </h3>
              <p className="text-sm text-zinc-400">{item.sku}</p>
            </div>

            <span className="rounded-full bg-zinc-800 px-3 py-1 text-xs uppercase tracking-wide text-zinc-300">
              {item.category}
            </span>
          </div>

          <div className="my-4 h-px bg-zinc-800" />

          <div className="space-y-3 text-sm text-zinc-300">
             <div className="flex justify-between">
               <div>
                  <p className="text-xs uppercase text-zinc-500">Harga</p>
                  <p className="mt-1 font-semibold">{formatRupiah(item.harga)}</p>
               </div>
               <div>
                  <p className="text-xs uppercase text-zinc-500">Stok</p>
                  <p className="mt-1">{item.stok}</p>
               </div>
            </div>

            <div>
              <p className="text-xs uppercase text-zinc-500">Tanggal Dibuat</p>
              <p className="mt-1">
                {new Date(item.createdAt).toLocaleDateString("id-ID")}
              </p>
            </div>
          </div>

          <div className="mt-5 flex justify-end gap-2">
            <button className="rounded-lg bg-zinc-800 p-2 text-zinc-300 transition hover:bg-red-600 hover:text-white">
              <BsTrash />
            </button>
            <button className="rounded-lg bg-zinc-800 p-2 text-zinc-300 transition hover:bg-blue-600 hover:text-white">
              <MdEdit />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default KatalogCard;
