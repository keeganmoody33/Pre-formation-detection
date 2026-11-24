import type { SignalEvent } from '../types/mso';

export const SIGNAL_LABELS: Record<SignalEvent['type'], string> = {
  pe_operating_partner_hire: 'PE operating partner',
  form_d_filing: 'Capital filing',
  sos_entity_formation: 'SOS formation',
  nppes_leadership_convergence: 'NPPES officer bridge',
  rcm_job_posting_cluster: 'RCM operations build',
  vertical_concentration: 'Vertical concentration',
  cre_lease_signal: 'CRE lease signal',
  practice_growth: 'Practice growth',
  founder_operator_signal: 'Founder/operator signal',
  ehr_it_integration: 'EHR/IT integration',
  asc_con_signal: 'ASC / CON / capex signal',
  acquisition_affiliation: 'Acquisition / affiliation',
  npi_enumeration: 'NPI / NPPES entity',
  provider_recruiting: 'Provider recruiting',
};

export function formatSignalType(type: SignalEvent['type']): string {
  return SIGNAL_LABELS[type];
}
