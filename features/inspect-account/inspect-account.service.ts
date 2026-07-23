import axiosClient from "@/lib/axios.client";
import { TAnalyzeAccountResponse } from "./inspect-account.dto";


class InspectAccountService {
  protected endpoint = 'x-scoring';
  async CalculateByUsername(username?: string): Promise<TAnalyzeAccountResponse> {
    const result = await axiosClient({
      url: `${this.endpoint}/calculate-by-username`,
      method: 'POST',
      data: { username }
    })
    return result.data.data;
  }
}
export const inspectAccountService = new InspectAccountService()