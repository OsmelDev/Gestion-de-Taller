export interface Client {
  ci: string;
  email: string;
  fullName: string;
  notes: string;
  observations: string;
  phone: string;
  service: string;
  state: State;
  recibedBy: string;
  createdAt: string;
  updatedAt: string;
  _id:string
}

type State = "pendiente" |"completed"| "suspend"