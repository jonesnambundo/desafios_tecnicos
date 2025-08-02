import React, { useState, useEffect } from "react";

export default function App() {
  const [itensTabela, setItensTabela] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({ valor: "", telefone: "" });

  useEffect(() => {
    const saved = localStorage.getItem("itensTabela");
    if (saved) {
      setItensTabela(JSON.parse(saved));
    } else {
      setItensTabela([
        { id: 1, dataCadastro: "2020-12-01", valor: 34.5, telefone: "27998874625", permiteEdicao: false },
        { id: 2, dataCadastro: "2020-12-04", valor: 31.56, telefone: "27998534625", permiteEdicao: true },
        { id: 3, dataCadastro: "2021-01-23", valor: 124.1, telefone: "32998544641", permiteEdicao: true },
        { id: 4, dataCadastro: "2021-04-18", valor: 242.99, telefone: "2733199546", permiteEdicao: true },
      ]);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("itensTabela", JSON.stringify(itensTabela));
  }, [itensTabela]);

  const formatDate = (dateString) => {
    const [year, month, day] = dateString.split("-");
    return `${day}/${month}/${year}`;
  };

  const formatCurrency = (value) =>
    new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value);

  const formatPhone = (phone) => {
    const cleaned = phone.replace(/\D/g, "");
    if (cleaned.length === 11) return cleaned.replace(/(\d{2})(\d{5})(\d{4})/, "($1) $2-$3");
    if (cleaned.length === 10) return cleaned.replace(/(\d{2})(\d{4})(\d{4})/, "($1) $2-$3");
    return phone;
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setFormData({ valor: item.valor.toString(), telefone: item.telefone });
    setShowForm(true);
  };

  const handleSave = () => {
    if (!editingItem) return;

    const valorParsed = parseFloat(formData.valor);
    const telefoneLimpo = formData.telefone.replace(/\D/g, "");

    if (isNaN(valorParsed) || valorParsed <= 0) {
      alert("Informe um valor numérico válido.");
      return;
    }

    if (telefoneLimpo.length < 10 || telefoneLimpo.length > 11) {
      alert("Informe um número de telefone válido.");
      return;
    }

    const updatedItems = itensTabela.map((item) =>
      item.id === editingItem.id ? { ...item, valor: valorParsed, telefone: telefoneLimpo } : item
    );

    setItensTabela(updatedItems);
    alert("Registro atualizado com sucesso!");
    setShowForm(false);
    setEditingItem(null);
    setFormData({ valor: "", telefone: "" });
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingItem(null);
    setFormData({ valor: "", telefone: "" });
  };

  return (
    <div style={{ maxWidth: 900, margin: "auto", padding: 20, fontFamily: "Arial, sans-serif" }}>
      <h2 style={{ textAlign: "center" }}>Tabela de Informações</h2>

      {showForm && editingItem && (
        <div
          style={{
            border: "1px solid #ddd",
            padding: 20,
            marginBottom: 20,
            borderRadius: 6,
            backgroundColor: "#f9f9f9",
          }}
        >
          <h3>Editando Registro #{editingItem.id}</h3>
          <div style={{ marginBottom: 12 }}>
            <label>ID</label>
            <input type="text" value={editingItem.id} readOnly style={{ width: "100%" }} />
          </div>
          <div style={{ marginBottom: 12 }}>
            <label>Data de Cadastro</label>
            <input
              type="text"
              value={formatDate(editingItem.dataCadastro)}
              readOnly
              style={{ width: "100%" }}
            />
          </div>
          <div style={{ marginBottom: 12 }}>
            <label>Valor (R$)</label>
            <input
              type="number"
              step="0.01"
              value={formData.valor}
              onChange={(e) => setFormData({ ...formData, valor: e.target.value })}
              style={{ width: "100%" }}
            />
          </div>
          <div style={{ marginBottom: 12 }}>
            <label>Telefone</label>
            <input
              type="text"
              value={formData.telefone}
              onChange={(e) => setFormData({ ...formData, telefone: e.target.value })}
              style={{ width: "100%" }}
            />
          </div>
          <button onClick={handleSave} style={{ marginRight: 10, padding: "8px 16px" }}>
            Salvar Alterações
          </button>
          <button onClick={handleCancel} style={{ padding: "8px 16px" }}>
            Cancelar
          </button>
        </div>
      )}

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          marginBottom: 40,
        }}
      >
        <thead>
          <tr style={{ backgroundColor: "#eee" }}>
            <th style={{ border: "1px solid #ccc", padding: 8 }}>ID</th>
            <th style={{ border: "1px solid #ccc", padding: 8 }}>Data de Cadastro</th>
            <th style={{ border: "1px solid #ccc", padding: 8 }}>Valor</th>
            <th style={{ border: "1px solid #ccc", padding: 8 }}>Telefone</th>
            <th style={{ border: "1px solid #ccc", padding: 8 }}>Ações</th>
          </tr>
        </thead>
        <tbody>
          {itensTabela.map((item, idx) => (
            <tr
              key={item.id}
              style={{
                backgroundColor: idx % 2 === 0 ? "#fff" : "#f7f7f7",
                transition: "background-color 0.3s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#e0f0ff")}
              onMouseLeave={(e) =>
                (e.currentTarget.style.backgroundColor = idx % 2 === 0 ? "#fff" : "#f7f7f7")
              }
            >
              <td style={{ border: "1px solid #ccc", padding: 8 }}>{item.id}</td>
              <td style={{ border: "1px solid #ccc", padding: 8 }}>{formatDate(item.dataCadastro)}</td>
              <td
                style={{
                  border: "1px solid #ccc",
                  padding: 8,
                  color: "green",
                  fontWeight: "bold",
                }}
              >
                {formatCurrency(item.valor)}
              </td>
              <td style={{ border: "1px solid #ccc", padding: 8 }}>{formatPhone(item.telefone)}</td>
              <td style={{ border: "1px solid #ccc", padding: 8, textAlign: "center" }}>
                {item.permiteEdicao ? (
                  <button
                    onClick={() => handleEdit(item)}
                    title="Editar"
                    style={{
                      backgroundColor: "transparent",
                      border: "none",
                      cursor: "pointer",
                      color: "#007bff",
                      fontSize: 18,
                    }}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 20h9" />
                      <path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z" />
                    </svg>
                  </button>
                ) : (
                  <span style={{ color: "#999", fontSize: 12 }}>Não editável</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
