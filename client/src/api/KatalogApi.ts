import api from "../lib/axios/api";

export const getAllKatalog = async () => {
    const res = await api.get("/katalog");
    return res.data.katalog;
};

export const createKatalog = async (data: any) => {
    const res = await api.post("/katalog/create", data);
    return res.data;
};
