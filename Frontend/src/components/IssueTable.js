/**
 * components/IssueTable.js
 * ---------------------------------------------------------------
 * Renders a table of accessibility issues.
 *
 * Props:
 *   issues  - array of issue objects (supports frontend or backend shape)
 *   loading - boolean
 * ---------------------------------------------------------------
 */

import React from 'react';

const statusBadge = (s) => {
  const lower = (s || '').toLowerCase();
  if (lower === 'resolved') return <span className="badge-acns badge-resolved">Resolved</span>;
  if (lower === 'pending' || lower === 'in_progress') return <span className="badge-acns badge-pending">In Progress</span>;
  return <span className="badge-acns badge-open">Open</span>;
};

const formatCategory = (value) =>
  (value || 'Other')
    .replace(/_/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());

const normalizeIssue = (issue, index) => {
  const location =
    typeof issue.location === 'string'
      ? issue.location
      : issue.location?.building ||
        issue.location?.campus_zone ||
        (issue.location?.latitude != null && issue.location?.longitude != null
          ? `${issue.location.latitude}, ${issue.location.longitude}`
          : issue.building || 'Unknown location');

  return {
    id: issue.id || issue.report_id || index + 1,
    location,
    issueType: issue.issueType || issue.title || formatCategory(issue.category),
    status: issue.status || 'open',
    reportedAt: issue.reportedAt || issue.created_at || null,
  };
};

const IssueTable = ({ issues = [], loading = false }) => {
  if (loading) {
    return (
      <div className="text-center py-5" style={{ color: 'var(--text-secondary)' }}>
        <div className="spinner-border text-info" role="status" />
        <p className="mt-3">Loading issues...</p>
      </div>
    );
  }

  if (issues.length === 0) {
    return (
      <div className="text-center py-5" style={{ color: 'var(--text-secondary)' }}>
        No issues found.
      </div>
    );
  }

  const rows = issues.map(normalizeIssue);

  return (
    <div className="glass-card p-0 overflow-hidden animate-in">
      <div style={{ overflowX: 'auto' }}>
        <table className="table-acns">
          <thead>
            <tr>
              <th>#</th>
              <th>Location</th>
              <th>Issue Type</th>
              <th>Status</th>
              <th>Reported</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((issue) => (
              <tr key={issue.id}>
                <td style={{ color: 'var(--text-secondary)' }}>{issue.id}</td>
                <td style={{ fontWeight: 500 }}>{issue.location}</td>
                <td>{issue.issueType}</td>
                <td>{statusBadge(issue.status)}</td>
                <td style={{ color: 'var(--text-secondary)', fontSize: '.85rem' }}>
                  {issue.reportedAt ? new Date(issue.reportedAt).toLocaleDateString() : '-'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default IssueTable;
