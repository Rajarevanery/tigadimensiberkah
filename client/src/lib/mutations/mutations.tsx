import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { CreateUserPayload, ILogin, CreateKatalogPayload } from "../../types/types";
import { createUser, loginUser, logoutUser } from "../../api/AuthApi";
import { createKatalog } from "../../api/KatalogApi";

export const useLogin = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: ILogin) => loginUser(data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["auth", "me"],
      });
    },
  });
};

export const useLogout = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => logoutUser(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["auth", "me"] });
    },
  });
};

export const useCreateUser = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateUserPayload) => createUser(data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["users"],
      });
    },
  });
};

export const useCreateKatalog = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateKatalogPayload) => createKatalog(data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["katalog"],
      });
    },
  })
}
