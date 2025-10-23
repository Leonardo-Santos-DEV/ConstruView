import React, { useState, useEffect } from "react";
import { Modal } from "./Modal";
import type { Client } from "@/interfaces/clientInterfaces";
import { FiX } from "react-icons/fi";

interface ProjectFilterModalProps {
  isOpen: boolean;
  onClose: () => void;
  clients: Client[];
  selectedClientIds: number[];
  onApplyFilter: (clientIds: number[]) => void;
}

export const ProjectFilterModal: React.FC<ProjectFilterModalProps> = ({
  isOpen,
  onClose,
  clients,
  selectedClientIds,
  onApplyFilter,
}) => {
  const [pendingClientIds, setPendingClientIds] =
    useState<number[]>(selectedClientIds);

  useEffect(() => {
    setPendingClientIds(selectedClientIds);
  }, [selectedClientIds, isOpen]);

  const handleToggleClient = (clientId: number) => {
    setPendingClientIds((prev) =>
      prev.includes(clientId)
        ? prev.filter((id) => id !== clientId)
        : [...prev, clientId]
    );
  };

  const handleApply = () => {
    onApplyFilter(pendingClientIds);
    onClose();
  };

  const handleClear = () => {
    setPendingClientIds([]);
  };

  const getClientName = (clientId: number) => {
    return clients.find((c) => c.clientId === clientId)?.clientName || "...";
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Filtrar por Cliente">
      <div className="space-y-4">
        <div className="max-h-60 overflow-y-auto space-y-2 p-1">
          {clients.map((client) => (
            <label
              key={client.clientId}
              className="flex items-center space-x-3 p-2 rounded-md hover:bg-sky-700 cursor-pointer transition-colors"
            >
              <input
                type="checkbox"
                className="h-5 w-5 rounded bg-sky-900 border-sky-600 text-cyan-400 focus:ring-cyan-400 focus:ring-offset-sky-800"
                checked={pendingClientIds.includes(client.clientId)}
                onChange={() => handleToggleClient(client.clientId)}
              />
              <span className="text-white">{client.clientName}</span>
            </label>
          ))}
        </div>

        {pendingClientIds.length > 0 && (
          <div className="space-y-2 pt-2 border-t border-sky-700">
            <h4 className="text-sm font-semibold text-sky-200">
              Filtros Ativos:
            </h4>
            <div className="flex flex-wrap gap-2">
              {pendingClientIds.map((id) => (
                <span
                  key={id}
                  className="flex items-center gap-1.5 bg-cyan-600/50 text-cyan-100 text-xs font-medium px-2 py-1 rounded-full"
                >
                  {getClientName(id)}
                  <button
                    onClick={() => handleToggleClient(id)}
                    className="hover:text-white"
                  >
                    <FiX size={14} />
                  </button>
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="flex justify-between gap-4 pt-4 border-t border-sky-700">
          <button
            type="button"
            onClick={handleClear}
            disabled={pendingClientIds.length === 0}
            className="px-4 py-2 text-sm font-semibold text-white bg-sky-700 hover:bg-sky-600 rounded-md transition-colors disabled:opacity-50"
          >
            Limpar Filtro
          </button>
          <button
            type="button"
            onClick={handleApply}
            className="px-4 py-2 text-sm font-semibold text-white bg-cyan-500 hover:bg-cyan-600 rounded-md transition-colors"
          >
            Aplicar
          </button>
        </div>
      </div>
    </Modal>
  );
};
