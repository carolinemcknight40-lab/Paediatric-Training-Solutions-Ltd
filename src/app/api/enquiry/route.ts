import { after } from "next/server";
import { handleEnquiry } from "./service";

export async function POST(request: Request) {
  return handleEnquiry(request, after);
}
