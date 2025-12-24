"use client";

import { useState } from "react";
import FileUpload from "@/components/FileUpload";
import DataGrid from "@/components/DataGrid";
import { BillingRecord } from "@/lib/types";
import { exportToCsv } from "@/lib/csvExport";

export default function Home() {
  const [data, setData] = useState<BillingRecord[]>([]);
  const [filename, setFilename] = useState<string>("");

  const handleFileLoaded = (loadedData: unknown[], loadedFilename: string) => {
    setData(loadedData as BillingRecord[]);
    setFilename(loadedFilename);
  };

  const handleExport = () => {
    const exportFilename = filename.replace(".json", "") + "-billing-summary.csv";
    exportToCsv(data, exportFilename);
  };

  const handleClear = () => {
    setData([]);
    setFilename("");
  };

  if (data.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <header className="bg-white dark:bg-gray-800 shadow">
          <div className="max-w-7xl mx-auto px-4 py-6">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              JSON to Billing Summary
            </h1>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Upload a JSON file to view and export billing data
            </p>
          </div>
        </header>
        <main className="max-w-7xl mx-auto px-4 py-8">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <FileUpload onFileLoaded={handleFileLoaded} />
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col bg-gray-50 dark:bg-gray-900 overflow-hidden">
      <header className="flex-shrink-0 bg-white dark:bg-gray-800 shadow z-10">
        <div className="px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-gray-900 dark:text-white">
              JSON to Billing Summary
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {filename} - {data.length.toLocaleString()} records
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={handleClear}
              className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
            >
              Load Different File
            </button>
            <button
              onClick={handleExport}
              className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                />
              </svg>
              Export to CSV
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 overflow-hidden">
        <DataGrid data={data} filename={filename} />
      </main>
    </div>
  );
}
