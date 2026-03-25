import z from "zod";

function sleep() {
  return new Promise<void>((resolve) => {
    setTimeout(() => resolve(), 2000);
  });
}

const schema = z.object({
  content: z.string().min(5),
});

export type SubmitIdeaState = {
    message: string;
    errors?: unknown
}

export async function createInvoiceAction(state: SubmitIdeaState, formData: FormData) {
  "use server";
  console.log(state, '<- state')
  await sleep();

  const content = formData.get('content')

  const validatedFields = schema.safeParse({
    content,
  });

  // Return early if the form data is invalid
  if (!validatedFields.success) {
    console.log('error', validatedFields)
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  const rawFormData = {
    content,
  };

  console.log(rawFormData);
}
