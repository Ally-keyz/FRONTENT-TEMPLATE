/**
 * Employee.jsx  –  Full CRUD for employees + Excel export.
 * Uses reusable Table, Modal, Button, FormField, Toast components.
 */

import React, { useCallback, useEffect, useState } from 'react';
import { Plus, Download, Pencil, Trash2 } from 'lucide-react';
import Table    from '../components/Table';
import Modal    from '../components/Modal';
import Button   from '../components/Button';
import FormField from '../components/FormField';
import { useToast }       from '../components/Toast';
import { employeeApi, departmentApi, excelApi } from '../api/apiClient.js';

// ─── Helpers ─────────────────────────────────────────────────────────────────
const formatDate = (iso) => {
  if (!iso) return '—';
  try { return new Date(iso).toISOString().split('T')[0]; }
  catch { return '—'; }
};

// ─── Main page ───────────────────────────────────────────────────────────────
export default function Employee() {
  const toast = useToast();

  const [employees,    setEmployees]    = useState([]);
  const [departments,  setDepartments]  = useState([]);
  const [loading,      setLoading]      = useState(true);
  const [exporting,    setExporting]    = useState(false);

  const [createOpen,   setCreateOpen]   = useState(false);
  const [editTarget,   setEditTarget]   = useState(null);   // employee object
  const [deleteTarget, setDeleteTarget] = useState(null);   // employee object

  // ── Load data ──────────────────────────────────────────────────────────────
  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const [empRes, deptRes] = await Promise.allSettled([
        employeeApi.list(),
        departmentApi.list(),
      ]);
      if (empRes.status  === 'fulfilled') setEmployees(empRes.value?.employees ?? []);
      if (deptRes.status === 'fulfilled') setDepartments(deptRes.value?.departments ?? []);
    } catch (err) {
      toast.error('Failed to load data');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadAll(); }, [loadAll]);

  // ── Excel export ───────────────────────────────────────────────────────────
  const handleExport = async () => {
    setExporting(true);
    try {
      // Try the dedicated endpoint first; fall back to custom export
      try {
        await excelApi.exportUsers();
        toast.success('Report downloaded');
      } catch {
        // Fallback: send the local data to /export/custom
        const rows = employees.map((e) => ({
          ID:          e._id,
          'First Name': e.firstName,
          'Last Name':  e.lastName,
          Position:    e.position,
          Gender:      e.gender,
          'Hired Date': formatDate(e.hiredDate),
          Department:  e.departmentId?.departmentName ?? '',
        }));
        await excelApi.exportCustom('Employees', rows, 'employees-report');
        toast.success('Report downloaded');
      }
    } catch (err) {
      toast.error(err.message ?? 'Export failed');
    } finally {
      setExporting(false);
    }
  };

  // ── Table columns ──────────────────────────────────────────────────────────
  const columns = [
    {
      key: '_id',
      label: 'ID',
      render: (v) => <span className="font-mono text-[11px] text-gray-400">{v?.slice(-6)}</span>,
    },
    { key: 'firstName',    label: 'First Name'  },
    { key: 'lastName',     label: 'Last Name'   },
    {
      key: 'position',
      label: 'Position',
      render: (v) => (
        <span className="px-2 py-0.5 rounded-full bg-[#E6F7F5] text-[#008A75] text-[11px] font-semibold capitalize">
          {v}
        </span>
      ),
    },
    { key: 'gender',       label: 'Gender'      },
    { key: 'hiredDate',    label: 'Hired',       render: (v) => formatDate(v) },
    {
      key: 'departmentId',
      label: 'Department',
      render: (v) => v?.departmentName ?? '—',
    },
    {
      key: 'actions',
      label: '',
      align: 'right',
      render: (_, row) => (
        <div className="flex items-center justify-end gap-1.5">
          <Button
            size="xs"
            variant="outline"
            icon={<Pencil className="w-3 h-3" />}
            onClick={() => setEditTarget(row)}
          >
            Edit
          </Button>
          <Button
            size="xs"
            variant="danger"
            icon={<Trash2 className="w-3 h-3" />}
            onClick={() => setDeleteTarget(row)}
          >
            Delete
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-5">
      {/* Page header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-[18px] font-bold text-gray-800">Employees</h1>
          <p className="text-[13px] text-gray-400 mt-0.5">
            {employees.length} total records
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            icon={<Download className="w-3.5 h-3.5" />}
            loading={exporting}
            onClick={handleExport}
          >
            Export Excel
          </Button>
          <Button
            size="sm"
            icon={<Plus className="w-3.5 h-3.5" />}
            onClick={() => setCreateOpen(true)}
          >
            Add Employee
          </Button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <Table
          columns={columns}
          data={employees}
          rowKey="_id"
          loading={loading}
          emptyMessage="No employees yet — add your first one."
          maxHeight="480px"
        />
      </div>

      {/* Create Modal */}
      {createOpen && (
        <CreateModal
          departments={departments}
          onClose={() => setCreateOpen(false)}
          onCreated={() => { setCreateOpen(false); loadAll(); }}
        />
      )}

      {/* Edit Modal */}
      {editTarget && (
        <EditModal
          employee={editTarget}
          departments={departments}
          onClose={() => setEditTarget(null)}
          onUpdated={() => { setEditTarget(null); loadAll(); }}
        />
      )}

      {/* Delete Modal */}
      {deleteTarget && (
        <DeleteModal
          employee={deleteTarget}
          onClose={() => setDeleteTarget(null)}
          onDeleted={() => { setDeleteTarget(null); loadAll(); }}
        />
      )}
    </div>
  );
}

// ─── Create Modal ─────────────────────────────────────────────────────────────
function CreateModal({ departments, onClose, onCreated }) {
  const toast = useToast();
  const [form,    setForm]    = useState({ firstName: '', lastName: '', position: '', gender: '', telephone: '', departmentId: '' });
  const [loading, setLoading] = useState(false);
  const [errors,  setErrors]  = useState({});

  const set = (field) => (val) => setForm((f) => ({ ...f, [field]: val }));

  const validate = () => {
    const e = {};
    if (!form.firstName)    e.firstName    = 'Required';
    if (!form.lastName)     e.lastName     = 'Required';
    if (!form.position)     e.position     = 'Required';
    if (!form.gender)       e.gender       = 'Required';
    if (!form.telephone)    e.telephone    = 'Required';
    if (!form.departmentId) e.departmentId = 'Required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    setLoading(true);
    try {
      await employeeApi.create(form);
      toast.success('Employee created successfully');
      onCreated();
    } catch (err) {
      toast.error(err.message ?? 'Failed to create employee');
    } finally {
      setLoading(false);
    }
  };

  const deptOptions = departments.map((d) => ({ value: d._id, label: d.departmentName }));

  return (
    <Modal open title="Add Employee" size="lg" onClose={onClose}>
      <div className="grid grid-cols-2 gap-3">
        <FormField label="First Name" required error={errors.firstName}>
          <FormField.Input value={form.firstName} onChange={set('firstName')} placeholder="Jane" />
        </FormField>
        <FormField label="Last Name" required error={errors.lastName}>
          <FormField.Input value={form.lastName} onChange={set('lastName')} placeholder="Doe" />
        </FormField>
        <FormField label="Position" required error={errors.position}>
          <FormField.Select
            value={form.position}
            onChange={set('position')}
            placeholder="Select position"
            options={[
              { value: 'admin',    label: 'Admin'    },
              { value: 'employee', label: 'Employee' },
              { value: 'manager',  label: 'Manager'  },
            ]}
          />
        </FormField>
        <FormField label="Department" required error={errors.departmentId}>
          <FormField.Select
            value={form.departmentId}
            onChange={set('departmentId')}
            placeholder="Select department"
            options={deptOptions}
          />
        </FormField>
        <FormField label="Gender" required error={errors.gender}>
          <FormField.Select
            value={form.gender}
            onChange={set('gender')}
            placeholder="Select gender"
            options={[
              { value: 'male',   label: 'Male'   },
              { value: 'female', label: 'Female' },
            ]}
          />
        </FormField>
        <FormField label="Phone Number" required error={errors.telephone}>
          <FormField.Input
            type="tel"
            value={form.telephone}
            onChange={set('telephone')}
            placeholder="07xxxxxxxx"
          />
        </FormField>
      </div>
      <Modal.Footer>
        <Button variant="outline" onClick={onClose}>Cancel</Button>
        <Button loading={loading} icon={<Plus className="w-3.5 h-3.5" />} onClick={handleSubmit}>
          Create Employee
        </Button>
      </Modal.Footer>
    </Modal>
  );
}

// ─── Edit Modal (change department) ──────────────────────────────────────────
function EditModal({ employee, departments, onClose, onUpdated }) {
  const toast = useToast();
  const [deptId,  setDeptId]  = useState(employee.departmentId?._id ?? '');
  const [loading, setLoading] = useState(false);

  const deptOptions = departments.map((d) => ({ value: d._id, label: d.departmentName }));

  const handleSave = async () => {
    if (!deptId) return;
    setLoading(true);
    try {
      await employeeApi.updateDepartment(employee._id, { departmentId: deptId });
      toast.success('Department updated');
      onUpdated();
    } catch (err) {
      toast.error(err.message ?? 'Update failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal open title={`Edit — ${employee.firstName} ${employee.lastName}`} size="sm" onClose={onClose}>
      <FormField label="New Department" required>
        <FormField.Select
          value={deptId}
          onChange={setDeptId}
          placeholder="Select department"
          options={deptOptions}
        />
      </FormField>
      <Modal.Footer>
        <Button variant="outline" onClick={onClose}>Cancel</Button>
        <Button loading={loading} onClick={handleSave}>Save Changes</Button>
      </Modal.Footer>
    </Modal>
  );
}

// ─── Delete Modal ─────────────────────────────────────────────────────────────
function DeleteModal({ employee, onClose, onDeleted }) {
  const toast = useToast();
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    setLoading(true);
    try {
      await employeeApi.remove(employee._id);
      toast.success(`${employee.firstName} ${employee.lastName} removed`);
      onDeleted();
    } catch (err) {
      toast.error(err.message ?? 'Delete failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal open title="Confirm Deletion" size="sm" onClose={onClose}>
      <p className="text-[13px] text-gray-600 leading-relaxed">
        Are you sure you want to permanently delete{' '}
        <span className="font-semibold text-gray-800">
          {employee.firstName} {employee.lastName}
        </span>
        ? This action cannot be undone.
      </p>
      <Modal.Footer>
        <Button variant="outline" onClick={onClose}>Cancel</Button>
        <Button variant="danger" loading={loading} icon={<Trash2 className="w-3.5 h-3.5" />} onClick={handleDelete}>
          Delete
        </Button>
      </Modal.Footer>
    </Modal>
  );
}