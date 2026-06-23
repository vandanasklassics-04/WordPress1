import React, { useState } from "react";
import useWebsiteStore from "../store/useWebsiteStore";

import {
  LayoutTemplate,
  Monitor,
  Tablet,
  Smartphone,
  Eye,
  Send,
  Edit2,
  Check,
} from "lucide-react";

export default function TopNavbar() {
  const {
    projectName,
    setProjectName,
    device,
    setDevice,
  } = useWebsiteStore();

  const [isEditingName, setIsEditingName] =
    useState(false);

  const [tempName, setTempName] =
    useState(projectName);

  const handleSaveName = () => {
    if (tempName.trim()) {
      setProjectName(tempName.trim());
    }

    setIsEditingName(false);
  };

  return (
    <header className="h-16 border-b bg-white px-6 flex items-center justify-between shadow-sm">

      {/* Logo + Project Name */}
      <div className="flex items-center gap-3">

        <div className="h-10 w-10 rounded-lg bg-purple-600 text-white flex items-center justify-center">
          <LayoutTemplate size={18} />
        </div>

        {isEditingName ? (
          <div className="flex items-center gap-2">

            <input
              type="text"
              value={tempName}
              onChange={(e) =>
                setTempName(e.target.value)
              }
              onBlur={handleSaveName}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleSaveName();
                }
              }}
              className="border px-3 py-1 rounded-lg"
              autoFocus
            />

            <button
              onClick={handleSaveName}
              className="text-green-600"
            >
              <Check size={16} />
            </button>

          </div>
        ) : (
          <div className="flex items-center gap-2">

            <h1 className="font-semibold text-lg">
              {projectName}
            </h1>

            <button
              onClick={() => {
                setTempName(projectName);
                setIsEditingName(true);
              }}
            >
              <Edit2 size={14} />
            </button>

          </div>
        )}

      </div>

      {/* Device Switcher */}
      <div className="flex items-center gap-2 bg-gray-100 p-1 rounded-xl">

        <button
          onClick={() => setDevice("desktop")}
          className={`px-4 py-2 rounded-lg flex items-center gap-2 transition ${
            device === "desktop"
              ? "bg-purple-600 text-white"
              : "bg-white hover:bg-gray-50"
          }`}
        >
          <Monitor size={16} />
          Desktop
        </button>

        <button
          onClick={() => setDevice("tablet")}
          className={`px-4 py-2 rounded-lg flex items-center gap-2 transition ${
            device === "tablet"
              ? "bg-purple-600 text-white"
              : "bg-white hover:bg-gray-50"
          }`}
        >
          <Tablet size={16} />
          Tablet
        </button>

        <button
          onClick={() => setDevice("mobile")}
          className={`px-4 py-2 rounded-lg flex items-center gap-2 transition ${
            device === "mobile"
              ? "bg-purple-600 text-white"
              : "bg-white hover:bg-gray-50"
          }`}
        >
          <Smartphone size={16} />
          Mobile
        </button>

      </div>

      {/* Actions */}
      <div className="flex items-center gap-3">

        <button
          className="border px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-gray-50"
        >
          <Eye size={16} />
          Preview
        </button>

        <button
          className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition"
        >
          <Send size={16} />
          Publish
        </button>

      </div>

    </header>
  );
}