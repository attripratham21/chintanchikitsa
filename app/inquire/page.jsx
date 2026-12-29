import InquireForm from "@/components/InquireForm";
import { meta } from "@/lib/site";
export const metadata = meta({ title: "Begin Your Inquiry", description: "Begin your inquiry with Chintan.Chikitsa. Share what you feel comfortable sharing, and we will explore whether an inquiry is appropriate for what you are looking for.", path: "/inquire" });
export default function Page() { return <InquireForm />; }
