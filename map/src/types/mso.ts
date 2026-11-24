export interface SignalEvent {
  type:
    | 'pe_operating_partner_hire'
    | 'form_d_filing'
    | 'sos_entity_formation'
    | 'nppes_leadership_convergence'
    | 'rcm_job_posting_cluster'
    | 'vertical_concentration'
    | 'cre_lease_signal'
    | 'practice_growth'
    | 'founder_operator_signal'
    | 'ehr_it_integration'
    | 'asc_con_signal'
    | 'acquisition_affiliation'
    | 'npi_enumeration'
    | 'provider_recruiting';
  date: string; // ISO 8601 YYYY-MM-DD
  lat?: number;
  lon?: number;
  location_label: string;
  source_url: string;
  description: string;
}

export interface MSO {
  id: string;
  name: string;
  specialty: string;
  formation_date: string; // ISO 8601
  hq_lat: number;
  hq_lon: number;
  hq_label: string;
  signal_events: SignalEvent[];
  editorial_summary: string;
}

export interface ConvergenceEvent {
  mso_id: string;
  mso_name: string;
  date: string;
  lat: number;
  lon: number;
  location_label: string;
  signal_events: SignalEvent[];
}
