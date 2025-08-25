import { string } from "zod"

// Lo que recibe el backend
export interface ComplaintCreateInput {
  company: number
  first_name: string
  last_name: string
  email: string
  phone?: string | null
  document_type: 'dni' | 'ce' | 'pasaporte'
  document_number: string

  is_minor: boolean
  guardian_first_name?: string
  guardian_last_name?: string
  guardian_document_type?: string
  guardian_document_number?: string

  item_type: 'producto' | 'servicio'
  item_description: string
  claim_type: 'reclamo' | 'queja'
  claim_description: string
  claim_request: string
  data_processing_consent: boolean
}

// Lo que devuelve el backend al crear un reclamo
export interface ComplaintCreateOutput extends ComplaintCreateInput {
  id: number
  created_at: string
  tracking_code: string
}

// lo que recibes al consultarlo
export interface ComplaintDetail extends ComplaintCreateOutput {
}
