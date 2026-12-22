const { test } = require('node:test');
const assert = require('node:assert/strict');
const { importSchedule, addDays, dateForWeek, isGenericUrl } = require('./core.js');

test('importador normaliza chaves, valida e remove url não verificado', () => {
  const [r] = importSchedule(JSON.stringify([{trilha:'ITA',fase:'Fase 1',semana:9,dia:'Segunda',materia:'Matemática','tópico':'Funções',tipo:'aula','duração_min':50,'título':'Estudo','observações':'Nota',url:'não verificado'}]));
  assert.equal(r.materia, 'Matemática'); assert.equal(r.topico, 'Funções'); assert.equal(r.duracao_min,50); assert.equal(r.titulo,'Estudo'); assert.equal(r.observacoes,'Nota'); assert.equal(r.url,null);
});
test('importador rejeita JSON e registros inválidos', () => { assert.throws(() => importSchedule('{'), /JSON inválido/); assert.throws(() => importSchedule([{}]), /campo obrigatório/); });
test('datas respeitam semanas e atravessam virada de mês/ano', () => { assert.equal(addDays('2026-12-29', 3), '2027-01-01'); assert.equal(dateForWeek('2026-12-09',2,'Quarta'), '2026-12-18'); });
test('detecta links de home como genéricos, sem marcar páginas específicas', () => { assert.equal(isGenericUrl('https://pt.khanacademy.org/math'), true); assert.equal(isGenericUrl('https://pt.khanacademy.org/math/algebra'), false); });


