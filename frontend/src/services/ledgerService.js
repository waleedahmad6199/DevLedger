const API_BASE_URL = "http://localhost:8080/ledger";

export const ledgerService = {
  getAll: async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/all`);
      if (!res.ok) throw new Error("Failed to fetch ledger");
      return await res.json();
    } catch (error) {
      return { error: `sys_err: ${error.message}` };
    }
  },

  add: async (title, description) => {
    // Matches Java LedgerModel fields
    // Using "-" for dates because @NotBlank prevents null
    const payload = {
      title,
      description,
      currentState: "ACTIVE",
      publishDate: new Date().toISOString().split("T")[0],
      pauseDate: "-",
      resumeDate: "-",
      deleteDate: "-",
    };

    try {
      const res = await fetch(`${API_BASE_URL}/add`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("Failed to add entry");
      return await res.json();
    } catch (error) {
      return { error: `sys_err: ${error.message}` };
    }
  },

  // Update now accepts state instead of amount
  update: async (
    id,
    currentState,
    title,
    description = "Updated via Console",
  ) => {
    const payload = {
      id,
      title,
      description,
      currentState,
      publishDate: new Date().toISOString().split("T")[0], // maintaining required fields
      pauseDate: "-",
      resumeDate: "-",
      deleteDate: "-",
    };

    try {
      const res = await fetch(`${API_BASE_URL}/update`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("Update failed");
      return await res.json();
    } catch (error) {
      return { error: `sys_err: ${error.message}` };
    }
  },

  delete: async (id) => {
    try {
      const res = await fetch(`${API_BASE_URL}/delete/${id}`, {
        method: "DELETE",
      });

      if (!res.ok) throw new Error("Delete failed");
      return true;
    } catch (error) {
      return { error: `sys_err: ${error.message}` };
    }
  },
};
