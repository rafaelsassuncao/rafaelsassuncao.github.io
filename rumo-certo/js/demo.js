// Dados fictícios da demonstração. Datas relativas a hoje, para o exemplo não "vencer".
function demoData() {
  const day = (n) => {
    const d = new Date();
    d.setDate(d.getDate() + n);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  };
  const task = (id, title, category, value, extra = {}) => ({
    id, title, category, value, kind: "cost", priceKnown: value > 0, currency: "BRL", status: "Pendente", ...extra,
  });
  const pay = (id, amount, sourceId, rate = 1) => ({
    id, date: day(-10), amount, rate, brl: amount * rate, split: [{ sourceId, brl: amount * rate }], notes: "",
  });
  const from = (sourceId) => ({ alloc: [{ sourceId, brl: null }] });
  return {
    schema: 1,
    rate: 6,
    savingsGoal: 20000,
    sources: [
      { id: "sal", name: "Salário", flow: true },
      { id: "pou", name: "Poupança", savings: true },
    ],
    folder: { category: "Documentos", deadline: day(45) },
    categories: ["Passagens e transporte", "Documentos", "Estudos", "Moradia", "Itens pessoais", "Outros"],
    income: [
      { id: "e1", sourceId: "pou", description: "Economias guardadas", value: 34000, date: day(-60), received: true },
      { id: "e2", sourceId: "pou", description: "Venda de um videogame", value: 1800, date: day(-20), received: true },
    ],
    tasks: [
      task("t1", "Passagem aérea", "Passagens e transporte", 4800, { date: day(30), ...from("pou") }),
      task("t2", "Seguro viagem", "Documentos", 650, { required: true, date: day(25), ...from("sal") }),
      task("t3", "Emissão do passaporte", "Documentos", 260, {
        required: true, status: "Concluído", payments: [pay("p1", 260, "sal")],
      }),
      task("t4", "Comprovante de matrícula", "Documentos", 0, {
        required: true, kind: "free", status: "Em andamento", date: day(12),
        steps: [
          { id: "s1", text: "Enviar o formulário", done: true },
          { id: "s2", text: "Receber o documento", done: false },
        ],
      }),
      task("t5", "Curso de idioma (1º módulo)", "Estudos", 900, { currency: "EUR", date: day(40), ...from("pou") }),
      task("t6", "Primeiro mês de aluguel", "Moradia", 700, { currency: "EUR", date: day(50), ...from("pou") }),
      task("t7", "Mala grande", "Itens pessoais", 420, { date: day(20), ...from("sal") }),
      task("t8", "Adaptador de tomada", "Itens pessoais", 60, {
        status: "Concluído", acquired: true, payments: [pay("p2", 60, "sal")],
      }),
    ],
  };
}

// Volta ao exemplo original
function resetDemo() {
  if (!confirm("Apagar suas alterações e voltar aos dados de exemplo?")) return;
  setData(demoData());
  render();
}
