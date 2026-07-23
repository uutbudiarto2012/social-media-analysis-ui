import { useMutation } from "@tanstack/react-query";
import { inspectAccountService } from "./inspect-account.service";

export const useInspectAccount = () => {
  return useMutation({
    mutationFn: (payload: {
      username: string
    }) => inspectAccountService.CalculateByUsername(payload.username),
  })
}