import * as z from 'zod';
import { cpf, cnpj } from 'cpf-cnpj-validator';

export type FindClientCompanyResponse = {
  id: number;
  corporateReason: string;
  fantasyName: string;
  registration: string;
  contactEmail: string;
  contactNumber: string;
  responsibleName: string;
  createdAt: Date;
  updatedAt: Date;
};

export const createClientCompanyRequest = z.object({
  fantasyName: z.string()
    .min(1, "O Nome é muito curto!")
    .max(64, "O Nome é muito longo!"),
  corporateReason: z.string()
    .min(1, "O Nome é muito curto!")
    .max(64, "O Nome é muito longo!"),
  registration: z.string()
    .min(11, "O CPF/CNPJ é inválido")
    .max(14, "O CPF/CNPJ é muito longo!")
    .refine((value) => {
      if(value.length <= 11) {
        return cpf.isValid(value)
      }
      else {
        return cnpj.isValid(value)
      }
    }, { message: "O CPF/CNPJ tem Formato Inválido!" }),
  contactEmail: z.email("O E-mail não é válido!"),
  contactNumber: z.string(),
  responsibleName: z.string(),
});

export type DeleteClientCompaniesRequest = {
  ids: number[]
}

export type CreateClientCompanyFormData = z.infer<typeof createClientCompanyRequest>;
