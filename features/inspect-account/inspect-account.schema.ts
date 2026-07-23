import z from "zod";

export const formInspectAccountSchema = z.object({
  username: z.string().min(1, { message: 'Type username' }),
  platform: z.string().min(1, { message: 'Please select platfoem' })
})