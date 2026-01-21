import { MdEdit } from "react-icons/md";
import type { IKatalog } from "../../../../types/types";
import { BsTrash } from "react-icons/bs";

type KatalogTableProps = {
  katalogData: IKatalog[];
};

const KatalogTable = ({ katalogData }: KatalogTableProps) => {
  const formatRupiah = (number: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(number);
  };

  return (
    <table className="table-auto w-full mt-4 text-start rounded-lg overflow-hidden">
      <thead className="bg-zinc-900 text-white text-left">
        <tr>
          <th className="p-4">SKU</th>
          <th className="p-4">Nama Barang</th>
          <th className="p-4">Jumlah Stok</th>
          <th className="p-4">Harga</th>
          <th className="p-4">Kategori</th>
          <th className="p-4">Tanggal Dibuat</th>
          <th className="p-4">Status</th>
          <th className="p-4">Aksi</th>
        </tr>
      </thead>

      <tbody className="bg-white">
        {katalogData?.map((item, index) => (
          <tr
            key={index}
            className="border-b border-black/20 hover:bg-zinc-900 hover:text-white"
          >
            <td className="p-4">{item.sku}</td>
            <td className="p-4">{item.nama}</td>
            <td className="p-4">{item.stok}</td>
            <td className="p-4">{formatRupiah(item.harga)}</td>
            <td className="p-4">{item.category}</td>
            <td className="p-4">
              {new Date(item.createdAt).toLocaleDateString("id-ID")}
            </td>
            <td className="p-4">{item.status}</td>
            <td className="space-x-2">
              <button className="rounded-lg bg-zinc-800 p-2 text-zinc-300 transition hover:bg-red-600 hover:text-white">
                <i>
                  <BsTrash />
                </i>
              </button>
              <button className="rounded-lg bg-zinc-800 p-2 text-zinc-300 transition hover:bg-blue-600 hover:text-white">
                <i>
                  <MdEdit />
                </i>
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default KatalogTable;
