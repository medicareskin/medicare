/** Fill only with signed-off clinic fees. Keep empty until written approval. */
export type ApprovedPrice={id:string;name:string;currency:'INR';min:number;max:number;unit:string;approvedAt:string;approvedBy:string};
export const approvedPrices:ApprovedPrice[]=[
  {id:'consultation',name:'Consultation',currency:'INR',min:700,max:700,unit:'',approvedAt:'2026-12-19',approvedBy:'Clinic corrections sheet (confirmed clinic facts)'},
];
export function validatedPriceCatalog(rows:ApprovedPrice[]){return rows.filter(r=>r.currency==='INR'&&r.min>0&&r.max>=r.min&&r.approvedAt&&r.approvedBy)}

/**
 * Fee text for the brand pages (Website Kit v2 fees table), or null while the clinic
 * has not signed off a fee for this id. Ids used by the pages: consultation,
 * follow-up, acne-scar, laser-hair, chemical-peel, prp-hair, hifu-rf.
 */
export function approvedFeeLabel(id: string): string | null {
  const r = validatedPriceCatalog(approvedPrices).find((p) => p.id === id);
  if (!r) return null;
  const inr = (n: number) => `₹${n.toLocaleString('en-IN')}`;
  return `${r.min === r.max ? inr(r.min) : `${inr(r.min)} to ${inr(r.max)}`}${r.unit ? ` ${r.unit}` : ''}`;
}
