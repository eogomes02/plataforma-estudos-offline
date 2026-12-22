/* Funções puras do app. Também ficam disponíveis no Node para os testes. */
(function (root) {
  const ALIASES = { 'matéria':'materia', 'tópico':'topico', 'duração_min':'duracao_min', 'título':'titulo', 'observações':'observacoes' };
  function normalizeRecord(input, index = 0) {
    if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error(`Registro ${index + 1}: esperado um objeto.`);
    const r = {};
    for (const [key, value] of Object.entries(input)) r[ALIASES[key] || key] = value;
    for (const key of ['trilha','fase','semana','dia','materia','topico','tipo','duracao_min','titulo']) {
      if (r[key] === undefined || r[key] === null || String(r[key]).trim() === '') throw new Error(`Registro ${index + 1}: campo obrigatório "${key}" ausente.`);
    }
    if (!['ita','cyber'].includes(String(r.trilha).toLowerCase())) throw new Error(`Registro ${index + 1}: trilha deve ser ITA ou Cyber.`);
    r.trilha = String(r.trilha).toLowerCase(); r.semana = Number(r.semana); r.duracao_min = Number(r.duracao_min);
    if (!Number.isInteger(r.semana) || r.semana < 1 || !Number.isFinite(r.duracao_min) || r.duracao_min <= 0) throw new Error(`Registro ${index + 1}: semana ou duração inválida.`);
    const url = typeof r.url === 'string' ? r.url.trim() : '';
    r.url = !url || /não\s+verificado/i.test(url) ? null : url;
    r.observacoes = r.observacoes || '';
    return r;
  }
  function importSchedule(text) {
    let data; try { data = typeof text === 'string' ? JSON.parse(text) : text; } catch { throw new Error('JSON inválido. Confira a sintaxe do arquivo.'); }
    if (!Array.isArray(data) || !data.length) throw new Error('O cronograma precisa ser uma lista JSON com pelo menos um bloco.');
    return data.map(normalizeRecord);
  }
  function addDays(iso, amount) { const d = new Date(`${iso}T12:00:00`); d.setDate(d.getDate() + amount); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`; }
  function dateForWeek(start, week, day) {
    const names = ['Segunda','Terça','Quarta','Quinta','Sexta','Sábado','Domingo'];
    const offset = Math.max(0, names.indexOf(day)); return addDays(start, (week - 1) * 7 + offset);
  }
  function isGenericUrl(url) {
    if (!url) return false;
    try { const u = new URL(url); return u.pathname.replace(/\/+$/, '') === '' && !u.search && !u.hash || (u.pathname.replace(/\/+$/, '') === '/math' && u.hostname.includes('khanacademy.org')); } catch { return false; }
  }
  const api = { normalizeRecord, importSchedule, addDays, dateForWeek, isGenericUrl };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.StudyCore = api;
})(typeof window !== 'undefined' ? window : globalThis);

