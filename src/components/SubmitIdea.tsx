'use client';

import { SubmitIdeaState } from "@/app/actions";
import { useActionState } from "react";



type Props = {
  action: any;
};

const initialState = {
  message: '',
}

export function SubmitIdea({ action }: Props) {
    const [state, formAction, pending] = useActionState<SubmitIdeaState>(action,
      initialState)

  return (
    <form action={formAction}>
      {pending && (<p>Sendi gögn...</p>)}
      {state && (<p>state: {JSON.stringify(state)}</p>)}
      <p>Sendu okkur efni!</p>
      <div>
        <label htmlFor="content">Efni:</label>
        <input type="text" id="content" name="content" />
      </div>
      <button type="submit" disabled={pending}>Senda</button>
    </form>
  );
}
