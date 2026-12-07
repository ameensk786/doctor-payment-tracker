
import { useState } from "react";
import {
  Search,
  Plus,
  Pencil,
  Trash2,
  X,
} from "lucide-react";
import "./Services.css";

interface Service {
  id: number;
  name: string;
  code: string;
  category: string;
  fee: number;
  status: "Active" | "Inactive";
}

const initialServices: Service[] = [
  { id: 1, name: "General Consultation", code: "CONS001", category: "Consultation", fee: 85, status: "Active" },
  { id: 2, name: "Follow-up Consultation", code: "CONS002", category: "Consultation", fee: 55, status: "Active" },
  { id: 3, name: "Health Assessment", code: "HLT001", category: "Health Check", fee: 120, status: "Active" },
  { id: 4, name: "Blood Pressure Check", code: "BP001", category: "Clinical Service", fee: 25, status: "Inactive" },
];

const emptyForm = {
  name: "",
  code: "",
  category: "",
  fee: "",
  status: "Active" as "Active" | "Inactive",
};

const Services = () => {
  const [services, setServices] = useState<Service[]>(initialServices);
  const [search, setSearch] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState(emptyForm);

  const filteredServices = services.filter((service) =>
    `${service.name} ${service.code} ${service.category}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const openAddModal = () => {
    setEditingId(null);
    setFormData(emptyForm);
    setIsModalOpen(true);
  };

  const openEditModal = (service: Service) => {
    setEditingId(service.id);
    setFormData({
      name: service.name,
      code: service.code,
      category: service.category,
      fee: String(service.fee),
      status: service.status,
    });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingId(null);
    setFormData(emptyForm);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const serviceData: Service = {
      id: editingId ?? Date.now(),
      name: formData.name.trim(),
      code: formData.code.trim(),
      category: formData.category.trim(),
      fee: Number(formData.fee),
      status: formData.status,
    };

    if (editingId !== null) {
      setServices((prev) =>
        prev.map((service) =>
          service.id === editingId ? serviceData : service
        )
      );
    } else {
      setServices((prev) => [...prev, serviceData]);
    }

    closeModal();
  };

  const deleteService = (id: number) => {
    setServices((prev) => prev.filter((service) => service.id !== id));
  };

  return (
    <section className="services-page">
      <div className="services-heading">
        <div>
          <h1>Services</h1>
          <p>Manage your clinic services and consultation fees.</p>
        </div>

        <button className="add-service-btn" onClick={openAddModal}>
          <Plus size={18} />
          Add Service
        </button>
      </div>

      <div className="services-toolbar">
        <div className="services-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search services..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && (
            <button onClick={() => setSearch("")} aria-label="Clear search">
              <X size={16} />
            </button>
          )}
        </div>

        <span>{filteredServices.length} services</span>
      </div>

      <div className="services-table-wrapper">
        <table className="services-table">
          <thead>
            <tr>
              <th>Service Name</th>
              <th>Service Code</th>
              <th>Category</th>
              <th>Fee</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredServices.length > 0 ? (
              filteredServices.map((service) => (
                <tr key={service.id}>
                  <td className="service-name">{service.name}</td>
                  <td>{service.code}</td>
                  <td>{service.category}</td>
                  <td>${service.fee.toFixed(2)}</td>
                  <td>
                    <span className={`service-status ${service.status.toLowerCase()}`}>
                      {service.status}
                    </span>
                  </td>
                  <td>
                    <div className="service-actions">
                      <button
                        aria-label="Edit service"
                        onClick={() => openEditModal(service)}
                      >
                        <Pencil size={16} />
                      </button>
                      <button
                        aria-label="Delete service"
                        onClick={() => deleteService(service.id)}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="no-services">
                  No services found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="service-modal-overlay">
          <div className="service-modal">
            <div className="service-modal-header">
              <div>
                <h2>{editingId ? "Edit Service" : "Add New Service"}</h2>
                <p>Enter the service details below.</p>
              </div>
              <button onClick={closeModal} aria-label="Close modal">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="service-form-group">
                <label>Service Name</label>
                <input
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="Enter service name"
                />
              </div>

              <div className="service-form-group">
                <label>Service Code</label>
                <input
                  required
                  value={formData.code}
                  onChange={(e) =>
                    setFormData({ ...formData, code: e.target.value })
                  }
                  placeholder="Enter service code"
                />
              </div>

              <div className="service-form-group">
                <label>Category</label>
                <input
                  required
                  value={formData.category}
                  onChange={(e) =>
                    setFormData({ ...formData, category: e.target.value })
                  }
                  placeholder="Enter category"
                />
              </div>

              <div className="service-form-group">
                <label>Fee ($)</label>
                <input
                  required
                  type="number"
                  min="0"
                  step="0.01"
                  value={formData.fee}
                  onChange={(e) =>
                    setFormData({ ...formData, fee: e.target.value })
                  }
                  placeholder="Enter fee"
                />
              </div>

              <div className="service-form-group">
                <label>Status</label>
                <select
                  value={formData.status}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      status: e.target.value as "Active" | "Inactive",
                    })
                  }
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>

              <div className="service-modal-actions">
                <button type="button" className="cancel-btn" onClick={closeModal}>
                  Cancel
                </button>
                <button type="submit" className="save-service-btn">
                  {editingId ? "Update Service" : "Save Service"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};

export default Services;
