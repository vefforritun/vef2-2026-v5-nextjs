import { SubmitIdea } from "@/components/SubmitIdea";
import { createInvoiceAction } from "../actions";
 
export default async function SubmitPage() {
    return (
        <SubmitIdea action={createInvoiceAction} />
    )
}
