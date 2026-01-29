export type Field = {
  id: string;
  label: string;
  type: 'text' | 'number' | 'checkbox' | 'textarea';
};

export type Form = {
  id: string;
  title: string;
  fields: Field[];
};

let forms: Form[] = [
  {
    id: 'sample-1',
    title: 'Contact Form',
    fields: [
      { id: 'f1', label: 'Name', type: 'text' },
      { id: 'f2', label: 'Email', type: 'text' },
      { id: 'f3', label: 'Message', type: 'textarea' },
    ],
  },
];

const delay = (ms = 200) => new Promise((r) => setTimeout(r, ms));

export async function listForms(): Promise<Form[]> {
  await delay();
  return forms;
}

export async function getForm(id: string): Promise<Form | undefined> {
  await delay();
  return forms.find((f) => f.id === id);
}

export async function createForm(data: Omit<Form, 'id'>): Promise<Form> {
  await delay();
  const id = `form-${Date.now()}`;
  const form: Form = { id, ...data };
  forms.push(form);
  return form;
}

export async function updateForm(id: string, data: Partial<Form>): Promise<Form | undefined> {
  await delay();
  const idx = forms.findIndex((f) => f.id === id);
  if (idx === -1) return undefined;
  forms[idx] = { ...forms[idx], ...data } as Form;
  return forms[idx];
}

export async function deleteForm(id: string): Promise<boolean> {
  await delay();
  const before = forms.length;
  forms = forms.filter((f) => f.id !== id);
  return forms.length < before;
}
