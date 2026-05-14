/**
 * Home.jsx  –  Dashboard overview page.
 * - Fixed formatDate bug
 * - Uses reusable StatCard, Table components
 * - Clean, minimal layout
 */

import React, { useEffect, useState } from 'react';
import { Users, DollarSign, Building2, TrendingUp } from 'lucide-react';
import { StatCard } from '../components/Card';
import Table from '../components/Table';
import { employeeApi, salaryApi, departmentApi } from '../api/apiClient';

const TABLE_COLUMNS = [
  { key: '_id',        label: 'ID',         render: (v) => <span className="font-mono text-gray-400 text-[11px]">{v?.slice(-6)}</span> },
  { key: 'firstName',  label: 'First Name'  },
  { key: 'lastName',   label: 'Last Name'   },
  { key: 'position',   label: 'Position',   render: (v) => <Badge>{v}</Badge> },
  { key: 'gender',     label: 'Gender'      },
  { key: 'hiredDate',  label: 'Hired',      render: (v) => formatDate(v) },
  {
    key: 'departmentId',
    label: 'Department',
    render: (v) => v?.departmentName ?? '—',
  },
];

const formatDate = (iso) => {
  if (!iso) return '—';
  try { return new Date(iso).toISOString().split('T')[0]; }
  catch { return '—'; }
};

function Badge({ children }) {
  return (
    <span className="px-2 py-0.5 rounded-full bg-[#E6F7F5] text-[#008A75] text-[11px] font-semibold capitalize">
      {children}
    </span>
  );
}

export default function Home() {
  const user = (() => { try { return JSON.parse(localStorage.getItem('user')); } catch { return {}; } })();

  const [employees,   setEmployees]   = useState([]);
  const [totalCount,  setTotalCount]  = useState(null);
  const [avgSalary,   setAvgSalary]   = useState(null);
  const [deptCount,   setDeptCount]   = useState(null);
  const [loading,     setLoading]     = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const [empRes, countRes, salaryRes, deptRes] = await Promise.allSettled([
          employeeApi.list(),
          employeeApi.count(),
          salaryApi.average(),
          departmentApi.list(),
        ]);

        if (empRes.status    === 'fulfilled') setEmployees(empRes.value?.employees ?? []);
        if (countRes.status  === 'fulfilled') setTotalCount(countRes.value?.count ?? 0);
        if (salaryRes.status === 'fulfilled') setAvgSalary(salaryRes.value?.averageSalary ?? 0);
        if (deptRes.status   === 'fulfilled') setDeptCount(deptRes.value?.departments?.length ?? 0);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const fmt = (n) => (n != null ? Number(n).toLocaleString() : null);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-[18px] font-bold text-gray-800">
          Welcome back, <span className="text-[#008A75]">{user?.name ?? 'Admin'}</span>
        </h1>
        <p className="text-[13px] text-gray-400 mt-0.5">Here's what's happening today.</p>
      </div>
      {/* Stats row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Total Employees"
          value={fmt(totalCount)}
          loading={loading && totalCount == null}
        />
        <StatCard
          label="Avg. Salary"
          value={avgSalary != null ? `$${fmt(Math.round(avgSalary))}` : null}
          loading={loading && avgSalary == null}
        />
        <StatCard
          label="Departments"
          value={fmt(deptCount)}
          loading={loading && deptCount == null}
        />
        <StatCard
          label="Active Today"
          value={fmt(totalCount)}
          loading={loading && totalCount == null}
        />
      </div>

      {/* Employee table */}
      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <h2 className="text-[13px] font-semibold text-gray-700 mb-4">Recent Employees</h2>
        <Table
          columns={TABLE_COLUMNS}
          data={employees.slice(0, 10)}
          rowKey="_id"
          loading={loading}
          emptyMessage="No employees found"
          maxHeight="280px"
        />
      </div>
    </div>
  );
}