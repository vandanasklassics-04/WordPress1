import React from "react";

import {
  DndContext,
  closestCenter,
} from "@dnd-kit/core";

import {
  SortableContext,
  verticalListSortingStrategy,
  arrayMove,
} from "@dnd-kit/sortable";

import {
  Sparkles,
  Grid2X2,
  DollarSign,
  MessageSquareQuote,
  HelpCircle,
  AlignJustify,
  ArrowRight,
} from "lucide-react";

import useWebsiteStore from "../store/useWebsiteStore";
import SortableItem from "./SortableItem";

const SECTION_CONFIG = {
  hero: {
    name: "Hero",
    icon: Sparkles,
  },

  features: {
    name: "Features",
    icon: Grid2X2,
  },

  pricing: {
    name: "Pricing",
    icon: DollarSign,
  },

  testimonials: {
    name: "Testimonials",
    icon: MessageSquareQuote,
  },

  faq: {
    name: "FAQ",
    icon: HelpCircle,
  },

  footer: {
    name: "Footer",
    icon: AlignJustify,
  },
};

export default function LeftSidebar({
  activeSection,
  onSectionClick,
}) {
  const {
    sections,
    setSections,
  } = useWebsiteStore();

  const handleDragEnd = (event) => {
    const { active, over } = event;

    if (!over) return;

    if (active.id !== over.id) {
      const oldIndex =
        sections.indexOf(active.id);

      const newIndex =
        sections.indexOf(over.id);

      setSections(
        arrayMove(
          sections,
          oldIndex,
          newIndex
        )
      );
    }
  };

  return (
    <aside className="w-64 border-r border-slate-200 bg-white flex flex-col justify-between shrink-0">

      {/* Header */}
      <div className="p-4">

        <h2 className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
          Page Sections
        </h2>

        <p className="text-xs text-slate-500 mt-1 mb-6">
          Drag sections to reorder your page.
        </p>

        <DndContext
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext
            items={sections}
            strategy={
              verticalListSortingStrategy
            }
          >
            <div className="flex flex-col gap-4">

              {sections.map((sectionId) => {

                const section =
                  SECTION_CONFIG[sectionId];

                if (!section) return null;

                const Icon = section.icon;

                const isActive =
                  activeSection === sectionId;

                return (
                  <SortableItem
                    key={sectionId}
                    id={sectionId}
                  >
                    <div
                      onClick={() =>
                        onSectionClick(sectionId)
                      }
                      className={`
                        rounded-2xl p-4 cursor-pointer transition-all duration-200
                        ${
                          isActive
                            ? "bg-purple-50 border-2 border-purple-500 shadow-md"
                            : "bg-white border border-gray-200 hover:shadow-md"
                        }
                      `}
                    >
                      <div className="flex items-center gap-3">

                        <div
                          className={`
                            w-10 h-10 rounded-xl flex items-center justify-center text-white
                            ${
                              isActive
                                ? "bg-purple-600"
                                : "bg-gray-500"
                            }
                          `}
                        >
                          <Icon className="w-5 h-5" />
                        </div>

                        <div>

                          <h3
                            className={`font-semibold ${
                              isActive
                                ? "text-purple-700"
                                : "text-gray-800"
                            }`}
                          >
                            {section.name}
                          </h3>

                          <p className="text-xs text-gray-500">
                            Drag to reorder
                          </p>

                        </div>

                      </div>
                    </div>
                  </SortableItem>
                );
              })}

            </div>
          </SortableContext>
        </DndContext>

      </div>

      {/* Footer */}
      <div className="p-4 m-4 bg-slate-50 border rounded-xl">

        <div className="flex flex-col gap-2">

          <span className="text-xs font-semibold text-slate-800">
            Need Help?
          </span>

          <span className="text-[11px] text-slate-500">
            Customize text, images, colors,
            layouts and section order.
          </span>

          <button
            onClick={() =>
              alert("Builder Guide Coming Soon")
            }
            className="flex items-center gap-1 text-xs font-semibold text-purple-600"
          >
            Read Guide
            <ArrowRight className="w-3 h-3" />
          </button>

        </div>

      </div>

    </aside>
  );
}