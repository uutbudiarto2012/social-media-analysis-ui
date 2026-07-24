import axiosInstance from "@/lib/axios.client";
import { TXScore } from "@/types/twitter";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { toast } from "sonner";
import axios from "axios";

async function getScoreX(
  xId?: string,
  walletAddress?: string
): Promise<TXScore> {
  try {
    const result = await axiosInstance({
      method: "POST",
      url: "x-scoring/calculate",
      data: {
        xId,
        walletAddress,
      },
    });

    return result.data.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw error.response?.data ?? {
        success: false,
        message: "Request failed",
      };
    }

    throw {
      success: false,
      message: "Unexpected error",
    };
  }
}

export const useScoringX = (xId?: string, walletAddress?: string) => {
  const query = useQuery({
    queryKey: ["get_score_x"],
    queryFn: () => getScoreX(xId, walletAddress),
    enabled: !!xId && !!walletAddress,
    retry: false,
  });

  useEffect(() => {
    if (query.error) {
      console.log(query.error.message, "ERROR")
      toast.error('Ups!!!', {
        description: query.error.message || 'Something went wrong!!',
        duration: 10000
      })
    }
  }, [query.error]);
  return query
}