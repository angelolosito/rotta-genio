// Dove ritrovare ogni argomento nei libri di Angelo. Solo riferimenti di pagina (numeri stampati), nessun contenuto dei libri.
const A = 'Sistemi avionici (Flaccavento)', V1 = 'Corso di elettrotecnica 1 (Bufalino, Fratangelo)', V2 = 'Corso di elettrotecnica 2 (Bufalino, Fratangelo)', N = 'Appunti «Teoria dei circuiti»';
export const LIBRI = {
  'cir-1': [[N, '1-4'], [V1, '55-61'], [V2, '37-55'], [A, '37-48']], 'cir-2': [[N, '5-6'], [A, '158-168'], [V2, '56-60']], 'cir-3': [[N, '5-6'], [A, '346-347']],
  'cir-4': [[N, '19-20'], [V2, '216-220'], [A, '168-172']], 'cir-5': [[N, '20-23']], 'sem-1': [[N, '6-11'], [A, '125-133'], [V1, '315-322']], 'sem-2': [[N, '12-14'], [A, '134-137'], [V2, '180-192']],
  'sem-3': [[N, '14-19'], [V2, '200-204']], 'sem-4': [[N, '23-24'], [V2, '184-186']], 'sem-5': [[N, '24-27'], [A, '123-125, 138']],
  'cem-1': [[A, '201-203']], 'cem-3': [[A, '204-209']], 'ant-1': [[A, '209-213, 219']], 'ant-2': [[A, '213-216']], 'ant-3': [[A, '216-217']], 'mod-1': [[A, '224-228']], 'mod-2': [[A, '227-228']], 'mod-4': [[A, '235-238']],
  'sis-1': [[A, '224-234']], 'sis-2': [[A, '241-257']], 'nav-1': [[A, '288-295']], 'nav-2': [[A, '301-304']], 'nav-3': [[A, '297-301']], 'nav-4': [[A, '307-313']], 'nav-5': [[A, '373-376']], 'ret-2': [[A, '188-191']], 'ret-3': [[A, '191-193']],
};
